import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface NuclearGridCardProps {
  enterFrame?: number;
}

export const NuclearGridCard: React.FC<NuclearGridCardProps> = ({ enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame) {
    return null;
  }

  const relFrame = Math.max(0, frame - enterFrame);

  // Card springs up from translateY(60) to translateY(0) over 18 frames using spring()
  const cardSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 100 },
  });

  const translateY = interpolate(cardSpring, [0, 1], [60, 0]);
  const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 175,
          left: 80,
          right: 80,
          height: 155,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '6px solid #FF6B4A',
          borderRadius: 20,
          boxShadow: 'none',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          transform: `translateY(${translateY}px)`,
          opacity,
          padding: '0 36px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Left Column: 800,000 Homes */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 40,
            paddingRight: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: '#FFFFFF',
                textShadow: '0 1px 2px rgba(0,0,0,0.4)',
                letterSpacing: '0.04em',
              }}
            >
              800,000 HOMES
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: '#FF8A65',
                textShadow: '0 1px 2px rgba(0,0,0,0.4)',
              }}
            >
              powered by 835 MW
            </div>
          </div>

          {/* 4x4 grid of 16 house SVG icons (each 18px), staggered interpolate 2 frames apart */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 20px)',
              gap: 6,
              alignItems: 'center',
            }}
          >
            {Array.from({ length: 16 }).map((_, i) => {
              const iconOpacity = interpolate(
                relFrame - i * 2,
                [0, 2],
                [0, 1],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );
              return (
                <div
                  key={i}
                  style={{
                    opacity: iconOpacity,
                    width: 20,
                    height: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="white" />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Vertical Divider */}
        <div
          style={{
            width: 1.5,
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
            height: 100,
            alignSelf: 'center',
          }}
        />

        {/* Right Column: 1 AI Cluster */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 40,
            paddingLeft: 20,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: '#FF6B4A',
                textShadow: '0 1px 2px rgba(0,0,0,0.4)',
                letterSpacing: '0.04em',
              }}
            >
              1 AI CLUSTER
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: '#FF8A65',
                textShadow: '0 1px 2px rgba(0,0,0,0.4)',
              }}
            >
              same 835 MW consumed
            </div>
          </div>

          {/* Single large server/building SVG centered (48px) */}
          <div
            style={{
              width: 80,
              height: 80,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg viewBox="0 0 24 24" width="44" height="44" fill="#FF6B4A">
              <path d="M17 11V3H7v4H3v14h8v-4h2v4h8V11h-4zM7 19H5v-2h2v2zm0-4H5v-2h2v2zm0-4H5v-2h2v2zm4 4H9v-2h2v2zm0-4H9v-2h2v2zm0-4H9V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2zm0-4h-2V7h2v2zm4 8h-2v-2h2v2zm0-4h-2v-2h2v2z" />
            </svg>
          </div>
        </div>

        {/* Source pill (bottom right inside card, above safe zone) */}
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            right: 20,
            backgroundColor: 'rgba(255, 107, 74, 0.20)',
            border: '1px solid rgba(255, 107, 74, 0.50)',
            borderRadius: 6,
            padding: '3px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 11,
            color: '#FFFFFF',
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            fontWeight: 700,
            letterSpacing: '0.02em',
          }}
        >
          <svg width="6" height="6" viewBox="0 0 6 6">
            <circle cx="3" cy="3" r="3" fill="#FF6B4A" />
          </svg>
          <span>Constellation Energy · Sep 2024</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
