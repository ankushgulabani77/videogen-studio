import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { E, MaskRise, Roll, SPR, tw } from '../../shared/motion';
import {
  ClaudeSparkLogo,
  CloudVMServerIcon,
  PhoneSleepIcon,
  ShieldIcon,
} from './BrandLogos';

export interface PerspectiveCloudAgentHUDProps {
  /** Timeline frame when this HUD becomes active */
  startFrame?: number;
  /** Total lifespan in frames (105-125 frames @ 30fps) */
  durationInFrames?: number;
  /** Force local active state (ignores startFrame check) */
  forceActive?: boolean;
  /** Docking alignment */
  dockPosition?: 'bottom' | 'bottom-right' | 'right';
  /** Number of connectors actively polled (e.g. 6000) */
  connectorsCount?: number;
  /** Cloud VM specification title */
  vmLabel?: string;
  /** User device status string */
  deviceStatus?: string;
  /** Custom style overrides */
  style?: React.CSSProperties;
}

/**
 * PerspectiveCloudAgentHUD
 * 
 * 2.5D/3D Tactical Overlay floating ON TOP of live 1080p footage.
 * Explains the paradigm shift: 'Cloud VM vs Local Device'
 * 
 * - Anthropic provisions a dedicated 24/7 Cloud VM running Opus 5.5.
 * - The Cloud VM polls 6,000+ connectors continuously while the user's phone is asleep.
 * - 0% battery drain and zero compute overhead on local hardware.
 * 
 * Kinematics:
 * - 3D Perspective Transform: perspective(1400px) rotateX(7deg) rotateY(-10deg) translateZ(20px)
 * - Cinetic Mechanical Odometer (<Roll>) for 6,000+ connectors
 * - Baseline-masked headline (<MaskRise>)
 * - Docked at bottom: 180px (clearing YouTube CC safe zone)
 * - Max screen occupancy ~10% (well below 22% limit)
 */
export const PerspectiveCloudAgentHUD: React.FC<PerspectiveCloudAgentHUDProps> = ({
  startFrame = 0,
  durationInFrames = 115,
  forceActive = false,
  dockPosition = 'bottom',
  connectorsCount = 6000,
  vmLabel = 'DEDICATED CLOUD VM (OPUS 5.5)',
  deviceStatus = 'SLEEP MODE (0% BATTERY DRAIN)',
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
  const enterRotateX = interpolate(enterSpring, [0, 1], [14, 6]);
  const enterRotateY = interpolate(enterSpring, [0, 1], [-18, -8]);
  const enterTranslateZ = interpolate(enterSpring, [0, 1], [0, 22]);
  const enterTranslateY = interpolate(enterSpring, [0, 1], [44, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 30]);

  // Subtle organic float (breathing hover in 3D space)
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

  // Live telemetry pulse for 24/7 background worker
  const pulsePhase = (localFrame % 24) / 24;
  const pulseScale = 1 + Math.sin(pulsePhase * Math.PI) * 0.25;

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
          width: 1040,
          background: 'rgba(12, 16, 28, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          borderRadius: 18,
          boxShadow:
            '0 28px 70px rgba(0, 0, 0, 0.82), 0 1px 1px rgba(255, 255, 255, 0.1) inset',
          padding: '20px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Top Header Row: Claude Spark + Subtitle Badge */}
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
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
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
                  Claude Duet Architecture
                </span>
                <span
                  style={{
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#D97757',
                    backgroundColor: 'rgba(217, 119, 87, 0.18)',
                    border: '1px solid rgba(217, 119, 87, 0.35)',
                    borderRadius: 4,
                    padding: '2px 6px',
                  }}
                >
                  24/7 ASYNCHRONOUS
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                transform: `scale(${pulseScale})`,
                boxShadow: '0 0 8px rgba(16, 185, 129, 0.6)',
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
              RUNNING IN BACKGROUND
            </span>
          </div>
        </div>

        {/* Core Split Body: Dedicated Cloud VM vs User Phone/Laptop */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1px 1fr',
            gap: 24,
            alignItems: 'center',
          }}
        >
          {/* Left Zone: Dedicated Cloud VM */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                backgroundColor: 'rgba(217, 119, 87, 0.12)',
                border: '1px solid rgba(217, 119, 87, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <CloudVMServerIcon size={30} active={true} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#D97757',
                  textTransform: 'uppercase',
                }}
              >
                {vmLabel}
              </div>

              {/* Rolling Number of Connectors */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                <Roll
                  from={0}
                  to={connectorsCount}
                  start={Math.min(localFrame, 8)}
                  dur={28}
                  group=","
                  suffix="+"
                  fontSize={40}
                  fontWeight={800}
                  color="#FFFFFF"
                />
                <span
                  style={{
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: '#94A3B8',
                    textTransform: 'uppercase',
                  }}
                >
                  LIVE CONNECTORS
                </span>
              </div>

              <div
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 12,
                  color: '#64748B',
                }}
              >
                Slack • Gmail • GitHub • Stripe • Linear • Notion
              </div>
            </div>
          </div>

          {/* Hairline Divider */}
          <div
            style={{
              width: 1,
              height: '80%',
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
            }}
          />

          {/* Right Zone: User Device Sleep Mode (0% Battery Drain) */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 12,
                backgroundColor: 'rgba(56, 189, 248, 0.12)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <PhoneSleepIcon size={28} color="#38BDF8" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#38BDF8',
                  textTransform: 'uppercase',
                }}
              >
                USER PHONE & LAPTOP
              </div>

              {/* Bold 0% Battery Drain */}
              <div
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34,
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  color: '#FFFFFF',
                  lineHeight: 1.1,
                }}
              >
                0% <span style={{ color: '#10B981', fontSize: 24 }}>BATTERY DRAIN</span>
              </div>

              <div
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 12,
                  color: '#64748B',
                }}
              >
                Zero local processes • Asynchronous overnight execution
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Kinetic Typography Punchline */}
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
            text="AUTONOMOUS CLOUD VM // ZERO DEVICE OVERHEAD"
            start={12}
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
                color: '#64748B',
                letterSpacing: '0.06em',
              }}
            >
              ISOLATED SANDBOX ARCHITECTURE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
