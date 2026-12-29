// Mytko Kit: signing in with a code sent to the e-mail address (0.14.0). No password: the person asks for a code, gets
// it by e-mail and types it in, which also proves the address is theirs. Nothing here knows how records are kept or
// how mail is sent: the app gives a store (files, memory, a database table) and mails the code itself — emailMessage()
// gives the message, the kit never sends mail. The Express glue is routes/email-code.js, the dialog
// frontend/js/email-code.js.
//
//   const codes = createEmailCodes({ store: memoryStore(), secret: process.env.EMAIL_CODE_SECRET });
//   const sent = await codes.request(email, { ip });       // { ok: true, email, code, … }: the app mails sent.code
//   const done = await codes.verify(email, code, { ip });  // { ok: true, email }: the person owns that address
//
// The store: { get(key) → record | null, set(key, record, ttlMs), delete(key) }, all async (a plain Map behind
// promises will do). A record is a plain JSON object (a file or a text column keeps it as it is) under a key made from
// the address with the secret, never the address itself, and holds only a salted HMAC of the code. set() may drop the
// record after ttlMs. Refusals are stable codes in `error`: invalid-email, too-soon, rate-limited (request);
// invalid-email, rate-limited, invalid-code, expired, too-many-attempts (verify).
//
// The limits count in this process's memory (security.js createWindowCounter), like every Mytko limit: one replica.
const crypto = require("node:crypto");
const { createWindowCounter } = require("./security");

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const MAX_EMAIL = 254;
// The <input type="email"> rule of the browsers (ASCII: an internationalised domain arrives as punycode), with a dot in
// the domain.
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
const NO_HASH = Buffer.alloc(32);

// The address as the codes know it (trimmed, lowercase), or null when it is not one.
function normalizeEmail(value) {
  if (typeof value !== "string" || value.length > MAX_EMAIL * 2) return null;
  const email = value.trim().toLowerCase();
  return email.length <= MAX_EMAIL && EMAIL.test(email) ? email : null;
}

// secret: 32+ bytes kept by the app (e.g. EMAIL_CODE_SECRET); without it a random one per process, so codes asked for
// before a restart no longer work (the person asks for a new one). perEmail / perIp: codes sent per address and per
// client address within the window (max 0: no limit); a client address also gets max × maxAttempts wrong codes.
// now: the clock (tests).
function createEmailCodes({ store, secret = null, ttlMs = 10 * MINUTE, length = 6, maxAttempts = 5, resendAfterMs = MINUTE,
  perEmail = { windowMs: HOUR, max: 5 }, perIp = { windowMs: HOUR, max: 20 }, now = Date.now } = {}) {
  if (!store || !["get", "set", "delete"].every(name => typeof store[name] === "function")) throw new Error("createEmailCodes needs a store { get, set, delete }");
  if (!Number.isInteger(length) || length < 4 || length > 10) throw new Error("an e-mail code has 4 to 10 digits");
  if (!(ttlMs > 0) || !Number.isInteger(maxAttempts) || maxAttempts < 1 || !(resendAfterMs >= 0)) throw new Error("invalid e-mail code options");
  if (secret !== null && Buffer.byteLength(secret) < 32) throw new Error("the e-mail code secret needs at least 32 bytes");
  const key = secret === null ? crypto.randomBytes(32) : Buffer.from(secret);
  const mac = (...parts) => crypto.createHmac("sha256", key).update(parts.join("\0")).digest();
  const recordKey = email => `email-code:${mac("address", email).toString("base64url")}`;

  const sentTo = createWindowCounter({ windowMs: perEmail.windowMs });
  const sentFrom = createWindowCounter({ windowMs: perIp.windowMs });
  const wrongFrom = createWindowCounter({ windowMs: perIp.windowMs });
  // ms to wait when `name` used up `max` within the window, else 0
  const waitFor = (counter, name, max) => {
    if (!max || !name) return 0;
    const entry = counter.peek(name);
    return entry.count >= max ? Math.max(1, entry.resetAt - Date.now()) : 0;
  };

  // One request or check per address at a time in this process: parallel checks never read the same attempt count,
  // parallel requests never both pass the cooldown.
  const queues = new Map();
  function serial(name, run) {
    const result = (queues.get(name) ?? Promise.resolve()).then(run);
    const tail = result.catch(() => undefined);
    queues.set(name, tail);
    tail.then(() => { if (queues.get(name) === tail) queues.delete(name); });
    return result;
  }

  // The HMAC runs whether or not there is a record (a missing one is compared with an empty hash).
  function matches(record, typed) {
    const expected = typeof record?.hash === "string" ? Buffer.from(record.hash, "base64url") : NO_HASH;
    const actual = mac("code", typeof record?.salt === "string" ? record.salt : "", typed);
    const equal = expected.length === actual.length && crypto.timingSafeEqual(actual, expected);
    return Boolean(record) && equal && typed.length === length && /^\d+$/.test(typed);
  }

  return {
    ttlMs,
    length,

    // A new code for this address (the app mails it): { ok: true, email, code, expiresAt, retryAfterMs } — retryAfterMs
    // is when another one may be asked for — or { ok: false, error, retryAfterMs? }. A new code replaces the old one.
    async request(input, { ip = null } = {}) {
      const email = normalizeEmail(input);
      if (!email) return { ok: false, error: "invalid-email" };
      const id = recordKey(email);
      return serial(id, async () => {
        const at = now();
        const previous = await store.get(id);
        if (previous && previous.expiresAt > at && previous.sentAt + resendAfterMs > at) {
          return { ok: false, error: "too-soon", retryAfterMs: previous.sentAt + resendAfterMs - at };
        }
        const limited = Math.max(waitFor(sentTo, id, perEmail.max), waitFor(sentFrom, ip, perIp.max));
        if (limited) return { ok: false, error: "rate-limited", retryAfterMs: limited };
        sentTo.hit(id);
        if (ip) sentFrom.hit(ip);
        const code = String(crypto.randomInt(10 ** length)).padStart(length, "0");
        const salt = crypto.randomBytes(16).toString("base64url");
        await store.set(id, { salt, hash: mac("code", salt, code).toString("base64url"), sentAt: at, expiresAt: at + ttlMs, attempts: 0 }, ttlMs);
        return { ok: true, email, code, expiresAt: at + ttlMs, retryAfterMs: resendAfterMs };
      });
    },

    // { ok: true, email } once (the code is used up), or { ok: false, error, attemptsLeft? }. Spaces and dashes in a
    // pasted code do not matter. No record (never asked for, used, dropped by the store) answers as an expired code.
    async verify(input, code, { ip = null } = {}) {
      const email = normalizeEmail(input);
      if (!email) return { ok: false, error: "invalid-email" };
      const blocked = waitFor(wrongFrom, ip, perIp.max * maxAttempts);
      if (blocked) return { ok: false, error: "rate-limited", retryAfterMs: blocked };
      const typed = typeof code === "string" ? code.replace(/[\s-]/g, "").slice(0, 32) : "";
      const id = recordKey(email);
      return serial(id, async () => {
        const at = now();
        const record = await store.get(id);
        const right = matches(record, typed);
        if (right && record.expiresAt > at) {
          await store.delete(id);
          return { ok: true, email };
        }
        if (ip) wrongFrom.hit(ip);
        if (!record || !(record.expiresAt > at)) {
          if (record) await store.delete(id);
          return { ok: false, error: "expired" };
        }
        const attempts = (Number(record.attempts) || 0) + 1;
        if (attempts >= maxAttempts) {
          await store.delete(id);
          return { ok: false, error: "too-many-attempts" };
        }
        await store.set(id, { ...record, attempts }, record.expiresAt - at);
        return { ok: false, error: "invalid-code", attemptsLeft: maxAttempts - attempts };
      });
    },

    // The mail could not be sent: the code goes, so the person may ask again at once (what was counted stays counted).
    async cancel(input) {
      const email = normalizeEmail(input);
      if (!email) return;
      const id = recordKey(email);
      await serial(id, () => store.delete(id));
    },

    stop() {
      sentTo.stop();
      sentFrom.stop();
      wrongFrom.stop();
    }
  };
}

// The records in this process's memory (tests, a small app with one process): a restart forgets them, which only means
// asking for a new code. At most maxEntries; when full, the expired ones go first, then the oldest.
function memoryStore({ maxEntries = 10000, now = Date.now } = {}) {
  const entries = new Map();
  return {
    async get(key) {
      const entry = entries.get(key);
      if (!entry) return null;
      if (entry.until <= now()) {
        entries.delete(key);
        return null;
      }
      return structuredClone(entry.record);
    },
    async set(key, record, ttlMs) {
      const at = now();
      entries.delete(key);
      if (entries.size >= maxEntries) {
        for (const [name, entry] of entries) if (entry.until <= at) entries.delete(name);
        if (entries.size >= maxEntries) entries.delete(entries.keys().next().value);
      }
      entries.set(key, { record: structuredClone(record), until: at + ttlMs });
    },
    async delete(key) {
      entries.delete(key);
    }
  };
}

// ---- the e-mail -------------------------------------------------------------------------------------------------------

// The message with the code, in the person's language: { subject, text, html }. Short, the code on a line of its own,
// no links, pictures or tracking; the HTML is minimal (inline styles: mail clients ignore style sheets) and escaped.
const MESSAGE = {
  uk: {
    subject: "Код для входу в {app}",
    lead: "Твій код для входу в {app}:",
    valid: "Код дійсний {minutes} хв.",
    ignore: "Якщо код запитано не тобою, просто проігноруй цей лист: без коду ніхто не увійде."
  },
  pl: {
    subject: "Kod logowania do {app}",
    lead: "Twój kod logowania do {app}:",
    valid: "Kod jest ważny {minutes} min.",
    ignore: "Jeśli to nie Ty prosisz o kod, zignoruj tę wiadomość: bez niego nikt się nie zaloguje."
  },
  en: {
    subject: "Your {app} login code",
    lead: "Your login code for {app}:",
    valid: "The code is valid for {minutes} min.",
    ignore: "If you did not ask for this code, ignore this e-mail: nobody can log in without it."
  }
};
const EMAIL_CODE_LANGS = Object.freeze(Object.keys(MESSAGE));

const HTML_ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => HTML_ESCAPES[char]);

// lang: uk | pl | en (else Ukrainian, the kit's default); minutes: how long the code is valid (createEmailCodes' ttlMs).
function emailMessage({ appName, code, lang = "uk", minutes = 10 }) {
  if (typeof appName !== "string" || !appName.trim() || /[\u0000-\u001f\u007f]/.test(appName)) throw new Error("emailMessage needs the app's name");
  if (!/^\d{4,10}$/.test(String(code)) || !Number.isInteger(minutes) || minutes < 1) throw new Error("emailMessage needs the code and its minutes");
  const words = MESSAGE[lang] ?? MESSAGE.uk;
  const fill = text => text.replaceAll("{app}", appName).replaceAll("{minutes}", String(minutes));
  const [subject, lead, valid, ignore] = [words.subject, words.lead, words.valid, words.ignore].map(fill);
  const html = `<!doctype html>
<html lang="${MESSAGE[lang] ? lang : "uk"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:24px;background:#ffffff;color:#1b231d;font:16px/1.5 -apple-system,'Segoe UI',Roboto,Arial,sans-serif">
<p style="margin:0 0 12px">${escapeHtml(lead)}</p>
<p style="margin:0 0 16px;font:700 32px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:6px">${code}</p>
<p style="margin:0 0 12px">${escapeHtml(valid)}</p>
<p style="margin:0;color:#5b665e;font-size:14px">${escapeHtml(ignore)}</p>
</body></html>
`;
  return { subject, text: `${lead}\n\n${code}\n\n${valid}\n\n${ignore}\n`, html };
}

module.exports = { createEmailCodes, memoryStore, normalizeEmail, emailMessage, EMAIL_CODE_LANGS };
