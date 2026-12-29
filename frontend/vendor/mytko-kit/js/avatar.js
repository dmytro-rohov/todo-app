// Account pictures (Mytko Finance's, shared since 0.19.0): shown round wherever a person appears (or their initials),
// and the editor that makes one: a photo from the phone or the computer, moved and zoomed inside a circle, saved as a
// small square (256 px; the apps make it round). The server part is backend/avatars.js (/api/avatars).
//
//   avatarHtml(person, className)       a person { id, name, avatarAt }: their picture, else their initials
//   avatarAccount(user)                 { avatar, buttons } for accountBlock(): the picture with a camera badge, "Dodaj /
//                                       Zmień zdjęcie" and "Usuń zdjęcie"
//   avatarClick(target, { onChange })   the app's click handler calls it first: true when it was an avatar button;
//                                       onChange(avatarAt) after a new picture or none
//   openAvatarEditor({ onSaved })       the picker and the editor by themselves
//
// An app with its own server, words and notices (Website Factory, 0.21.0) gives the editor them:
//   openAvatarEditor({ onSaved, save: image => …{ avatarAt }, lang: "en", texts: {…}, notify: (message, { error }) => … })
// save gets the picture as base64 (WebP, else JPEG; at most 110 KB) and answers { avatarAt }; lang ("uk" | "pl" | "en")
// and texts give the editor's words alone (core.js componentTexts); notify shows "saved" and "unreadable" with the
// app's own toast. Styles: kit.avatar (in kit.components) or styles/dist/avatar.css. The photo is read with
// createImageBitmap (a blob: address only where it is missing), so a page whose CSP has no img-src blob: works too.
import { componentTexts, escapeHtml, initials, t } from "./core.js";
import { icon } from "./icons.js";
import { confirmDialog, dialog, toast } from "./ui.js";
import { API_BASE, request } from "./http.js";

const SIDE = 256; // the saved square
const VIEW = 280; // the editor's circle, in CSS pixels
const MAX_BYTES = 110 * 1024; // the server takes 120 KB
const QUALITIES = [0.86, 0.75, 0.6, 0.45];
const WORKING = 1024; // the photo is worked on at most this size: smooth on phones, nothing kept at full resolution
const MAX_FILE = 30 * 1024 * 1024; // larger files are not even opened (Mytko Tasks's guard, 0.19.1)

export const avatarApi = {
  set: image => request("/api/avatars/me", { method: "PUT", body: { image }, timeoutMs: 30000 }),
  remove: () => request("/api/avatars/me", { method: "DELETE" }),
  url: (id, version) => `${API_BASE}/api/avatars/${Number(id)}?v=${Number(version)}`
};

// A picture shown but gone meanwhile (removed on another device, or no longer shared): back to the initials.
globalThis.document?.addEventListener("error", event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.parentElement?.classList.contains("avatar--photo")) return;
  const box = image.parentElement;
  box.classList.remove("avatar--photo");
  box.textContent = box.dataset.initials || "";
}, true);

// The person's picture (round), or their initials. person: { id, name, avatarAt }; className adds the size/colour.
export function avatarHtml(person, className = "") {
  const classes = `avatar${className ? ` ${className}` : ""}`;
  if (person?.avatarAt) {
    return `<span class="${classes} avatar--photo" data-initials="${escapeHtml(initials(person.name || ""))}"><img src="${escapeHtml(avatarApi.url(person.id, person.avatarAt))}" alt="" loading="lazy" decoding="async"></span>`;
  }
  return `<span class="${classes}">${escapeHtml(initials(person?.name || ""))}</span>`;
}

// The Settings account block's picture and buttons (shell.js accountBlock(user, method, avatarAccount(user))).
export function avatarAccount(user) {
  return {
    avatar: `<button type="button" class="avatar-edit" data-avatar-change aria-label="${escapeHtml(t("avatar.change"))}" title="${escapeHtml(t("avatar.change"))}">
        ${avatarHtml(user, "avatar--lime avatar--lg")}<span class="avatar-edit__badge" aria-hidden="true">${icon("camera", 14)}</span></button>`,
    buttons: `<button type="button" class="btn btn--ghost" data-avatar-change>${icon("camera")}<span>${escapeHtml(t(user?.avatarAt ? "avatar.change" : "avatar.add"))}</span></button>
      ${user?.avatarAt ? `<button type="button" class="btn btn--ghost" data-avatar-remove>${icon("trash")}<span>${escapeHtml(t("avatar.remove"))}</span></button>` : ""}`
  };
}

// The app's click handler: `if (avatarClick(event.target, { onChange })) return;`
export function avatarClick(target, { onChange }) {
  if (target.closest?.("[data-avatar-change]")) {
    openAvatarEditor({ onSaved: onChange });
    return true;
  }
  if (target.closest?.("[data-avatar-remove]")) {
    (async () => {
      if (!(await confirmDialog(t("avatar.removeConfirm"), t("avatar.remove")))) return;
      try {
        onChange?.((await avatarApi.remove()).avatarAt);
      } catch (error) {
        toast(error.message, { tone: "error" });
      }
    })();
    return true;
  }
  return false;
}

// ---- the crop (pure, tested) ----------------------------------------------------------------------------------------
// The scale at which an image just covers a square of `side`, and the pan limits at `zoom` (1 = just covering).
export function coverScale(width, height, side) {
  return Math.max(side / width, side / height);
}
export function clampPan({ x, y }, { width, height, zoom, side }) {
  const scale = coverScale(width, height, side) * zoom;
  const maxX = Math.max(0, (width * scale - side) / 2);
  const maxY = Math.max(0, (height * scale - side) / 2);
  return { x: Math.min(maxX, Math.max(-maxX, x)), y: Math.min(maxY, Math.max(-maxY, y)) };
}
// Where the image goes on a square of `side`: { left, top, width, height } (pan given for a square of `panSide`).
export function placement({ width, height, zoom, x, y }, side, panSide = side) {
  const scale = coverScale(width, height, side) * zoom;
  const ratio = side / panSide;
  const drawnWidth = width * scale;
  const drawnHeight = height * scale;
  return { left: (side - drawnWidth) / 2 + x * ratio, top: (side - drawnHeight) / 2 + y * ratio, width: drawnWidth, height: drawnHeight };
}
// The size that fits `max` on the long side, never larger than the original.
export function fitSize(width, height, max) {
  const scale = Math.min(1, max / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

// ---- photos in the browser ------------------------------------------------------------------------------------------
const toBlob = (canvas, type, quality) => new Promise(resolve => canvas.toBlob(resolve, type, quality));
let webpType = null;
// WebP where the browser can write it (Safari before 17 cannot), else JPEG
async function photoType() {
  if (!webpType) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    webpType = (await toBlob(canvas, "image/webp", 0.8))?.type === "image/webp" ? "image/webp" : "image/jpeg";
  }
  return webpType;
}
async function toBase64(blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}
async function loadImage(url) {
  const image = new Image();
  image.decoding = "async";
  image.src = url;
  await image.decode();
  return image;
}

// ---- the editor -----------------------------------------------------------------------------------------------------
// The photo as something to draw: an ImageBitmap (turned as the camera held it), else an <img> from a blob: address.
async function readPhoto(file) {
  if (typeof createImageBitmap === "function") return createImageBitmap(file);
  const url = URL.createObjectURL(file);
  try {
    return await loadImage(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Picks a photo, then the editor; onSaved(avatarAt) once it is the account's picture.
export function openAvatarEditor({ onSaved, save = image => avatarApi.set(image), lang = null, texts = {}, notify = null }) {
  const say = componentTexts(lang, texts);
  const tell = notify ?? ((message, { error = false } = {}) => toast(message, error ? { tone: "error" } : {}));
  const options = { onSaved, save, say, tell };
  // in the page while the picker is open: iOS Safari may drop a detached file input and never report the choice
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.className = "visually-hidden";
  document.body.append(input);
  const done = () => input.remove();
  input.addEventListener("cancel", done);
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    done();
    if (!file) return;
    if (file.size > MAX_FILE) return void tell(say("avatar.unreadable"), { error: true });
    let photo = null;
    try {
      photo = await readPhoto(file);
      editor(working(photo), options);
    } catch {
      tell(say("avatar.unreadable"), { error: true });
    } finally {
      photo?.close?.(); // an ImageBitmap's memory given back at once
    }
  });
  input.click();
}

// The photo once, at most WORKING px, on a canvas of its own: what the editor moves and what is saved.
function working(image) {
  const [naturalWidth, naturalHeight] = [image.naturalWidth ?? image.width, image.naturalHeight ?? image.height];
  if (!naturalWidth || !naturalHeight) throw new Error("no size"); // e.g. an SVG without one
  const { width, height } = fitSize(naturalWidth, naturalHeight, WORKING);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas");
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);
  return canvas;
}

function editor(image, { onSaved, save, say, tell }) {
  const { width, height } = image; // the working canvas
  const state = { zoom: 1, x: 0, y: 0 };
  const element = dialog("dialog--form dialog--narrow dialog--avatar", `<form class="dialog__body" novalidate>
    <header class="dialog__head"><h2>${escapeHtml(say("avatar.title"))}</h2></header>
    <p class="muted">${escapeHtml(say("avatar.lead"))}</p>
    <canvas class="avatar-crop" width="${VIEW * 2}" height="${VIEW * 2}" aria-label="${escapeHtml(say("avatar.area"))}" tabindex="0"></canvas>
    <label class="field avatar-zoom"><span>${escapeHtml(say("avatar.zoom"))}</span>
      <input type="range" name="zoom" min="1" max="4" step="0.01" value="1"></label>
    <p class="field-error" data-error role="alert" hidden></p>
    <div class="dialog__actions">
      <button type="button" class="btn btn--ghost" data-close>${escapeHtml(say("avatar.cancel"))}</button>
      <button type="submit" class="btn btn--primary">${escapeHtml(say("avatar.save"))}</button>
    </div>
  </form>`);
  const form = element.querySelector("form");
  const canvas = element.querySelector("canvas");
  const context = canvas.getContext("2d");
  const ratio = canvas.width / VIEW; // the canvas is drawn at twice its CSS size: sharp on phones

  function draw() {
    const side = canvas.width;
    const at = placement({ width, height, ...state }, side, VIEW);
    context.clearRect(0, 0, side, side);
    context.imageSmoothingQuality = "high";
    context.drawImage(image, at.left, at.top, at.width, at.height);
    // everything outside the circle dimmed: what is kept is what is round
    context.save();
    context.fillStyle = "rgba(6, 10, 7, 0.62)";
    context.beginPath();
    context.rect(0, 0, side, side);
    context.arc(side / 2, side / 2, side / 2 - 2 * ratio, 0, Math.PI * 2, true);
    context.fill("evenodd");
    context.strokeStyle = "rgba(183, 227, 77, 0.9)";
    context.lineWidth = 2 * ratio;
    context.beginPath();
    context.arc(side / 2, side / 2, side / 2 - 2 * ratio, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }
  const pan = (dx, dy) => {
    Object.assign(state, clampPan({ x: state.x + dx, y: state.y + dy }, { width, height, zoom: state.zoom, side: VIEW }));
    draw();
  };
  const zoomTo = zoom => {
    state.zoom = Math.min(4, Math.max(1, zoom));
    form.elements.zoom.value = String(state.zoom);
    pan(0, 0);
  };

  // moved with a finger or the mouse (the CSS size may differ from VIEW on small screens)
  let drag = null;
  canvas.addEventListener("pointerdown", event => {
    drag = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", event => {
    if (!drag) return;
    const scale = VIEW / canvas.getBoundingClientRect().width;
    pan((event.clientX - drag.x) * scale, (event.clientY - drag.y) * scale);
    drag = { x: event.clientX, y: event.clientY };
  });
  const stop = () => { drag = null; };
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
  canvas.addEventListener("wheel", event => { event.preventDefault(); zoomTo(state.zoom * (event.deltaY < 0 ? 1.08 : 1 / 1.08)); }, { passive: false });
  canvas.addEventListener("keydown", event => {
    const step = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[event.key];
    if (step) { event.preventDefault(); pan(...step); }
    if (event.key === "+" || event.key === "=") zoomTo(state.zoom * 1.1);
    if (event.key === "-") zoomTo(state.zoom / 1.1);
  });
  form.elements.zoom.addEventListener("input", () => zoomTo(Number(form.elements.zoom.value)));

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const submit = form.querySelector("[type=submit]");
    const box = form.querySelector("[data-error]");
    if (submit.disabled) return;
    submit.disabled = true;
    box.hidden = true;
    try {
      const blob = await square(image, { width, height, ...state });
      const { avatarAt } = await save(await toBase64(blob));
      element.close();
      tell(say("avatar.saved"));
      onSaved?.(avatarAt);
    } catch (error) {
      box.textContent = error.message === "too large" || error.message === "encode" ? say("avatar.unreadable") : error.message;
      box.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });
  element.addEventListener("close", () => { image.width = image.height = 0; }); // the working copy given back (iOS caps canvas memory)
  draw();
  canvas.focus();
}

// The circle's square at SIDE px, as WebP (JPEG where the browser cannot write WebP), small enough to send.
async function square(image, crop) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIDE;
  try {
    const context = canvas.getContext("2d");
    context.fillStyle = "#fff";
    context.fillRect(0, 0, SIDE, SIDE);
    context.imageSmoothingQuality = "high";
    const at = placement(crop, SIDE, VIEW);
    context.drawImage(image, at.left, at.top, at.width, at.height);
    const type = await photoType();
    for (const quality of QUALITIES) {
      const blob = await toBlob(canvas, type, quality);
      if (!blob || blob.type !== type) throw new Error("encode");
      if (blob.size <= MAX_BYTES) return blob;
    }
    throw new Error("too large");
  } finally {
    canvas.width = canvas.height = 0;
  }
}
