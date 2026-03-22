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

  // ── XP system ──
  xpGold: "#FFD700",           // XP amount text & Double Points powerup
  streakFlame: "#ff7eb3",      // Day-streak counter

  // ── Powerups ──
  powerupDouble: "#FFD700",    // Double Points banner
  powerupFrenzy: "#c97dfe",    // Frenzy Mode banner
  powerupLucky: "#5de8c1",     // Lucky Charm banner

  // ── Chest crystal ──
  crystalOuter: "#3a0a35",     // Outermost crystal facet
  crystalMid: "#ad189e",       // Middle facet
  crystalInner: "#7da8fe",     // Inner glow facet
  crystalGlowFrom: "#7da8fe",  // Radial glow start
  crystalGlowTo: "#ad189e",    // Radial glow end

  // ── Confetti & toasts ──
  confetti: ["#7da8fe", "#fd8893", "#FFD700", "#ad189e", "#5de8c1"],
  spreeToast: "rgba(173, 24, 158, 0.85)", // Magenta toast bg

  // ── Neutrals ──
  white: "#FFFFFF",
  textMuted: "#999999",        // Subtle labels
  overlay: "rgba(0,0,0,0.5)",
  overlayLight: "rgba(0,0,0,0.4)",
  textShadow: "rgba(0,0,0,0.6)",
};

export default palette;
