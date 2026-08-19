/** Mirrors the GitHub release notes. Add a new entry each time you tag. */
export interface Release {
  version: string;
  tag: string;
  date: string;
  summary: string;
  changes: string[];
}

export const releases: Release[] = [
  {
    version: "0.1.0-beta.3",
    tag: "v0.1.0-beta.3",
    date: "2026-08-19",
    summary: "Quieter motion and more polished tab handling.",
    changes: [
      "Added restrained micro-animations for tabs, panes, menus, dialogs, status indicators and toasts.",
      "Kept live terminal surfaces stationary and added complete reduced-motion behavior.",
      "Hidden the tab scrollbar, kept active tabs visible and added an always-available window drag grip.",
      "Made generated tab names monotonic so they continue above the highest existing Tab number.",
      "Simplified the plus button so it creates a blank terminal tab immediately.",
    ],
  },
  {
    version: "0.1.0-beta.2",
    tag: "v0.1.0-beta.2",
    date: "2026-08-19",
    summary: "Everyday terminal interaction.",
    changes: [
      "⌘+ and ⌘− adjust terminal font size, bounded between 8 and 32 px.",
      "⌘-click opens printed http and https URLs in the default browser.",
      "OSC 8 hyperlinks emitted by modern CLI tools are clickable too.",
      "Font-size shortcuts are kept out of the shell input stream.",
    ],
  },
  {
    version: "0.1.0-beta.1",
    tag: "v0.1.0-beta.1",
    date: "2026-08-19",
    summary: "One flat tab bar, and the first beta.",
    changes: [
      "Replaced the nested workspace hierarchy with a single iTerm-style project tab bar.",
      "Direct tab dragging, bidirectional reordering and double-click rename.",
      "Existing nested workspace data migrates into top-level tabs without losing panes.",
      "Clipboard image paste, smooth scrolling with reduced-motion support, and a steady block cursor.",
      "Shells start as login shells so Homebrew tools are on PATH when launched from Finder.",
    ],
  },
  {
    version: "0.1.0-alpha.1",
    tag: "v0.1.0-alpha.1",
    date: "2026-08-18",
    summary: "First public build.",
    changes: [
      "Persistent workspaces, tabs and split panes with ⌘D and ⌘⇧D.",
      "Real PTY sessions with truecolor and TUI-friendly input.",
      "Cursor Dark and Light chrome without remapping TUI palettes.",
      "Drag-and-drop panes and tabs, presets, settings and SQLite snapshots.",
    ],
  },
];
