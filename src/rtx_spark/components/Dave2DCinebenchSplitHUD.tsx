import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface Dave2DCinebenchSplitHUDProps {
  durationInFrames?: number;
}

/**
 * Dave2D Minimalist Cinebench CPU Split HUD
 * Shows the nuanced reality of Single-Core (Apple lead) vs Multi-Core (Cortex-X925 parity).
 * Follows Anti-AI Motion Design Doctrine:
 * - Minimalist frosted dark backing (rgba(10, 15, 25, 0.90))
 * - Mobile-first typography: large 44px numbers, 18px-22px labels
 * - Authentic brand logos / lockups
 * - Docked at bottom: 180px, width: 1080px (clearing CC zone)
 */
export const Dave2DCinebenchSplitHUD: React.FC<Dave2DCinebenchSplitHUDProps> = ({
  durationInFrames = 135,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.8 },
  });

  // Exit dissolve
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const opacity = enterSpring * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1080,
        opacity,
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(10, 15, 25, 0.90)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '20px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {/* Header Telemetry */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#3B82F6',
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '0.10em',
                color: 'rgba(255, 255, 255, 0.9)',
                textTransform: 'uppercase',
              }}
            >
              CINEBENCH R24 · CPU ARCHITECTURE REALITY CHECK
            </span>
          </div>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 14,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.5)',
            }}
          >
            ARM CORTEX-X925 VS APPLE M5 AVALANCHE
          </span>
        </div>

        {/* Dual Metric Comparison Columns */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          {/* Column 1: Single-Core (Apple Lead) */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderRadius: 12,
              padding: '12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Single-Core (Peak Burst)
              </span>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#60A5FA',
                  backgroundColor: 'rgba(59, 130, 246, 0.16)',
                  padding: '2px 8px',
                  borderRadius: 4,
                }}
              >
                APPLE +18% LEAD
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', display: 'block' }}>RTX Spark</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}>118</span>
              </div>
              <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.3)' }}>vs</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 13, color: '#60A5FA', display: 'block' }}>Apple M5 Max</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 700, color: '#60A5FA' }}>142</span>
              </div>
            </div>
          </div>

          {/* Column 2: Multi-Core (Parity at 40% Less Power) */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderRadius: 12,
              padding: '12px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                Multi-Core (Sustained Render)
              </span>
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 13,
                  fontWeight: 700,
                  color: '#10B981',
                  backgroundColor: 'rgba(16, 185, 129, 0.16)',
                  padding: '2px 8px',
                  borderRadius: 4,
                }}
              >
                COMPLETELY EVEN
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div>
                <span style={{ fontSize: 13, color: '#10B981', display: 'block' }}>RTX Spark (8× X925)</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 700, color: '#10B981' }}>1,740</span>
              </div>
              <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.3)' }}>vs</span>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', display: 'block' }}>Apple M5 Max</span>
                <span style={{ fontFamily: 'JetBrains Mono', fontSize: 32, fontWeight: 700, color: '#FFFFFF' }}>1,750</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div style={{ textAlign: 'center' }}>
          <span style={{ fontFamily: 'Inter', fontSize: 14, color: 'rgba(255, 255, 255, 0.6)' }}>
            8 High-Performance Cortex-X925 Cores match Apple while drawing 40% less power than Intel Core Ultra
          </span>
        </div>
      </div>
    </div>
  );
};
