export const VOX = {
  // MUTED EDITORIAL PALETTE
  colors: {
    // Backgrounds
    cream: '#F5F1E8',           // Signature Vox cream
    paper: '#FAFAF7',           // Off-white paper
    dark: '#1A1A1A',            // Not pure black
    charcoal: '#2C2C2C',
    
    // Text
    text: '#1A1A1A',
    textLight: '#666666',
    textOnDark: '#F5F1E8',
    
    // ACCENTS (Vox uses these sparingly)
    yellow: '#FFD814',          // Signature Vox yellow
    red: '#E5091A',             // Alert red
    blue: '#0074D9',            // Data blue
    green: '#2ECC40',           // Growth green
    orange: '#FF851B',          // Warning
    
    // Highlight styles
    highlight: '#FFF176',       // Marker yellow
    annotation: '#E5091A',      // Handwritten red
  },
  
  // TYPOGRAPHY (Google Fonts alternatives for Vox look)
  fonts: {
    display: '"Barlow", "Helvetica Neue", Arial, sans-serif',
    body: '"Barlow", "Helvetica Neue", Arial, sans-serif',
    serif: '"Lora", "Georgia", serif',
    handwritten: '"Caveat", "Kalam", cursive',
    mono: '"IBM Plex Mono", "Courier New", monospace',
  },
  
  // TIGHT TRACKING (Vox signature)
  tracking: {
    tight: '-0.02em',
    normal: '0',
    wide: '0.05em',
    label: '0.15em',            // For UPPERCASE labels
  },
  
  // EDITORIAL SCALE
  sizes: {
    label: 18,                  // TINY UPPERCASE
    body: 28,
    subhead: 42,
    headline: 72,
    display: 120,
    hero: 180,
  },
  
  // GRID SYSTEM (like a magazine)
  grid: {
    columns: 12,
    gutter: 24,
    margin: 60,
  },
  
  // SUBTLE MOTION (no bounce)
  easing: {
    smooth: [0.4, 0, 0.2, 1],       // Material standard
    editorial: [0.16, 1, 0.3, 1],   // Slow luxurious
    quick: [0.4, 0, 1, 1],          // Fast in
  },
} as const;
