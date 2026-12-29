// Reading a ZIP in the browser (0.15.0, from Mytko Finance's import of .xlsx): stored or deflated members, unpacked with
// the browser's own DecompressionStream, no library (the Mytko CSP allows no outside scripts). Office files are ZIPs
// (.xlsx, .docx, .odt), so this is where reading them starts. Runs under Node too (the tests).
//
//   const files = await unzip(await file.arrayBuffer(), name => name === "word/document.xml");   // Map(name -> bytes)
//
// The sizes a ZIP states can lie (a "zip bomb"): unpacking stops at maxPart for one member and at maxTotal for all of
// them, and at most maxFiles members are read. Errors: "not a zip", "broken zip", "too big", "unsupported zip".

const decoder = new TextDecoder();
export const ZIP_LIMITS = Object.freeze({ maxPart: 50 * 1024 * 1024, maxTotal: 80 * 1024 * 1024, maxFiles: 64 });

// Unpacked, but never more than maxPart, nor than what is left of the whole file's budget.
async function inflate(bytes, budget, maxPart) {
  let total = 0;
  const limit = new TransformStream({
    transform(chunk, controller) {
      total += chunk.length;
      budget.left -= chunk.length;
      if (total > maxPart || budget.left < 0) throw new Error("too big");
      controller.enqueue(chunk);
    }
  });
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw")).pipeThrough(limit);
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

// buffer -> Map(name -> Uint8Array) of the members whose names `wanted(name)` accepts.
export async function unzip(buffer, wanted = () => true, limits = {}) {
  const { maxPart, maxTotal, maxFiles } = { ...ZIP_LIMITS, ...limits };
  const bytes = new Uint8Array(buffer);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65535); i--) {
    if (view.getUint32(i, true) === 0x06054b50) { end = i; break; }
  }
  if (end < 0) throw new Error("not a zip");
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const files = new Map();
  const budget = { left: maxTotal };
  try {
    for (let n = 0; n < count; n++) {
      if (view.getUint32(at, true) !== 0x02014b50) throw new Error("broken zip");
      const method = view.getUint16(at + 10, true);
      const size = view.getUint32(at + 20, true);
      const unpacked = view.getUint32(at + 24, true);
      const nameLength = view.getUint16(at + 28, true);
      const extraLength = view.getUint16(at + 30, true);
      const commentLength = view.getUint16(at + 32, true);
      const offset = view.getUint32(at + 42, true);
      const name = decoder.decode(bytes.subarray(at + 46, at + 46 + nameLength));
      at += 46 + nameLength + extraLength + commentLength;
      if (!wanted(name)) continue;
      if (unpacked > maxPart || size > maxPart || files.size >= maxFiles) throw new Error("too big");
      if (view.getUint32(offset, true) !== 0x04034b50) throw new Error("broken zip");
      const start = offset + 30 + view.getUint16(offset + 26, true) + view.getUint16(offset + 28, true);
      const data = bytes.subarray(start, start + size);
      if (method === 0) {
        budget.left -= data.length;
        if (budget.left < 0) throw new Error("too big");
        files.set(name, data);
      } else if (method === 8) files.set(name, await inflate(data, budget, maxPart));
      else throw new Error("unsupported zip");
    }
  } catch (error) {
    // offsets past the end of a cut file (DataView throws RangeError): the same answer as any other damage
    if (error instanceof RangeError) throw new Error("broken zip");
    throw error;
  }
  return files;
}

// The text of XML character and entity references ("&amp;", "&#261;", "&#x105;").
const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
export const unescapeXml = text => text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (whole, name) => {
  if (name[0] !== "#") return ENTITIES[name.toLowerCase()] ?? whole;
  const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : Number(name.slice(1));
  // no character (NUL, a lone surrogate half, past Unicode: a damaged file): kept as written
  return code > 0 && code <= 0x10ffff && (code < 0xd800 || code > 0xdfff) ? String.fromCodePoint(code) : whole;
});
