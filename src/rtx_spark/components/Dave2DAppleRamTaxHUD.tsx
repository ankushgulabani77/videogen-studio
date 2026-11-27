import React from 'react';
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AppleLogo, NvidiaLogo } from './BrandLogos';

export interface Dave2DAppleRamTaxHUDProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * Dave2DAppleRamTaxHUD
 * Minimalist Dave2D-style floating memory pricing comparison overlay.
 * Replaces full-screen fake Apple cart web page with a sleek transparent HUD.
 * 
 * Design Standards:
 * - Docked at bottom: 180px (clearing CC zone)
 * - Width: 1040px, Height: ~152px (< 15% screen area, NEVER covering video)
 * - Real 1080p laptop unibody & motherboard video remains 85%+ visible!
 * - Zero CSS backdrop blur shaders (prevents compositor lag)
 * - Authentic vector brand logos (Apple, NVIDIA)
 * - Bold readable pricing numbers (36px)
 * - ZERO emojis
 */
export const Dave2DAppleRamTaxHUD: React.FC<Dave2DAppleRamTaxHUDProps> = ({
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

  // Staggered rows
  const row1Spring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { stiffness: 220, damping: 22 },
  });

  const row2Spring = spring({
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
          width: 1040,
          backgroundColor: 'rgba(10, 15, 25, 0.88)',
          borderRadius: 14,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '14px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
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
            128GB UNIFIED MEMORY // HARDWARE UPGRADE COST
          </span>

          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 12,
              fontWeight: 800,
              color: '#F87171',
              letterSpacing: '0.06em',
            }}
          >
            APPLE RAM TAX COMPARISON
          </span>
        </div>

        {/* Row 1: Apple MacBook Pro 16 Upgrade Cost */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 0',
            opacity: row1Spring,
            transform: `translateX(${(1 - row1Spring) * -14}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <AppleLogo size={22} color="#FFFFFF" />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 18,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '0.02em',
                }}
              >
                APPLE MACBOOK PRO 16 (M4 / M5 MAX)
              </span>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.55)',
                }}
              >
                Base 36GB Config Requires +$1,600 Surcharge For 128GB
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#F87171',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                }}
              >
                +$1,600
              </span>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#F87171',
                }}
              >
                RAM TAX
              </span>
            </div>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.50)',
              }}
            >
              $4,199 Total Laptop Cost
            </span>
          </div>
        </div>

        {/* Hairline Divider */}
        <div style={{ height: 1, backgroundColor: 'rgba(255, 255, 255, 0.10)' }} />

        {/* Row 2: NVIDIA RTX Spark N1X Included Base */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '2px 0',
            opacity: row2Spring,
            transform: `translateX(${(1 - row2Spring) * -14}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <NvidiaLogo size={22} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 18,
                    fontWeight: 800,
                    color: '#FFFFFF',
                    letterSpacing: '0.02em',
                  }}
                >
                  NVIDIA RTX SPARK (SURFACE ULTRA / MSI)
                </span>
                <span
                  style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.16)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    color: '#34D399',
                    fontFamily: 'monospace',
                    fontSize: 11,
                    fontWeight: 800,
                    padding: '2px 8px',
                    borderRadius: 4,
                  }}
                >
                  ZERO SURCHARGE
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.55)',
                }}
              >
                128GB Unified LPDDR5X Soldered Direct On Interposer
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34,
                  fontWeight: 900,
                  color: '#10B981',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                }}
              >
                INCLUDED
              </span>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#10B981',
                }}
              >
                BASE TIER
              </span>
            </div>
            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.50)',
              }}
            >
              $1,799 Total System Price
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
