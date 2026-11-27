/**
 * Master Disney Physics & Easing Constants for Remotion
 * Dreams Untold Motion Standard
 */

export const SPR = {
  // Snappy crisp pop (buttons, badges, icons, UI toggles)
  snappy: { damping: 12, stiffness: 180, mass: 0.6 },

  // Smooth natural reveal (cards, split-screens, tables)
  smooth: { damping: 18, stiffness: 120, mass: 0.8 },

  // Calm heavyweight drift (telemetry cards, cinematic windows)
  calm: { damping: 24, stiffness: 90, mass: 1.0 },

  // Heavy mechanical punch (spec numbers, hardware reveals)
  punch: { damping: 10, stiffness: 220, mass: 0.5 },

  // Subtle floating micro-drift
  gentle: { damping: 30, stiffness: 60, mass: 1.2 },
};

export const EASING = {
  appleEaseOut: [0.16, 1, 0.3, 1] as const,
  anticipate: [0.38, 0, 0.24, 1] as const,
  dramatic: [0.25, 0.1, 0.25, 1] as const,
};
