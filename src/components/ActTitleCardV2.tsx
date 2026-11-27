import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface ActTitleCardV2Props {
  actNumber: number;
  title: string;
  sectionDuration: number;
}

const ACT_COLORS: Record<number, string> = {
  1: '#b5453a',
  2: '#4f948f',
  3: '#c8a24d',
};

// Index-based pseudo-random for particle positions
const getParticlePos = (i: number) => ({
  x: ((i * 137 + 73) % 1920),
  y: ((i * 89 + 41) % 1080),
});

export const ActTitleCardV2: React.FC<ActTitleCardV2Props> = ({
  actNumber,
  title,
  sectionDuration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const accentColor = ACT_COLORS[actNumber] ?? '#c8a24d';

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  // ── PHASE 1: Atmospheric particles (0–20) ──
  const particles = Array.from({ length: 20 }, (_, i) => {
    const pos = getParticlePos(i);
    const pOpacity = interpolate(
      frame,
      [i % 20, (i % 20) + 16],
      [0, 0.3 + i * 0.01],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    return { ...pos, opacity: pOpacity };
  });

  // ── PHASE 2: "ACT" and number type-in (8–22) ──
  const actChars = `ACT ${actNumber}`.split('');
  const actCharAnimations = actChars.map((_, i) => {
    const charStart = 8 + i * 2;
    const clip = interpolate(
      frame,
      [charStart, charStart + 8],
      [100, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    return clip;
  });

  // ── PHASE 3: Title slam (20–36) ──
  const titleSpring = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 9, stiffness: 380, mass: 0.7 },
  });
  const titleScale = interpolate(titleSpring, [0, 1], [0.1, 1.0]);
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);
  const titleRotateX = interpolate(titleSpring, [0, 1], [15, 0]);

  // ── PHASE 4: Accent line (28–48) ──
  const lineWidth = interpolate(
    frame,
    [28, 48],
    [0, 320],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── PHASE 5: Title shimmer (48+) ──
  const shimmerActiveFrame = Math.max(0, frame - 48);
  const shimmerCycle = shimmerActiveFrame % 80;
  const shimmerX = interpolate(
    shimmerCycle,
    [0, 80],
    [-400, 2400],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── EXIT: Last 15 frames ──
  const exitOpacity = interpolate(
    frame,
    [sectionDuration - 15, sectionDuration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle, rgba(8,9,14,0.3) 0%, rgba(8,9,14,0.85) 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exitOpacity,
        perspective: 800,
      }}
    >
      {/* ── Atmospheric particles ── */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: p.x,
            top: p.y,
            width: 3,
            height: 3,
            borderRadius: '50%',
            background: accentColor,
            opacity: p.opacity,
            boxShadow: `0 0 6px ${accentColor}`,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── Main content ── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* ── "ACT N" label ── */}
        <div
          style={{
            display: 'flex',
            marginBottom: 24,
          }}
        >
          {actChars.map((char, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                clipPath: `inset(0 ${actCharAnimations[i]}% 0 0)`,
                fontSize: 24,
                letterSpacing: 12,
                color: accentColor,
                fontFamily: "'IBM Plex Mono', monospace",
                fontWeight: 600,
                textTransform: 'uppercase',
                // Preserve space character
                whiteSpace: char === ' ' ? 'pre' : 'normal',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </div>

        {/* ── Title (slam in with rotateX) ── */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${titleScale}) rotateX(${titleRotateX}deg)`,
            opacity: titleOpacity,
          }}
        >
          {/* Base title */}
          <div
            style={{
              fontSize: 110,
              fontWeight: 900,
              fontFamily: "'Inter', sans-serif",
              color: '#ffffff',
              letterSpacing: -4,
              textAlign: 'center',
              textShadow: [
                '0 8px 80px rgba(0,0,0,0.98)',
                `0 0 200px ${hexToRgba(accentColor, 0.15)}`,
              ].join(', '),
            }}
          >
            {title}
          </div>

          {/* Shimmer overlay (frame 48+) */}
          {frame >= 48 && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                fontSize: 110,
                fontWeight: 900,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: -4,
                textAlign: 'center',
                background: `linear-gradient(
                  105deg,
                  transparent 30%,
                  rgba(255,255,255,0.4) 50%,
                  transparent 70%
                )`,
                backgroundSize: '500px 100%',
                backgroundPositionX: `${shimmerX}px`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                pointerEvents: 'none',
              }}
            >
              {title}
            </div>
          )}
        </div>

        {/* ── Accent underline ── */}
        <div
          style={{
            marginTop: 24,
            height: 3,
            width: lineWidth,
            background: accentColor,
            boxShadow: [
              `0 0 24px ${accentColor}`,
              `0 0 48px ${hexToRgba(accentColor, 0.4)}`,
            ].join(', '),
            borderRadius: 2,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
