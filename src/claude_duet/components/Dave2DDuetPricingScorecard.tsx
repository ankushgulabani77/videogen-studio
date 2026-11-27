import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ClaudeSparkLogo } from './BrandLogos';
import { E, MaskRise, Roll, SPR, tw } from '../../shared/motion';

export interface Dave2DDuetPricingScorecardProps {
  /** Timeline frame when scorecard triggers */
  startFrame?: number;
  /** Lifespan in frames (strictly 105-125 frames @ 30fps) */
  durationInFrames?: number;
  /** Force local active state */
  forceActive?: boolean;
  /** Docking alignment */
  dockPosition?: 'bottom' | 'center';
  /** Custom style overrides */
  style?: React.CSSProperties;
}

/**
 * Dave2DDuetPricingScorecard
 * 
 * Dave2D-style minimalist transparent spec table comparing:
 * 1. Claude Pro ($20/mo)
 * 2. Claude Max / Team ($100 - $200/mo) [Hero Model]
 * 3. API & BYO-Cloud (Pay-As-You-Go)
 * 
 * Features:
 * - 100% transparent / frosted dark backing (rgba(10, 14, 24, 0.88))
 * - Crisp 1px hairline horizontal divider rules, ZERO vertical box lines
 * - 2.5D/3D Perspective Stage: perspective(1400px) rotateX(5.5deg) rotateY(-5deg) translateZ(22px)
 * - Mechanical odometer rolling counters (<Roll>) for prices ($20, $100-$200)
 * - Mobile-first typography: legible tier headers, bold high-contrast bullets
 * - Screen occupancy ~20%, docked at bottom: 180px
 */
export const Dave2DDuetPricingScorecard: React.FC<Dave2DDuetPricingScorecardProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  forceActive = false,
  dockPosition = 'bottom',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Lifespan guard
  if (!forceActive && startFrame > 0) {
    if (currentFrame < startFrame || currentFrame >= startFrame + durationInFrames) {
      return null;
    }
  }

  const localFrame = forceActive || startFrame === 0 ? currentFrame : currentFrame - startFrame;

  // 1. Entrance Spring (Cinetic SPR.calm: damping 18, stiffness 140)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 1 },
  });

  // 2. Smooth Exit Slide & Fade (last 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  // 3. 3D Spatial Transforms
  const enterRotateX = interpolate(enterSpring, [0, 1], [14, 5.5]);
  const enterRotateY = interpolate(enterSpring, [0, 1], [-14, -5]);
  const enterTranslateZ = interpolate(enterSpring, [0, 1], [0, 22]);
  const enterTranslateY = interpolate(enterSpring, [0, 1], [42, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 28]);

  // Subtle organic float in 3D space
  const idleHoverY = Math.sin(localFrame * 0.08) * 1.5;
  const idleHoverZ = Math.cos(localFrame * 0.06) * 1.2;

  const opacity = enterSpring * (1 - exitProgress);

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: dockPosition === 'center' ? '50%' : 180,
        transform:
          dockPosition === 'center'
            ? 'translate(-50%, 50%)'
            : 'translateX(-50%)',
        perspective: 1400,
        zIndex: 50,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: `translateY(${enterTranslateY + exitTranslateY + idleHoverY}px) translateZ(${
            enterTranslateZ + idleHoverZ
          }px) rotateX(${enterRotateX}deg) rotateY(${enterRotateY}deg)`,
          opacity,
          width: 1180,
          background: 'rgba(10, 14, 26, 0.88)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 18,
          boxShadow:
            '0 28px 75px rgba(0, 0, 0, 0.85), 0 10px 24px rgba(0, 0, 0, 0.55), 0 1px 1px rgba(255, 255, 255, 0.16) inset',
          padding: '24px 32px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Top Header: Badge + Dave2D Minimalism */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ClaudeSparkLogo size={30} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: '0.06em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              Claude Duet & Opus 5.5 Commercial Verdict
            </span>
            <span
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#D97757',
                backgroundColor: 'rgba(217, 119, 87, 0.18)',
                border: '1px solid rgba(217, 119, 87, 0.45)',
                borderRadius: 4,
                padding: '3px 8px',
              }}
            >
              ACT 5 PRICING
            </span>
          </div>

          <span
            style={{
              fontFamily: 'ui-monospace, monospace',
              fontSize: 13,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: '0.06em',
            }}
          >
            DAVE2D MINIMALIST SCORECARD
          </span>
        </div>

        {/* 3 Tier Spec Cards (Dave2D Minimalist Layout) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.25fr 1fr',
            gap: 20,
            alignItems: 'stretch',
          }}
        >
          {/* Tier 1: Claude Pro */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              padding: '16px 18px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.10)',
            }}
          >
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              CLAUDE PRO (CHATBOT)
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <Roll
                from={0}
                to={20}
                start={Math.min(localFrame, 6)}
                dur={24}
                prefix="$"
                suffix="/mo"
                fontSize={48}
                fontWeight={900}
                color="#FFFFFF"
              />
            </div>

            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 15,
                color: '#CBD5E1',
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              • Reactive user chat interface<br />
              • Standard Claude 3.5 Sonnet<br />
              • Manual prompt execution
            </div>
          </div>

          {/* Tier 2: Claude Max / Team (The Hero Duet Tier) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              padding: '16px 20px',
              backgroundColor: 'rgba(217, 119, 87, 0.12)',
              borderRadius: 14,
              border: '1px solid rgba(217, 119, 87, 0.55)',
              boxShadow: '0 8px 24px rgba(217, 119, 87, 0.15)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  color: '#D97757',
                  textTransform: 'uppercase',
                }}
              >
                CLAUDE MAX / DUET
              </div>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#10B981',
                  backgroundColor: 'rgba(16, 185, 129, 0.22)',
                  padding: '3px 8px',
                  borderRadius: 4,
                }}
              >
                HERO TIER
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <Roll
                from={0}
                to={100}
                start={Math.min(localFrame, 10)}
                dur={26}
                prefix="$"
                suffix="–$200/mo"
                fontSize={48}
                fontWeight={900}
                color="#FFFFFF"
              />
            </div>

            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 15,
                color: '#FFFFFF',
                lineHeight: 1.45,
                fontWeight: 600,
              }}
            >
              • Dedicated 24/7 Cloud VM on Opus 5.5<br />
              • 6,000+ connectors polled asynchronously<br />
              • Human permission gates & 0% battery drain
            </div>
          </div>

          {/* Tier 3: API & Custom VM */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              padding: '16px 18px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.10)',
            }}
          >
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              ANTHROPIC API ENGINE
            </div>

            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
              }}
            >
              Pay-Per-Token
            </div>

            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 15,
                color: '#CBD5E1',
                lineHeight: 1.45,
                fontWeight: 500,
              }}
            >
              • BYO Cloud Infrastructure & MCP<br />
              • Full programmatic Opus 5.5 access<br />
              • Custom enterprise rate limits
            </div>
          </div>
        </div>

        {/* Bottom Strip: Dave2D Bottom Line */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: 10,
          }}
        >
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 15,
              fontWeight: 700,
              color: '#CBD5E1',
              letterSpacing: '0.02em',
            }}
          >
            VERDICT: DEDICATED VM REPLACES A $10,000/MO JUNIOR EXECUTIVE AIDE
          </span>

          <span
            style={{
              fontFamily: 'ui-monospace, monospace',
              fontSize: 13,
              fontWeight: 800,
              color: '#D97757',
              letterSpacing: '0.06em',
            }}
          >
            100X ARBITRAGE OVER HUMAN HIRING
          </span>
        </div>
      </div>
    </div>
  );
};
