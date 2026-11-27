import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Easing,
} from 'remotion';

interface WordStaggerProps {
  text: string;
  startFrame: number;
  color?: string;
  fontSize?: number;
  staggerFrames?: number;
}

export const WordStagger: React.FC<WordStaggerProps> = ({
  text,
  startFrame,
  color = '#ffffff',
  fontSize = 120,
  staggerFrames = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const words = text.split(' ');

  // ── Background gradient bar that wipes in behind text ─────────────────
  const bgWipe = interpolate(
    frame,
    [startFrame, startFrame + words.length * staggerFrames + 10],
    [0, 105],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        pointerEvents: 'none',
        position: 'relative',
      }}
    >
      {/* ── Subtle gradient backing for readability over B-roll ── */}
      <div
        style={{
          position: 'absolute',
          inset: '-24px -40px',
          background: `linear-gradient(90deg, rgba(5,5,8,0.75) 0%, rgba(5,5,8,0.5) 60%, transparent 100%)`,
          clipPath: `inset(0 ${100 - bgWipe}% 0 0)`,
          pointerEvents: 'none',
        }}
      />

      {/* ── Words ── */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          fontFamily: 'Inter, Helvetica Neue, Helvetica, Arial, sans-serif',
          fontSize,
          fontWeight: 800,
          color,
          lineHeight: 1.2,
          letterSpacing: '-0.03em',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {words.map((word, i) => {
          const delay = staggerFrames * i;
          const driverFrame = Math.max(0, frame - startFrame - delay);

          const wordSpring = spring({
            frame: driverFrame,
            fps,
            config: { damping: 16, stiffness: 320, mass: 0.5 },
          });

          // ── Each word slams UP with overshoot ──
          const translateY = interpolate(wordSpring, [0, 1], [40, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          // ── Slight horizontal offset for kinetic feel ──
          const translateX = interpolate(wordSpring, [0, 0.3, 1], [-8, 2, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const opacity = interpolate(wordSpring, [0, 0.2], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          // ── Micro-rotation for punch ──
          const rotate = interpolate(wordSpring, [0, 0.4, 1], [2, -0.5, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <span
              key={`word-${i}-${word}`}
              style={{
                display: 'inline-block',
                marginRight: '0.25em',
                transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg)`,
                opacity,
                willChange: 'transform, opacity',
                textShadow: '0 8px 30px rgba(0,0,0,0.9), 0 0 20px rgba(255,255,255,0.2)',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
