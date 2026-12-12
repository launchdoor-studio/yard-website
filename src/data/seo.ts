// Search and AI-search metadata for every page: titles, descriptions, structured data, and the
// /llms.txt summary. scripts/prerender.mjs writes these into each page's static HTML at build time;
// lib/analytics.ts reuses the titles when the visitor moves between pages in the app.
import { faqs } from "./faq";
import { releases } from "./releases";
import { legalUpdated, purchase, release, site } from "./site";

export type PageMeta = {
  name: string;
  path: string;
  title: string;
  description: string;
  /** Kept out of search results and the sitemap. */
  noindex?: boolean;
  /** YYYY-MM-DD, for the sitemap. */
  lastmod?: string;
};

const isoDate = (text: string) => {
  const d = new Date(`${text} 12:00 UTC`);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
};
const latest = releases[0];

export const pages: PageMeta[] = [
  {
    name: "home",
    path: "/",
    title: "Yard: A Fast, Native Screenshot App for Mac",
    description: `Yard is a native screenshot app for macOS. Capture an area, window, or display, mark it up with arrows and text, and copy it. $${purchase.plans[0].price} once, no subscription.`,
    lastmod: latest?.iso,
  },
  {
    name: "changelog",
    path: "/changelog",
    title: "Yard: What's New",
    description: `Release notes for every version of Yard, the native screenshot app for Mac. The latest is version ${release.version}.`,
    lastmod: latest?.iso,
  },
  {
    name: "support",
    path: "/support",
    title: "Yard: Support",
    description: "Set up Yard on your Mac: allow Screen Recording, use the ⇧⌘4, ⇧⌘5, and ⇧⌘3 shortcuts, and fix common problems.",
  },
  {
    name: "privacy",
    path: "/privacy",
    title: "Yard: Privacy Policy",
    description: "How Yard and tryyard.app handle your data. Screenshots stay on your Mac and are never uploaded.",
    lastmod: isoDate(legalUpdated),
  },
  {
    name: "terms",
    path: "/terms",
    title: "Yard: Terms",
    description: "The terms for buying and using Yard, the screenshot app for Mac.",
    lastmod: isoDate(legalUpdated),
  },
  {
    name: "refunds",
    path: "/refunds",
    title: "Yard: Refund Policy",
    description: `Every Yard purchase comes with a ${purchase.refundDays}-day money-back guarantee. Here's how to ask for a refund.`,
    lastmod: isoDate(legalUpdated),
  },
  {
    name: "upgrades",
    path: "/upgrades",
    title: "Yard: Updates & Upgrades",
    description: `Every update to the version of Yard you bought is free. Bought within ${purchase.freeUpgradeMonths} months before a new major version? It's free too; otherwise upgrade for ${purchase.upgradeDiscount}% off.`,
    lastmod: isoDate(legalUpdated),
  },
  {
    name: "thanks",
    path: "/thanks",
    title: "Yard: Thanks",
    description: "Thanks for buying Yard. Your license key is on its way by email.",
    noindex: true,
  },
  {
    // Written as 404.html; Vercel serves it for any unknown URL.
    name: "notfound",
    path: "/404",
    title: "Yard: Page Not Found",
    description: "This page isn't here. Yard is a native screenshot app for Mac.",
    noindex: true,
  },
];

export const pageByName = (name: unknown) => pages.find((page) => page.name === name);

const url = (path: string) => new URL(path, site.url).href;

/** What Yard does, in plain statements. Only shipped features (see marketing/CLAIMS.md). */
export const featureList = [
  "Capture an area, a window, the display under the pointer, or every display in one image",
  "Default shortcuts ⇧⌘4 (area), ⇧⌘5 (window), and ⇧⌘3 (display); all can be changed",
  "Floating preview card in a corner of the screen: copy, save, drag into another app, edit, or delete",
  "Several captures stack as separate cards, up to five; swipe a card away with two fingers",
  "Recent Captures (⌥⇧⌘H): browse the last day's captures as large previews and bring any of them back, or restore the last one from the menu bar",
  "Copy text: ⇧⌘2 copies the text in any area of the screen to the clipboard, keeping line breaks, paragraphs, table columns, and code indentation; also a Copy Text button on the preview card and in the editor. Recognition runs on the Mac with Apple's Vision framework",
  "Editor with crop, arrows, lines, boxes, ellipses, a pen, a highlighter, numbered steps, and text",
  "Secure redaction: solid covers that replace the pixels underneath in the exported image, so the original content is not in the file",
  "Blur and pixelate for obscuring parts of a capture (they obscure rather than erase; redaction is the secure option)",
  "Backgrounds behind a capture: a plain color, a gradient, the desktop wallpaper, or a picked image (optionally blurred), with padding, rounded corners, a shadow, and 16:9, 1:1, 4:5, or 9:16 sizes that add space but never crop",
  "Remembers the last background and can apply it to quick copies and saves without opening the editor",
  "Window captures keep their rounded corners, with or without the macOS shadow",
  "Capture with a timer: 3, 5, or 10 seconds after picking an area, window, or display",
  "Capture the previous area again with one shortcut or menu item",
  "Per-shortcut action: open the preview, copy to the clipboard, or save automatically",
  "PNG or JPEG at full Retina resolution",
  "No account, no cloud uploads, works offline",
];

/** JSON-LD for a page, or null. */
export function structuredData(page: PageMeta): object | null {
  const org = { "@type": "Organization", "@id": `${site.url}/#org`, name: site.studio.name, url: site.studio.url, email: site.contactEmail };
  if (page.name === "home") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        org,
        { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: url("/"), publisher: { "@id": `${site.url}/#org` } },
        {
          "@type": "SoftwareApplication",
          "@id": `${site.url}/#app`,
          name: site.name,
          description: site.description,
          url: url("/"),
          image: url("/og.png"),
          applicationCategory: "UtilitiesApplication",
          applicationSubCategory: "Screenshot tool",
          operatingSystem: "macOS 14 or later",
          processorRequirements: "Apple silicon or Intel",
          softwareVersion: release.version,
          downloadUrl: release.downloadUrl,
          releaseNotes: url("/changelog"),
          ...(latest?.iso ? { datePublished: releases[releases.length - 1]?.iso, dateModified: latest.iso } : {}),
          featureList,
          publisher: { "@id": `${site.url}/#org` },
          offers: purchase.plans.map((plan) => ({
            "@type": "Offer",
            name: `Yard ${plan.name}`,
            description: `One-time purchase for up to ${plan.macs} Macs. ${plan.audience}`,
            price: plan.price,
            priceCurrency: purchase.currency,
            url: url("/#pricing"),
            availability: "https://schema.org/InStock",
          })),
        },
        {
          "@type": "FAQPage",
          "@id": `${site.url}/#faq`,
          mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
        },
      ],
    };
  }
  if (page.noindex) return null;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.title,
    description: page.description,
    url: url(page.path),
    isPartOf: { "@type": "WebSite", name: site.name, url: url("/") },
    about: { "@type": "SoftwareApplication", name: site.name, operatingSystem: "macOS", url: url("/") },
  };
}

const strip = (html: string) => html.replace(/<li>\s*/g, "- ").replace(/<[^>]+>/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{2,}/g, "\n").trim();

/** /llms.txt: a plain summary that AI assistants and answer engines can read without running JS. */
export function llmsTxt(): string {
  const [personal, team] = purchase.plans;
  return `# ${site.name}

> ${site.name} is a native screenshot app for macOS (macOS 14 or later, Apple silicon and Intel), made by ${site.studio.name}. Press a shortcut, capture an area, a window, or a display, and the capture appears as a small card in the corner of the screen, ready to copy, save, drag into another app, or mark up. It is a one-time purchase with no subscription, no account, and no cloud uploads.

## Key facts

- Website: ${site.url}
- Platform: ${release.requirements}
- Current version: ${release.version}${latest?.date ? ` (released ${latest.date})` : ""}
- Download: ${release.downloadUrl} (free download; every feature works for ${purchase.trialDays} days, then capturing needs a license key)
- Price: ${personal.name} $${personal.price} one-time for up to ${personal.macs} Macs; ${team.name} $${team.price} one-time for up to ${team.macs} Macs. All 1.x updates are free. A new major version is free if bought within ${purchase.freeUpgradeMonths} months before its release; otherwise ${purchase.upgradeDiscount}% off (${url("/upgrades")}).
- Refunds: ${purchase.refundDays}-day money-back guarantee
- Privacy: screenshots stay on your Mac; no account, no analytics in the app, works offline
- Contact: ${site.contactEmail}

## Features

${featureList.map((item) => `- ${item}`).join("\n")}

## Good fit for

- Developers and designers filing bug reports: capture the broken UI, add an arrow or box, paste it into an issue or chat
- Anyone who takes several screenshots in a row and wants them to wait in a stack instead of piling up on the Desktop
- People who want a one-time purchase instead of a subscription

## Not available yet

Cloud share links are not in ${site.name} today. Recent Captures covers the last day only; there is no longer-term screenshot history.

## FAQ

${faqs.map((item) => `### ${item.q}\n${item.a}`).join("\n\n")}

## Release notes

${releases.map((r) => `### ${r.version}${r.date ? ` (${r.date})` : ""}\n${strip(r.summary)}\n${strip(r.notesHtml)}`).join("\n\n")}

## Pages

- [Home](${url("/")}): features, pricing, and FAQ
- [What's new](${url("/changelog")}): release notes for every version
- [Support](${url("/support")}): setup and troubleshooting
- [Privacy Policy](${url("/privacy")})
- [Terms](${url("/terms")})
- [Refund Policy](${url("/refunds")})
- [Updates & Upgrades](${url("/upgrades")}): what a license includes and how major-version upgrades work
`;
}
