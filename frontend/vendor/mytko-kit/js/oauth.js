// Signing in with Google in the browser (0.16.0, backend/oauth.js): a popup over the page, so the person never leaves
// what they were doing (a brief, an order), and a full-page redirect when no popup can be used.
//
//   // the click handler, synchronously (a popup needs the click):
//   const flow = oauthPopup("/api/auth/google/start?returnTo=/zamowienie/abc");
//   const result = await flow;                   // { ok: true, returnTo } | { ok: false, error }
//   if (result.error === "blocked") location.assign("/api/auth/google/start?returnTo=…");   // full page instead
//   flow.cancel();                               // the app's own "Anuluj": resolves { ok: false, error: "cancelled" }
//
//   // the callback page (static HTML with its own script file, no inline script; the server sent the browser there):
//   oauthDone(oauthResult(location.search), { fallbackUrl: "/" });
//
// The popup and the page talk over a BroadcastChannel (same origin), not window.opener: Google's pages send
// Cross-Origin-Opener-Policy, which cuts the popup off from its opener, and then popup.closed can read true while the
// popup is still open. So only the message and the timeout end the wait. ok: true says the server signed the person in
// (its session cookie is set): the app asks its server who is signed in, it never trusts the message alone (any page of
// the site could post one).
//
// No imports: the callback page loads this file alone. The DOM parts (window.open, BroadcastChannel, close, location)
// go through globalThis, so tests can stand in for them.

export const OAUTH_CHANNEL = "mytko-oauth";
const POPUP_NAME = "mytko-oauth";
const CODE = /^[a-z][a-z0-9-]{0,31}$/;

// Where to go back: a path of this site only (backend/oauth.js safeReturnTo, the same rule), else the fallback.
export function safeReturnTo(value, fallback = "/") {
  if (typeof value !== "string" || value.length > 1024) return fallback;
  if (!value.startsWith("/") || value.includes("//") || value.includes("\\")) return fallback;
  if (/[\u0000- \u007f-\u009f]/.test(value)) return fallback;
  return value;
}

// The result in its one shape: { ok: true, returnTo? } or { ok: false, error, returnTo? }; error is a short code
// (the server's denied | state | expired | exchange | token | unverified, the app's own, or blocked | timeout |
// cancelled from oauthPopup), anything else "failed". From an object, or from the callback page's query
// ("?ok=1&returnTo=/x", "?error=denied", URLSearchParams). Anything else in it is dropped.
export function oauthResult(value) {
  let ok;
  let error;
  let returnTo;
  if (typeof value === "string" || value instanceof URLSearchParams) {
    const params = typeof value === "string" ? new URLSearchParams(value) : value;
    ok = params.get("ok") === "1" || params.get("ok") === "true";
    error = params.get("error");
    returnTo = params.get("returnTo");
  } else if (value && typeof value === "object") {
    ok = value.ok === true;
    error = value.error;
    returnTo = value.returnTo;
  }
  const path = safeReturnTo(returnTo, null);
  const back = path ? { returnTo: path } : {};
  if (ok && !error) return { ok: true, ...back };
  return { ok: false, error: typeof error === "string" && CODE.test(error) ? error : "failed", ...back };
}

// window.open's features for a popup of width × height centred over this window (screen coordinates; a window on a
// monitor left of the main one has a negative screenX).
export function popupFeatures({ width = 500, height = 640, screenX = 0, screenY = 0, outerWidth = width, outerHeight = height } = {}) {
  const size = (value, fallback) => (Number.isFinite(value) && value > 0 ? Math.round(value) : fallback);
  const w = size(width, 500);
  const h = size(height, 640);
  const at = value => (Number.isFinite(value) ? value : 0);
  const left = Math.round(at(screenX) + Math.max(0, (size(outerWidth, w) - w) / 2));
  const top = Math.round(at(screenY) + Math.max(0, (size(outerHeight, h) - h) / 2));
  return `popup=yes,width=${w},height=${h},left=${left},top=${top}`;
}

// Opens url (the app's own start route: it sets the transaction cookie and sends the popup to the provider) in a
// centred popup and waits for ONE result from the callback page on the channel. Returns a Promise of the result
// (oauthResult's shape) with a cancel() method: the promise is what the app awaits, cancel() what its "Anuluj" calls.
// Errors of its own: blocked (window.open gave nothing, or no BroadcastChannel: go full page instead), timeout
// (timeoutMs without an answer), cancelled. Call it in the click handler before any await, or the browser blocks it.
export function oauthPopup(url, { channel = OAUTH_CHANNEL, timeoutMs = 5 * 60 * 1000, width = 500, height = 640 } = {}) {
  let cancel = () => {};
  const promise = new Promise(resolve => {
    const Channel = globalThis.BroadcastChannel;
    if (typeof Channel !== "function" || typeof globalThis.open !== "function") return resolve({ ok: false, error: "blocked" });
    // listening before the popup exists: no answer can come first
    const listener = new Channel(channel);
    let popup = null;
    try {
      popup = globalThis.open(url, POPUP_NAME, popupFeatures({ width, height, screenX: globalThis.screenX ?? globalThis.screenLeft,
        screenY: globalThis.screenY ?? globalThis.screenTop, outerWidth: globalThis.outerWidth, outerHeight: globalThis.outerHeight }));
    } catch { popup = null; }
    if (!popup) {
      listener.close();
      return resolve({ ok: false, error: "blocked" });
    }
    try { popup.focus(); } catch { /* the provider's page may refuse it */ }
    let timer = null;
    let settled = false;
    const end = (result, closePopup) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      listener.onmessage = null;
      listener.close();
      // a popup cut off by COOP ignores this; the callback page closes itself anyway
      if (closePopup) try { popup.close(); } catch { /* cut off */ }
      resolve(result);
    };
    listener.onmessage = event => {
      // only a result: an object with ok true or false (anything else on the channel is not for us)
      if (!event.data || typeof event.data !== "object" || typeof event.data.ok !== "boolean") return;
      end(oauthResult(event.data), false);
    };
    timer = setTimeout(() => end({ ok: false, error: "timeout" }, true), timeoutMs);
    cancel = () => end({ ok: false, error: "cancelled" }, true);
  });
  promise.cancel = () => cancel();
  return promise;
}

// The callback page: posts the result to the page that opened the popup, closes the popup, and when the window is
// still there after closeDelayMs (the full-page flow, or a browser that keeps it) goes to result.returnTo, else
// fallbackUrl, else "/" (location.replace: the callback is not left in the history). Resolves with where it went
// (null when the window closed). fallbackUrl is the app's own (it may depend on the result: "/?google=failed").
export function oauthDone(result, { channel = OAUTH_CHANNEL, fallbackUrl = "/", closeDelayMs = 300 } = {}) {
  const clean = oauthResult(result);
  try {
    const sender = new globalThis.BroadcastChannel(channel);
    sender.postMessage(clean);
    sender.close();
  } catch { /* no BroadcastChannel: the full-page way below still works */ }
  try { globalThis.close(); } catch { /* not a window this script may close */ }
  return new Promise(resolve => {
    setTimeout(() => {
      if (globalThis.closed === true) return resolve(null);
      const target = clean.returnTo || fallbackUrl || "/";
      try { globalThis.location.replace(target); } catch { /* no location (tests) */ }
      resolve(target);
    }, closeDelayMs);
  });
}
