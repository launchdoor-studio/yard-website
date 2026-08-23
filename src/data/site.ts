/**
 * Single source of truth for brand strings and release facts.
 * Bump `release` here when a new Yard version ships; every download button,
 * checksum line and changelog entry reads from this file.
 */
export const site = {
  name: "Yard",
  tagline: "Run your whole agent fleet in one window.",
  description:
    "Yard is a macOS and Linux terminal built for parallel coding agents — a tab per project, a split pane per agent, and sessions that survive a restart.",
  // TODO: replace once the domain is purchased.
  url: "https://yardterm.app",
  github: "https://github.com/maskedsyntax/yard",
  issues: "https://github.com/maskedsyntax/yard/issues",
  releases: "https://github.com/maskedsyntax/yard/releases",
  studio: { name: "maskedsyntax", url: "https://maskedsyntax.com" },
} as const;

export const release = {
  version: "0.1.0-beta.3",
  tag: "v0.1.0-beta.3",
  file: "Yard_0.1.0-beta.3_aarch64.dmg",
  url: "https://github.com/maskedsyntax/yard/releases/download/v0.1.0-beta.3/Yard_0.1.0-beta.3_aarch64.dmg",
  size: "7.7 MB",
  sha256: "f0e53f93fd971b9439b5ce33e887737edc94ea99a3efe7f539c2b8df63299a24",
  requirements: "Apple silicon · macOS 11 or later",
  notarized: false,
} as const;

export const linuxRelease = {
  version: "0.1.0-beta.3",
  tag: "v0.1.0-beta.3",
  file: "Yard_0.1.0-beta.3_amd64.deb",
  url: "https://github.com/maskedsyntax/yard/releases",
  size: "build from source",
  sha256: "—",
  requirements: "x86_64 · Linux Mint 21+ / Ubuntu 22.04+ · webkit2gtk 4.1",
  packaged: false,
} as const;
