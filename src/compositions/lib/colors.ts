// src/compositions/lib/colors.ts
export const colors = {
  // Canvas
  canvas: { DEFAULT: "#000000", elevated: "#1D1D1F" },
  // Text
  text: { primary: "#FFFFFF", secondary: "#86868B", tertiary: "#6E6E73", disabled: "#424245" },
  // Accents (System)
  accent: { blue: "#007AFF", green: "#30D158", orange: "#FF9F0A", red: "#FF453A", purple: "#BF5AF2", pink: "#FF2D55" },
  // Glass
  glass: {
    light: "rgba(255,255,255,0.08)",
    medium: "rgba(255,255,255,0.12)",
    dark: "rgba(0,0,0,0.4)",
    border: "rgba(255,255,255,0.1)",
  },
  // Confidence
  confidence: { HIGH: "#30D158", MEDIUM: "#FF9F0A", LOW: "#FF453A" },
} as const;
