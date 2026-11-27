import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';

interface InfographicCalloutProps {
  startFrame: number;
  durationFrames: number;
  icon?: string;
  value: string;
  label: string;
  sublabel?: string;
  position?: 'left' | 'right' | 'center';
  accentColor?: string;
  valueColor?: string;
}

export const InfographicCallout: React.FC<InfographicCalloutProps> = ({
  startFrame,
  durationFrames,
  icon,
  value,
  label,
  sublabel,
  position = 'left',
  accentColor = '#c8a24d',
  valueColor = '#ffffff',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entry: slide in from edge
  const entryDriver = Math.max(0, frame - startFrame);
  const entrySpring = spring({
    frame: entryDriver,
    fps,
    config: { damping: 18, stiffness: 320, mass: 0.55 },
  });

  const entryX = interpolate(
    entrySpring,
    [0, 1],
    [position === 'right' ? 80 : -80, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const entryOpacity = interpolate(entrySpring, [0, 0.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Exit
  const exitStart = startFrame + durationFrames - 12;
  const exitOpacity = interpolate(
    frame,
    [exitStart, exitStart + 12],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Value slides up cleanly — no bounce, no scale-pop
  const valOpacity = interpolate(
    frame,
    [startFrame + 6, startFrame + 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const valY = interpolate(
    frame,
    [startFrame + 6, startFrame + 20],
    [16, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) }
  );

  // Accent bar grows
  const barH = interpolate(
    frame,
    [startFrame, startFrame + 12],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── ADD 1: Float ──
  const floatY = Math.sin(frame / 42) * 6;
  const floatRotate = Math.sin(frame / 58) * 0.4;

  // ── ADD 2: Border glow pulse ──
  function hexToRgb(hex: string) {
    if (hex.length === 4) {
      hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    const r = parseInt(hex.slice(1, 3), 16) || 0;
    const g = parseInt(hex.slice(3, 5), 16) || 0;
    const b = parseInt(hex.slice(5, 7), 16) || 0;
    return `${r},${g},${b}`;
  }
  const accentRgb = hexToRgb(accentColor);
  const borderPulse = 0.25 + 0.12 * Math.sin(frame / 24);

  // ── ADD 3: Value shimmer ──
  const valueShimmerX = interpolate(
    frame % 80,
    [0, 60],
    [-200, 600],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const posStyle =
    position === 'right'
      ? { right: 100, left: 'auto' }
      : position === 'center'
      ? { left: '50%', transform: `translateX(calc(-50% + ${entryX}px))` }
      : { left: 100 };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        ...posStyle,
        opacity: Math.min(entryOpacity, exitOpacity),
        transform:
          position !== 'center'
            ? `translateX(${entryX}px) translateY(${floatY}px) rotate(${floatRotate}deg)`
            : `translateX(calc(-50% + ${entryX}px)) translateY(${floatY}px) rotate(${floatRotate}deg)`,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'stretch',
        maxWidth: 580,
      }}
    >
      {/* Accent bar */}
      <div
        style={{
          width: 5,
          background: `linear-gradient(180deg, transparent 0%, ${accentColor} 10%, ${accentColor} 90%, transparent 100%)`,
          clipPath: `inset(${100 - barH}% 0 0 0)`,
          flexShrink: 0,
        }}
      />

      {/* Content */}
      <div
        style={{
          backgroundColor: 'rgba(5, 5, 10, 0.90)',
          padding: '20px 28px 20px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          border: `1px solid rgba(${accentRgb},${borderPulse})`,
          boxShadow: `0 8px 60px rgba(0,0,0,0.8), 0 0 30px rgba(${accentRgb},${borderPulse * 0.5})`,
        }}
      >
        {/* Icon + Value row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 12,
            opacity: valOpacity,
            transform: `translateY(${valY}px)`,
          }}
        >
          {icon && (
            <span
              style={{
                fontSize: 32,
                lineHeight: 1,
              }}
            >
              {icon}
            </span>
          )}
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <span
              style={{
                fontFamily:
                  'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
                fontWeight: 900,
                fontSize: 96,
                color: valueColor,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                display: 'inline-block',
              }}
            >
              {value}
            </span>
            <div style={{
              position: 'absolute',
              inset: 0,
              fontSize: 96,
              fontWeight: 900,
              fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
              lineHeight: 1,
              letterSpacing: '-0.04em',
              background: `linear-gradient(
                105deg,
                transparent 25%,
                rgba(255,255,255,0.3) 50%,
                transparent 75%
              )`,
              backgroundSize: '400px 100%',
              backgroundPositionX: `${valueShimmerX}px`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              pointerEvents: 'none',
            }}>
              {value}
            </div>
          </div>
        </div>

        {/* Label */}
        <span
          style={{
            fontFamily:
              'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
            fontSize: 28,
            fontWeight: 700,
            color: '#f0f4f8',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }}
        >
          {label}
        </span>

        {/* Sublabel */}
        {sublabel && (
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 15,
              fontWeight: 400,
              color: '#7a8a9a',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
};
