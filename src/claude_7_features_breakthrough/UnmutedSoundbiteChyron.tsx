import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface UnmutedSoundbiteChyronProps {
  speaker: string;
  role: string;
  quote: string;
  delayFrames?: number;
}

export const UnmutedSoundbiteChyron: React.FC<UnmutedSoundbiteChyronProps> = ({
  speaker,
  role,
  quote,
  delayFrames = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delayFrames);

  const entrance = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });

  const slideY = interpolate(entrance, [0, 1], [35, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 70,
        left: 80,
        transform: `translateY(${slideY}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        zIndex: 50,
      }}
    >
      {/* Top Badge: AUTHENTIC RECORDING · UNMUTED SPEECH (Flat Anthropic Terracotta) */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: '#CC5A2B',
          padding: '6px 18px',
          borderRadius: 20,
          border: '1px solid rgba(255, 255, 255, 0.25)',
          alignSelf: 'flex-start',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#FFFFFF',
          }}
        />
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          AUTHENTIC RECORDING · UNMUTED SPEECH
        </span>
      </div>

      {/* Main Glass Card (Zero Drop Shadows, Crisp 1px Hairline) */}
      <div
        style={{
          backgroundColor: '#181816',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderLeft: '4px solid #CC5A2B',
          padding: '16px 26px',
          borderRadius: 12,
          minWidth: 520,
          maxWidth: 920,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <span
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 18,
              fontWeight: 800,
              color: '#FBF9F5',
              letterSpacing: '0.04em',
            }}
          >
            {speaker}
          </span>
          <span style={{ color: 'rgba(255, 255, 255, 0.2)', fontSize: 14 }}>|</span>
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 14,
              fontWeight: 600,
              color: '#CC5A2B',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            {role}
          </span>
        </div>

        <div
          style={{
            fontFamily: '"Tiempos Headline", "Canela", Georgia, serif',
            fontSize: 26,
            fontWeight: 600,
            color: '#E5E5E0',
            lineHeight: 1.35,
            fontStyle: 'italic',
          }}
        >
          "{quote}"
        </div>
      </div>
    </div>
  );
};
