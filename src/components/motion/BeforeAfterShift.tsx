import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface BeforeAfterShiftProps {
  startFrame: number;
  title: string;
  beforeValue: string;
  afterValue: string;
  beforeLabel: string;
  afterLabel: string;
}

export const BeforeAfterShift: React.FC<BeforeAfterShiftProps> = ({
  startFrame,
  title,
  beforeValue,
  afterValue,
  beforeLabel,
  afterLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const BEFORE_COLOR = '#b5453a';
  const AFTER_COLOR = '#c8a24d';

  // ── TITLE: Wipes in ───────────────────────────────────────────────────
  const titleWipe = interpolate(
    frame,
    [startFrame, startFrame + 14],
    [0, 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── BEFORE: Slams in from below ───────────────────────────────────────
  const beforeDriverFrame = Math.max(0, frame - startFrame);
  const beforeSpring = spring({
    frame: beforeDriverFrame,
    fps,
    config: { damping: 12, stiffness: 350, mass: 0.6 },
  });
  const beforeScale = interpolate(beforeSpring, [0, 1], [0.5, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beforeY = interpolate(beforeSpring, [0, 1], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beforeOpacity = interpolate(beforeSpring, [0, 0.15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── BEFORE EXIT: Whips left at frame+22 ───────────────────────────────
  const exitDriverFrame = Math.max(0, frame - (startFrame + 22));
  const exitSpring = spring({
    frame: exitDriverFrame,
    fps,
    config: { damping: 30, stiffness: 280, mass: 0.6 },
  });
  const beforeExitX = interpolate(exitSpring, [0, 1], [0, -500], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beforeDim = interpolate(exitSpring, [0, 1], [1, 0.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beforeExitScale = interpolate(exitSpring, [0, 1], [1, 0.75], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── ARROW: Snaps in ──────────────────────────────────────────────────
  const arrowDriverFrame = Math.max(0, frame - (startFrame + 24));
  const arrowSpring = spring({
    frame: arrowDriverFrame,
    fps,
    config: { damping: 20, stiffness: 400, mass: 0.4 },
  });
  const arrowScale = interpolate(arrowSpring, [0, 1], [0.3, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const arrowOpacity = interpolate(arrowSpring, [0, 0.2], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── AFTER: Explosive slam from right ──────────────────────────────────
  const afterDriverFrame = Math.max(0, frame - (startFrame + 26));
  const afterSpring = spring({
    frame: afterDriverFrame,
    fps,
    config: { damping: 7, stiffness: 450, mass: 0.6 },
  });
  const afterScale = interpolate(afterSpring, [0, 1], [0.3, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const afterX = interpolate(afterSpring, [0, 1], [200, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const afterRotate = interpolate(afterSpring, [0, 0.3, 0.7, 1], [-4, 2, -0.5, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const afterOpacity = interpolate(afterSpring, [0, 0.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── After impact flash ────────────────────────────────────────────────
  const afterFlash = interpolate(
    frame,
    [startFrame + 26, startFrame + 29, startFrame + 36],
    [0, 0.5, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Labels under values ───────────────────────────────────────────────
  const afterLabelOpacity = interpolate(
    frame,
    [startFrame + 38, startFrame + 52],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Bottom impact bar ────────────────────────────────────────────────
  const barWidth = interpolate(
    frame,
    [startFrame + 40, startFrame + 55],
    [0, 400],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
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
      {/* ── Cinematic depth backdrop ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,0,0,0.65) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Title ── */}
      <div
        style={{
          fontFamily: '"IBM Plex Mono", "Courier New", monospace',
          fontSize: 38,
          fontWeight: 700,
          color: '#c2d2e8',
          letterSpacing: '8px',
          textTransform: 'uppercase',
          marginBottom: 64,
          clipPath: `inset(0 ${100 - titleWipe}% 0 0)`,
          position: 'relative',
          zIndex: 2,
          textShadow: '0 4px 16px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.7)',
        }}
      >
        {title}
      </div>

      {/* ── Values Row ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* ── BEFORE ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `translate(${beforeExitX}px, ${beforeY}px) scale(${beforeScale * beforeExitScale})`,
            opacity: beforeOpacity * beforeDim,
            minWidth: 340,
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
              fontWeight: 900,
              fontSize: 260,
              color: BEFORE_COLOR,
              letterSpacing: '-0.06em',
              lineHeight: 0.9,
              textAlign: 'center',
              textShadow: `0 8px 60px rgba(0,0,0,0.95), 0 0 80px ${BEFORE_COLOR}50`,
            }}
          >
            {beforeValue}
          </span>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 32,
              fontWeight: 700,
              color: BEFORE_COLOR,
              letterSpacing: '5px',
              textTransform: 'uppercase',
              marginTop: 16,
              opacity: 0.8,
              textShadow: '0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            {beforeLabel}
          </span>
        </div>

        {/* ── ARROW ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: arrowOpacity,
            transform: `scale(${arrowScale})`,
            minWidth: 150,
            gap: 10,
          }}
        >
          {/* Custom arrow SVG for sharper look */}
          <svg width="80" height="40" viewBox="0 0 80 40">
            <path
              d="M 0 20 L 60 20 M 48 8 L 64 20 L 48 32"
              fill="none"
              stroke="rgba(255,255,255,0.35)"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 22,
              fontWeight: 700,
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '5px',
              textTransform: 'uppercase',
              textShadow: '0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            AI-detected
          </span>
        </div>

        {/* ── AFTER ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transform: `translate(${afterX}px, 0) scale(${afterScale}) rotate(${afterRotate}deg)`,
            transformOrigin: 'center center',
            opacity: afterOpacity,
            minWidth: 340,
            position: 'relative',
          }}
        >
          {/* Impact flash behind number */}
          <div
            style={{
              position: 'absolute',
              inset: '-40px',
              background: `radial-gradient(circle, ${AFTER_COLOR}40 0%, transparent 70%)`,
              opacity: afterFlash,
              pointerEvents: 'none',
            }}
          />
          <span
            style={{
              fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
              fontWeight: 900,
              fontSize: 260,
              color: AFTER_COLOR,
              letterSpacing: '-0.06em',
              lineHeight: 0.9,
              textAlign: 'center',
              textShadow: `0 8px 60px rgba(0,0,0,0.95), 0 0 100px ${AFTER_COLOR}50`,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {afterValue}
          </span>
          <span
            style={{
              fontFamily: '"IBM Plex Mono", "Courier New", monospace',
              fontSize: 32,
              fontWeight: 700,
              color: AFTER_COLOR,
              letterSpacing: '5px',
              textTransform: 'uppercase',
              marginTop: 16,
              opacity: afterLabelOpacity * 0.85,
              textShadow: '0 4px 16px rgba(0,0,0,0.9)',
            }}
          >
            {afterLabel}
          </span>
        </div>
      </div>

      {/* ── Bottom impact bar ── */}
      <div
        style={{
          marginTop: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: afterLabelOpacity,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: barWidth,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${AFTER_COLOR}80, transparent)`,
          }}
        />
      </div>
      <div
        style={{
          marginTop: 12,
          opacity: afterLabelOpacity,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <span
          style={{
            fontFamily: '"IBM Plex Mono", "Courier New", monospace',
            fontSize: 32,
            fontWeight: 700,
            color: '#c2d2e8',
            letterSpacing: '6px',
            textTransform: 'uppercase',
            textShadow: '0 4px 16px rgba(0,0,0,0.9)',
          }}
        >
          Early detection changes everything
        </span>
      </div>
    </AbsoluteFill>
  );
};
