// src/components/review/DocumentaryTexture.tsx
// Shared design tokens + texture overlays for all review components.
// Goal: editorial/broadcast aesthetic — NOT neon AI-art gradients.
// Reference: National Geographic infographics, BBC World Service, Life Magazine 1970s.
import React from 'react';

// Aged paper + film grain overlay — kills the "flat digital UI" look
export const DocumentaryTexture: React.FC<{ intensity?: number }> = ({ intensity = 0.1 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 999,
      opacity: intensity,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      backgroundSize: '256px 256px',
      mixBlendMode: 'overlay',
    }}
  />
);

// Subtle vignette that reads as "lens", not "CSS radial-gradient"
export const LensVignette: React.FC<{ intensity?: number }> = ({ intensity = 0.35 }) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      zIndex: 998,
      background: `radial-gradient(120% 90% at 50% 45%, transparent 45%, rgba(0,0,0,${intensity}) 100%)`,
    }}
  />
);

// Typography — serif editorial + broadcast mono, never rounded sans
export const EDITORIAL_SERIF = '"Playfair Display", "Cormorant Garamond", "Times New Roman", Georgia, serif';
export const MONO = '"IBM Plex Mono", "Courier New", monospace';

// Palette: ink / paper / gold — NOT neon teal/red
export const DOC_PALETTE = {
  paper:        '#ece5d1',  // aged cream text
  paperDim:     '#c9c0a6',  // secondary text
  ink:          '#141318',  // near-black ink
  panelBg:      'rgba(13,12,16,0.90)',
  panelBorder:  'rgba(201,192,166,0.28)',
  gold:         '#c8a24d',
  goldDim:      '#8f7638',
  crimson:      '#8f2e2e',
  crimsonBright:'#b5453a',
  tealInk:      '#2d6b68',
  tealBright:   '#4f948f',
};
