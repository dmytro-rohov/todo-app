// Account pictures (Mytko Finance's, shared since 0.19.0). Each account sets or removes its own: a small square, WebP or
// JPEG of at most AVATAR_MAX_BYTES (the browser makes it, frontend/js/avatar.js), shown round by the apps. The server
// keeps it in `avatars` (user_id, mime, data: base64) and its version in users.avatar_at, so a browser keeps it and asks
// again only when it changed (ETag). Who sees a picture: its account and the administrator, and whoever the app's rule
// canSee(viewer, id) allows (Finance: the partners of an accepted group). Schema and wiring: docs/avatars.md.
//
//   PUT    /me   { image: base64 } -> { avatarAt }   (its own JSON parser: mount it before the app's small one)
//   DELETE /me   -> { avatarAt: null }
//   GET    /:id  -> the picture (ETag, private, no-cache) | 404 when there is none or it is not the viewer's to see
const express = require("express");
const { withTransaction } = require("./db");
const { USER_COLUMNS } = require("./users");

const AVATAR_MAX_BYTES = 120 * 1024;
const BASE64 = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
const ID = /^[1-9][0-9]{0,9}$/;
const MAX_ID = 2147483647; // users.id is a PostgreSQL integer: a larger id is no account, never a database error

// The picture's type from its first bytes (never from what the browser says): WebP or JPEG, else null.
function imageType(bytes) {
  if (bytes.length >= 12 && bytes.toString("latin1", 0, 4) === "RIFF" && bytes.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  return null;
}

// For an app on the kit's user store: the SELECT list and the account object with avatarAt (ms, or null), and the
// account as the browser gets it (createAuthRouter / createMeRouter `present`).
const AVATAR_USER_COLUMNS = `${USER_COLUMNS}, avatar_at AS "avatarAt"`;
const avatarAt = value => (value ? new Date(value).getTime() : null);
const toAvatarUser = row => Object.freeze({ id: row.id, login: row.login, name: row.name, role: row.role, lang: row.lang, avatarAt: avatarAt(row.avatarAt) });
const avatarPublicUser = ({ id, login, name, role, lang, avatarAt: at = null }) => ({ id, login, name, role, lang, avatarAt: at });

// canSee(viewer, id): the app's own rule for other accounts (async; the account itself and the administrator always see).
function createAvatarsRouter(pool, { canSee = async () => false } = {}) {
  const router = express.Router();
  const json = express.json({ limit: "200kb", inflate: false });

  router.put("/me", json, async (req, res) => {
    const body = req.body;
    if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length !== 1 || typeof body.image !== "string"
      || !body.image || body.image.length > Math.ceil(AVATAR_MAX_BYTES / 3) * 4 || !BASE64.test(body.image)) {
      return res.status(400).json({ message: "Invalid photo" });
    }
    const bytes = Buffer.from(body.image, "base64");
    const mime = imageType(bytes);
    if (!mime || bytes.length > AVATAR_MAX_BYTES) return res.status(400).json({ message: "Invalid photo" });
    const at = await withTransaction(pool, async db => {
      await db.query(`INSERT INTO avatars (user_id, mime, data) VALUES ($1, $2, $3)
        ON CONFLICT (user_id) DO UPDATE SET mime = EXCLUDED.mime, data = EXCLUDED.data`, [req.user.id, mime, body.image]);
      return (await db.query("UPDATE users SET avatar_at = clock_timestamp() WHERE id = $1 RETURNING avatar_at", [req.user.id])).rows[0].avatar_at;
    });
    res.json({ avatarAt: avatarAt(at) });
  });

  router.delete("/me", async (req, res) => {
    await withTransaction(pool, async db => {
      await db.query("DELETE FROM avatars WHERE user_id = $1", [req.user.id]);
      await db.query("UPDATE users SET avatar_at = NULL WHERE id = $1", [req.user.id]);
    });
    res.json({ avatarAt: null });
  });

  router.get("/:id", async (req, res) => {
    if (!ID.test(req.params.id) || Number(req.params.id) > MAX_ID) return res.status(400).json({ message: "Invalid id" });
    const id = Number(req.params.id);
    const visible = id === req.user.id || req.user.role === "admin" || (await canSee(req.user, id)) === true;
    // version, type and picture read together: the bytes always belong to the ETag sent
    const row = visible ? (await pool.query(
      "SELECT u.avatar_at, a.mime, a.data FROM users u JOIN avatars a ON a.user_id = u.id WHERE u.id = $1 AND u.avatar_at IS NOT NULL", [id])).rows[0] : null;
    if (!row) return res.status(404).json({ message: "Photo not found" });
    const etag = `"avatar-${id}-${avatarAt(row.avatar_at)}"`;
    res.set({ "Cache-Control": "private, no-cache", ETag: etag });
    if (req.headers["if-none-match"]?.split(",").some(tag => tag.trim() === etag)) return res.status(304).end();
    res.type(row.mime).send(Buffer.from(row.data, "base64"));
  });

  return router;
}

module.exports = { createAvatarsRouter, imageType, AVATAR_MAX_BYTES, AVATAR_USER_COLUMNS, toAvatarUser, avatarPublicUser };
