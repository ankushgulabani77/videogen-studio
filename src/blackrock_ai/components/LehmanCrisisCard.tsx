import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const LehmanCrisisCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, from: 0.94, to: 1.0, config: { damping: 18, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const card1Spring = spring({ frame: localFrame - 8, fps, config: { damping: 18, stiffness: 180 } });
  const card2Spring = spring({ frame: localFrame - 14, fps, config: { damping: 18, stiffness: 180 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: 75,
        right: 60,
        width: 660,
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
          paddingBottom: 16,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 10px', borderRadius: 6, display: 'flex', alignItems: 'center' }}>
              <Img
                src={staticFile('blackrock/logos/lehman_brothers_logo_white.svg')}
                style={{ height: 22, objectFit: 'contain' }}
              />
            </div>

            <span
              style={{
                backgroundColor: '#FF6B4A',
                color: '#FFFFFF',
                padding: '6px 16px',
                borderRadius: 6,
                fontSize: 18,
                fontWeight: 900,
                fontFamily: 'Inter, -apple-system, sans-serif',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              }}
            >
              SEPTEMBER 15, 2008
            </span>
          </div>

          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 800, color: '#FF8A65', whiteSpace: 'nowrap', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Emergency Mandate
          </div>
        </div>

        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 30, color: '#FFFFFF', letterSpacing: '-0.02em', lineHeight: 1.2, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
          The Federal Government Calls BlackRock
        </div>
      </div>

      {/* 3 Metric Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, paddingTop: 4 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', letterSpacing: '0.06em' }}>
            SYSTEM COLLAPSE
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 44, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            $639B
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 600, marginTop: 4, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Largest bankruptcy in global history
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF8A65', letterSpacing: '0.06em' }}>
            GOV MANDATE
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 36, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.15, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            Maiden Lane
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 600, marginTop: 4, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Liquidated $130B toxic debt
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', letterSpacing: '0.06em' }}>
            TRANSFORMATION
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 28, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.2, textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
            Market Backstop
          </span>
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 600, marginTop: 4, lineHeight: 1.35, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>
            Fiduciary of last resort
          </span>
        </div>
      </div>
    </div>
  );
};
