// Signing in with a code from the e-mail (email-code.js) in an Express app: POST /request { email, lang? } mails a code
// through the app's sendMail (the kit never sends mail itself), POST /verify { email, code } checks it and hands the
// address to the app, whose onVerified signs the person in. Mounted next to the login API, before the authentication
// middleware, with CSRF, JSON and the rate limit of /api:
//
//   api.use("/auth/email-code", csrf, json, kit.createEmailCodeRouter({ codes, sendMail, onVerified }));
//
// A refusal is the core's answer with an English message: { message, ok: false, error, retryAfterMs?, attemptsLeft? }
// (429 with Retry-After when waiting helps, else 400); the code itself never leaves the server but in the e-mail.
// Express is the app's own dependency, loaded when the router is made.
const loadExpress = () => require("express");
const { clientAddress } = require("../security");
const { emailMessage, EMAIL_CODE_LANGS } = require("../email-code");

const MAX_FIELD = 320;
const REFUSALS = {
  "invalid-email": [400, "Invalid e-mail address"],
  "too-soon": [429, "Wait before asking for another code"],
  "rate-limited": [429, "Too many codes"],
  "invalid-code": [400, "Invalid code"],
  expired: [400, "The code has expired"],
  "too-many-attempts": [400, "Too many wrong codes"]
};

// codes: createEmailCodes(). sendMail({ to, subject, text, html }) → a promise (the app's mailer). onVerified({ email,
// req, res }) → the answer to send (e.g. the session state after the auth router's startSession), or null when this
// address may not sign in (403). appName: in the e-mail (bindKit gives the app's); lang: the e-mail's language when the
// request names none.
function createEmailCodeRouter({ codes, sendMail, onVerified, appName, lang = "uk" }) {
  if (!codes || typeof sendMail !== "function" || typeof onVerified !== "function" || !appName) {
    throw new Error("createEmailCodeRouter needs { codes, sendMail, onVerified, appName }");
  }
  const router = loadExpress().Router();
  const minutes = Math.max(1, Math.round(codes.ttlMs / 60000));

  // the body with these string fields only (lang may be left out)
  const body = (req, fields) => {
    const value = req.body;
    if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).some(key => !fields.includes(key))) return null;
    const ok = fields.every(key => (key === "lang" && value.lang === undefined) || (typeof value[key] === "string" && value[key].length <= MAX_FIELD));
    return ok && (value.lang === undefined || EMAIL_CODE_LANGS.includes(value.lang)) ? value : null;
  };

  function refuse(res, answer) {
    const [status, message] = REFUSALS[answer.error];
    if (status === 429) res.set("Retry-After", String(Math.max(1, Math.ceil(answer.retryAfterMs / 1000))));
    res.status(status).json({ message, ...answer });
  }

  router.post("/request", async (req, res) => {
    const value = body(req, ["email", "lang"]);
    if (!value) return res.status(400).json({ message: "Invalid request" });
    const answer = await codes.request(value.email, { ip: clientAddress(req) });
    if (!answer.ok) return refuse(res, answer);
    try {
      await sendMail({ to: answer.email, ...emailMessage({ appName, code: answer.code, lang: value.lang ?? lang, minutes }) });
    } catch {
      await codes.cancel(answer.email);
      return res.status(502).json({ message: "The code could not be sent" });
    }
    res.json({ ok: true, expiresAt: answer.expiresAt, retryAfterMs: answer.retryAfterMs });
  });

  router.post("/verify", async (req, res) => {
    const value = body(req, ["email", "code"]);
    if (!value) return res.status(400).json({ message: "Invalid request" });
    const answer = await codes.verify(value.email, value.code, { ip: clientAddress(req) });
    if (!answer.ok) return refuse(res, answer);
    const signedIn = await onVerified({ email: answer.email, req, res });
    if (!signedIn) return res.status(403).json({ message: "Not available for this account" });
    res.json(signedIn);
  });

  return router;
}

module.exports = { createEmailCodeRouter };
