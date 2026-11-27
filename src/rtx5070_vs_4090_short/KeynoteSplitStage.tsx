import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const KeynoteSplitStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 100 },
  });

  const pricePulse = Math.sin((frame / 14) * Math.PI) * 0.04 + 1.0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 1080,
        left: 40,
        right: 40,
        backgroundColor: 'rgba(8, 12, 20, 0.94)',
        backdropFilter: 'blur(24px)',
        borderRadius: 28,
        border: '1px solid rgba(118, 185, 0, 0.35)',
        padding: '24px 28px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 35px rgba(118, 185, 0, 0.1)',
        transform: `translateY(${(1 - cardSpring) * 40}px)`,
        opacity: cardSpring,
      }}
    >
      {/* Category Tag */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 20,
            fontWeight: 800,
            color: '#76B900',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          NVIDIA BLACKWELL PRICING SHOCK
        </span>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          CES 2025 REVEAL
        </span>
      </div>

      {/* Side-by-Side Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* RTX 4090 */}
        <div
          style={{
            backgroundColor: 'rgba(59, 130, 246, 0.08)',
            border: '1px solid rgba(59, 130, 246, 0.35)',
            borderRadius: 20,
            padding: '20px 16px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 19, fontWeight: 800, color: '#93C5FD', marginBottom: 4 }}>
            GEFORCE RTX 4090
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, color: '#93C5FD', fontFamily: 'JetBrains Mono, monospace' }}>
            $1,599
          </div>
          <div style={{ fontSize: 15, color: 'rgba(255, 255, 255, 0.5)', marginTop: 4 }}>
            FLAGSHIP TITAN
          </div>
        </div>

        {/* RTX 5070 */}
        <div
          style={{
            backgroundColor: 'rgba(118, 185, 0, 0.12)',
            border: '2px solid #76B900',
            borderRadius: 20,
            padding: '20px 16px',
            textAlign: 'center',
            transform: `scale(${pricePulse})`,
            boxShadow: '0 0 25px rgba(118, 185, 0, 0.25)',
          }}
        >
          <div style={{ fontSize: 19, fontWeight: 800, color: '#76B900', marginBottom: 4 }}>
            GEFORCE RTX 5070
          </div>
          <div style={{ fontSize: 48, fontWeight: 900, color: '#FFFFFF', fontFamily: 'JetBrains Mono, monospace' }}>
            $549
          </div>
          <div
            style={{
              display: 'inline-block',
              marginTop: 4,
              padding: '2px 10px',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 900,
              backgroundColor: '#76B900',
              color: '#000000',
            }}
          >
            65% CHEAPER
          </div>
        </div>
      </div>

      {/* Claim Banner */}
      <div
        style={{
          padding: '12px 16px',
          backgroundColor: 'rgba(255, 255, 255, 0.05)',
          borderRadius: 14,
          textAlign: 'center',
          fontSize: 18,
          fontWeight: 700,
          color: '#FFFFFF',
        }}
      >
        JENSEN CLAIMS: <span style={{ color: '#FACC15' }}>&quot;MATCHING 4090 PERFORMANCE AT $549&quot;</span>
      </div>
    </div>
  );
};
