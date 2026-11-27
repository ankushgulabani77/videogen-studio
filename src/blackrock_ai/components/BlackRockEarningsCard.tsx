import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const BlackRockEarningsCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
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
        bottom: 45,
        left: 80,
        right: 80,
        height: 165,
        zIndex: 25,
        transform: `translateY(${(1 - appear) * 20}px)`,
        opacity,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        borderRadius: 24,
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '6px solid #FF6B4A',
        padding: '16px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        boxShadow: 'none',
      }}
    >
      {/* Zone 1: Brand & Headline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flex: '1.2',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 8px', borderRadius: 6, display: 'flex', alignItems: 'center' }}>
            <Img
              src={staticFile('blackrock/logos/blackrock_logo_white.svg')}
              style={{ height: 16, objectFit: 'contain' }}
            />
          </div>
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 8px', borderRadius: 6, display: 'flex', alignItems: 'center' }}>
            <Img
              src={staticFile('blackrock/logos/nyse_logo_white.svg')}
              style={{ height: 15, objectFit: 'contain' }}
            />
          </div>

          <span
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '4px 12px',
              borderRadius: 6,
              fontSize: 18,
              fontWeight: 900,
              fontFamily: 'Inter, -apple-system, sans-serif',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
            }}
          >
            RECORD Q2 EARNINGS
          </span>
        </div>

        <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 20, color: '#FFFFFF', letterSpacing: '-0.01em', lineHeight: 1.25, textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}>
          BlackRock Posts Best Financial Quarter in Firm History
        </div>
      </div>

      {/* Divider 1 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 2: Quarterly Revenue */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: '0.9', minWidth: 0 }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', letterSpacing: '0.06em', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
          QUARTERLY REVENUE
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 36, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05, textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}>
          ${(7.084 * grow).toFixed(2)}B
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, marginTop: 2, lineHeight: 1.2, textShadow: '0 1px 4px rgba(0,0,0,0.85)' }}>
          ▲ +31% YoY
        </span>
      </div>

      {/* Divider 2 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 3: Operating Margin */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: '0.9', minWidth: 0 }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF8A65', letterSpacing: '0.06em', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
          OPERATING MARGIN
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 36, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.05, textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}>
          {(45.9 * grow).toFixed(1)}%
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, marginTop: 2, lineHeight: 1.2, textShadow: '0 1px 4px rgba(0,0,0,0.85)' }}>
          5-Year Record High
        </span>
      </div>

      {/* Divider 3 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 4: Primary Driver Highlight Card */}
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          border: '1px solid rgba(255, 255, 255, 0.40)',
          borderRadius: 14,
          padding: '12px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          flex: '1.2',
          minWidth: 0,
        }}
      >
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', letterSpacing: '0.06em', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
          PRIMARY DRIVER
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 20, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.2, textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}>
          AI Infrastructure & Power
        </span>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, marginTop: 2, lineHeight: 1.2, textShadow: '0 1px 4px rgba(0,0,0,0.85)' }}>
          Pension & 401(k) Capital
        </span>
      </div>
    </div>
  );
};
