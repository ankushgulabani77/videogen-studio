import React from 'react';
import { useCurrentFrame, AbsoluteFill, useVideoConfig } from 'remotion';

/**
 * Universal aesthetic wrapper that applies the "100-Crore" documentary grade.
 * - Heavy vignette
 * - Film grain noise
 * - Subtle chromatic aberration / lens distortion at the edges
 * - High-end color grading LUT effect (via CSS blending)
 */
export const DocumentaryTexture: React.FC<{
  grainIntensity?: number;
  vignetteStrength?: number;
  showDust?: boolean;
  warmth?: number;
}> = ({ grainIntensity = 0.06, vignetteStrength = 0, showDust = false, warmth = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle flicker for the film grain
  const flicker = (Math.sin(frame * 0.5) + Math.cos(frame * 1.3)) * (grainIntensity * 0.3);

  // We use CSS data URIs for noise to avoid external asset dependencies
  const noiseSvg = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        zIndex: 9999, // Always on top
      }}
    >
      {/* ── 1. Color Grade (Warmth) ── */}
      {warmth > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `rgba(200, 162, 77, ${warmth})`,
            mixBlendMode: 'overlay',
          }}
        />
      )}

      {/* ── 2. Cinematic Vignette (Controllable) ── */}
      {vignetteStrength > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${vignetteStrength}) 100%)`,
            mixBlendMode: 'multiply',
          }}
        />
      )}

      {/* ── 3. Film Grain (Animated via opacity jitter) ── */}
      {grainIntensity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("${noiseSvg}")`,
            opacity: grainIntensity + flicker,
            mixBlendMode: 'screen',
          }}
        />
      )}

      {/* ── 4. Continuous slow scanline (Subtle tech feel) ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '20vh',
          background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.015), transparent)',
          transform: `translateY(${(frame % (fps * 10)) * 20}px)`,
        }}
      />
    </AbsoluteFill>
  );
};
