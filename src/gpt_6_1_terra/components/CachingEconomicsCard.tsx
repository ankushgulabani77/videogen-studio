import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, Roll, SPR, tw } from '../../shared/motion';
import { OpenAILogo, TerraOrbitalEmblem } from './BrandLogos';

export interface CachingEconomicsCardProps {
  startFrame?: number;
  durationInFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

/**
 * CachingEconomicsCard
 * 
 * Scene 3.3 Dave2D Minimalist Comparison Card:
 * - Highlights the 95% prompt caching revolution:
 *   * STANDARD INPUT: $1.00 / 1M
 *   * CACHED INPUT: $0.05 / 1M (95% DISCOUNT)
 *   * WEEKLY USAGE DRAIN: < 4%
 * - Minimalist Dave2D aesthetic: 1px hairline dividers, transparent frosted backing
 * - Cinetic Mechanical Odometer (<Roll>) for the 95% discount and token figures
 * - Mobile-first typography: 48px bold metric, 32px key spec label
 * - Screen occupancy strictly < 20% (docked at bottom: 180px)
 */
export const CachingEconomicsCard: React.FC<CachingEconomicsCardProps> = ({
  startFrame = 0,
  durationInFrames = 125,
  accentColor = '#10B981',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: critically damped, no bounce on type)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit Slide & Fade in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  const opacity = enterSpring * (1 - exitProgress);
  const translateY =
    interpolate(enterSpring, [0, 1], [35, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1140,
        height: 138,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 16,
        padding: '13px 24px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Top Header Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <OpenAILogo size={22} color={accentColor} />
          <TerraOrbitalEmblem size={22} color={accentColor} />
          <span
            style={{
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            PROMPT CACHING API ECONOMICS
          </span>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: accentColor,
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 4,
              padding: '2px 6px',
            }}
          >
            CONTINUOUS SCREENSHOT PIPELINE
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              fontFamily: 'ui-monospace, monospace',
              color: 'rgba(255, 255, 255, 0.55)',
            }}
          >
            30 SCREENSHOTS/MIN = 150K TOKENS / 10 MIN
          </span>
        </div>
      </div>

      {/* Main Metric Zone */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1px 1.4fr 1px 1.1fr',
          alignItems: 'center',
          gap: 20,
          height: 74,
        }}
      >
        {/* Metric 1: STANDARD INPUT */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: '#FFFFFF',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              $1.00
            </span>
            <span
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
              / 1M
            </span>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginTop: 4,
            }}
          >
            STANDARD INPUT
          </span>
        </div>

        {/* Divider 1 */}
        <div style={{ height: 48, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Metric 2: CACHED INPUT ($0.05 / 1M with 95% DISCOUNT) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span
                style={{
                  fontSize: 48,
                  fontWeight: 800,
                  color: accentColor,
                  fontFamily: 'Inter, sans-serif',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                }}
              >
                $0.05
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: accentColor,
                  fontFamily: 'ui-monospace, monospace',
                }}
              >
                / 1M
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: accentColor,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                marginTop: 4,
              }}
            >
              CACHED INPUT RATE
            </span>
          </div>

          {/* 95% OFF Badge with Roll Odometer */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(16, 185, 129, 0.36)',
              borderRadius: 8,
              padding: '6px 10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span style={{ fontSize: 26, fontWeight: 800, color: accentColor }}>-</span>
              <Roll
                from={50}
                to={95}
                start={8}
                dur={26}
                suffix="%"
                fontSize={26}
                fontWeight={800}
                color={accentColor}
              />
            </div>
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 800,
                color: accentColor,
                letterSpacing: '0.06em',
              }}
            >
              DISCOUNT
            </span>
          </div>
        </div>

        {/* Divider 2 */}
        <div style={{ height: 48, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Metric 3: WEEKLY USAGE DRAIN: < 4% */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span
              style={{
                fontSize: 48,
                fontWeight: 800,
                color: '#38BDF8',
                fontFamily: 'Inter, sans-serif',
                lineHeight: 1,
                letterSpacing: '-0.02em',
              }}
            >
              &lt; 4%
            </span>
            <span
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
              }}
            >
              DRAIN
            </span>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.55)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              marginTop: 4,
            }}
          >
            All-Afternoon Stress Run
          </span>
        </div>
      </div>
    </div>
  );
};
