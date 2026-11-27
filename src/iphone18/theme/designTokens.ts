export const theme = {
  colors: {
    bg: '#0A0A0B',           // True Black
    card: '#141416',         // Dark Card
    border: '#27272A',       // Zinc 800
    primary: '#00FFA3',      // Terminal Green (Apple "Matrix" Vibe) - High Contrast
    secondary: '#FF6B00',    // Warning Orange (Thermals/Risk)
    accent: '#00D4FF',       // Cyan (Tech/Modem/5G)
    text: '#FAFAFA',         // White
    textDim: '#A1A1AA',      // Zinc 400
    glass: 'rgba(255,255,255,0.04)',
    glassBorder: 'rgba(255,255,255,0.08)',
  },
  fonts: {
    mono: '"JetBrains Mono", "SF Mono", monospace', // Data/Code feel
    display: '"Space Grotesk", "SF Pro", sans-serif', // Headlines
    ui: '"SF Pro Rounded", system-ui',              // Body
  },
  motion: {
    fast: 150,    // ms
    base: 300,
    slow: 600,
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)', // Material "Emphasized"
  },
  safeArea: { top: 120, bottom: 180, sides: 60 }, // Shorts Safe Zones
};
