import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface BreakthroughBurstProps {
  fromValue: string;
  toValue: string;
  label: string;
  startFrame: number;
  accentColor?: string;
}

const PARTICLE_COUNT = 12;

export const BreakthroughBurst: React.FC<BreakthroughBurstProps> = ({
  fromValue,
  toValue,
  label,
  startFrame,
  accentColor = '#c8a24d',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  // ── Particle ring (frames 0–30) ──
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const angleDeg = (i / PARTICLE_COUNT) * 360;
    const angleRad = (angleDeg * Math.PI) / 180;
    const particleLocalFrame = Math.max(0, localFrame - i * 2);

    const radius = interpolate(
      particleLocalFrame,
      [0, 25],
      [0, 220],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      }
    );

    const particleOpacity = interpolate(
      particleLocalFrame,
      [0, 12, 30],
      [0, 1, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const px = Math.cos(angleRad) * radius;
    const py = Math.sin(angleRad) * radius;

    return { px, py, particleOpacity };
  });

  // ── From value (appears at +5, grays out) ──
  const fromSpring = spring({
    frame: Math.max(0, localFrame - 5),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });
  const fromScale = interpolate(fromSpring, [0, 1], [0.5, 0.8]);
  const fromOpacity = interpolate(fromSpring, [0, 1], [0, 0.4]);

  // Strikethrough: frames 8–20
  const strikeWidth = interpolate(
    localFrame,
    [8, 20],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // ── Arrow (frames 10–25) ──
  const arrowProgress = interpolate(
    localFrame,
    [10, 25],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const arrowSpring = spring({
    frame: Math.max(0, localFrame - 10),
    fps,
    config: { damping: 8, stiffness: 300, mass: 0.6 },
  });
  const arrowY = interpolate(arrowSpring, [0, 1], [20, 0]);

  // Arrow SVG path length (approximate for a chevron)
  const ARROW_PATH_LENGTH = 80;
  const arrowDashOffset = interpolate(
    arrowProgress,
    [0, 1],
    [ARROW_PATH_LENGTH, 0]
  );

  // ── To value (slams in at +15) ──
  const toSpring = spring({
    frame: Math.max(0, localFrame - 15),
    fps,
    config: { damping: 8, stiffness: 420, mass: 0.5 },
  });
  const toScale = interpolate(toSpring, [0, 1], [0.2, 1.0]);
  const toOpacity = interpolate(toSpring, [0, 0.1], [0, 1]);

  // ── Label wipe: frames 28–44 ──
  const labelClip = interpolate(
    localFrame,
    [28, 44],
    [100, 0],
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
      }}
    >
      {/* ── Radial backdrop ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(0,0,0,0.75) 0%, transparent 100%)',
        }}
      />

      {/* ── Particle ring ── */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 0,
          height: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      >
        {particles.map((p, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: accentColor,
              opacity: p.particleOpacity,
              transform: `translate(calc(-50% + ${p.px}px), calc(-50% + ${p.py}px))`,
              boxShadow: `0 0 20px 6px ${hexToRgba(accentColor, 0.6)}`,
            }}
          />
        ))}
      </div>

      {/* ── Numbers row ── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 60,
          position: 'relative',
          zIndex: 3,
        }}
      >
        {/* From value */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${fromScale})`,
            opacity: fromOpacity,
          }}
        >
          <div
            style={{
              fontSize: 90,
              fontWeight: 900,
              fontFamily: "'Inter', sans-serif",
              color: '#8a9ab0',
              whiteSpace: 'nowrap',
            }}
          >
            {fromValue}
          </div>
          {/* Strikethrough */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: 0,
              height: 3,
              width: `${strikeWidth}%`,
              background: '#b5453a',
              transform: 'translateY(-50%)',
            }}
          />
        </div>

        {/* Arrow */}
        <div
          style={{
            transform: `translateY(${arrowY}px)`,
            opacity: arrowProgress,
          }}
        >
          <svg
            width={28}
            height={64}
            viewBox="0 0 28 64"
            fill="none"
            style={{ display: 'block' }}
          >
            <path
              d="M14 60 L14 4 M4 16 L14 4 L24 16"
              stroke={accentColor}
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={ARROW_PATH_LENGTH}
              strokeDashoffset={arrowDashOffset}
            />
          </svg>
        </div>

        {/* To value */}
        <div
          style={{
            transform: `scale(${toScale})`,
            opacity: toOpacity,
          }}
        >
          <div
            style={{
              fontSize: 180,
              fontWeight: 900,
              fontFamily: "'Inter', sans-serif",
              color: accentColor,
              letterSpacing: -8,
              whiteSpace: 'nowrap',
              textShadow: [
                `0 0 120px ${hexToRgba(accentColor, 0.6)}`,
                `0 0 40px ${hexToRgba(accentColor, 0.4)}`,
              ].join(', '),
            }}
          >
            {toValue}
          </div>
        </div>
      </div>

      {/* ── Label ── */}
      <div
        style={{
          marginTop: 40,
          clipPath: `inset(0 ${labelClip}% 0 0)`,
          fontSize: 36,
          color: '#f0f4f8',
          fontFamily: "'IBM Plex Mono', monospace",
          letterSpacing: 2,
          position: 'relative',
          zIndex: 3,
        }}
      >
        {label}
      </div>
    </AbsoluteFill>
  );
};
