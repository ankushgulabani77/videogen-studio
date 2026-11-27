// src/components/motion/SlamStat.tsx
// REBUILT: BBC/NYT editorial style — clean, authoritative, no glow or shockwave
import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface SlamStatProps {
  value: string;
  label?: string;
  startFrame: number;
  accentColor?: string;
  valueColor?: string;
}

export const SlamStat: React.FC<SlamStatProps> = ({
  value,
  label,
  startFrame,
  accentColor = '#c8a24d',
  valueColor = '#ffffff',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const driverFrame = Math.max(0, frame - startFrame);

  // Clean spring — settled, authoritative (no overshoot bounce)
  const entrySpring = spring({
    frame: driverFrame,
    fps,
    config: { damping: 32, stiffness: 180, mass: 0.9 },
  });

  // Number slides UP cleanly — like NYT/BBC graphics
  const translateY = interpolate(entrySpring, [0, 1], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(entrySpring, [0, 0.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Accent line draws left-to-right
  const lineWidth = interpolate(
    frame,
    [startFrame + 8, startFrame + 28],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // Label fades in after the number
  const labelOpacity = interpolate(
    frame,
    [startFrame + 18, startFrame + 32],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const labelY = interpolate(
    frame,
    [startFrame + 18, startFrame + 32],
    [12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      {/* ── Subtle dark pill behind the stat (not full screen) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.0) 60%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
          opacity,
          transform: `translateY(${translateY}px)`,
        }}
      >
        {/* ── The Number — clean, large, authoritative ── */}
        <span
          style={{
            fontFamily: '"Inter","Helvetica Neue",Helvetica,Arial,sans-serif',
            fontWeight: 900,
            fontSize: 240,
            color: valueColor,
            letterSpacing: '-6px',
            textAlign: 'center',
            lineHeight: 0.92,
            display: 'block',
          }}
        >
          {value}
        </span>

        {/* ── Accent underline — draws left to right ── */}
        <div
          style={{
            height: 5,
            width: `${lineWidth}%`,
            maxWidth: 520,
            backgroundColor: accentColor,
            marginTop: 22,
            marginBottom: 18,
            alignSelf: 'center',
          }}
        />

        {/* ── Label — clean, below the line ── */}
        {label && (
          <div
            style={{
              fontFamily: '"Inter","Helvetica Neue",Helvetica,Arial,sans-serif',
              fontSize: 32,
              fontWeight: 600,
              color: accentColor,
              textTransform: 'uppercase',
              letterSpacing: '4px',
              textAlign: 'center',
              opacity: labelOpacity,
              transform: `translateY(${labelY}px)`,
              maxWidth: 900,
              lineHeight: 1.5,
            }}
          >
            {label}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
