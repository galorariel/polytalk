const palette = {
  // ── Surfaces ──
  background: "#21041e",       // Main screen background
  surface: "#450c3f",          // Cards, modals
  surfaceVariant: "#ad189e",   // Slightly raised surfaces

  // ── Brand accents ──
  primary: "#7da8fe",          // Buttons, Opinion A pins, gauge mid (purple)
  secondary: "#fd8893",        // Highlights, Opinion B pins, gauge start (teal)
  accent: "#450c3f",           // Deep purple — gauge end, heatmap tip

  // ── Heatmap gradient (low → high density) ──
  heatmap: ["#00d034", "#18be13", "#21c753", "#ff5cc1", "#d00080"],

  // ── Bias screen ──
  biasScore: "#BB86FC",        // The percentage number on the bias screen

  // ── Neutrals ──
  white: "#FFFFFF",
  textMuted: "#999999",        // Subtle labels
  overlay: "rgba(0,0,0,0.5)",
  overlayLight: "rgba(0,0,0,0.4)",
  textShadow: "rgba(0,0,0,0.6)",
};

export default palette;
