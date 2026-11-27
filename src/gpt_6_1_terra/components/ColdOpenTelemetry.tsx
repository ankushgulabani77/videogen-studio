import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, Roll, SPR, tw } from '../../shared/motion';
import { Cube3DIcon, OpenAILogo, SpeedBoltIcon, TerraOrbitalEmblem } from './BrandLogos';

export interface ColdOpenTelemetryProps {
  startFrame?: number;
  durationInFrames?: number;
  accentColor?: string;
  style?: React.CSSProperties;
}

/**
 * ColdOpenTelemetry
 * 
 * Scene 1.1 Lower-Third Telemetry Banner:
 * - Highlights the core metric paradox: 3x FASTER · 1/10TH COST · 56s 3D SYNTHESIS
 * - Screen occupancy strictly < 20% (docked at bottom: 180px, clearing 160px CC zone)
 * - Matte physical drop shadow + 1px hairline structural borders
 * - Cinetic Mechanical Odometer (<Roll>) for integer metrics (3x speedup, 56s 3D render)
 * - 100% Mobile-readable: 52px bold numbers, 32px key spec labels
 */
export const ColdOpenTelemetry: React.FC<ColdOpenTelemetryProps> = ({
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

  // 1. Entrance Spring (Cinetic SPR.calm: no overshoot on typography)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // 2. Exit Slide & Fade in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  const opacity = enterSpring * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [35, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        width: 1180,
        height: 142,
        zIndex: 50,
        pointerEvents: 'none',
        opacity,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: 'rgba(8, 12, 22, 0.96)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 16,
        padding: '13px 24px',
        boxShadow: '0 24px 60px rgba(0, 0, 0, 0.88), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        fontFamily: 'Inter, -apple-system, sans-serif',
        ...style,
      }}
    >
      {/* Top Header Row: Model Lockup & Category Tag */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: 6,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <OpenAILogo size={20} color={accentColor} />
          <TerraOrbitalEmblem size={20} color={accentColor} />
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, "SF Pro Display", sans-serif',
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            GPT-6.1 TERRA
          </span>
          <span
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: accentColor,
              backgroundColor: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: 4,
              padding: '2px 6px',
            }}
          >
            FRONTIER WORKHORSE
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontSize: 12,
              fontFamily: 'ui-monospace, monospace',
              fontWeight: 600,
              letterSpacing: '0.08em',
              color: 'rgba(255, 255, 255, 0.6)',
              textTransform: 'uppercase',
            }}
          >
            AUTONOMOUS AGENT BENCHMARK
          </span>
        </div>
      </div>

      {/* Main Metric Zone: 3 Big Pillars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1px 1.05fr 1px 1.25fr',
          alignItems: 'center',
          gap: 14,
          height: 70,
        }}
      >
        {/* Pillar 1: 3x FASTER */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <SpeedBoltIcon size={32} color={accentColor} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <Roll
                from={1}
                to={3}
                start={8}
                dur={24}
                suffix="x"
                fontSize={44}
                fontWeight={800}
                color="#FFFFFF"
              />
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: accentColor,
                  letterSpacing: '-0.02em',
                }}
              >
                FASTER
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
              vs Sol & Astra Reflex
            </span>
          </div>
        </div>

        {/* Divider 1 */}
        <div style={{ height: 44, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Pillar 2: 1/10TH COST */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              background: 'rgba(16, 185, 129, 0.14)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              fontWeight: 800,
              color: accentColor,
              fontFamily: 'ui-monospace, monospace',
            }}
          >
            $
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                1/10th
              </span>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: accentColor,
                  letterSpacing: '-0.02em',
                }}
              >
                COST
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
              $1.00 vs $10.00 / 1M
            </span>
          </div>
        </div>

        {/* Divider 2 */}
        <div style={{ height: 44, background: 'rgba(255, 255, 255, 0.12)' }} />

        {/* Pillar 3: 56s 3D SYNTHESIS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Cube3DIcon size={34} color="#F59E0B" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <Roll
                from={10}
                to={56}
                start={12}
                dur={32}
                suffix="s"
                fontSize={44}
                fontWeight={800}
                color="#FFFFFF"
              />
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 800,
                  color: '#F59E0B',
                  letterSpacing: '-0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                3D SYNTHESIS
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
              2D Floor Plan → WebGL
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
