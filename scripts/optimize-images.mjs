// Converts PNG/JPG images under public/ to resized WebP and deletes the originals.
// Usage: npm run optimize-images
// Sizes: profile photo 896px wide, covers 900px wide, carousel slides fit inside 1200x1200
// (2x their displayed size). Images are never enlarged.
import { readdir, unlink, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const PUBLIC_DIR = fileURLToPath(new URL("../public", import.meta.url));
const SOURCE_EXT = /\.(png|jpe?g)$/i;
const QUALITY = 78;

function resizeFor(file) {
  const name = path.basename(file, path.extname(file));
  if (name === "goat") return { width: 896 };
  if (name === "cover") return { width: 900 };
  return { width: 1200, height: 1200, fit: "inside" };
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

let failed = 0;

for await (const file of walk(PUBLIC_DIR)) {
  if (!SOURCE_EXT.test(file)) continue;
  const out = file.replace(SOURCE_EXT, ".webp");
  try {
    const info = await sharp(file)
      .resize({ ...resizeFor(file), withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(out);
    await unlink(file);
    console.log(`${out}  ${info.width}x${info.height}  ${((await stat(out)).size / 1024).toFixed(0)} KB`);
  } catch (error) {
    failed++;
    console.error(`FAILED ${file}:`, error);
  }
}

if (failed > 0) {
  console.error(`${failed} file(s) failed`);
  process.exit(1);
}
