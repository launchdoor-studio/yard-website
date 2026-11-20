/**
 * Runs after `vite build` and the SSR build of src/entry-server.ts. For every page in
 * src/data/seo.ts it writes static HTML with the rendered page, its own title, description,
 * canonical link, social tags and JSON-LD, then writes sitemap.xml, robots.txt and llms.txt.
 * Crawlers that don't run JavaScript (most AI crawlers) then see the full content.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssrDir = resolve(root, "dist-ssr");
const { render, pages, structuredData, llmsTxt, site } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);

const template = await readFile(resolve(dist, "index.html"), "utf8");
if (!template.includes("<!--seo-head-->") || !template.includes('<div id="app"></div>')) {
  throw new Error("dist/index.html is missing the <!--seo-head--> marker or the empty #app div.");
}

const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (path) => new URL(path, site.url).href;

function head(page) {
  const url = abs(page.path);
  const tags = [
    `<meta name="description" content="${esc(page.description)}" />`,
    page.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${abs("/og.png")}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Yard, a native screenshot app for Mac" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${abs("/og.png")}" />`,
    `<link rel="alternate" type="text/plain" title="${esc(site.name)} summary for AI assistants" href="${abs("/llms.txt")}" />`,
  ];
  const data = structuredData(page);
  // "<" is escaped so no string in the data can close the script tag.
  if (data) tags.push(`<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`);
  return tags.map((tag) => `    ${tag}`).join("\n").trimStart();
}

for (const page of pages) {
  const appHtml = await render(page.path);
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
    .replace("<!--seo-head-->", head(page))
    .replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`);
  // With cleanUrls in vercel.json, /changelog is served from changelog.html.
  const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
  await writeFile(resolve(dist, file), html);
  console.log(`prerendered ${page.path} → dist/${file} (${(html.length / 1024).toFixed(1)} kB)`);
}

const indexed = pages.filter((page) => !page.noindex);
await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map((page) => `  <url><loc>${abs(page.path)}</loc>${page.lastmod ? `<lastmod>${page.lastmod}</lastmod>` : ""}</url>`).join("\n")}
</urlset>
`,
);

// Every crawler is welcome, AI ones included: being quoted by AI search is the point.
// /thanks isn't blocked here: it carries noindex, which crawlers only see if they may fetch it.
await writeFile(
  resolve(dist, "robots.txt"),
  `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${abs("/sitemap.xml")}
`,
);

await writeFile(resolve(dist, "llms.txt"), llmsTxt());

// RFC 9116: where to report security issues. Expires a year after each deploy.
const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().replace(/\.\d+Z$/, "Z");
await mkdir(resolve(dist, ".well-known"), { recursive: true });
await writeFile(
  resolve(dist, ".well-known/security.txt"),
  `Contact: mailto:${site.contactEmail}
Expires: ${expires}
Preferred-Languages: en
Canonical: ${abs("/.well-known/security.txt")}
Policy: ${abs("/privacy")}
`,
);
await rm(ssrDir, { recursive: true, force: true });
console.log(`wrote sitemap.xml (${indexed.length} URLs), robots.txt, llms.txt, .well-known/security.txt`);
