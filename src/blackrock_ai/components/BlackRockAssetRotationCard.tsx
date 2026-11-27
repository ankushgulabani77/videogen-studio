import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const BlackRockAssetRotationCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const appear = spring({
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
      {/* Zone 1: Brand & Asymmetric Model Thesis */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          flex: '1.15',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.60)',
              padding: '4px 8px',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Img
              src={staticFile('blackrock/logos/blackrock_logo_white.svg')}
              style={{ height: 16, objectFit: 'contain' }}
            />
          </div>
          <span
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '4px 12px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 18,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            THE ASYMMETRIC MODEL
          </span>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 20,
            color: '#FFFFFF',
            lineHeight: 1.25,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.6)',
          }}
        >
          "Either outcome keeps the fee engine running."
        </div>
      </div>

      {/* Divider 1 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 2: Scenario A - Boom Continues */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: '1.0', minWidth: 0 }}>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            fontWeight: 900,
            color: '#10B981',
            letterSpacing: '0.04em',
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
          }}
        >
          SCENARIO A: BOOM
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.1,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          + MGMT FEES
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            color: 'rgba(255, 255, 255, 0.95)',
            fontWeight: 700,
            marginTop: 2,
            lineHeight: 1.2,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.85)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          40%+ Margins on AI Syndication
        </span>
      </div>

      {/* Divider 2 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 3: Scenario B - Debt Wobbles */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, flex: '1.0', minWidth: 0 }}>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            fontWeight: 900,
            color: '#FF8A65',
            letterSpacing: '0.04em',
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
          }}
        >
          SCENARIO B: WOBBLE
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 32,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.1,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          + ROTATION FEES
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            color: 'rgba(255, 255, 255, 0.95)',
            fontWeight: 700,
            marginTop: 2,
            lineHeight: 1.2,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.85)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          Re-Allocates into Power & Chips
        </span>
      </div>

      {/* Divider 3 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 4: Core Asymmetry Highlight Card */}
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          border: '1px solid rgba(255, 255, 255, 0.40)',
          borderRadius: 14,
          padding: '12px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          flex: '1.1',
          minWidth: 0,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            fontWeight: 900,
            color: '#FF6B4A',
            letterSpacing: '0.06em',
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)',
          }}
        >
          CORE ASYMMETRY
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 22,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1.2,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
            whiteSpace: 'nowrap',
          }}
        >
          Savers Absorb Risk
        </span>
        <span
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 18,
            color: '#FFFFFF',
            fontWeight: 700,
            marginTop: 2,
            lineHeight: 1.2,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.85)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          No Vote in Fund Allocations
        </span>
      </div>
    </div>
  );
};
