// src/components/CinematicGrade.tsx
import React from 'react';
import { AbsoluteFill } from 'remotion';

export const CinematicGrade: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(70% 70% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)',
          mixBlendMode: 'multiply',
        }}
      />
      {/* Letterbox bars */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: 68,
          top: 0,
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          height: 68,
          bottom: 0,
          background:
            'linear-gradient(0deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 100%)',
        }}
      />
      {/* Subtle film grain */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'140\' height=\'140\'><filter id=\'n\' x=\'0\' y=\'0\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'0.6\' numOctaves=\'2\' stitchTiles=\'stitch\'/></filter><rect width=\'100%\' height=\'100%\' filter=\'url(%23n)\' opacity=\'0.055\'/></svg>")',
          backgroundSize: '140px 140px',
          opacity: 0.5,
          mixBlendMode: 'overlay' as const,
        }}
      />
    </AbsoluteFill>
  );
};
