import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const HyperscalerDebtChart: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, from: 0.94, to: 1.0, config: { damping: 18, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const grow = interpolate(localFrame, [10, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        right: 80,
        transform: `scale(${appear})`,
        opacity,
        width: 740,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        borderRadius: 24,
        padding: '28px 36px',
        boxShadow: 'none',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '5px solid #FF6B4A',
        zIndex: 25,
      }}
    >
      {/* Header with Top-Left Category Tag */}
      <div
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
          paddingBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div
            style={{
              backgroundColor: '#FF6B4A',
              padding: '6px 14px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              color: '#FFFFFF',
              letterSpacing: '0.06em',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
            }}
          >
            2.1× SURGE IN 2026
          </div>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 800,
              fontSize: 18,
              color: '#FF8A65',
              letterSpacing: '0.02em',
              textShadow: '0 1px 4px rgba(0, 0, 0, 0.5)',
            }}
          >
            AI BUILDOUT ACCELERATING ON BORROWED CASH · BII
          </div>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 24,
            color: '#FFFFFF',
            letterSpacing: '0.03em',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
          }}
        >
          HYPERSCALER BOND DEBT ISSUANCE
        </div>
      </div>

      {/* Chart Area with Generous Headroom and Clear Baseline */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'flex-end',
          height: 170,
          padding: '0 50px',
          marginTop: 40,
          borderBottom: '1.5px solid rgba(255, 255, 255, 0.35)',
        }}
      >
        {/* 2025 Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 160 }}>
          <span
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 30,
              color: '#FFFFFF',
              marginBottom: 10,
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.6)',
            }}
          >
            ${(48 * grow).toFixed(0)}B
          </span>
          <div
            style={{
              width: '100%',
              height: 48 * grow,
              backgroundColor: 'rgba(255, 255, 255, 0.35)',
              borderRadius: '8px 8px 0 0',
              border: '1.5px solid rgba(255, 255, 255, 0.55)',
              borderBottom: 'none',
            }}
          />
        </div>

        {/* 2026 Spike Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 160 }}>
          <span
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 36,
              color: '#FF6B4A',
              marginBottom: 10,
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
            }}
          >
            ${(102 * grow).toFixed(0)}B+
          </span>
          <div
            style={{
              width: '100%',
              height: 96 * grow,
              background: 'linear-gradient(180deg, #FF8A65 0%, #FF6B4A 100%)',
              borderRadius: '8px 8px 0 0',
              border: '1.5px solid rgba(255, 255, 255, 0.70)',
              borderBottom: 'none',
            }}
          />
        </div>
      </div>

      {/* Axis Labels Below Baseline */}
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '0 50px', marginTop: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 160 }}>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
            2025 (Full Year)
          </span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 700, fontSize: 18, color: 'rgba(255, 255, 255, 0.85)', marginTop: 4 }}>
            Standard CapEx
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 160 }}>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF', textShadow: '0 1px 4px rgba(0, 0, 0, 0.5)' }}>
            2026 (First 8 Mos.)
          </span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 18, color: '#FF8A65', marginTop: 4, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            Debt-Fueled Hyperscale
          </span>
        </div>
      </div>
    </div>
  );
};
