// Release notes for the /changelog page, read from the Sparkle update feed at build time.
// scripts/release-macos.sh rewrites site/public/appcast.xml on every release, embedding
// macos/ReleaseNotes/<version>.html, so this page is always in step with what the app shows
// in its own update window. Nothing here needs editing for a new release.
import appcast from "../../public/appcast.xml?raw";

export type Release = { version: string; date: string; iso: string; summary: string; notesHtml: string };

const months: Record<string, string> = {
  Jan: "January", Feb: "February", Mar: "March", Apr: "April", May: "May", Jun: "June",
  Jul: "July", Aug: "August", Sep: "September", Oct: "October", Nov: "November", Dec: "December",
};

const tag = (item: string, name: string) => item.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1].trim() ?? "";

function parse(xml: string): Release[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => {
    // pubDate is RFC 822, e.g. "Sun, 08 Nov 2026 20:25:15 +0530". Use the day as written, so the
    // date matches the release's own time zone rather than the visitor's.
    const [, day = "", mon = "", year = ""] = tag(item, "pubDate").match(/(\d{1,2}) (\w{3}) (\d{4})/) ?? [];
    let html = tag(item, "description").replace(/^<!\[CDATA\[|\]\]>$/g, "").trim();
    // The page shows its own heading, so drop the notes' "Yard x.y.z" heading and lift the
    // first paragraph out as the summary line.
    html = html.replace(/^<h2>[\s\S]*?<\/h2>\s*/, "");
    const summary = html.match(/^<p>([\s\S]*?)<\/p>/)?.[1] ?? "";
    if (summary) html = html.replace(/^<p>[\s\S]*?<\/p>\s*/, "");
    const monthIndex = Object.keys(months).indexOf(mon) + 1;
    return {
      version: tag(item, "sparkle:shortVersionString") || tag(item, "title"),
      date: day ? `${months[mon]} ${Number(day)}, ${year}` : "",
      iso: day ? `${year}-${String(monthIndex).padStart(2, "0")}-${day.padStart(2, "0")}` : "",
      summary,
      notesHtml: html,
    };
  });
}

/** Newest first, as the feed lists them. */
export const releases = parse(appcast);
