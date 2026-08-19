/**
 * Swatch colors copied verbatim from the app's theme definitions in
 * src/theme/themes/*.ts. Cursor Dark is the app default. Keep in sync by hand;
 * the site deliberately does not import across the app/site boundary.
 */
export interface ThemeSwatch {
  id: string;
  name: string;
  appearance: "light" | "dark";
  bg: string;
  text: string;
  accent: string;
  amber: string;
  secondary: string;
}

export const themes: ThemeSwatch[] = [
  { id: "cursor-dark", name: "Cursor Dark", appearance: "dark", bg: "#141414", text: "#f0f0f0", accent: "#88c0d0", amber: "#f1b467", secondary: "#87a6c4" },
  { id: "cursor-light", name: "Cursor Light", appearance: "light", bg: "#f3f3f3", text: "#141414", accent: "#2778c1", amber: "#a46700", secondary: "#005293" },
  { id: "yard-amber", name: "Yard Amber", appearance: "dark", bg: "#0a0a0a", text: "#eeeeee", accent: "#fab283", amber: "#f5a742", secondary: "#5c9cf5" },
  { id: "gruvbox-dark", name: "Gruvbox Dark", appearance: "dark", bg: "#1d2021", text: "#ebdbb2", accent: "#fe8019", amber: "#fabd2f", secondary: "#83a598" },
  { id: "gruvbox-light", name: "Gruvbox Light", appearance: "light", bg: "#f9f5d7", text: "#3c3836", accent: "#af3a03", amber: "#b57614", secondary: "#076678" },
  { id: "nord", name: "Nord", appearance: "dark", bg: "#2e3440", text: "#eceff4", accent: "#88c0d0", amber: "#ebcb8b", secondary: "#81a1c1" },
  { id: "nord-light", name: "Nord Light", appearance: "light", bg: "#eceff4", text: "#2e3440", accent: "#5e81ac", amber: "#97701a", secondary: "#4c7899" },
  { id: "catppuccin-mocha", name: "Catppuccin Mocha", appearance: "dark", bg: "#1e1e2e", text: "#cdd6f4", accent: "#cba6f7", amber: "#f9e2af", secondary: "#89b4fa" },
  { id: "catppuccin-latte", name: "Catppuccin Latte", appearance: "light", bg: "#eff1f5", text: "#4c4f69", accent: "#8839ef", amber: "#df8e1d", secondary: "#1e66f5" },
  { id: "rose-pine", name: "Rosé Pine", appearance: "dark", bg: "#191724", text: "#e0def4", accent: "#c4a7e7", amber: "#f6c177", secondary: "#9ccfd8" },
  { id: "rose-pine-dawn", name: "Rosé Pine Dawn", appearance: "light", bg: "#faf4ed", text: "#575279", accent: "#907aa9", amber: "#ea9d34", secondary: "#286983" },
  { id: "one-dark", name: "One Dark", appearance: "dark", bg: "#282c34", text: "#abb2bf", accent: "#61afef", amber: "#e5c07b", secondary: "#c678dd" },
  { id: "one-light", name: "One Light", appearance: "light", bg: "#fafafa", text: "#383a42", accent: "#4078f2", amber: "#c18401", secondary: "#a626a4" },
  { id: "vscode-modern-dark", name: "VS Code Modern Dark", appearance: "dark", bg: "#1f1f1f", text: "#cccccc", accent: "#0078d4", amber: "#cca700", secondary: "#3b8eea" },
  { id: "vscode-modern-light", name: "VS Code Modern Light", appearance: "light", bg: "#ffffff", text: "#3b3b3b", accent: "#005fb8", amber: "#855f00", secondary: "#0451a5" },
];
