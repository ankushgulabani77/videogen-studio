import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';

interface CinematicTextRevealProps {
  text: string;
  startFrame?: number;
  accentColor?: string;
}

export const CinematicTextReveal: React.FC<CinematicTextRevealProps> = ({
  text,
  startFrame = 0,
  accentColor = '#c8a24d',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - startFrame);
  const chars = text.split('');

  // Shimmer sweep — starts at frame 18, repeats every 90 frames
  const shimmerActiveFrame = Math.max(0, localFrame - 18);
  const shimmerCycle = shimmerActiveFrame % 90;
  const shimmerX = interpolate(
    shimmerCycle,
    [0, 60],
    [-300, 1920],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Pulsing glow — continuous sine
  const glowIntensity = 0.3 + 0.1 * Math.sin(localFrame / 25);

  // Underline sweep — frames 18–22
  const underlineProgress = interpolate(
    localFrame,
    [18, 22],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Parse accentColor hex to rgba helper
  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 160px',
      }}
    >
      {/* ── Text container — relative so shimmer can overlay ── */}
      <div style={{ position: 'relative', display: 'inline-block' }}>

        {/* ── Base characters ── */}
        <div
          style={{
            fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
            fontSize: 72,
            fontWeight: 700,
            color: '#ffffff',
            textAlign: 'center',
            letterSpacing: 1,
            textTransform: 'uppercase',
            textShadow: [
              `0 0 80px ${hexToRgba(accentColor, glowIntensity)}`,
              `0 0 160px ${hexToRgba(accentColor, glowIntensity * 0.5)}`,
            ].join(', '),
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {chars.map((char, i) => {
            const charDelay = 4 + i * 1.5;
            const charLocalFrame = Math.max(0, localFrame - charDelay);

            // Spring per character
            const charSpring = spring({
              frame: charLocalFrame,
              fps,
              config: { damping: 14, stiffness: 260, mass: 0.6 },
            });

            const charOpacity = interpolate(
              charLocalFrame,
              [0, 8],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            const charTranslateY = interpolate(
              charSpring,
              [0, 1],
              [20, 0]
            );

            // Clip reveal left-to-right per character
            // Each char: clip goes 100→0% over 14 frames after its delay
            const clipProgress = interpolate(
              charLocalFrame,
              [0, 14],
              [100, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  opacity: charOpacity,
                  transform: `translateY(${charTranslateY}px)`,
                  clipPath: `inset(0 ${clipProgress}% 0 0)`,
                  // Preserve spaces
                  whiteSpace: char === ' ' ? 'pre' : 'normal',
                }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            );
          })}
        </div>

        {/* ── Shimmer sweep overlay (active after frame 18) ── */}
        {localFrame >= 18 && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
              fontSize: 72,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: 1,
              textAlign: 'center',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              background: `linear-gradient(
                105deg,
                transparent 30%,
                rgba(255,255,255,0.55) 50%,
                transparent 70%
              )`,
              backgroundSize: '600px 100%',
              backgroundPositionX: `${shimmerX}px`,
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              pointerEvents: 'none',
            }}
          >
            {text}
          </div>
        )}
      </div>

      {/* ── Underline sweep ── */}
      <div
        style={{
          marginTop: 16,
          height: 2,
          width: `${underlineProgress * 100}%`,
          maxWidth: 600,
          background: accentColor,
          boxShadow: `0 0 16px ${hexToRgba(accentColor, 0.9)}, 0 0 32px ${hexToRgba(accentColor, 0.5)}`,
          borderRadius: 2,
          transition: 'none',
        }}
      />
    </div>
  );
};
