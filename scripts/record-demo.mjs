/**
 * Renders the demo reel (demo.html) frame by frame in Chrome and encodes it to
 * src/assets/demo/yard-demo.mp4 plus a poster frame. H.264 MP4 plays in every
 * current browser, and VP9 WebM came out larger, so there is no WebM. Re-run after any
 * change to the mock components: `npm run demo:record`. Needs ffmpeg and Chrome.
 */
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "src/assets/demo");
const fps = 30;
const seconds = 15; // DEMO_SECONDS in src/demo-main.ts
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const server = await createServer({ root, logLevel: "error", server: { port: 5188, strictPort: true } });
await server.listen();
const frames = await mkdtemp(join(tmpdir(), "yard-reel-"));
const browser = await chromium.launch({ executablePath: chrome });

try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  await page.goto("http://localhost:5188/demo.html?t=0", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const reel = page.locator(".demo-reel");
  for (let i = 0; i < fps * seconds; i++) {
    await page.evaluate((t) => window.seekReel(t), i / fps);
    await reel.screenshot({ path: join(frames, `${String(i).padStart(4, "0")}.png`) });
  }
} finally {
  await browser.close();
  await server.close();
}

await mkdir(out, { recursive: true });
const input = ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", join(frames, "%04d.png")];
execFileSync("ffmpeg", [...input, "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", join(out, "yard-demo.mp4")]);
// Poster: the editor with both annotations on a gradient background, so the still frame tells the story too.
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(frames, `${String(Math.round(11.45 * fps)).padStart(4, "0")}.png`), "-vf", "scale=1200:-1", "-q:v", "5", join(out, "yard-demo-poster.jpg")]);
await rm(frames, { recursive: true });
console.log("demo reel written to src/assets/demo");
