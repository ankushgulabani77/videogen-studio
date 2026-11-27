import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const RetirementPortfolioCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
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
        top: 65,
        right: 60,
        width: 730,
        transform: `scale(${scale})`,
        opacity,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(32px) saturate(200%)',
        WebkitBackdropFilter: 'blur(32px) saturate(200%)',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '5px solid #FF6B4A',
        borderRadius: 24,
        padding: '24px 28px',
        boxShadow: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        zIndex: 25,
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.15)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              borderRadius: 999,
              padding: '5px 14px',
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              color: '#FF6B4A',
              letterSpacing: '0.04em',
              alignSelf: 'flex-start',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
            }}
          >
            FIDELITY · 401(k) STATEMENT
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#CBD5E1', fontWeight: 600 }}>
            Default Target-Date Portfolio
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FF8A65', textTransform: 'uppercase', fontWeight: 800, letterSpacing: '0.05em' }}>
            Portfolio Balance
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 36, color: '#FFFFFF', textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
            $248,650.00
          </div>
        </div>
      </div>

      {/* Fund Breakdown Rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Fund Row 1 */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 14,
            padding: '12px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF' }}>
              iShares Core S&P 500 ETF (IVV)
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: 'rgba(255, 255, 255, 0.75)' }}>
              BlackRock Institutional · $542.8B Net Assets
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 22, color: '#FF6B4A' }}>
              62.5%
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700 }}>
              $155,400.00
            </div>
          </div>
        </div>

        {/* Fund Row 2 */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 14,
            padding: '12px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            border: '1.5px solid rgba(255, 107, 74, 0.60)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF' }}>
              BlackRock Global AI Infrastructure Debt
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: 'rgba(255, 255, 255, 0.75)' }}>
              Hyperscale Data Center & Power Grid Credit
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 22, color: '#FF8A65' }}>
              18.0%
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700 }}>
              $44,750.00
            </div>
          </div>
        </div>

        {/* Fund Row 3 */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 14,
            padding: '12px 18px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            border: '1.5px solid rgba(255, 255, 255, 0.35)',
          }}
        >
          <div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FFFFFF' }}>
              Target Retirement Fixed Income Fund
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: 'rgba(255, 255, 255, 0.75)' }}>
              Corporate Tech Bonds & Hyperscaler Notes
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 22, color: '#FFFFFF' }}>
              19.5%
            </div>
            <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700 }}>
              $48,500.00
            </div>
          </div>
        </div>
      </div>

      {/* Critical Insight Callout */}
      <div
        style={{
          backgroundColor: 'rgba(30, 41, 59, 0.85)',
          border: '1.5px solid rgba(255, 107, 74, 0.50)',
          borderRadius: 14,
          padding: '14px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ color: '#FF6B4A', fontSize: 18 }}>●</span>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FF6B4A' }}>
            ZERO INDIVIDUAL CHOICE
          </span>
        </div>
        <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', lineHeight: 1.4, fontWeight: 600 }}>
          Your default 401(k) automatically routed your savings into BlackRock funds. BlackRock deployed the capital into AI infrastructure on your behalf.
        </div>
      </div>
    </div>
  );
};
