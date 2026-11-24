/**
 * Temporary maintenance mode. Every page answers 503 with a short notice; files the app and search
 * engines fetch (appcast.xml, robots.txt, sitemap.xml, verification files, images, scripts) and
 * /api keep working, so Sparkle updates and downloads are unaffected.
 *
 * To end maintenance, delete this file and redeploy.
 */
export const config = { matcher: "/:path*" };

const PASS_THROUGH = /^\/(api|assets|\.well-known)\//;
const HAS_EXTENSION = /\.[a-z0-9]+$/i;

export default function middleware(request: Request): Response {
  const { pathname } = new URL(request.url);
  const isPage = !PASS_THROUGH.test(pathname) && (!HAS_EXTENSION.test(pathname) || pathname.endsWith(".html"));
  // Same as next() from @vercel/functions: let the request continue to the static file.
  if (!isPage) return new Response(null, { headers: { "x-middleware-next": "1" } });

  return new Response(PAGE, {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "retry-after": "10800",
      "x-robots-tag": "noindex",
    },
  });
}

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Yard: Back Soon</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<style>
  :root { --bg: #f7f7f5; --surface: #fff; --text: #171716; --subtle: #686865; --line: rgba(0,0,0,.09); --accent: #f3a51f; color-scheme: light dark; }
  @media (prefers-color-scheme: dark) { :root { --bg: #0d0d0c; --surface: #151514; --text: #f5f4f0; --subtle: #aaa9a3; --line: rgba(255,255,255,.1); } }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px 16px; background: var(--bg); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif; -webkit-font-smoothing: antialiased; }
  main { width: 100%; max-width: 440px; text-align: center; }
  img { width: 64px; height: 64px; border-radius: 15px; box-shadow: 0 1px 2px rgba(0,0,0,.18); }
  h1 { margin: 22px 0 10px; font-size: 28px; font-weight: 650; letter-spacing: -.025em; }
  p { margin: 0 0 8px; color: var(--subtle); font-size: 15px; line-height: 1.55; }
  a { color: var(--text); text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 3px; }
  .note { margin-top: 26px; padding-top: 20px; border-top: 1px solid var(--line); font-size: 13px; }
</style>
</head>
<body>
<main>
  <img src="/logo.png" alt="Yard" width="64" height="64" />
  <h1>We’ll be right back</h1>
  <p>Yard’s website is down for scheduled maintenance. Please check back in a few hours.</p>
  <p class="note">Already have Yard? It keeps working as usual.<br />Questions? <a href="mailto:hello@maskedsyntax.com">hello@maskedsyntax.com</a></p>
</main>
</body>
</html>`;
