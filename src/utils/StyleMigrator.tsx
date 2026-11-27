import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import React from 'react';

// PRO STYLE CONSTANTS - Use these everywhere for high-retention documentary visual style
export const PRO_STYLE = {
  colors: {
    bg: '#0D0E12',
    text: '#F8FAFC',
    muted: '#94A3B8',
    // Semantic accents (ONE per scene)
    loss: '#EF4444',
    growth: '#22C55E',
    money: '#EAB308',
    tech: '#3B82F6',
    mystery: '#A855F7',
    warning: '#F97316',
  },
  fonts: {
    display: 'Impact, "Helvetica Neue", sans-serif',
    body: '"Helvetica Neue", Arial, sans-serif',
  },
  weights: { bold: 800, black: 900 },
  spacing: { tight: 1.2, wide: 3 },
} as const;

// AUTO-WRAP any legacy scene with pro styling
export const ProSceneWrapper: React.FC<{
  children: React.ReactNode;
  accent?: keyof typeof PRO_STYLE.colors;
  vignette?: boolean;
  kenBurns?: boolean;
}> = ({ children, accent = 'text', vignette = true, kenBurns = true }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const scale = kenBurns
    ? interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0.42, 0, 0.58, 1),
      })
    : 1.0;

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg, overflow: 'hidden' }}>
      <div style={{ width: '100%', height: '100%', transform: `scale(${scale})` }}>
        {children}
      </div>
      {vignette && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.75) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// AUTO-DETECT & FIX cheap AI styles
export const styleFixer = {
  // Replace neon glows with subtle borders
  fixGlow: (color: string) => ({
    boxShadow: `0 0 0 2px ${color}, 0 8px 24px rgba(0,0,0,0.6)`,
  }),
  // Replace rainbow gradients with mono-accent
  fixGradient: (accent: string) => ({
    background: `linear-gradient(135deg, ${accent}00 0%, ${accent}22 100%)`,
  }),
  // Replace bouncy springs with editorial motion
  fixSpring: { damping: 90, stiffness: 120, mass: 1 },
};
