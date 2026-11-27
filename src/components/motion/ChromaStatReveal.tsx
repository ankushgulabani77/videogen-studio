import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  AbsoluteFill,
} from 'remotion';

interface ChromaStatRevealProps {
  value: string;
  label: string;
  sublabel?: string;
  startFrame: number;
  accentColor?: string;
}

export const ChromaStatReveal: React.FC<ChromaStatRevealProps> = ({
  value,
  label,
  sublabel,
  startFrame,
  accentColor = '#b5453a',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - startFrame;

  // ── Helper ──
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  if (localFrame < 0) return null;

  // ── Phase 1: Glitch flash (frames 0–3) ──
  const isGlitching = localFrame < 3;
  const glitchOpacity = isGlitching ? 0.8 : 0;

  // ── Phase 2: Slam in via spring (frames 3–18) ──
  const slamSpring = spring({
    frame: Math.max(0, localFrame - 3),
    fps,
    config: { damping: 7, stiffness: 500, mass: 0.55 },
  });
  const slamScale = interpolate(slamSpring, [0, 1], [0.15, 1.0]);
  const slamOpacity = interpolate(slamSpring, [0, 0.1], [0, 1]);

  // ── Phase 3: Idle glow ──
  const pulseIntensity = 0.4 + 0.15 * Math.sin(localFrame / 20);

  // ── Label wipe: frames 22–38 ──
  const labelClip = interpolate(
    localFrame,
    [22, 38],
    [100, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Sublabel wipe: frames 28–44 ──
  const sublabelClip = interpolate(
    localFrame,
    [28, 44],
    [100, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.exp),
    }
  );

  // ── Scan line: frames 20–36 ──
  const scanProgress = interpolate(
    localFrame,
    [20, 36],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const valueShadow = [
    `0 0 80px ${hexToRgba(accentColor, pulseIntensity * 2)}`,
    `0 0 40px ${hexToRgba(accentColor, pulseIntensity)}`,
  ].join(', ');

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
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,0,0,0.82) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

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
        {/* ── Value (with chromatic aberration + slam) ── */}
        <div
          style={{
            position: 'relative',
            transform: `scale(${slamScale})`,
            opacity: slamOpacity,
          }}
        >
          {/* Glitch copy 1 — red */}
          {isGlitching && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                fontSize: 180,
                fontWeight: 900,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: -8,
                color: 'rgba(255,0,60,0.7)',
                mixBlendMode: 'screen',
                transform: 'translateX(4px)',
                opacity: glitchOpacity,
                whiteSpace: 'nowrap',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {value}
            </div>
          )}

          {/* Glitch copy 2 — cyan */}
          {isGlitching && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                fontSize: 180,
                fontWeight: 900,
                fontFamily: "'Inter', sans-serif",
                letterSpacing: -8,
                color: 'rgba(0,255,220,0.7)',
                mixBlendMode: 'screen',
                transform: 'translateX(-4px)',
                opacity: glitchOpacity,
                whiteSpace: 'nowrap',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {value}
            </div>
          )}

          {/* Main value */}
          <div
            style={{
              fontSize: 180,
              fontWeight: 900,
              fontFamily: "'Inter', sans-serif",
              letterSpacing: -8,
              color: '#ffffff',
              textShadow: valueShadow,
              whiteSpace: 'nowrap',
              position: 'relative',
            }}
          >
            {value}
          </div>
        </div>

        {/* ── Scan line under value ── */}
        <div
          style={{
            width: `${scanProgress * 100}%`,
            maxWidth: 600,
            height: 2,
            background: accentColor,
            boxShadow: `0 0 16px ${accentColor}`,
            marginTop: 8,
            borderRadius: 1,
          }}
        />

        {/* ── Label ── */}
        <div
          style={{
            marginTop: 24,
            clipPath: `inset(0 ${labelClip}% 0 0)`,
            fontSize: 38,
            fontWeight: 600,
            color: accentColor,
            fontFamily: "'IBM Plex Mono', monospace",
            letterSpacing: 4,
            textTransform: 'uppercase',
          }}
        >
          {label}
        </div>

        {/* ── Sublabel ── */}
        {sublabel && (
          <div
            style={{
              marginTop: 12,
              clipPath: `inset(0 ${sublabelClip}% 0 0)`,
              fontSize: 26,
              fontWeight: 400,
              color: '#8a9ab0',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            {sublabel}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
