import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, Roll, SPR, tw } from '../../shared/motion';
import { ClaudeSparkLogo, OpenRouterLogo } from './BrandLogos';

export interface OpenRouterShiftCardProps {
  startFrame?: number;
  durationInFrames?: number;
  position?: 'right' | 'left';
  style?: React.CSSProperties;
}

/**
 * OpenRouterShiftCard
 * 
 * Scene 1.4 Side-Docked Telemetry Card:
 * - Highlights the market catalyst: OPENROUTER SHIFT: CLAUDE OPUS 5.5 USAGE UP 3.6X
 * - Screen occupancy strictly < 15% (side-docked column width 420px, leaving 75%+ screen open)
 * - Matte physical drop shadow + 1px hairline structural borders
 * - Cinetic Mechanical Odometer (<Roll>) for the 3.6x usage multiplier
 * - Mobile-first typography: 54px bold metric, 32px key punchline label
 */
export const OpenRouterShiftCard: React.FC<OpenRouterShiftCardProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  position = 'right',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: no overshoot on type)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit Slide & Fade in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  const opacity = enterSpring * (1 - exitProgress);
  const isRight = position === 'right';
  const slideInX = isRight ? 40 : -40;
  const translateX = interpolate(enterSpring, [0, 1], [slideInX, 0]);
  const translateY = interpolate(exitProgress, [0, 1], [0, 15]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        [isRight ? 'right' : 'left']: 80,
        transform: `translateX(${translateX}px) translateY(${translateY}px)`,
        width: 420,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        background: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 16,
        padding: '20px 24px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Header Lockup */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <OpenRouterLogo size={26} color="#818CF8" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.08em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              OPENROUTER RADAR
            </span>
            <span
              style={{
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                color: 'rgba(255, 255, 255, 0.5)',
                letterSpacing: '0.04em',
              }}
            >
              GLOBAL API TRAFFIC LEAK
            </span>
          </div>
        </div>

        <div
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            fontWeight: 700,
            color: '#F43F5E',
            backgroundColor: 'rgba(244, 63, 94, 0.14)',
            border: '1px solid rgba(244, 63, 94, 0.3)',
            borderRadius: 4,
            padding: '2px 6px',
            letterSpacing: '0.06em',
          }}
        >
          LIVE SHIFT
        </div>
      </div>

      {/* Target Model Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <ClaudeSparkLogo size={28} color="#D97757" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '-0.01em',
            }}
          >
            Claude Opus 5.5
          </span>
          <span
            style={{
              fontSize: 12,
              fontFamily: 'ui-monospace, monospace',
              color: '#D97757',
              fontWeight: 600,
            }}
          >
            Anthropic Autonomous Coding
          </span>
        </div>
      </div>

      {/* Main Big Metric: 3.6x SURGE */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          background: 'rgba(217, 119, 87, 0.08)',
          border: '1px solid rgba(217, 119, 87, 0.24)',
          borderRadius: 12,
          padding: '12px 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
          <Roll
            from={1}
            to={3}
            start={8}
            dur={20}
            fontSize={54}
            fontWeight={800}
            color="#FFFFFF"
          />
          <span
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: '#FFFFFF',
              fontFamily: 'Inter, sans-serif',
              lineHeight: 1,
            }}
          >
            .6x
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#F43F5E',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            SURGE
          </span>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.6)',
              marginTop: 4,
            }}
          >
            POST-LAUNCH TRAFFIC
          </span>
        </div>
      </div>

      {/* Subtext: Strategic Context */}
      <div
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: 'rgba(255, 255, 255, 0.7)',
          lineHeight: 1.45,
          borderLeft: '2px solid rgba(16, 185, 129, 0.6)',
          paddingLeft: 10,
        }}
      >
        Triggered OpenAI response: release of <strong style={{ color: '#10B981' }}>Terra</strong> at 1/10th Astra price to reclaim autonomous workloads.
      </div>
    </div>
  );
};
