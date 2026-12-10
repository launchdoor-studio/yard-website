# Yard website

The website for [Yard](https://tryyard.app), by Launchdoor Studio. Vue + Vite, prerendered, deployed on Vercel.

```sh
npm ci
npm run dev    # local dev server
npm run build  # generate assets, type-check, build and prerender to dist/
```

`public/appcast.xml` is Yard's Sparkle update feed. The release script in the Yard app repo (`scripts/release-macos.sh`) regenerates it here; commit and push it with `release.available` in `src/data/site.ts` so the download and the update go live together.

`logo.png` is a copy of the app icon from the Yard repo; the asset script derives every favicon and the OG image from it.
