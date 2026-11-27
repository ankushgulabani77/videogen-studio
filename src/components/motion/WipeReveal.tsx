import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';

interface WipeRevealProps {
  text: string;
  startFrame: number;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
}

export const WipeReveal: React.FC<WipeRevealProps> = ({
  text,
  startFrame,
  color = '#ffffff',
  fontSize = 130,
  fontWeight = 900,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── PHASE 1: Accent bar sweeps across ─────────────────────────────────
  const barSweep = interpolate(
    frame,
    [startFrame, startFrame + 10],
    [-5, 105],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );
  const barOpacity = interpolate(
    frame,
    [startFrame, startFrame + 6, startFrame + 14],
    [0, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── PHASE 2: Text wipes up behind the bar ────────────────────────────
  const textDriverFrame = Math.max(0, frame - (startFrame + 4));
  const textSpring = spring({
    frame: textDriverFrame,
    fps,
    config: { damping: 18, stiffness: 380, mass: 0.5 },
  });

  const translateY = interpolate(textSpring, [0, 1], [120, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textOpacity = interpolate(textSpring, [0, 0.15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'inline-block',
        overflow: 'hidden',
        pointerEvents: 'none',
        position: 'relative',
      }}
    >
      {/* ── Sweep bar (passes through to reveal) ── */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          width: '8px',
          left: `${barSweep}%`,
          backgroundColor: color,
          opacity: barOpacity,
          boxShadow: `0 0 30px ${color}60, 0 0 60px ${color}30`,
          zIndex: 3,
        }}
      />

      {/* ── Text ── */}
      <span
        style={{
          display: 'inline-block',
          transform: `translateY(${translateY}%)`,
          opacity: textOpacity,
          fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
          fontSize,
          fontWeight,
          color,
          lineHeight: 1.1,
          letterSpacing: '-0.04em',
          whiteSpace: 'nowrap',
          textShadow: '0 8px 30px rgba(0,0,0,0.9), 0 0 20px rgba(255,255,255,0.2)',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {text}
      </span>
    </div>
  );
};
