import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const BLKStockTickerCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, from: 0.94, to: 1.0, config: { damping: 18, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const pulse = (Math.sin(localFrame / 10) + 1) / 2;

  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        right: 60,
        transform: `scale(${appear})`,
        opacity,
        width: 600,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        borderRadius: 24,
        padding: '24px 28px',
        boxShadow: 'none',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '5px solid #FF6B4A',
        zIndex: 25,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.35)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.60)',
              borderRadius: 6,
              padding: '6px 16px',
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              color: '#FFFFFF',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
            }}
          >
            NYSE: BLK
          </div>
          <div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 24, color: '#FFFFFF', letterSpacing: '0.02em', textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
              BLACKROCK, INC.
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 19, color: '#FF8A65', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
              MARKET CAP: $158.4 BILLION · S&P 500
            </div>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
            border: '1px solid rgba(255, 255, 255, 0.60)',
            borderRadius: 999,
            padding: '8px 18px',
          }}
        >
          <span style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#10B981', opacity: 0.6 + 0.4 * pulse }} />
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#10B981', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
            +31.2% YTD
          </span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 16 }}>
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 14,
            padding: '16px 20px',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
          }}
        >
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF', letterSpacing: '0.05em', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            OPERATING MARGIN
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 38, color: '#FF6B4A', marginTop: 4, textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
            45.9%
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 18, color: '#10B981', marginTop: 2, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            ▲ Highest in 5 Years
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 14,
            padding: '16px 20px',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
          }}
        >
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF', letterSpacing: '0.05em', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            QUARTERLY REVENUE
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 38, color: '#FFFFFF', marginTop: 4, textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
            $7.08B
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 18, color: '#10B981', marginTop: 2, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            ▲ +31% Year-Over-Year
          </div>
        </div>
      </div>
    </div>
  );
};
