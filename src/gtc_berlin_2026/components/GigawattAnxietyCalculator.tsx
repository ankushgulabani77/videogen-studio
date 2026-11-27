import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Roll, E, SPR } from '../../shared/motion';

export interface GigawattAnxietyCalculatorProps {
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * GigawattAnxietyCalculator
 * 1 GW = $50B capex, $40B revenue, 3-month delay = -$10B cash burn counter.
 * 
 * Rules Enforced:
 * - Anti-AI Design: Zero neon glows, zero CSS blur(), grounded matte shadow.
 * - Mobile-First Readability: Numbers at 48px-52px, labels >= 16px-28px.
 * - Anti-Covering Law: Docked at bottom: 180px, height: 160px, preserves >75% of B-roll.
 * - Tight Lifespan Discipline: 135f (4.5s) default, spring entrance and E.exit decay.
 * - Cinetic Motion: Roll odometers, calibrated SPR.calm spring arrivals.
 */
export const GigawattAnxietyCalculator: React.FC<GigawattAnxietyCalculatorProps> = ({
  durationInFrames = 135,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120, mass: 1 },
  });

  // Graceful exit in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: E.exit,
  });

  const bannerOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' }) * (1 - exitProgress);
  const bannerY = interpolate(enterSpring, [0, 1], [40, 0]) + exitProgress * 30;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        right: 80,
        height: 160,
        backgroundColor: 'rgba(8, 12, 22, 0.94)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderLeft: '6px solid #EF4444',
        borderRadius: 12,
        padding: '16px 36px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        opacity: bannerOpacity,
        transform: `translateY(${bannerY}px)`,
        zIndex: 50,
        ...style,
      }}
    >
      {/* ZONE 1: 1 Gigawatt Capex */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 28,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
            }}
          >
            1 GIGAWATT CLUSTER
          </span>
          <span
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.16)',
              color: '#EF4444',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              fontSize: 16,
              fontFamily: 'Space Mono, monospace',
              fontWeight: 700,
              padding: '3px 10px',
              borderRadius: 4,
              letterSpacing: '0.06em',
            }}
          >
            CAPEX RISK
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 34, fontWeight: 900, color: '#FFFFFF' }}>$50B</span>
          <span style={{ fontSize: 16, fontFamily: 'Space Mono, monospace', color: 'rgba(255,255,255,0.75)' }}>
            CAPEX · $40B/YR TOKEN VALUE
          </span>
        </div>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 2: 3-Month Delay Cash Burn */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 16,
            fontWeight: 700,
            color: '#F87171',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          3-MONTH DEPLOYMENT SLIP
        </span>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontSize: 48, fontWeight: 900, color: '#EF4444' }}>-$</span>
          <Roll
            from={0}
            to={10}
            start={8}
            dur={26}
            fontSize={52}
            fontWeight={900}
            color="#EF4444"
          />
          <span style={{ fontSize: 26, fontWeight: 900, color: '#EF4444' }}>.0 BILLION</span>
        </div>
        <span style={{ fontSize: 15, fontFamily: 'Space Mono, monospace', color: 'rgba(255,255,255,0.75)' }}>
          IDLE CAPITAL + LOST INFERENCE REVENUE
        </span>
      </div>

      <div style={{ width: 1, height: 60, backgroundColor: 'rgba(255, 255, 255, 0.14)' }} />

      {/* ZONE 3: Daily Burn Rate */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
        <span
          style={{
            fontFamily: 'Space Mono, monospace',
            fontSize: 16,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.75)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          DAILY OPPORTUNITY BURN
        </span>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontSize: 38, fontWeight: 900, color: '#FFFFFF' }}>-$111M</span>
          <span style={{ fontSize: 20, fontFamily: 'Space Mono, monospace', color: '#EF4444', fontWeight: 800 }}>/ DAY</span>
        </div>
        <span style={{ fontSize: 15, fontFamily: 'Space Mono, monospace', color: 'rgba(255,255,255,0.75)' }}>
          -$4.6M / HOUR IDLE COST
        </span>
      </div>
    </div>
  );
};
