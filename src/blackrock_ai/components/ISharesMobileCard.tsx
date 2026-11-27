import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const ISharesMobileCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const scale = spring({
    frame: localFrame,
    fps,
    from: 0.94,
    to: 1.0,
    config: { damping: 18, stiffness: 200 },
  });

  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: 80,
        transform: `scale(${scale})`,
        opacity,
        width: 480,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(32px) saturate(200%)',
        WebkitBackdropFilter: 'blur(32px) saturate(200%)',
        border: '2px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '5px solid #FF6B4A',
        borderRadius: 44,
        padding: '24px 24px',
        boxShadow: 'none',
        zIndex: 25,
      }}
    >
      {/* Dynamic Island */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        <div style={{ width: 110, height: 22, backgroundColor: 'rgba(255, 255, 255, 0.40)', borderRadius: 999, border: '1px solid rgba(255, 255, 255, 0.60)' }} />
      </div>

      {/* Header with Official iShares Logo */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 10px', borderRadius: 8, display: 'flex', alignItems: 'center' }}>
            <Img src={staticFile('blackrock/logos/ishares_logo_white.svg')} style={{ height: 22, objectFit: 'contain' }} />
          </div>
        </div>
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.35)',
            color: '#FF6B4A',
            border: '1px solid rgba(255, 255, 255, 0.50)',
            fontSize: 18,
            padding: '6px 14px',
            borderRadius: 999,
            fontWeight: 900,
            fontFamily: 'Inter, -apple-system, sans-serif',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
          }}
        >
          NYSE: IVV
        </div>
      </div>

      {/* Fund Title */}
      <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 28, color: '#FFFFFF', letterSpacing: '-0.02em', textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
        Core S&P 500 ETF
      </div>
      <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 30, color: '#FF6B4A', marginTop: 4, textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
        $542.8 Billion <span style={{ fontSize: 18, color: '#FFFFFF', fontWeight: 700 }}>Net Assets</span>
      </div>

      {/* Exposure Breakdown */}
      <div
        style={{
          marginTop: 18,
          backgroundColor: 'rgba(255, 255, 255, 0.15)',
          borderRadius: 18,
          padding: '16px',
          border: '1.5px solid rgba(255, 255, 255, 0.35)',
        }}
      >
        <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', textTransform: 'uppercase', fontWeight: 900, marginBottom: 10, letterSpacing: '0.05em', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
          AI Hyperscaler Concentration
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.25)' }}>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#FFFFFF', fontWeight: 700, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>Microsoft Corp.</span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#38BDF8', fontWeight: 900, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>7.12%</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.25)' }}>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#FFFFFF', fontWeight: 700, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>NVIDIA Corp.</span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#10B981', fontWeight: 900, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>6.48%</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.25)' }}>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#FFFFFF', fontWeight: 700, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>Apple Inc.</span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#FFFFFF', fontWeight: 800 }}>6.15%</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#FFFFFF', fontWeight: 700, textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>Amazon.com Inc.</span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 19, color: '#FFFFFF', fontWeight: 800 }}>3.78%</span>
        </div>
      </div>

      {/* Warning Callout */}
      <div
        style={{
          marginTop: 14,
          backgroundColor: 'rgba(255, 107, 74, 0.20)',
          border: '1.5px solid rgba(255, 107, 74, 0.50)',
          borderRadius: 14,
          padding: '14px 16px',
          textAlign: 'center',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FF6B4A', fontWeight: 900, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#FF6B4A">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <span>AUTOMATIC RISK ABSORPTION</span>
        </div>
        <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', marginTop: 6, fontWeight: 700, lineHeight: 1.4, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
          Over 30% of your default index fund is tied directly to the AI infrastructure buildout.
        </div>
      </div>
    </div>
  );
};
