import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const BarclaysISharesCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 220 } });
  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 75,
        right: 80,
        width: 680,
        zIndex: 25,
        transform: `translateY(${(1 - appear) * 25}px)`,
        opacity,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        borderRadius: 24,
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '6px solid #FF6B4A',
        padding: '24px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        boxShadow: 'none',
      }}
    >
      {/* Top Header Row */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          borderBottom: '1px solid rgba(255, 255, 255, 0.35)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                backgroundColor: '#FF6B4A',
                color: '#FFFFFF',
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 900,
                fontSize: 18,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '8px 16px',
                borderRadius: 8,
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              }}
            >
              HISTORIC 2009 ACQUISITION
            </div>

            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 10px', borderRadius: 6, display: 'flex', alignItems: 'center' }}>
              <Img src={staticFile('blackrock/logos/barclays_logo_white.svg')} style={{ height: 18, objectFit: 'contain' }} />
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 10px', borderRadius: 6, display: 'flex', alignItems: 'center' }}>
              <Img src={staticFile('blackrock/logos/ishares_logo_white.svg')} style={{ height: 18, objectFit: 'contain' }} />
            </div>
          </div>

          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 800, color: '#FF8A65', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            The Default ETF Tollbooth
          </div>
        </div>

        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 30, color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1.2, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
          BlackRock Acquires Barclays Global Investors
        </div>
      </div>

      {/* 3 Metric Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, paddingTop: 4 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF8A65', letterSpacing: '0.06em' }}>
            PURCHASE PRICE
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 48, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            $13.5B
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, marginTop: 2, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Acquired at 2009 crisis lows
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF8A65', letterSpacing: '0.06em' }}>
            INSTANT SCALE
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 48, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            $2.7T
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, marginTop: 2, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Doubled firm assets overnight
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', letterSpacing: '0.06em' }}>
            TODAY'S SCALE
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 48, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            $3.8T+
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, marginTop: 2, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Retirement ETF monopoly
          </span>
        </div>
      </div>
    </div>
  );
};
