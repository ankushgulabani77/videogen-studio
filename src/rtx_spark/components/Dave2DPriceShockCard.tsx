import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface Dave2DPriceShockCardProps {
  durationInFrames?: number;
}

/**
 * Dave2D-Style Minimalist Price Shock Card
 * Visualizes the $2,600 base vs $6,500 max tier jump in plain, high-contrast typography.
 * Follows Anti-AI Motion Design Doctrine:
 * - 100% transparent or subtle frosted dark backing (rgba(10, 15, 25, 0.88))
 * - 1px hairline structural borders (rgba(255, 255, 255, 0.12))
 * - Mobile-first typography: large 54px-64px prices, 24px-28px specs
 * - Lifespan: ~110 frames with natural spring entrance and smooth exit
 * - Docked at bottom: 180px, height: 160px, width: 1100px (clearing CC zone)
 */
export const Dave2DPriceShockCard: React.FC<Dave2DPriceShockCardProps> = ({
  durationInFrames = 120,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Natural spring entrance physics
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.8 },
  });

  // Smooth exit dissolve (last 15 frames)
  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(enterSpring, [0, 1], [40, 0]);
  const opacity = enterSpring * exitOpacity;

  // Staggered reveal for the $6,500 spike
  const spikeSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 16, stiffness: 180 },
  });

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
          background: 'rgba(10, 15, 25, 0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: 16,
          border: '1px solid rgba(255, 255, 255, 0.14)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          padding: '22px 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Header telemetry bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#76B900', // NVIDIA green
              }}
            />
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: 'rgba(255, 255, 255, 0.9)',
                textTransform: 'uppercase',
              }}
            >
              NVIDIA RTX SPARK · PRICING EQUATION
            </span>
          </div>
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: 15,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.06em',
            }}
          >
            OFFICIAL MSRP SPEC TIER
          </span>
        </div>

        {/* Price comparison columns */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Base Tier */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 16,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.55)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Base Tier (32GB Unified)
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 52,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '-0.02em',
                }}
              >
                $2,600
              </span>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 18,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.5)',
                }}
              >
                ENTRY
              </span>
            </div>
          </div>

          {/* Jump indicator arrow & tag */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              opacity: spikeSpring,
              transform: `scale(${interpolate(spikeSpring, [0, 1], [0.85, 1])})`,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.16)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                borderRadius: 20,
                padding: '4px 14px',
              }}
            >
              <span
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: 16,
                  fontWeight: 700,
                  color: '#F87171',
                  letterSpacing: '0.04em',
                }}
              >
                +$3,900 SPIKE
              </span>
            </div>
            <span
              style={{
                fontSize: 22,
                color: 'rgba(255, 255, 255, 0.4)',
              }}
            >
              ➔
            </span>
          </div>

          {/* Max Tier (128GB Unified) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
            <span
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 16,
                fontWeight: 600,
                color: '#F59E0B',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Full Config (128GB Unified)
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 52,
                  fontWeight: 800,
                  color: '#F59E0B',
                  letterSpacing: '-0.02em',
                }}
              >
                $6,500+
              </span>
              <span
                style={{
                  fontFamily: 'Inter, system-ui, sans-serif',
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#FCD34D',
                }}
              >
                FLAGSHIP
              </span>
            </div>
          </div>
        </div>

        {/* Subtitle context badge */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderRadius: 8,
            padding: '6px 14px',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 15,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: '0.03em',
            }}
          >
            Exceeds Top-Spec M5 Max MacBook Pro + Complete Desktop PC Combined
          </span>
        </div>
      </div>
    </div>
  );
};
