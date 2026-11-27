import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const AIEnergySpikeCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const headerSpring = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 220 } });
  const headerOpacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });

  const progress = interpolate(localFrame, [10, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const animatedTWh = Math.round(interpolate(localFrame, [8, 40], [460, 650], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }));

  return (
    <div
      style={{
        position: 'absolute',
        top: 90,
        right: 80,
        width: 650,
        zIndex: 25,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {/* Header Tag */}
      <div
        style={{
          transform: `translateY(${(1 - headerSpring) * -15}px)`,
          opacity: headerOpacity,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            backgroundColor: '#FF6B4A',
            color: '#FFFFFF',
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 18,
            letterSpacing: '0.1em',
            padding: '8px 16px',
            borderRadius: 8,
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFFFFF">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <span>ENERGY BOTTLENECK</span>
        </div>
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.30)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            color: '#FFFFFF',
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 800,
            fontSize: 18,
            letterSpacing: '0.04em',
            padding: '8px 16px',
            borderRadius: 8,
            border: '1.5px solid rgba(255, 255, 255, 0.55)',
            textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
          }}
        >
          IEA 2026 FORECAST DATA
        </div>
      </div>

      {/* Main Stat Card (White & Peach Liquid Glass) */}
      <div
        style={{
          transform: `translateX(${(1 - headerSpring) * 30}px)`,
          opacity: headerOpacity,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          borderRadius: 20,
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          padding: '24px 28px',
          boxShadow: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.06em', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            GLOBAL DATA CENTER ELECTRICITY CONSUMPTION
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 6 }}>
            <span
              style={{
                fontFamily: 'Inter, -apple-system, sans-serif',
                fontWeight: 900,
                fontSize: 54,
                color: '#FFFFFF',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
              }}
            >
              {animatedTWh}
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: 24, color: '#FF6B4A', textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)' }}>
              TWh / Year
            </span>
            <span
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.35)',
                color: '#FF6B4A',
                border: '1px solid rgba(255, 107, 74, 0.50)',
                fontFamily: 'Inter, sans-serif',
                fontWeight: 900,
                fontSize: 18,
                padding: '6px 16px',
                borderRadius: 6,
                letterSpacing: '0.04em',
                textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
              }}
            >
              +128% SURGE BY 2030
            </span>
          </div>
        </div>

        {/* Dynamic Energy Growth Bar */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'Inter, sans-serif', fontSize: 18, color: '#FFFFFF', marginBottom: 6, fontWeight: 700, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
            <span>2024: 460 TWh (France Total)</span>
            <span style={{ color: '#FF6B4A', fontWeight: 900 }}>2030: 1,050 TWh Projected</span>
          </div>
          <div style={{ width: '100%', height: 10, backgroundColor: 'rgba(255, 255, 255, 0.30)', borderRadius: 999, overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.40)' }}>
            <div
              style={{
                width: `${progress * 100}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #FF8A65, #FF6B4A)',
                borderRadius: 999,
              }}
            />
          </div>
        </div>

        {/* Breakdown Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, borderTop: '1px solid rgba(255, 255, 255, 0.30)', paddingTop: 14 }}>
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
              CURRENT EQUIVALENT
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginTop: 2, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              Consumes more than the entire nation of France
            </div>
          </div>
          <div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 900, color: '#FF6B4A', textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>
              CAPITAL REQUIREMENT
            </div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 700, color: '#FFFFFF', marginTop: 2, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
              Must be funded before a single AI chatbot query runs
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Funding Takeaway */}
      <div
        style={{
          opacity: interpolate(localFrame, [20, 32], [0, 1], { extrapolateRight: 'clamp' }),
          backgroundColor: 'rgba(255, 255, 255, 0.30)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1.5px solid rgba(255, 107, 74, 0.40)',
          borderRadius: 12,
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: 'none',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M9 18h6" />
          <path d="M10 22h4" />
          <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
        </svg>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 700, color: '#FFFFFF', textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
          Who finances this multi-gigawatt expansion? Exactly as Fink stated: Ordinary retirement funds.
        </span>
      </div>
    </div>
  );
};
