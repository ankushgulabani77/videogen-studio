import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const BlackRockAUMComparisonCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const cardSpring = spring({
    frame: localFrame,
    fps,
    from: 0.94,
    to: 1.0,
    config: { damping: 18, stiffness: 200 },
  });

  const cardOpacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  const barGrowth = interpolate(localFrame, [10, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 70,
        right: 80,
        width: 700,
        transform: `scale(${cardSpring})`,
        opacity: cardOpacity,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '5px solid #FF6B4A',
        borderRadius: 24,
        padding: '26px 32px',
        boxShadow: 'none',
        zIndex: 20,
      }}
    >
      {/* Top Header with Official Logo */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.35)',
          paddingBottom: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.35)', border: '1px solid rgba(255, 255, 255, 0.60)', padding: '4px 12px', borderRadius: 8, display: 'flex', alignItems: 'center' }}>
            <Img
              src={staticFile('blackrock/logos/blackrock_logo_white.svg')}
              style={{ height: 22, objectFit: 'contain' }}
            />
          </div>
          <div style={{ width: 1.5, height: 22, backgroundColor: 'rgba(255, 255, 255, 0.35)' }} />
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 19,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
            }}
          >
            GLOBAL WEALTH COMPARISON
          </div>
        </div>
        <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: 'rgba(255, 255, 255, 0.90)', fontWeight: 700, textShadow: '0 1px 4px rgba(0, 0, 0, 0.5)' }}>
          Sources: IMF · BlackRock Official Disclosures
        </div>
      </div>

      {/* Comparison Bars */}
      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* BlackRock */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span
              style={{
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 800,
                fontSize: 18,
                color: '#FF6B4A',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FF6B4A' }} />
              BlackRock Assets Under Management (AUM)
            </span>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 20, color: '#FFFFFF', textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
              ${(10.65 * barGrowth).toFixed(2)} Trillion
            </span>
          </div>
          <div
            style={{
              height: 28,
              backgroundColor: 'rgba(255, 255, 255, 0.30)',
              borderRadius: 8,
              overflow: 'hidden',
              border: '1.5px solid rgba(255, 255, 255, 0.55)',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${barGrowth * 100}%`,
                background: 'linear-gradient(to right, #FF8A65, #FF6B4A)',
                borderRadius: 6,
              }}
            />
          </div>
        </div>

        {/* Germany GDP */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 700, fontSize: 18, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center' }}>
              <span style={{ padding: '4px 12px', backgroundColor: 'rgba(255, 255, 255, 0.25)', border: '1px solid rgba(255, 255, 255, 0.50)', borderRadius: 5, fontSize: 18, fontWeight: 900, marginRight: 10, letterSpacing: '0.05em' }}>DEU</span>
              Germany (Entire National Economy / GDP)
            </span>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 19, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              ${(4.46 * barGrowth).toFixed(2)} Trillion
            </span>
          </div>
          <div style={{ height: 20, backgroundColor: 'rgba(255, 255, 255, 0.20)', borderRadius: 6, overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.45)' }}>
            <div
              style={{
                height: '100%',
                width: `${barGrowth * (4.46 / 10.65) * 100}%`,
                backgroundColor: 'rgba(255, 255, 255, 0.60)',
                borderRadius: 5,
              }}
            />
          </div>
        </div>

        {/* Japan GDP */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 700, fontSize: 18, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center' }}>
              <span style={{ padding: '4px 12px', backgroundColor: 'rgba(255, 255, 255, 0.25)', border: '1px solid rgba(255, 255, 255, 0.50)', borderRadius: 5, fontSize: 18, fontWeight: 900, marginRight: 10, letterSpacing: '0.05em' }}>JPN</span>
              Japan (Entire National Economy / GDP)
            </span>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 19, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              ${(4.21 * barGrowth).toFixed(2)} Trillion
            </span>
          </div>
          <div style={{ height: 20, backgroundColor: 'rgba(255, 255, 255, 0.20)', borderRadius: 6, overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.45)' }}>
            <div
              style={{
                height: '100%',
                width: `${barGrowth * (4.21 / 10.65) * 100}%`,
                backgroundColor: 'rgba(255, 255, 255, 0.60)',
                borderRadius: 5,
              }}
            />
          </div>
        </div>

        {/* United Kingdom GDP */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 700, fontSize: 18, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center' }}>
              <span style={{ padding: '4px 12px', backgroundColor: 'rgba(255, 255, 255, 0.25)', border: '1px solid rgba(255, 255, 255, 0.50)', borderRadius: 5, fontSize: 18, fontWeight: 900, marginRight: 10, letterSpacing: '0.05em' }}>GBR</span>
              United Kingdom (Entire National Economy / GDP)
            </span>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 19, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              ${(3.33 * barGrowth).toFixed(2)} Trillion
            </span>
          </div>
          <div style={{ height: 20, backgroundColor: 'rgba(255, 255, 255, 0.20)', borderRadius: 6, overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.45)' }}>
            <div
              style={{
                height: '100%',
                width: `${barGrowth * (3.33 / 10.65) * 100}%`,
                backgroundColor: 'rgba(255, 255, 255, 0.60)',
                borderRadius: 5,
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Insight Footer */}
      <div
        style={{
          marginTop: 18,
          backgroundColor: 'rgba(255, 255, 255, 0.30)',
          border: '1.5px solid rgba(255, 107, 74, 0.40)',
          borderRadius: 12,
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', fontWeight: 700, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
          <span style={{ color: '#FF6B4A', fontWeight: 900 }}>Documentary Insight:</span> One firm commands more capital than the entire GDP of Germany, Japan, and the UK combined.
        </div>
        <div
          style={{
            backgroundColor: '#FF6B4A',
            padding: '7px 16px',
            borderRadius: 6,
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 18,
            color: '#FFFFFF',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
          }}
        >
          NYSE: BLK
        </div>
      </div>
    </div>
  );
};
