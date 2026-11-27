import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { E, MaskRise, Roll, tw } from '../../shared/motion';
import { ClaudeSparkLogo, ShieldIcon } from './BrandLogos';

export interface ExecutiveBriefingCard3DProps {
  /** Timeline frame when HUD triggers */
  startFrame?: number;
  /** Lifespan in frames (strictly 105-125 frames @ 30fps) */
  durationInFrames?: number;
  /** Force local active state */
  forceActive?: boolean;
  /** Docking alignment */
  dockPosition?: 'bottom' | 'bottom-right' | 'right';
  /** Weekly revenue in thousands (e.g. 159 -> $159K) */
  revenueValue?: number;
  /** Cash runway in months (e.g. 12 -> 12 MO) */
  runwayMonths?: number;
  /** Team headcount (e.g. 95) */
  teamCount?: number;
  /** Active subscriptions count (e.g. 2681) */
  subscriptionsCount?: number;
  /** Custom style overrides */
  style?: React.CSSProperties;
}

/**
 * ExecutiveBriefingCard3D
 * 
 * 2.5D/3D Tactical Overlay floating ON TOP of morning coffee / desk / laptop footage.
 * Explains the 5:30 AM executive briefing synthesized autonomously overnight.
 * 
 * Features:
 * - CSS 3D Transforms: perspective(1400px) rotateX(8deg) rotateY(-11deg) translateZ(24px)
 * - 4 Mechanical Cinetic <Roll> odometer columns:
 *   * $159K Weekly Revenue
 *   * 12 MO Cash Runway
 *   * 95 Engineering Team
 *   * 2,681 Active Subscriptions
 * - Staggered kinetic typography emergence (<MaskRise>)
 * - Docked at bottom: 180px (clearing CC zone)
 * - Mobile-first typography: all labels >= 32px or bold high contrast
 */
export const ExecutiveBriefingCard3D: React.FC<ExecutiveBriefingCard3DProps> = ({
  startFrame = 0,
  durationInFrames = 115,
  forceActive = false,
  dockPosition = 'bottom',
  revenueValue = 159,
  runwayMonths = 12,
  teamCount = 95,
  subscriptionsCount = 2681,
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

  // 1. Entrance Spring (Cinetic SPR.calm / firm)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 1 },
  });

  // 2. Smooth Exit Slide & Fade (last 14 frames)
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  // 3. 3D Spatial Transforms
  const enterRotateX = interpolate(enterSpring, [0, 1], [15, 7]);
  const enterRotateY = interpolate(enterSpring, [0, 1], [-19, -9]);
  const enterTranslateZ = interpolate(enterSpring, [0, 1], [0, 24]);
  const enterTranslateY = interpolate(enterSpring, [0, 1], [46, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 32]);

  // Subtle organic float in 3D space
  const idleHoverY = Math.sin(localFrame * 0.08) * 1.5;
  const idleHoverZ = Math.cos(localFrame * 0.06) * 1.2;

  const opacity = enterSpring * (1 - exitProgress);

  // Docking positions
  const dockStyle: React.CSSProperties =
    dockPosition === 'right'
      ? { right: 80, top: '50%', transform: 'translateY(-50%)' }
      : dockPosition === 'bottom-right'
      ? { right: 80, bottom: 180 }
      : { left: '50%', transform: 'translateX(-50%)', bottom: 180 };

  return (
    <div
      style={{
        position: 'absolute',
        ...dockStyle,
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
          width: 1080,
          background: 'rgba(12, 16, 28, 0.86)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 18,
          boxShadow:
            '0 28px 70px rgba(0, 0, 0, 0.82), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
          padding: '22px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Top Header: Badge + Autonomous Synthesis Tag */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ClaudeSparkLogo size={32} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                Autonomous Executive Briefing
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#D97757',
                  backgroundColor: 'rgba(217, 119, 87, 0.16)',
                  border: '1px solid rgba(217, 119, 87, 0.35)',
                  borderRadius: 4,
                  padding: '2px 8px',
                }}
              >
                5:30 AM SYNTHESIS
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                boxShadow: '0 0 8px rgba(16, 185, 129, 0.7)',
              }}
            />
            <span
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.05em',
                color: '#10B981',
              }}
            >
              PREPARED OFFLINE
            </span>
          </div>
        </div>

        {/* 4 Mechanical Odometer Metric Columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 18,
            alignItems: 'stretch',
          }}
        >
          {/* Metric 1: Weekly Revenue */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              padding: '12px 14px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              WEEKLY REVENUE
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <Roll
                from={0}
                to={revenueValue}
                start={Math.min(localFrame, 6)}
                dur={28}
                prefix="$"
                suffix="K"
                fontSize={38}
                fontWeight={800}
                color="#FFFFFF"
              />
            </div>
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: '#10B981',
              }}
            >
              +18.4% WOW ARR
            </div>
          </div>

          {/* Metric 2: Cash Runway */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              padding: '12px 14px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              CASH RUNWAY
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <Roll
                from={0}
                to={runwayMonths}
                start={Math.min(localFrame, 10)}
                dur={26}
                suffix=" MO"
                fontSize={38}
                fontWeight={800}
                color="#FFFFFF"
              />
            </div>
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: '#38BDF8',
              }}
            >
              SERIES-A STABLE
            </div>
          </div>

          {/* Metric 3: Engineering Team */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              padding: '12px 14px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              CORE HEADCOUNT
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <Roll
                from={0}
                to={teamCount}
                start={Math.min(localFrame, 14)}
                dur={24}
                fontSize={38}
                fontWeight={800}
                color="#FFFFFF"
              />
            </div>
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: '#D97757',
              }}
            >
              +4 OFFERS PENDING
            </div>
          </div>

          {/* Metric 4: Active Subscriptions */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              padding: '12px 14px',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#94A3B8',
                textTransform: 'uppercase',
              }}
            >
              PAID SUBSCRIPTIONS
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <Roll
                from={0}
                to={subscriptionsCount}
                start={Math.min(localFrame, 18)}
                dur={28}
                group=","
                fontSize={38}
                fontWeight={800}
                color="#FFFFFF"
              />
            </div>
            <div
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                color: '#10B981',
              }}
            >
              ZERO CHURN FLAG
            </div>
          </div>
        </div>

        {/* Bottom Strip: Masked Emergence Headline */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: 10,
          }}
        >
          <MaskRise
            text="3 CRITICAL ALERTS RESOLVED OVERNIGHT • 0 MANUAL INTERVENTIONS"
            start={14}
            dur={16}
            fontSize={13}
            fontWeight={700}
            color="#94A3B8"
          />

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldIcon size={16} status="active" />
            <span
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 600,
                color: '#D97757',
                letterSpacing: '0.06em',
              }}
            >
              1 DRAFTED ACTION BLOCKED AT GATE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
