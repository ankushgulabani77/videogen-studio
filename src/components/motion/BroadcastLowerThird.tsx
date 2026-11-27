import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';

interface BroadcastLowerThirdProps {
  label: string;
  headline: string;
  subline?: string;
  accentColor?: string;
  startFrame: number;
  durationFrames: number;
}

export const BroadcastLowerThird: React.FC<BroadcastLowerThirdProps> = ({
  label,
  headline,
  subline,
  accentColor = '#c8a24d',
  startFrame,
  durationFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── PHASE 1: Bar wipe-in from left ─────────────────────────────────────
  const barWipe = interpolate(
    frame,
    [startFrame, startFrame + 8],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── PHASE 2: Content slides up with spring overshoot ───────────────────
  const contentDriverFrame = Math.max(0, frame - (startFrame + 4));
  const contentSpring = spring({
    frame: contentDriverFrame,
    fps,
    config: { damping: 22, stiffness: 340, mass: 0.6 },
  });
  const contentY = interpolate(contentSpring, [0, 1], [48, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const contentOpacity = interpolate(contentSpring, [0, 0.3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── PHASE 3: Label stagger (appears slightly after headline) ───────────
  const labelDriverFrame = Math.max(0, frame - (startFrame + 2));
  const labelSlide = interpolate(
    labelDriverFrame,
    [0, 10],
    [-40, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );
  const labelOpacity = interpolate(labelDriverFrame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── PHASE 4: Subline slides in after headline ──────────────────────────
  const subDriverFrame = Math.max(0, frame - (startFrame + 12));
  const subOpacity = interpolate(subDriverFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subSlide = interpolate(subDriverFrame, [0, 8], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  // ── EXIT: Wipe out to left ─────────────────────────────────────────────
  const exitStart = startFrame + durationFrames - 12;
  const exitWipe = interpolate(
    frame,
    [exitStart, exitStart + 12],
    [0, -110],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.exp),
    }
  );
  const exitOpacity = interpolate(
    frame,
    [exitStart, exitStart + 8],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isExiting = frame >= exitStart;

  // ── Accent bar sweep animation ─────────────────────────────────────────
  const barGlowOpacity = interpolate(
    frame,
    [startFrame, startFrame + 12, startFrame + 30],
    [0.9, 0.4, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 150,
        left: 90,
        maxWidth: 1060,
        pointerEvents: 'none',
        transform: isExiting ? `translateX(${exitWipe}px)` : undefined,
        opacity: isExiting ? exitOpacity : 1,
      }}
    >
      {/* ── Container with clip mask for wipe effect ── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'stretch',
          clipPath: `inset(0 ${100 - barWipe}% 0 0)`,
        }}
      >
        {/* ── Left accent bar ── */}
        <div style={{ position: 'relative', width: 6, flexShrink: 0 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: accentColor,
            }}
          />
          {/* Sweep glow on bar */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#ffffff',
              opacity: barGlowOpacity,
            }}
          />
        </div>

        {/* ── Content box ── */}
        <div
          style={{
            backgroundColor: 'rgba(5, 5, 8, 0.94)',
            paddingTop: 18,
            paddingBottom: 18,
            paddingLeft: 26,
            paddingRight: 36,
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            borderRight: `1px solid rgba(255,255,255,0.04)`,
            borderBottom: `1px solid rgba(255,255,255,0.04)`,
            transform: `translateY(${contentY}px)`,
            opacity: contentOpacity,
          }}
        >
          {/* ── Label ── */}
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 28,
              fontWeight: 700,
              color: accentColor,
              textTransform: 'uppercase',
              letterSpacing: '8px',
              lineHeight: 1.2,
              display: 'block',
              transform: `translateX(${labelSlide}px)`,
              opacity: labelOpacity,
              textShadow: `0 4px 16px rgba(0,0,0,0.9), 0 0 20px ${accentColor}80`,
            }}
          >
            {label}
          </span>

          {/* ── Headline ── */}
          <span
            style={{
              fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
              fontSize: 78,
              fontWeight: 900,
              color: '#f0f4f8',
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              display: 'block',
              textShadow: '0 8px 30px rgba(0,0,0,0.95), 0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            {headline}
          </span>

          {/* ── Subline ── */}
          {subline && (
            <span
              style={{
                fontFamily: '"IBM Plex Mono", "Courier New", monospace',
                fontSize: 32,
                fontWeight: 600,
                color: '#9aaaba',
                lineHeight: 1.3,
                letterSpacing: '0.03em',
                display: 'block',
                marginTop: 6,
                opacity: subOpacity,
                transform: `translateY(${subSlide}px)`,
                textShadow: '0 4px 16px rgba(0,0,0,0.9)',
              }}
            >
              {subline}
            </span>
          )}
        </div>
      </div>

      {/* ── Bottom rule sweep ── */}
      <div
        style={{
          height: 1,
          marginLeft: 6,
          background: `linear-gradient(90deg, ${accentColor}80, transparent)`,
          width: `${barWipe}%`,
          opacity: contentOpacity,
        }}
      />
    </div>
  );
};
