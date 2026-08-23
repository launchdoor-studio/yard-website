export const faq = [
  {
    q: "Why does macOS warn me when I open it?",
    a: "The beta is code-signed but not yet notarized by Apple, so Gatekeeper shows a warning on first launch. Right-click Yard in Applications and choose Open, then confirm. Notarization is the next thing on the list.",
  },
  {
    q: "Does it run on Intel Macs?",
    a: "Not yet. The current build is Apple silicon only. A universal build is planned.",
  },
  {
    q: "What about Linux and Windows?",
    a: "Linux Mint 21+ and Ubuntu 22.04+ are supported. Build a .deb with ./scripts/install-and-launch.sh, or run npm run tauri dev. App chords use Ctrl+Shift so Ctrl+C/D/W still belong to the shell. Windows is not supported.",
  },
  {
    q: "Is it free?",
    a: "Yes. Yard is free and the source is on GitHub under the MIT license.",
  },
  {
    q: "Does Yard collect anything about me?",
    a: "No. There is no telemetry, no analytics and no account. Your layout is stored in a local SQLite file on your own machine and never leaves it.",
  },
  {
    q: "Why not just use tmux, or iTerm splits?",
    a: "You can, and plenty of people do. Yard is narrower on purpose: it assumes you are running several long-lived coding agents at once and wants that setup to be one click and one window, with panes you can rearrange while they run.",
  },
  {
    q: "Which agents does it work with?",
    a: "Any command-line tool. Yard runs a real shell, so whatever works in your terminal works here, including opencode, claude, codex and gemini.",
  },
  {
    q: "It's a beta — how rough is it?",
    a: "Layouts, sessions and theming work day to day. Expect sharp edges, and expect the occasional release that needs fresh panes after upgrading.",
  },
] as const;
