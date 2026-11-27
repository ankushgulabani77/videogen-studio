import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export const PanamaPortsGeopoliticsCard: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const cardScale = spring({
    frame: localFrame,
    fps,
    from: 0.94,
    to: 1.0,
    config: { damping: 18, stiffness: 200 },
  });

  const cardOpacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 45,
        left: 80,
        right: 80,
        height: 165,
        zIndex: 25,
        transform: `translateY(${(1 - cardScale) * 20}px)`,
        opacity: cardOpacity,
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '6px solid #FF6B4A',
        borderRadius: 24,
        padding: '16px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 22,
        boxShadow: 'none',
      }}
    >
      {/* Zone 1: Deal Brand & Title */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          flex: '1.1',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '4px 10px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 14,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            GEOPOLITICAL CHOKEPOINT
          </span>
          <span
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.35)',
              border: '1px solid rgba(255, 255, 255, 0.50)',
              color: '#FF8A65',
              padding: '3px 8px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontWeight: 800,
              fontSize: 14,
              whiteSpace: 'nowrap',
            }}
          >
            US vs. China Standoff
          </span>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 900,
            fontSize: 22,
            color: '#FFFFFF',
            lineHeight: 1.15,
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.7)',
          }}
        >
          PANAMA PORTS DEAL
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontWeight: 800,
            fontSize: 16,
            color: '#38BDF8',
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
          }}
        >
          $22.8B Acquisition Value
        </div>
      </div>

      {/* Divider 1 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 2: BlackRock Deal */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          flex: '1.25',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              border: '1px solid rgba(255, 255, 255, 0.40)',
              padding: '3px 8px',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Img
              src={staticFile('blackrock/logos/blackrock_logo_white.svg')}
              style={{ height: 14, objectFit: 'contain' }}
            />
          </div>
          <span
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontSize: 16,
              fontWeight: 900,
              color: '#38BDF8',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
            }}
          >
            Infrastructure Fund
          </span>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.3,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          • Control of Balboa & Cristobal gateway ports
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.9)',
            lineHeight: 1.3,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          • Backed by institutional retirement savings
        </div>
      </div>

      {/* Divider 2 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 3: COSCO Counter */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          flex: '1.25',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              border: '1px solid rgba(255, 255, 255, 0.40)',
              padding: '3px 8px',
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Img
              src={staticFile('blackrock/logos/cosco_logo_white.svg')}
              style={{ height: 14, objectFit: 'contain' }}
            />
          </div>
          <span
            style={{
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontSize: 16,
              fontWeight: 900,
              color: '#FF6B4A',
              textShadow: '0 1px 3px rgba(0, 0, 0, 0.5)',
            }}
          >
            COSCO Counter
          </span>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.3,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          • Beijing national security review launched
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.9)',
            lineHeight: 1.3,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          • State maritime giant demanded veto rights
        </div>
      </div>

      {/* Divider 3 */}
      <div style={{ width: 1.5, height: '70%', backgroundColor: 'rgba(255, 255, 255, 0.35)', flexShrink: 0 }} />

      {/* Zone 4: Thesis Takeaway */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          flex: '1.1',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              padding: '3px 10px',
              borderRadius: 6,
              fontFamily: 'Inter, -apple-system, sans-serif',
              fontSize: 14,
              fontWeight: 900,
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            FINANCIAL STATECRAFT
          </span>
        </div>
        <div
          style={{
            fontFamily: 'Inter, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.3,
            textShadow: '0 1px 4px rgba(0, 0, 0, 0.7)',
          }}
        >
          <span style={{ color: '#FF8A65' }}>THE PATTERN:</span> Ports, power grids & AI centers form the world's physical backbone.
        </div>
      </div>
    </div>
  );
};
