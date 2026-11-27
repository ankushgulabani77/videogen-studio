import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, Roll, SPR, tw } from '../../shared/motion';
import { OpenAILogo, TerminalCLIIcon, TerraOrbitalEmblem } from './BrandLogos';

export interface AgentsLastExamCardProps {
  startFrame?: number;
  durationInFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

/**
 * AgentsLastExamCard
 * 
 * Scene 4.3 Dave2D Floating Benchmark Comparison Callout:
 * - Highlights the 4-Model benchmark surprise:
 *   * AGENT'S LAST EXAM (MEDIUM): +15 PTS OVER GPT-5.6 TERRA
 *   * MATCHES ASTRA AT 1/10TH PRICE
 *   * TERMINAL-BENCH SCIENCE: TERRA ($1) BEATS GPT-6.1 SOL ($2)
 *   * TERMINAL-BENCH 4.0: 21.5% -> 50.3%
 * - Minimalist Dave2D floating typography + 1px hairline rules
 * - Cinetic Mechanical Odometer (<Roll>) for point gains (+15 PTS) and surge (21.5% -> 50.3%)
 * - Mobile-first typography: 48px bold metrics, 32px key spec labels
 * - Screen occupancy strictly < 20% (docked at bottom: 180px)
 */
export const AgentsLastExamCard: React.FC<AgentsLastExamCardProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  accentColor = '#10B981',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: no bounce on typography)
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
        width: 1180,
        height: 140,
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
            AGENT'S LAST EXAM & BENCHMARK MATRIX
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
            MEDIUM & ULTRA REASONING EFFORT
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
            MATCHES ASTRA AT 1/10TH PRICE
          </span>
        </div>
      </div>

      {/* Main Metric Zone: 3 Pillars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1px 1.1fr 1px 1.2fr',
          alignItems: 'center',
          gap: 20,
          height: 78,
        }}
      >
        {/* Pillar 1: +15 PTS OVER GPT-5.6 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <Roll
                from={0}
                to={15}
                start={8}
                dur={26}
                prefix="+"
                suffix=" PTS"
                fontSize={46}
                fontWeight={800}
                color={accentColor}
              />
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Over GPT-5.6 Terra (Medium)
            </span>
          </div>
        </div>

        {/* Divider 1 */}
        <div style={{ height: 50, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Pillar 2: TERMINAL-BENCH SCIENCE: TERRA ($1) BEATS SOL ($2) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <TerminalCLIIcon size={32} color="#38BDF8" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.1,
                }}
              >
                TERRA BEATS SOL
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'ui-monospace, monospace',
                fontWeight: 700,
                color: '#38BDF8',
                letterSpacing: '0.04em',
                marginTop: 2,
              }}
            >
              Science Bench · $1 vs $2 Model
            </span>
          </div>
        </div>

        {/* Divider 2 */}
        <div style={{ height: 50, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Pillar 3: TERMINAL-BENCH 4.0: 21.5% -> 50.3% */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.45)',
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                21.5% →
              </span>
              <Roll
                from={22}
                to={50}
                start={12}
                dur={28}
                suffix="%"
                fontSize={46}
                fontWeight={800}
                color="#F59E0B"
              />
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.6)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Terminal-Bench 4.0 (High Effort)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
