/** Verbatim from the app's key handling in src/hotkeys.ts and README.md. */
export type ShortcutPlatform = "macos" | "linux";

export interface Shortcut {
  keys: readonly string[];
  label: string;
}

export const shortcutsByPlatform: Record<ShortcutPlatform, readonly Shortcut[]> = {
  macos: [
    { keys: ["⌘", "T"], label: "New tab" },
    { keys: ["⌘", "D"], label: "Split the active pane side by side" },
    { keys: ["⌘", "⇧", "D"], label: "Split the active pane stacked" },
    { keys: ["⌘", "W"], label: "Close the active pane" },
    { keys: ["⌘", "⇧", "V"], label: "Save the clipboard image and paste its path" },
    { keys: ["⌘", "+"], label: "Increase terminal font size" },
    { keys: ["⌘", "−"], label: "Decrease terminal font size" },
    { keys: ["⌘", "Click"], label: "Open a terminal link in your browser" },
    { keys: ["⇧", "Return"], label: "Send a multiline line feed" },
  ],
  linux: [
    { keys: ["Ctrl", "⇧", "T"], label: "New tab" },
    { keys: ["Ctrl", "⇧", "D"], label: "Split the active pane side by side" },
    { keys: ["Ctrl", "⇧", "H"], label: "Split the active pane stacked" },
    { keys: ["Ctrl", "⇧", "W"], label: "Close the active pane" },
    { keys: ["Ctrl", "⇧", "V"], label: "Paste text or a clipboard image path" },
    { keys: ["Ctrl", "⇧", "I"], label: "Save the clipboard image and paste its path" },
    { keys: ["Ctrl", "⇧", "C"], label: "Copy the terminal selection" },
    { keys: ["Ctrl", "+"], label: "Increase terminal font size" },
    { keys: ["Ctrl", "−"], label: "Decrease terminal font size" },
    { keys: ["Ctrl", "Click"], label: "Open a terminal link in your browser" },
    { keys: ["⇧", "Return"], label: "Send a multiline line feed" },
  ],
};

/** @deprecated Use shortcutsByPlatform. Kept for older imports. */
export const shortcuts = shortcutsByPlatform.macos;
