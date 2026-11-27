import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AppleLogo, AsusRogLogo, MicrosoftLogo } from './BrandLogos';

export interface Dave2DBatteryDuelHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * Dave2DBatteryDuelHUD
 * Minimalist Dave2D-style floating battery runtime comparison overlay.
 * 
 * Design Standards:
 * - 100% transparent or subtle frosted dark backing (rgba(10, 15, 25, 0.88))
 * - Docked at bottom: 180px (clearing CC zone), height <= 160px, width 1080px
 * - Occupies < 15% of screen so live laptop B-roll remains visible behind it!
 * - Crisp 1px hairline horizontal divider rules, ZERO vertical box lines
 * - ZERO CSS backdrop blur shaders (prevents compositor lag)
 * - Authentic vector brand logos (Apple, Microsoft, ASUS ROG)
 * - Large, bold editorial numbers (38px) in crisp white (#FFFFFF)
 * - ZERO emojis (no battery or lightning emojis)
 * - Natural spring entrance and graceful exit during final 14 frames
 */
export const Dave2DBatteryDuelHUD: React.FC<Dave2DBatteryDuelHUDProps> = ({
  durationInFrames = 120,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance Spring
  const entrance = spring({
    frame,
    fps,
    config: { stiffness: 210, damping: 20 },
  });

  // Exit interpolation in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 20]);

  // Staggered row reveals
  const row1Spring = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { stiffness: 220, damping: 22 },
  });

  const row2Spring = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { stiffness: 220, damping: 22 },
  });

  const row3Spring = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: { stiffness: 220, damping: 22 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: entrance * exitOpacity,
        transform: `translateY(${(1 - entrance) * 26 + exitTranslateY}px)`,
        pointerEvents: 'none',
        zIndex: 70,
        ...style,
      }}
    >
      <div
        style={{
          width: 1080,
          backgroundColor: 'rgba(10, 15, 25, 0.88)',
          borderRadius: 14,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '12px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 6,
          }}
        >
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: '0.14em',
              color: 'rgba(255, 255, 255, 0.65)',
              textTransform: 'uppercase',
            }}
          >
            150-NIT WEB & OFFICE RUNTIME // REAL-WORLD BATTERY DURATION
          </span>

          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#38BDF8',
              textTransform: 'uppercase',
            }}
          >
            CONTINUOUS WORKLOAD TEST
          </span>
        </div>

        {/* Row 1: Apple MacBook Pro 16 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 0',
            opacity: row1Spring,
            transform: `translateX(${(1 - row1Spring) * -12}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AppleLogo size={18} color="#CBD5E1" />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 15,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '0.02em',
              }}
            >
              APPLE MACBOOK PRO 16 (M4 / M5 PRO)
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: 'rgba(255, 255, 255, 0.45)',
              }}
            >
              100Wh Battery · Single Fan Low RPM
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 26,
                fontWeight: 900,
                color: '#38BDF8',
                letterSpacing: '-0.02em',
              }}
            >
              18.2
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 800,
                color: '#7DD3FC',
              }}
            >
              HOURS
            </span>
          </div>
        </div>

        {/* Hairline Divider 1 */}
        <div style={{ height: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)' }} />

        {/* Row 2: Microsoft Surface Laptop Ultra (RTX Spark N1X) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 0',
            opacity: row2Spring,
            transform: `translateX(${(1 - row2Spring) * -12}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MicrosoftLogo size={18} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 15,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                SURFACE LAPTOP ULTRA (RTX SPARK ARM)
              </span>
              <span
                style={{
                  backgroundColor: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#34D399',
                  fontFamily: 'monospace',
                  fontSize: 10,
                  fontWeight: 800,
                  padding: '1px 6px',
                  borderRadius: 4,
                }}
              >
                CLASS LEADER
              </span>
            </div>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: 'rgba(255, 255, 255, 0.45)',
              }}
            >
              82Wh Battery · Fanless 8W Idle ARM
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 26,
                fontWeight: 900,
                color: '#10B981',
                letterSpacing: '-0.02em',
              }}
            >
              24.5
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 800,
                color: '#34D399',
              }}
            >
              HOURS
            </span>
          </div>
        </div>

        {/* Hairline Divider 2 */}
        <div style={{ height: 1, backgroundColor: 'rgba(255, 255, 255, 0.08)' }} />

        {/* Row 3: ASUS ROG Zephyrus G16 (x86 + RTX 4070) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 0',
            opacity: row3Spring,
            transform: `translateX(${(1 - row3Spring) * -12}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AsusRogLogo size={20} color="#F87171" />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 15,
                fontWeight: 800,
                color: '#94A3B8',
                letterSpacing: '0.02em',
              }}
            >
              ASUS ROG ZEPHYRUS G16 (x86 + RTX 4070)
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: 'rgba(255, 255, 255, 0.40)',
              }}
            >
              90Wh Battery · 28W x86 Idling Overhead
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 26,
                fontWeight: 900,
                color: '#F87171',
                letterSpacing: '-0.02em',
              }}
            >
              5.8
            </span>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 800,
                color: '#FCA5A5',
              }}
            >
              HOURS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
