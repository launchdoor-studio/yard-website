/**
 * Derives every static image the site needs from the app icon at ./logo.png (a copy of the one in the Yard app repo),
 * so there is exactly one brand asset to maintain.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "logo.png");
const out = resolve(root, "public");

const BG = "#0a0a0a";

await mkdir(out, { recursive: true });

// The header uses the raw logo; keep a reasonably sized copy in public/.
await sharp(source).resize(256, 256).png({ compressionLevel: 9 }).toFile(resolve(out, "logo.png"));

for (const size of [32, 180, 512]) {
  const name = size === 180 ? "apple-touch-icon.png" : `favicon-${size}.png`;
  await sharp(source).resize(size, size).png({ compressionLevel: 9 }).toFile(resolve(out, name));
}
// SVG favicon simply embeds the raster so the tab icon stays sharp on retina.
const inline = (await sharp(source).resize(128, 128).png().toBuffer()).toString("base64");
await writeFile(
  resolve(out, "favicon.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><image href="data:image/png;base64,${inline}" width="128" height="128"/></svg>`,
);

// Open Graph card: the icon centered on the brand background.
const mark = await sharp(source).resize(340, 340).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: BG } })
  .composite([{ input: mark, top: 145, left: 430 }])
  .png({ compressionLevel: 9 })
  .toFile(resolve(out, "og.png"));

console.log("static assets written to site/public");
