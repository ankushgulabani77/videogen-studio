import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

export interface KineticWordPunchProps {
  word: string;
  subtitle?: string;
  badge?: string;
  color?: string; // Maintained for API compatibility, but defaults and renders pure white
  enterFrame?: number;
  durationInFrames?: number;
}

export const KineticWordPunch: React.FC<KineticWordPunchProps> = ({
  word,
  subtitle,
  badge,
  enterFrame = 0,
  durationInFrames = 75,
}) => {
  const frame = useCurrentFrame();

  const relFrame = frame - enterFrame;
  if (relFrame < 0 || relFrame > durationInFrames) {
    return null;
  }

  // 1. Cinematic Lens-Dissolve & Optical Blur Entrance
  const blurIn = interpolate(relFrame, [0, 14], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const opacityIn = interpolate(relFrame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Cinematic Lens-Dissolve Exit (Final 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const opacityOut = interpolate(relFrame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const blurOut = interpolate(relFrame, [exitStart, durationInFrames], [0, 12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  const blurTotal = Math.max(blurIn, blurOut);
  const opacityTotal = opacityIn * opacityOut;

  // 3. Cinematic Camera Drift (Slow majestic forward push: 0.96 -> 1.04)
  const scale = interpolate(relFrame, [0, durationInFrames], [0.96, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // 4. Hollywood Letter-Spacing Drift (Tracking breathes outward: 0.03em -> 0.10em)
  const tracking = interpolate(relFrame, [0, durationInFrames], [0.03, 0.10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  // 5. Badge tracking
  const badgeTracking = interpolate(relFrame, [0, durationInFrames], [0.22, 0.28], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
        opacity: opacityTotal,
        filter: `blur(${blurTotal.toFixed(2)}px)`,
        // Atmospheric cinematic vignette ensures pure white text is crisp over any background
        background:
          'radial-gradient(ellipse at center, rgba(6, 12, 26, 0.72) 0%, rgba(6, 12, 26, 0.38) 55%, transparent 80%)',
      }}
    >
      {badge && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.35)',
            padding: '6px 20px',
            borderRadius: 6,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: `${badgeTracking.toFixed(3)}em`,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            marginBottom: 22,
            transform: `scale(${scale})`,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          }}
        >
          <span style={{ color: '#FF6B4A', fontSize: 16 }}>•</span>
          {badge}
        </div>
      )}

      {/* Main Big Movie Title - 100% PURE WHITE */}
      <div
        style={{
          fontSize: 104,
          fontWeight: 900,
          letterSpacing: `${tracking.toFixed(3)}em`,
          color: '#FFFFFF',
          lineHeight: 1.05,
          textTransform: 'uppercase',
          textAlign: 'center',
          maxWidth: 1650,
          textShadow:
            '0 4px 20px rgba(0, 0, 0, 0.95), 0 12px 45px rgba(0, 0, 0, 0.85), 0 0 4px rgba(0, 0, 0, 1)',
          transform: `scale(${scale})`,
          fontFamily: 'Impact, Bebas Neue, system-ui, -apple-system, sans-serif',
        }}
      >
        {word}
      </div>

      {subtitle && (
        <div
          style={{
            marginTop: 24,
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: 'rgba(255, 255, 255, 0.92)',
            textTransform: 'uppercase',
            textAlign: 'center',
            maxWidth: 1300,
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.95)',
            transform: `scale(${scale})`,
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
