/**
 * Every claim here is verified against the shipping 0.1.0-beta.3 build.
 * Do not add a feature to this list before it exists in the app.
 */
export interface Feature {
  title: string;
  body: string;
}

export const features: Feature[] = [
  {
    title: "A tab per project",
    body: "Persistent, iTerm-style project tabs across the top. Drag to reorder, double-click to rename, and pick the folder each tab opens in.",
  },
  {
    title: "Splits that fit the work",
    body: "Side by side, stacked, an equal-cell grid, or a custom split tree you nest and resize as deep as you need.",
  },
  {
    title: "Move panes without killing them",
    body: "Drag panes between splits and tabs while they run. The PTY never restarts, so a working agent keeps working.",
  },
  {
    title: "A real terminal underneath",
    body: "Genuine PTY sessions with truecolor and a WebGL renderer. Vim, Helix, btop, tmux and SSH behave exactly as they do in your usual terminal.",
  },
  {
    title: "Paste screenshots into agents",
    body: "⌘⇧V on macOS, or Ctrl+Shift+I on Linux, writes the clipboard image to a temp file and pastes the path — the way coding agents want images handed to them.",
  },
  {
    title: "Clickable output",
    body: "⌘-click on macOS, or Ctrl-click on Linux, any printed http or https URL, including OSC 8 hyperlinks from modern CLI tools, to open it in your default browser.",
  },
  {
    title: "Fifteen themes",
    body: "Cursor Dark and Light out of the box, plus Yard Amber, Gruvbox, Nord, Catppuccin, Rosé Pine, One and VS Code Modern — or follow the system appearance.",
  },
  {
    title: "Tuned to the pixel",
    body: "SF Mono on macOS, Ubuntu Mono or DejaVu Sans Mono on Linux, or any installed monospace, with separate UI and buffer sizes, line height, density, cursor style and scrollback.",
  },
  {
    title: "Your layout comes back",
    body: "Tabs, splits and settings are snapshotted to a local SQLite file with revision checks and a fallback if the snapshot is ever damaged.",
  },
  {
    title: "Nothing phones home",
    body: "No telemetry, no accounts, no remote scripts. A strict content security policy, and neither shell nor filesystem plugins are exposed to the UI.",
  },
];
