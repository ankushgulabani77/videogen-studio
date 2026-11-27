import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const DecisionVerdictMatrix: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 100 },
  });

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
      {/* Header */}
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
          FINAL BUYER VERDICT
        </span>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 16,
            color: 'rgba(255, 255, 255, 0.5)',
          }}
        >
          WHICH SHOULD YOU BUY?
        </span>
      </div>

      {/* Choice 1: RTX 5070 */}
      <div
        style={{
          marginBottom: 14,
          padding: '16px 20px',
          borderRadius: 18,
          backgroundColor: 'rgba(118, 185, 0, 0.08)',
          border: '1px solid rgba(118, 185, 0, 0.35)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <span style={{ fontSize: 23, fontWeight: 900, color: '#76B900' }}>RTX 5070 ($549)</span>
          <span
            style={{
              padding: '2px 10px',
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 900,
              backgroundColor: '#76B900',
              color: '#000000',
            }}
          >
            SMART UPGRADE
          </span>
        </div>
        <div style={{ fontSize: 17, color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.3 }}>
          Unbeatable value for <strong>1440p high-refresh gaming</strong> and budget PC builders upgrading from RTX 30-series.
        </div>
      </div>

      {/* Choice 2: RTX 4090 */}
      <div
        style={{
          padding: '16px 20px',
          borderRadius: 18,
          backgroundColor: 'rgba(59, 130, 246, 0.08)',
          border: '1px solid rgba(59, 130, 246, 0.35)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <span style={{ fontSize: 23, fontWeight: 900, color: '#93C5FD' }}>RTX 4090 ($1,599)</span>
          <span
            style={{
              padding: '2px 10px',
              borderRadius: 6,
              fontSize: 13,
              fontWeight: 900,
              backgroundColor: '#3B82F6',
              color: '#FFFFFF',
            }}
          >
            KEEP YOUR CARD
          </span>
        </div>
        <div style={{ fontSize: 17, color: 'rgba(255, 255, 255, 0.85)', lineHeight: 1.3 }}>
          Still undisputed champion for <strong>4K path tracing</strong> and <strong>24GB local AI model training</strong>.
        </div>
      </div>
    </div>
  );
};
