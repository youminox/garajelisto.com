import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

/**
 * Convierte una imagen (PNG/JPG/WEBP) a .webp 16:9 (1200x675) con peso estricto <= 95 KB (< 100 KB).
 * Uso: node scripts/optimize_webp.mjs <inputPath> <outputPath> [withVariants]
 */
const [, , inputPath, outputPath, withVariants] = process.argv;
if (!inputPath || !outputPath) {
  console.error("Usage: node scripts/optimize_webp.mjs <input> <output.webp> [variants]");
  process.exit(1);
}

const MAX_BYTES = 95_000; // < 100 KB estricto

async function encodeWithinLimit(pipeline, width, height, maxBytes) {
  let quality = 78;
  while (quality >= 28) {
    const buf = await pipeline
      .clone()
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
    if (buf.length <= maxBytes || quality <= 28) {
      return { buf, quality };
    }
    quality -= 6;
  }
}

const base = sharp(inputPath).rotate();
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const main = await encodeWithinLimit(base, 1200, 675, MAX_BYTES);
fs.writeFileSync(outputPath, main.buf);

const results = { mainKB: +(main.buf.length / 1024).toFixed(1), quality: main.quality };

if (withVariants === "variants") {
  const dir = path.dirname(outputPath);
  const ext = path.extname(outputPath);
  const stem = path.basename(outputPath, ext);
  const v800 = await encodeWithinLimit(base, 800, 450, 48_000);
  const v400 = await encodeWithinLimit(base, 400, 225, 22_000);
  fs.writeFileSync(path.join(dir, `${stem}-800${ext}`), v800.buf);
  fs.writeFileSync(path.join(dir, `${stem}-400${ext}`), v400.buf);
  results.v800KB = +(v800.buf.length / 1024).toFixed(1);
  results.v400KB = +(v400.buf.length / 1024).toFixed(1);
}

console.log(JSON.stringify(results));
