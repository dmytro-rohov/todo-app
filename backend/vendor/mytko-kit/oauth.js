// Mytko Kit: signing in with Google (0.16.0), OAuth 2.0 authorization code flow with PKCE and OpenID Connect. Nothing
// here knows the app's accounts or sessions: start() gives the provider's URL and a cookie, finish() checks the callback
// and answers with the verified e-mail; the app then finds or makes the account and starts its own session. The
// popup and the callback page are frontend/js/oauth.js, the button in the sign-in dialog frontend/js/email-code.js.
//
//   const google = createOAuth({ appId: "factory", clientId, clientSecret, redirectUri, secret: process.env.OAUTH_SECRET });
//   const { url, cookie } = google.start({ returnTo: "/zamowienie/abc", data: { token } });   // 302 to url, Set-Cookie
//   const done = await google.finish({ query, cookie: readCookie(cookie.name) });            // { ok: true, email, … }
//
// No store: the transaction (state, nonce, PKCE verifier, where to go back, the app's data) lives in one short-lived
// cookie signed with the app's secret (HMAC-SHA256), HttpOnly, Secure, SameSite=Lax (the callback is a top-level GET
// from the provider, so Strict would not send it). Refusals are stable codes in `error`: denied, state, expired,
// exchange, token, unverified. Nothing is logged: no tokens, codes or e-mails.
//
// Providers are a small table. Only Google now; Meta (Facebook, Instagram) can be another entry later: its own URLs,
// scopes and identify() (Meta's web login has no id_token: identify() would ask the Graph API with the access token).
const crypto = require("node:crypto");
const { normalizeEmail } = require("./email-code");

const MINUTE = 60 * 1000;
const APP_ID = /^[a-z][a-z0-9-]{1,31}$/;
// the cookie's value at most (with its name and attributes the header stays well under the browsers' 4 KB)
const MAX_COOKIE = 3072;
const MAX_TOKEN_ANSWER = 64 * 1024;
const EXCHANGE_TIMEOUT_MS = 10 * 1000;
const CLOCK_SKEW_S = 60;
const COOKIE_VALUE = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/;

// ---- providers --------------------------------------------------------------------------------------------------------

const refuse = error => ({ ok: false, error });

// The id_token's claims, or null when it is not a JWT with a JSON header and payload.
function decodeJwt(token) {
  if (typeof token !== "string" || token.length > 16 * 1024) return null;
  const parts = token.split(".");
  if (parts.length !== 3 || !parts.every(part => /^[A-Za-z0-9_-]*$/.test(part)) || !parts[0] || !parts[1]) return null;
  try {
    const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    const claims = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
    return object(header) && object(claims) ? claims : null;
  } catch {
    return null;
  }
}

const sameText = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && crypto.timingSafeEqual(left, right);
};

// A short display text from the provider (a name), or null.
function plainText(value, max = 200) {
  if (typeof value !== "string") return null;
  const text = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  return text ? text.slice(0, max) : null;
}

// OpenID Connect: who signed in, from the id_token the token endpoint gave. The token comes straight from the provider's
// token endpoint over TLS (the server's own request, redirect: "error"), so its signature is not checked: OIDC Core
// 3.1.3.7 (6) allows TLS server validation in place of the signature in this flow. The claims still are: the issuer,
// the audience (and azp), the expiry and the nonce of this transaction.
function openIdIdentify({ issuers }) {
  return async ({ answer, clientId, nonce, now }) => {
    const claims = decodeJwt(answer?.id_token);
    if (!claims) return refuse("token");
    if (!issuers.includes(claims.iss)) return refuse("token");
    const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!audiences.includes(clientId)) return refuse("token");
    // several audiences: the token must say it was issued to this client (azp); an azp present must be this client
    if ((audiences.length > 1 || claims.azp !== undefined) && claims.azp !== clientId) return refuse("token");
    if (typeof claims.exp !== "number" || !Number.isFinite(claims.exp) || now / 1000 > claims.exp + CLOCK_SKEW_S) return refuse("token");
    if (!sameText(claims.nonce, nonce)) return refuse("token");
    if (typeof claims.sub !== "string" || !claims.sub || claims.sub.length > 255) return refuse("token");
    if (claims.email_verified !== true) return refuse("unverified");
    const email = normalizeEmail(claims.email);
    if (!email) return refuse("unverified");
    const picture = typeof claims.picture === "string" && claims.picture.length <= 2048 && /^https:\/\/[^\s]+$/.test(claims.picture) ? claims.picture : null;
    return { ok: true, email, emailVerified: true, name: plainText(claims.name), picture, subject: claims.sub };
  };
}

const PROVIDERS = Object.freeze({
  google: Object.freeze({
    authUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    tokenUrl: "https://oauth2.googleapis.com/token",
    scopes: Object.freeze(["openid", "email", "profile"]),
    params: Object.freeze({ prompt: "select_account" }),
    identify: openIdIdentify({ issuers: Object.freeze(["https://accounts.google.com", "accounts.google.com"]) })
  })
});
const OAUTH_PROVIDERS = Object.freeze(Object.keys(PROVIDERS));

// ---- helpers ----------------------------------------------------------------------------------------------------------

// Where to go back after signing in: a path of this site only ("/zamowienie/abc?x=1"), else the fallback. One "/" at
// the start, no "//" anywhere (no other host), no backslash (browsers read "/\evil" as "//evil"), no control characters
// or spaces.
function safeReturnTo(value, fallback = "/") {
  if (typeof value !== "string" || value.length > 1024) return fallback;
  if (!value.startsWith("/") || value.includes("//") || value.includes("\\")) return fallback;
  if (/[\u0000- \u007f-\u009f]/.test(value)) return fallback;
  return value;
}

// "__Host-mytko-factory-oauth": the transaction cookie of one app (__Host-: Secure, Path=/, no Domain).
function oauthCookieName(appId) {
  if (typeof appId !== "string" || !APP_ID.test(appId)) throw new Error("oauthCookieName needs the app id (e.g. \"factory\")");
  return `__Host-mytko-${appId}-oauth`;
}

// The Set-Cookie header of the transaction cookie: HttpOnly, Secure, SameSite=Lax (the provider's callback is a
// top-level GET from another site), Path=/ (required by __Host-).
function oauthCookieHeader(name, value, maxAgeSeconds) {
  if (typeof name !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(name)) throw new Error("invalid cookie name");
  if (typeof value !== "string" || !/^[A-Za-z0-9._-]*$/.test(value) || value.length > MAX_COOKIE) throw new Error("invalid cookie value");
  if (!Number.isInteger(maxAgeSeconds) || maxAgeSeconds < 0) throw new Error("invalid cookie max age");
  return `${name}=${value}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAgeSeconds}`;
}

// The same cookie cleared (after finish(), whatever its answer).
function oauthClearCookieHeader(name) {
  return oauthCookieHeader(name, "", 0);
}

// An endpoint the app may give instead of the provider's (a local mock): https, or http on this machine only.
function endpoint(value, what) {
  let url;
  try { url = new URL(value); } catch { throw new Error(`createOAuth: ${what} is not a URL`); }
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) throw new Error(`createOAuth: ${what} must be https`);
  if (url.username || url.password || url.hash) throw new Error(`createOAuth: ${what} must be a plain URL`);
  return url;
}

// ---- the flow ---------------------------------------------------------------------------------------------------------

// appId: the app's id (the cookie's name). provider: "google". clientId, clientSecret: the app's OAuth client (Google
// Cloud console). redirectUri: the callback URL exactly as registered there. secret: 32+ bytes kept by the app (e.g.
// OAUTH_SECRET; its own, not the session's or the e-mail code's), it signs the cookie. scopes: an array or a
// space-separated string (default: the provider's). ttlMs: how long the person has to sign in at the provider.
// authBase, tokenUrl: the provider's endpoints instead of the table's (a local mock). fetchImpl, now: tests.
function createOAuth({ appId, provider = "google", clientId, clientSecret, redirectUri, secret, scopes, fetchImpl = fetch, now = Date.now,
  ttlMs = 10 * MINUTE, authBase, tokenUrl } = {}) {
  const spec = Object.hasOwn(PROVIDERS, provider) ? PROVIDERS[provider] : null;
  if (!spec) throw new Error(`createOAuth: unknown provider (${OAUTH_PROVIDERS.join(", ")})`);
  const cookieName = oauthCookieName(appId);
  if (typeof clientId !== "string" || !clientId.trim() || typeof clientSecret !== "string" || !clientSecret) throw new Error("createOAuth needs clientId and clientSecret");
  if (typeof redirectUri !== "string") throw new Error("createOAuth needs redirectUri");
  endpoint(redirectUri, "redirectUri");
  if ((typeof secret !== "string" && !Buffer.isBuffer(secret)) || Buffer.byteLength(secret) < 32) throw new Error("createOAuth needs a secret of at least 32 bytes");
  if (!(ttlMs > 0) || !Number.isFinite(ttlMs)) throw new Error("createOAuth: invalid ttlMs");
  if (typeof fetchImpl !== "function" || typeof now !== "function") throw new Error("createOAuth: invalid fetchImpl or now");
  const listed = scopes === undefined ? [...spec.scopes] : typeof scopes === "string" ? scopes.split(/\s+/).filter(Boolean) : scopes;
  // RFC 6749 3.3: scope tokens are printable ASCII without space, " and \
  if (!Array.isArray(listed) || !listed.length || !listed.every(item => typeof item === "string" && /^[\x21\x23-\x5b\x5d-\x7e]+$/.test(item))) {
    throw new Error("createOAuth: invalid scopes");
  }
  const scope = [...listed];
  const authUrl = endpoint(authBase ?? spec.authUrl, "authBase");
  const tokenEndpoint = endpoint(tokenUrl ?? spec.tokenUrl, "tokenUrl").href;
  const key = Buffer.from(secret);
  const sign = payload => crypto.createHmac("sha256", key).update(payload).digest();
  const maxAgeSeconds = Math.ceil(ttlMs / 1000);

  // The transaction from the cookie's value, or null when it is missing, malformed or not signed with the secret.
  function open(value) {
    if (typeof value !== "string" || value.length > MAX_COOKIE || !COOKIE_VALUE.test(value)) return null;
    const [payload, signature] = value.split(".");
    const given = Buffer.from(signature, "base64url");
    const expected = sign(payload);
    if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return null;
    try {
      const tx = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
      const valid = tx && tx.v === 1 && tx.p === provider && ["state", "nonce", "verifier"].every(name => typeof tx[name] === "string" && tx[name])
        && typeof tx.until === "number" && typeof tx.returnTo === "string" && tx.data !== null && typeof tx.data === "object" && !Array.isArray(tx.data);
      return valid ? tx : null;
    } catch {
      return null;
    }
  }

  return {
    provider,
    cookieName,
    ttlMs,

    // The provider's sign-in URL (the browser goes there: 302 or a popup) and the transaction cookie the same answer
    // sets: { url, cookie: { name, value, maxAgeSeconds } }. returnTo: where to go back (a path of this site, else "/").
    // data: a small JSON object the app gets back from finish() (e.g. the order's token); too big (the cookie over
    // ~3 KB) throws.
    start({ returnTo = "/", data = {} } = {}) {
      if (data === null || typeof data !== "object" || Array.isArray(data)) throw new Error("oauth start: data must be a JSON object");
      const state = crypto.randomBytes(32).toString("base64url");
      const nonce = crypto.randomBytes(32).toString("base64url");
      const verifier = crypto.randomBytes(32).toString("base64url"); // 43 characters of [A-Za-z0-9_-] (RFC 7636: 43 to 128)
      const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
      const tx = { v: 1, p: provider, state, nonce, verifier, returnTo: safeReturnTo(returnTo), data, until: now() + ttlMs };
      const payload = Buffer.from(JSON.stringify(tx)).toString("base64url");
      const value = `${payload}.${sign(payload).toString("base64url")}`;
      if (value.length > MAX_COOKIE) throw new Error("oauth start: data too large for the cookie");
      const url = new URL(authUrl);
      const params = { client_id: clientId, redirect_uri: redirectUri, response_type: "code", scope: scope.join(" "), state, nonce,
        code_challenge: challenge, code_challenge_method: "S256", ...spec.params };
      for (const [name, item] of Object.entries(params)) url.searchParams.set(name, item);
      return { url: url.href, cookie: { name: cookieName, value, maxAgeSeconds } };
    },

    // The callback: query { code, state, error } from its URL, cookie the transaction cookie's value. Resolves
    // { ok: true, provider, email, emailVerified: true, name, picture, subject, returnTo, data } or
    // { ok: false, error, returnTo? } (returnTo when the cookie belonged to this callback). The app clears the cookie
    // either way.
    async finish({ query = {}, cookie = null } = {}) {
      const tx = open(cookie);
      const matches = Boolean(tx) && sameText(query?.state, tx.state);
      const back = matches ? { returnTo: safeReturnTo(tx.returnTo) } : {};
      // the person said no at the provider (access_denied), or the provider could not go on
      if (query?.error) return { ok: false, error: "denied", ...back };
      if (!matches) return { ok: false, error: "state" };
      if (!(now() <= tx.until)) return { ok: false, error: "expired", ...back };
      if (typeof query.code !== "string" || !query.code || query.code.length > 4096) return { ok: false, error: "exchange", ...back };

      let answer;
      try {
        const response = await fetchImpl(tokenEndpoint, {
          method: "POST",
          headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json" },
          body: new URLSearchParams({ code: query.code, client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri,
            grant_type: "authorization_code", code_verifier: tx.verifier }).toString(),
          redirect: "error",
          signal: AbortSignal.timeout(EXCHANGE_TIMEOUT_MS)
        });
        if (!response?.ok) return { ok: false, error: "exchange", ...back };
        const text = await response.text();
        if (text.length > MAX_TOKEN_ANSWER) return { ok: false, error: "exchange", ...back };
        answer = JSON.parse(text);
      } catch {
        return { ok: false, error: "exchange", ...back };
      }
      if (answer === null || typeof answer !== "object") return { ok: false, error: "exchange", ...back };

      const who = await spec.identify({ answer, clientId, nonce: tx.nonce, now: now(), fetchImpl });
      if (!who.ok) return { ok: false, error: who.error, ...back };
      return { ok: true, provider, email: who.email, emailVerified: true, name: who.name, picture: who.picture, subject: who.subject,
        returnTo: back.returnTo, data: tx.data };
    }
  };
}

module.exports = { createOAuth, oauthCookieName, oauthCookieHeader, oauthClearCookieHeader, safeReturnTo, OAUTH_PROVIDERS };
