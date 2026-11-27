import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface ExponentialCounterProps {
  startFrame: number;
  endValue: number;
  durationFrames?: number;
  title: string;
  prefix?: string;
  suffix?: string;
  color?: string;
}

export const ExponentialCounter: React.FC<ExponentialCounterProps> = ({
  startFrame,
  endValue,
  durationFrames = 60,
  title,
  prefix = '',
  suffix = '',
  color = '#e35f49', // A stark medical red/orange
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── Drive the exponential curve ───────────────────────────────────────
  // We use an exponential easing curve so the counter speeds up drastically
  // at the very end, creating a sense of overwhelming magnitude.
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.in(Easing.exp),
    }
  );

  const currentValue = progress * endValue;

  // ── Visual impact elements ────────────────────────────────────────────
  // Shake intensity builds as the number grows
  const shakeX = Math.random() * (progress * 6) - (progress * 3);
  const shakeY = Math.random() * (progress * 6) - (progress * 3);

  // Flash the screen at the climax (when progress hits 1)
  const flash = interpolate(
    frame,
    [startFrame + durationFrames, startFrame + durationFrames + 2, startFrame + durationFrames + 10],
    [0, 0.8, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Hard zoom in during the count
  const scale = interpolate(
    progress,
    [0, 1],
    [0.9, 1.2],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtitle glitch effect at the end
  const glitchOffset = frame > startFrame + durationFrames && frame % 4 < 2 ? 4 : 0;

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        transform: `scale(${scale}) translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* ── Background vignette that tightens as count rises ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, transparent ${100 - progress * 40}%, rgba(0,0,0,${0.5 + progress * 0.4}) 100%)`,
          pointerEvents: 'none',
        }}
      />

      {/* ── Title (small, top) ── */}
      <div
        style={{
          fontFamily: '"IBM Plex Mono", "Courier New", monospace',
          fontSize: 42,
          fontWeight: 700,
          color: '#c2d2e8',
          letterSpacing: '10px',
          textTransform: 'uppercase',
          marginBottom: 40,
          opacity: interpolate(frame, [startFrame, startFrame + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          textShadow: '0 4px 16px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.7)',
        }}
      >
        {title}
      </div>

      {/* ── The Counter ── */}
      <div
        style={{
          fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
          fontWeight: 900,
          fontSize: 320,
          color: color,
          letterSpacing: '-0.08em',
          lineHeight: 1,
          textShadow: `0 0 ${progress * 100}px ${color}80, 0 12px 60px rgba(0,0,0,0.95)`,
          display: 'flex',
          alignItems: 'baseline',
          position: 'relative',
        }}
      >
        <span style={{ fontSize: 150, marginRight: 15, opacity: 0.6 }}>{prefix}</span>
        {/* We use Math.floor but keep the massive scale */}
        {Math.floor(currentValue).toLocaleString()}
        <span style={{ fontSize: 150, marginLeft: 20, opacity: 0.6 }}>{suffix}</span>

        {/* Scanline over the text */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '2px',
            backgroundColor: '#ffffff',
            opacity: 0.4,
            transform: `translateY(${(frame % 10) * 25}px)`, // Fast moving scanline
            pointerEvents: 'none',
          }}
        />
      </div>

      {/* ── Context Label (glitches at impact) ── */}
      <div
        style={{
          marginTop: 40,
          fontFamily: '"IBM Plex Mono", "Courier New", monospace',
          fontSize: 36,
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '6px',
          textTransform: 'uppercase',
          opacity: interpolate(frame, [startFrame + 10, startFrame + 20], [0, 0.7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          transform: `translateX(${glitchOffset}px)`,
          textShadow: '0 4px 16px rgba(0,0,0,0.9)',
        }}
      >
        Projected Growth Trajectory
      </div>

      {/* ── Climax Flash ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: color,
          opacity: flash,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
