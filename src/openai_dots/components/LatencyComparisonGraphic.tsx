import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const LatencyComparisonGraphic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 85 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [25, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        maxWidth: 820,
        zIndex: 35,
        pointerEvents: 'none',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          padding: '24px 30px',
          borderRadius: 20,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(32px) saturate(190%)',
          WebkitBackdropFilter: 'blur(32px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 14px',
              borderRadius: 20,
              backgroundColor: '#FF6B4A',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              DECISIONS API · COMPUTER GUI NAVIGATION LATENCY
            </span>
          </div>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#FACC15', fontWeight: 700 }}>
            58X SPEED ADVANTAGE
          </span>
        </div>

        {/* 2 Latency Bars */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Traditional */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ fontFamily: "'Space Mono', monospace", color: 'rgba(255, 255, 255, 0.8)' }}>
                TRADITIONAL LLM COMPUTER-USE AGENT
              </span>
              <span style={{ fontFamily: "'Space Mono', monospace", color: '#EF4444', fontWeight: 700 }}>
                4,820 ms
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: 12,
                borderRadius: 6,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#EF4444',
                }}
              />
            </div>
          </div>

          {/* Luna API */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ fontFamily: "'Space Mono', monospace", color: '#10B981', fontWeight: 700 }}>
                OPENAI LUNA MODEL (DECISIONS API)
              </span>
              <span style={{ fontFamily: "'Space Mono', monospace", color: '#10B981', fontWeight: 700 }}>
                82 ms (FASTER THAN HUMAN EYE BLINK)
              </span>
            </div>
            <div
              style={{
                width: '100%',
                height: 12,
                borderRadius: 6,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '6%',
                  height: '100%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 10px #10B981',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
