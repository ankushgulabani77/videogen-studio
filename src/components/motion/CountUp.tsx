import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';

interface CountUpProps {
  to: number;
  startFrame: number;
  durationFrames: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  fontSize?: number;
  color?: string;
  label?: string;
  labelColor?: string;
  accentColor?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  to,
  startFrame,
  durationFrames,
  from = 0,
  prefix = '',
  suffix = '',
  fontSize = 260,
  color = '#ffffff',
  label,
  labelColor = '#8a9ab0',
  accentColor = '#c8a24d',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Value interpolation ───────────────────────────────────────────────
  const currentValue = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [from, to],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Entry slam ────────────────────────────────────────────────────────
  const entryDriverFrame = Math.max(0, frame - startFrame);
  const entrySpring = spring({
    frame: entryDriverFrame,
    fps,
    config: { damping: 14, stiffness: 360, mass: 0.5 },
  });
  const entryScale = interpolate(entrySpring, [0, 1], [0.7, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const entryOpacity = interpolate(
    frame,
    [startFrame, startFrame + 3],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Digit scramble effect (first 30 frames) ──────────────────────────
  const scrambleProgress = interpolate(
    frame,
    [startFrame, startFrame + Math.min(30, durationFrames)],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Format number ────────────────────────────────────────────────────
  const hasDecimals = !Number.isInteger(from) || !Number.isInteger(to);
  const formatted = hasDecimals
    ? currentValue.toFixed(1)
    : Math.round(currentValue).toLocaleString();
  const displayValue = `${prefix}${formatted}${suffix}`;

  // ── Label entry ──────────────────────────────────────────────────────
  const labelDriverFrame = Math.max(0, frame - (startFrame + 15));
  const labelSpring = spring({
    frame: labelDriverFrame,
    fps,
    config: { damping: 55, stiffness: 180, mass: 0.9 },
  });
  const labelOpacity = interpolate(labelSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const labelY = interpolate(labelSpring, [0, 1], [12, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Accent line growth ───────────────────────────────────────────────
  const lineWidth = interpolate(
    frame,
    [startFrame + 4, startFrame + 22],
    [0, 80],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Counting glow: pulses while counting, fades when done ─────────────
  const countingGlow = frame < startFrame + durationFrames
    ? interpolate(
        Math.sin((frame - startFrame) * 0.3),
        [-1, 1],
        [0.05, 0.2],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      )
    : 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: entryOpacity,
        pointerEvents: 'none',
        position: 'relative',
      }}
    >
      {/* ── Background radial for depth ── */}
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 600,
          background: `radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* ── Number ── */}
      <span
        style={{
          fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
          fontWeight: 900,
          fontSize,
          color,
          letterSpacing: '-0.05em',
          lineHeight: 1,
          textAlign: 'center',
          display: 'block',
          transform: `scale(${entryScale})`,
          transformOrigin: 'center center',
          textShadow: `0 8px 60px rgba(0,0,0,0.95), 0 0 100px ${accentColor}${Math.round(countingGlow * 255).toString(16).padStart(2, '0')}, 0 2px 10px rgba(0,0,0,0.8)`,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {displayValue}
      </span>

      {/* ── Accent line ── */}
      <div
        style={{
          width: lineWidth,
          height: 4,
          backgroundColor: accentColor,
          marginTop: 22,
          marginBottom: 18,
          boxShadow: `0 0 16px ${accentColor}50`,
          position: 'relative',
          zIndex: 1,
        }}
      />

      {/* ── Label ── */}
      {label && (
        <span
          style={{
            fontFamily: '"IBM Plex Mono", "Courier New", monospace',
            fontWeight: 700,
            fontSize: 42,
            color: labelColor,
            textAlign: 'center',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            display: 'block',
            opacity: labelOpacity,
            transform: `translateY(${labelY}px)`,
            maxWidth: 1080,
            lineHeight: 1.5,
            position: 'relative',
            zIndex: 1,
            textShadow: '0 4px 20px rgba(0,0,0,0.9)',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
