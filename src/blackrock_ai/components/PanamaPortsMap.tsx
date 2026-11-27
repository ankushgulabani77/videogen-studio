import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate } from 'remotion';

export const PanamaPortsMap: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 200 } });
  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        top: 75,
        left: 80,
        width: 720,
        transform: `translateY(${(1 - appear) * 25}px)`,
        opacity,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(32px) saturate(200%)',
        WebkitBackdropFilter: 'blur(32px) saturate(200%)',
        borderRadius: 24,
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '6px solid #FF6B4A',
        padding: '24px 28px',
        boxShadow: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        zIndex: 25,
      }}
    >
      {/* Top Header Row */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          borderBottom: '1px solid rgba(255, 255, 255, 0.25)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '6px 16px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
            }}
          >
            PHYSICAL INFRASTRUCTURE PLAY
          </div>
          <div
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontSize: 18,
              color: '#FF8A65',
              fontWeight: 800,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.30)',
              padding: '6px 16px',
              borderRadius: 6,
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
            }}
          >
            50-Mile Transit Corridor · 14,000 Ships / Year
          </div>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 26,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            lineHeight: 1.25,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
          }}
        >
          Panama Canal Strategic Chokepoint ($22.8B Acquisition)
        </div>
      </div>

      {/* Geopolitical Route Map Corridor */}
      <div
        style={{
          backgroundColor: 'rgba(30, 41, 59, 0.65)',
          borderRadius: 14,
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          padding: '12px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 150 }}>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 20, color: '#38BDF8', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            ATLANTIC OCEAN
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 18, color: '#FFFFFF', marginTop: 2, textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)' }}>
            Cristobal Terminal
          </div>
        </div>

        {/* SVG Canal Transit Corridor */}
        <div style={{ flex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg width="100%" height="34" viewBox="0 0 280 34" style={{ overflow: 'visible' }}>
            <path
              d="M 10 17 L 270 17"
              stroke="rgba(255, 255, 255, 0.3)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 10 17 L 270 17"
              stroke="#FF6B4A"
              strokeWidth="2.5"
              strokeDasharray="8 8"
              strokeLinecap="round"
            />
            <circle cx="140" cy="17" r="16" fill="#FF6B4A" stroke="#FFFFFF" strokeWidth="2" />
            <text x="140" y="23" fill="#FFFFFF" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="Inter, sans-serif">
              BLK
            </text>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 150 }}>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 20, color: '#10B981', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
            PACIFIC OCEAN
          </div>
          <div style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 800, fontSize: 18, color: '#FFFFFF', marginTop: 2, textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)' }}>
            Balboa Terminal
          </div>
        </div>
      </div>

      {/* 2 Standoff Intel Columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.65)',
            border: '1.5px solid rgba(255, 255, 255, 0.25)',
            borderRadius: 14,
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#38BDF8', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
              PACIFIC & ATLANTIC TERMINALS
            </span>
            <span style={{ color: '#10B981', fontSize: 18, fontWeight: 900, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>$22.8B Deal</span>
          </div>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', lineHeight: 1.45, fontWeight: 600, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
            Direct control over entry and exit ports handling 5% of all global maritime cargo trade.
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(30, 41, 59, 0.65)',
            border: '1.5px solid rgba(255, 107, 74, 0.50)',
            borderRadius: 14,
            padding: '16px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontWeight: 900, fontSize: 18, color: '#FF6B4A', textShadow: '0 1px 3px rgba(0, 0, 0, 0.4)' }}>
              BEIJING INTERVENTION
            </span>
            <span style={{ color: '#FF6B4A', fontSize: 18, fontWeight: 900, textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>Security Review</span>
          </div>
          <span style={{ fontFamily: 'Inter, -apple-system, sans-serif', fontSize: 18, color: '#FFFFFF', lineHeight: 1.45, fontWeight: 600, textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)' }}>
            Chinese state giant COSCO intervened, triggering national security reviews across two continents.
          </span>
        </div>
      </div>
    </div>
  );
};
