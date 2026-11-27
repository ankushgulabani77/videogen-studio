import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { CheckIcon, ClaudeSparkLogo, CrossIcon, ShieldIcon, StripeLinkCardIcon } from './BrandLogos';
import { E, MaskRise, tw } from '../../shared/motion';

export interface HumanPermissionGateHUDProps {
  /** Timeline frame when HUD triggers */
  startFrame?: number;
  /** Lifespan in frames (strictly 105-125 frames @ 30fps) */
  durationInFrames?: number;
  /** Force local active state */
  forceActive?: boolean;
  /** Docking alignment */
  dockPosition?: 'bottom' | 'bottom-right' | 'right';
  /** Action title */
  actionTitle?: string;
  /** Action payload detail */
  actionDetail?: string;
  /** Alias for actionDetail */
  resource?: string;
  /** Frame at which human authorization click occurs (e.g. frame 62) */
  authorizedAtFrame?: number;
  /** Docking bottom offset */
  bottom?: number;
  /** Custom style overrides */
  style?: React.CSSProperties;
}

/**
 * HumanPermissionGateHUD
 * 
 * 2.5D/3D Tactical Overlay floating ON TOP of live UI / IDE / terminal footage.
 * Explains the critical security guardrail concept:
 * 
 * - Full autonomy without human approval causes enterprise destruction.
 * - Claude Duet prepares the entire workflow (contract, wire, email draft),
 *   but automatically freezes at the "Human-in-the-Loop Permission Gate".
 * - Demonstrates the physical `[Not now]` vs `[Authorize & Send]` interaction.
 * 
 * Kinematics:
 * - 3D Perspective Transform: perspective(1400px) rotateX(6deg) rotateY(6deg) translateZ(22px)
 * - Click squash & state transition at `authorizedAtFrame` (Frame 62)
 * - Docked at bottom: 180px (clearing CC zone)
 */
export const HumanPermissionGateHUD: React.FC<HumanPermissionGateHUDProps> = ({
  startFrame = 0,
  durationInFrames = 115,
  forceActive = false,
  dockPosition = 'bottom',
  actionTitle = 'EXECUTE EMPLOYMENT OFFER & STRIPE BONUS WIRE',
  actionDetail,
  resource,
  authorizedAtFrame = 62,
  bottom,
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
  const enterRotateX = interpolate(enterSpring, [0, 1], [14, 5.5]);
  const enterRotateY = interpolate(enterSpring, [0, 1], [16, 6]);
  const enterTranslateZ = interpolate(enterSpring, [0, 1], [0, 22]);
  const enterTranslateY = interpolate(enterSpring, [0, 1], [42, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 28]);

  // Subtle organic float in 3D space
  const idleHoverY = Math.sin(localFrame * 0.08) * 1.5;
  const idleHoverZ = Math.cos(localFrame * 0.06) * 1.2;

  const opacity = enterSpring * (1 - exitProgress);

  // Interactive Authorization Click State
  const isAuthorized = localFrame >= authorizedAtFrame;
  const clickDuration = 6;
  const clickProgress =
    localFrame >= authorizedAtFrame && localFrame <= authorizedAtFrame + clickDuration
      ? (localFrame - authorizedAtFrame) / clickDuration
      : 0;
  const buttonSquash =
    clickProgress > 0 ? 1 - Math.sin(clickProgress * Math.PI) * 0.12 : 1.0;

  const resolvedDetail = actionDetail || resource || 'Send Money · Delete Files · External Dispatch';
  const bottomPos = bottom ?? 180;

  // Docking positions
  const dockStyle: React.CSSProperties =
    dockPosition === 'right'
      ? { right: 80, top: '50%', transform: 'translateY(-50%)' }
      : dockPosition === 'bottom-right'
      ? { right: 80, bottom: bottomPos }
      : { left: '50%', transform: 'translateX(-50%)', bottom: bottomPos };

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
          background: 'rgba(10, 14, 26, 0.90)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: isAuthorized
            ? '1px solid rgba(16, 185, 129, 0.45)'
            : '1px solid rgba(245, 158, 11, 0.4)',
          borderRadius: 18,
          boxShadow: isAuthorized
            ? '0 28px 70px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.15) inset'
            : '0 28px 70px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.15) inset',
          padding: '22px 30px',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          transition: 'border 0.2s ease, box-shadow 0.2s ease',
        }}
      >
        {/* Top Header: Security Guardrail + Gate Status */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                Human-In-The-Loop Permission Gate
              </span>
              <span
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: isAuthorized ? '#10B981' : '#F59E0B',
                  backgroundColor: isAuthorized
                    ? 'rgba(16, 185, 129, 0.18)'
                    : 'rgba(245, 158, 11, 0.18)',
                  border: isAuthorized
                    ? '1px solid rgba(16, 185, 129, 0.45)'
                    : '1px solid rgba(245, 158, 11, 0.45)',
                  borderRadius: 6,
                  padding: '4px 10px',
                }}
              >
                {isAuthorized ? 'GATE AUTHORIZED' : 'GATE LOCKED'}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldIcon
              size={22}
              status={isAuthorized ? 'active' : 'warning'}
            />
            <span
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.06em',
                color: isAuthorized ? '#10B981' : '#F59E0B',
              }}
            >
              {isAuthorized ? 'CRYPTOGRAPHIC DISPATCH CONFIRMED' : 'WAITING FOR HUMAN SIGN-OFF'}
            </span>
          </div>
        </div>

        {/* Midground: Drafted Action Preview Card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
            padding: '16px 22px',
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.10)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                backgroundColor: 'rgba(99, 91, 255, 0.18)',
                border: '1px solid rgba(99, 91, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <StripeLinkCardIcon size={26} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  color: '#FFFFFF',
                }}
              >
                {actionTitle}
              </div>
              <div
                style={{
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 16,
                  fontWeight: 600,
                  color: '#CBD5E1',
                }}
              >
                {resolvedDetail}
              </div>
            </div>
          </div>

          {/* Physical Buttons: [Not now] and [Authorize & Send] */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
            {/* Not Now Button */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '12px 22px',
                borderRadius: 8,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 16,
                fontWeight: 700,
                color: '#CBD5E1',
                cursor: 'pointer',
              }}
            >
              <CrossIcon size={18} color="#CBD5E1" />
              Not now
            </div>

            {/* Authorize Button with Squash Animation */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 26px',
                borderRadius: 8,
                backgroundColor: isAuthorized ? '#10B981' : '#D97757',
                border: isAuthorized
                  ? '1px solid #34D399'
                  : '1px solid rgba(255, 255, 255, 0.25)',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                color: '#FFFFFF',
                boxShadow: isAuthorized
                  ? '0 4px 16px rgba(16, 185, 129, 0.4)'
                  : '0 4px 16px rgba(217, 119, 87, 0.4)',
                transform: `scale(${buttonSquash})`,
                cursor: 'pointer',
                transition: 'background-color 0.2s ease',
              }}
            >
              <CheckIcon size={20} color="#FFFFFF" />
              {isAuthorized ? 'Authorized & Dispatched' : 'Authorize & Send'}
            </div>
          </div>
        </div>

        {/* Bottom Strip: Kinetic Typography Security Guarantee */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.10)',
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
            HARD BOUNDARY: CLAUDE DRAFTS EVERYTHING • HUMAN RETAINS SOVEREIGN COMMIT
          </span>

          <span
            style={{
              fontFamily: 'ui-monospace, monospace',
              fontSize: 13,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: '0.06em',
            }}
          >
            NO AUTO-SEND ON FINANCIAL PAYLOADS
          </span>
        </div>
      </div>
    </div>
  );
};
