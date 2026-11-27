import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const ContextReuseCostBreakdown: React.FC = () => {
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
              GPT-6.1 SOL · COMPUTATIONAL REASONING ECONOMICS
            </span>
          </div>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: '#10B981', fontWeight: 700 }}>
            -91.6% COST REDUCTION
          </span>
        </div>

        {/* 2 Comparison Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* Uncached */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.20)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: 'rgba(255, 255, 255, 0.7)' }}>
              STANDARD CHATBOT QUERY
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 36,
                fontWeight: 700,
                color: '#EF4444',
                lineHeight: 1.1,
              }}
            >
              $15.00
            </span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.85)' }}>
              per 1M input tokens (uncached)
            </span>
          </div>

          {/* Cached Sol Loop */}
          <div
            style={{
              padding: '16px 20px',
              borderRadius: 14,
              backgroundColor: 'rgba(16, 185, 129, 0.12)',
              border: '1.5px solid #10B981',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: '#10B981', fontWeight: 700 }}>
              GPT-6.1 SOL 24/7 AGENT LOOP
            </span>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 36,
                fontWeight: 700,
                color: '#10B981',
                lineHeight: 1.1,
              }}
            >
              $1.25
            </span>
            <span style={{ fontSize: 11, color: '#FFFFFF', fontWeight: 500 }}>
              Deep Context Caching Discount
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
