import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

interface KineticWordPunchProps {
  category?: string;
  word1: string;
  word2?: string;
  word3?: string;
  highlightWord?: string;
  subtext?: string;
  delay?: number;
  duration?: number;
  playImpact?: boolean;
}

export const KineticWordPunch: React.FC<KineticWordPunchProps> = ({
  category = 'CAPITAL EXPENDITURE',
  word1,
  word2,
  word3,
  highlightWord,
  subtext,
  delay = 0,
  duration = 85,
  playImpact = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.8 },
  });

  if (frame < delay) return null;

  // Exit animation in the final 14 frames
  const exitStart = delay + duration - 14;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 1.1]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1.0, 0]);

  const scale = interpolate(entrance, [0, 1], [0.82, 1.0]) * exitScale;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const continuousZoom = interpolate(frame - delay, [0, duration], [1.0, 1.04]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 20,
        transform: `scale(${scale * continuousZoom})`,
        opacity,
      }}
    >
      {playImpact && frame === delay && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.6} />
      )}

      {/* Category Pill with glowing outline */}
      {category && (
        <div
          style={{
            backgroundColor: '#FF6B4A',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            padding: '6px 20px',
            borderRadius: 30,
            marginBottom: 16,
            boxShadow: '0 4px 20px rgba(255, 107, 74, 0.5)',
          }}
        >
          {category}
        </div>
      )}

      {/* Massive Typographic Impact */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          lineHeight: 0.95,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '-2px',
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.95), 0 0 40px rgba(0, 0, 0, 0.8)',
          }}
        >
          {word1}
        </div>

        {word2 && (
          <div
            style={{
              fontSize: 110,
              fontWeight: 900,
              color: highlightWord === word2 ? '#FF5020' : '#FFFFFF',
              letterSpacing: '-3px',
              marginTop: 6,
              textShadow:
                highlightWord === word2
                  ? '0 0 50px rgba(255, 80, 32, 0.8), 0 4px 30px rgba(0,0,0,0.95)'
                  : '0 4px 30px rgba(0,0,0,0.95)',
            }}
          >
            {word2}
          </div>
        )}

        {word3 && (
          <div
            style={{
              fontSize: 96,
              fontWeight: 900,
              color: highlightWord === word3 ? '#FF5020' : '#FFFFFF',
              letterSpacing: '-2px',
              marginTop: 6,
              textShadow:
                highlightWord === word3
                  ? '0 0 50px rgba(255, 80, 32, 0.8), 0 4px 30px rgba(0,0,0,0.95)'
                  : '0 4px 30px rgba(0,0,0,0.95)',
            }}
          >
            {word3}
          </div>
        )}
      </div>

      {/* Subtext Context Bar */}
      {subtext && (
        <div
          style={{
            marginTop: 24,
            backgroundColor: 'rgba(6, 12, 26, 0.85)',
            border: '1.5px solid rgba(255, 255, 255, 0.3)',
            borderRadius: 12,
            padding: '10px 24px',
            backdropFilter: 'blur(20px)',
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: '0.5px',
            textShadow: '0 2px 10px rgba(0,0,0,0.8)',
          }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
};
