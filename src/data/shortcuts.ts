/** Verbatim from the app's key handling in src/App.tsx and README.md. */
export const shortcuts = [
  { keys: ["⌘", "T"], label: "New tab" },
  { keys: ["⌘", "D"], label: "Split the active pane side by side" },
  { keys: ["⌘", "⇧", "D"], label: "Split the active pane stacked" },
  { keys: ["⌘", "W"], label: "Close the active pane" },
  { keys: ["⌘", "⇧", "V"], label: "Save the clipboard image and paste its path" },
  { keys: ["⌘", "+"], label: "Increase terminal font size" },
  { keys: ["⌘", "−"], label: "Decrease terminal font size" },
  { keys: ["⌘", "Click"], label: "Open a terminal link in your browser" },
  { keys: ["⇧", "Return"], label: "Send a multiline line feed" },
] as const;
