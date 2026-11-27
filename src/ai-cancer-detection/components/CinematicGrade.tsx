import React from 'react';
import { AbsoluteFill } from 'remotion';

// ═══════════════════════════════════════════════════════════════════════════
// CINEMATIC GRADE — Applied ONCE globally above all sections
// Gives 55 different source clips a unified "shot by same crew" look.
// Based on "science thriller" grade: cool shadows, neutral highlights,
// subtle vignette, letterbox bars, film grain.
// ═══════════════════════════════════════════════════════════════════════════

export const CinematicGrade: React.FC = () => (
  <>
    {/* 1. COLOR GRADE — cool blue-grey shadows, pulls saturation slightly */}
    <AbsoluteFill
      style={{
        mixBlendMode: 'overlay',
        background:
          'linear-gradient(180deg, rgba(15,28,48,0.30) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 65%, rgba(10,18,32,0.40) 100%)',
        pointerEvents: 'none',
        zIndex: 90,
      }}
    />

    {/* 2. TEAL COLOR CAST — subtle blue-teal tint in midtones (science doc look) */}
    <AbsoluteFill
      style={{
        mixBlendMode: 'color',
        background: 'rgba(12, 28, 48, 0.14)',
        pointerEvents: 'none',
        zIndex: 91,
      }}
    />

    {/* 3. VIGNETTE — pulls eye to center, soft fade to black at edges */}
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 90% 85% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.60) 100%)',
        pointerEvents: 'none',
        zIndex: 92,
      }}
    />

    {/* 4. LETTERBOX — cinematic 2.39:1 feel inside the 16:9 frame */}
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 93 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 68,
          background: '#000000',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 68,
          background: '#000000',
        }}
      />
    </AbsoluteFill>

    {/* 5. FILM GRAIN — kills flat digital look, adds texture */}
    <AbsoluteFill
      style={{
        opacity: 0.055,
        mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' opacity='1'/%3E%3C/svg%3E")`,
        pointerEvents: 'none',
        zIndex: 94,
      }}
    />
  </>
);
