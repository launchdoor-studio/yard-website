/**
 * Renders the Yard 1.2 feature still (feature.html) to ../yard-1.2-features.png at 2× scale.
 *   node scripts/render-feature.mjs
 */
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = resolve(root, "..", "yard-1.2-features.png");
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const server = await createServer({ root, logLevel: "error", server: { port: 5190, strictPort: true } });
await server.listen();
const browser = await chromium.launch({ executablePath: chrome });
try {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1120 }, deviceScaleFactor: 2 });
  await page.goto("http://localhost:5190/feature.html", { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.locator(".feature-image").screenshot({ path: out });
  console.log(`wrote ${out}`);
} finally {
  await browser.close();
  await server.close();
}
