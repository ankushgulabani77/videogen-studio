import React from 'react';

interface TactilePaperTextureProps {
  opacity?: number;
  mode?: 'multiply' | 'overlay' | 'soft-light';
  tint?: string;
  withVignette?: boolean;
}

/**
 * Procedural SVG Paper Grain & Analog Texture Overlay
 * Zero heavy video loops or large external assets.
 * Renders instantly via native browser SVG fractal noise.
 */
export const TactilePaperTexture: React.FC<TactilePaperTextureProps> = ({
  opacity = 0.08,
  mode = 'multiply',
  tint = '#FAF7F0',
  withVignette = true,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 999,
        overflow: 'hidden',
      }}
    >
      {/* SVG Procedural Fractal Noise Filter */}
      <svg
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          opacity,
          mixBlendMode: mode,
        }}
      >
        <filter id="tactile-paper-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="4"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="matrix"
            values="
              0 0 0 0 0.1
              0 0 0 0 0.12
              0 0 0 0 0.16
              0 0 0 1 0"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#tactile-paper-grain)" />
      </svg>

      {/* Subtle Analog Paper Fiber Tint */}
      {tint && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: tint,
            opacity: 0.03,
            mixBlendMode: 'overlay',
          }}
        />
      )}

      {/* Subtle Archival Vignette */}
      {withVignette && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(10,19,31,0.45) 100%)',
            mixBlendMode: 'multiply',
          }}
        />
      )}
    </div>
  );
};
