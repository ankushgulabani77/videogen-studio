import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, SPR, tw } from '../../shared/motion';
import { ShieldIcon, ClaudeSparkLogo } from './BrandLogos';

export interface EditorialCalloutProps {
  startFrame?: number;
  durationInFrames?: number;
  headline: string;
  badgeText?: string;
  /** Alias for badgeText */
  badge?: string;
  subline?: string;
  badgeType?: 'guardrail' | 'verified' | 'action';
  position?: 'bottom-left' | 'bottom-right' | 'top-right';
  bottom?: number;
  style?: React.CSSProperties;
}

/**
 * EditorialCallout
 * 
 * PRO DOCUMENTARY 2.5D/3D EDITORIAL CALLOUT (Vox / Bloomberg / Wall Street Journal):
 * - Overlaid directly ON TOP of authentic 1080p B-roll footage.
 * - Highlights real UI concepts without blocking the video with synthetic cards.
 * - True 2.5D/3D Perspective Stage: perspective(1200px) rotateX(5.5deg) rotateY(-7.5deg) translateZ(22px)
 * - Multi-stage realistic contact drop shadows with specular top rim light.
 * - Mobile-first typography: 36px–42px bold headline, 16px badge, 17px subline.
 * - Under 12% screen coverage, keeping 88%+ of the documentary video visible.
 */
export const EditorialCallout: React.FC<EditorialCalloutProps> = ({
  startFrame = 0,
  durationInFrames = 110,
  headline,
  badgeText,
  badge,
  subline,
  badgeType = 'guardrail',
  position = 'bottom-left',
  bottom,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (currentFrame < startFrame || currentFrame >= startFrame + durationInFrames) {
    return null;
  }

  const localFrame = currentFrame - startFrame;

  // 1. Entrance Spring (Cinetic SPR.calm: damping 18, stiffness 140)
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 140, mass: 1 },
  });

  // 2. Smooth Exit Slide & Fade in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = tw(localFrame, exitStart, durationInFrames, 0, 1, E.exit);

  // 3. 2.5D/3D Spatial Kinematics
  const isRight = position === 'bottom-right' || position === 'top-right';
  const targetRotateY = isRight ? 7.5 : -7.5;
  const initialRotateY = isRight ? 16 : -16;

  const enterRotateX = interpolate(enterSpring, [0, 1], [14, 5.5]);
  const enterRotateY = interpolate(enterSpring, [0, 1], [initialRotateY, targetRotateY]);
  const enterTranslateZ = interpolate(enterSpring, [0, 1], [0, 22]);
  const enterTranslateY = interpolate(enterSpring, [0, 1], [42, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 28]);

  // Subtle organic float in 3D space
  const idleHoverY = Math.sin(localFrame * 0.08) * 1.5;
  const idleHoverZ = Math.cos(localFrame * 0.06) * 1.2;

  const opacity = enterSpring * (1 - exitProgress);

  const getDock = (): React.CSSProperties => {
    const bottomPos = bottom ?? 180;
    switch (position) {
      case 'bottom-right':
        return { bottom: bottomPos, right: 80, textAlign: 'right', alignItems: 'flex-end' };
      case 'top-right':
        return { top: 90, right: 80, textAlign: 'right', alignItems: 'flex-end' };
      case 'bottom-left':
      default:
        return { bottom: bottomPos, left: 80, textAlign: 'left', alignItems: 'flex-start' };
    }
  };

  const getBadgeColor = () => {
    switch (badgeType) {
      case 'verified':
        return '#34D399';
      case 'action':
        return '#38BDF8';
      case 'guardrail':
      default:
        return '#D97757';
    }
  };

  const displayBadge = badge || badgeText || 'HUMAN-IN-THE-LOOP GUARDRAIL';

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 50,
        pointerEvents: 'none',
        perspective: 1200,
        ...getDock(),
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
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(8, 12, 22, 0.88)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: 16,
          padding: '18px 26px',
          boxShadow:
            '0 28px 65px rgba(0, 0, 0, 0.85), 0 10px 24px rgba(0, 0, 0, 0.55), 0 1px 1px rgba(255, 255, 255, 0.16) inset',
          maxWidth: 720,
        }}
      >
        {/* Top Eyebrow Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 8,
          }}
        >
          {badgeType === 'guardrail' ? (
            <ShieldIcon size={22} status="active" />
          ) : (
            <ClaudeSparkLogo size={22} />
          )}
          <span
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: getBadgeColor(),
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
            }}
          >
            {displayBadge}
          </span>
        </div>

        {/* Main Punch Headline */}
        <div
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 38,
            fontWeight: 900,
            lineHeight: 1.15,
            color: '#FFFFFF',
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.95)',
            letterSpacing: '-0.02em',
            textTransform: 'uppercase',
          }}
        >
          {headline}
        </div>

        {/* Subline Detail if present */}
        {subline && (
          <>
            <div
              style={{
                width: '100%',
                height: 1,
                backgroundColor: 'rgba(255, 255, 255, 0.16)',
                margin: '10px 0 8px 0',
              }}
            />
            <div
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 17,
                fontWeight: 700,
                color: '#CBD5E1',
                letterSpacing: '0.02em',
                lineHeight: 1.35,
                textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)',
              }}
            >
              {subline}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
