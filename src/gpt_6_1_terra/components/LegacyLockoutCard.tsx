import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, SPR, tw } from '../../shared/motion';
import { GhostCursorIcon, SpeedBoltIcon } from './BrandLogos';

export interface LegacyLockoutCardProps {
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * LegacyLockoutCard
 * 
 * Scene 2.2 Lower-Third Warning HUD:
 * - Details the core frustration: LEGACY LATENCY: 8s - 14s · MOUSE HIJACK: 100%
 * - Contrasts with Terra's breakthrough: <1.95s Reflex & Independent Ghost Cursor
 * - Screen occupancy strictly < 20% (docked at bottom: 180px, width 1140px)
 * - Matte physical drop shadow + 1px hairline structural borders
 * - Restrained amber/red alert accents without fluorescent neon
 * - Mobile-first typography: 48px bold metric, 32px key punchline label
 */
export const LegacyLockoutCard: React.FC<LegacyLockoutCardProps> = ({
  startFrame = 0,
  durationInFrames = 120,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // 1. Entrance Spring (Cinetic SPR.calm: crisp settle, no overshoot on type)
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
      {/* Header Row */}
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
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)',
            }}
          />
          <span
            style={{
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            COMPUTER USE LATENCY & CONTROL AUDIT
          </span>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              color: '#EF4444',
              backgroundColor: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: 4,
              padding: '2px 6px',
            }}
          >
            LEGACY ARCHITECTURE FAILURE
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
            SCREEN LOCKOUT COMPARISON
          </span>
        </div>
      </div>

      {/* Main Metric Zone */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 1px 1.2fr 1px 1fr',
          alignItems: 'center',
          gap: 20,
          height: 74,
        }}
      >
        {/* Metric 1: LEGACY LATENCY */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 8,
              background: 'rgba(239, 68, 68, 0.14)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              fontWeight: 800,
              color: '#EF4444',
            }}
          >
            !
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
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
                8s - 14s
              </span>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#EF4444',
                  letterSpacing: '-0.02em',
                }}
              >
                LATENCY
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.55)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Menus timeout · Spinners vanish
            </span>
          </div>
        </div>

        {/* Divider 1 */}
        <div style={{ height: 48, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Metric 2: MOUSE HIJACK 100% */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <GhostCursorIcon size={34} color="#F59E0B" isGhost={false} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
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
                100%
              </span>
              <span
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: '#F59E0B',
                  letterSpacing: '-0.02em',
                }}
              >
                HIJACK
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'rgba(255, 255, 255, 0.55)',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Hostage screen · Zero multitasking
            </span>
          </div>
        </div>

        {/* Divider 2 */}
        <div style={{ height: 48, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Solution: TERRA DUAL CURSOR */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <SpeedBoltIcon size={32} color="#10B981" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: '#10B981',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                &lt; 1.95s
              </span>
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              Dual Cursor Non-Blocking
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
