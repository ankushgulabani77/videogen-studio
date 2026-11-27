import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { E, MaskRise, Roll, SPR, tw } from '../../shared/motion';
import { ClaudeSparkLogo } from './BrandLogos';

export interface Dave2DFloatingTelemetryProps {
  startFrame?: number;
  durationInFrames?: number;
  metricValue?: number;
  metricPrefix?: string;
  metricSuffix?: string;
  metricText?: string;
  /** Aliases for convenience */
  metric?: string;
  title?: string;
  subtext?: string;
  accentColor?: string;
  bottom?: number;
  label?: string;
  subLabel?: string;
  categoryTag?: string;
  position?: 'bottom-left' | 'bottom-right' | 'top-right';
  style?: React.CSSProperties;
}

/**
 * Dave2DFloatingTelemetry
 * 
 * PRO YOUTUBER 2.5D/3D TACTICAL OVERLAY (MKBHD / Dave2D / Vox / Apple Keynote):
 * - Under 12% screen occupancy — documentary video is 88%+ completely unblocked!
 * - True 2.5D/3D Perspective Stage: perspective(1200px) rotateX(5.5deg) rotateY(-7.5deg) translateZ(22px)
 * - Organic idle hover kinematics in 3D space
 * - Multi-stage physical contact drop shadow with specular top rim light
 * - Mobile-first typography: 38px–54px main metric, 16px bold tag, 17px high-contrast subtext
 * - Supports both numeric rolling odometer (<Roll>) and punchy bold headline metrics.
 */
export const Dave2DFloatingTelemetry: React.FC<Dave2DFloatingTelemetryProps> = ({
  startFrame = 0,
  durationInFrames: propDuration,
  metricValue,
  metricPrefix = '',
  metricSuffix = '',
  metricText,
  metric,
  title,
  subtext,
  accentColor = '#00F0FF',
  bottom,
  label,
  subLabel,
  categoryTag,
  position = 'bottom-left',
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps, durationInFrames: configDuration } = useVideoConfig();

  const durationInFrames = propDuration ?? configDuration;

  // Lifespan guard: strictly auto-unmounts outside its frame window if startFrame > 0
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

  // Resolved text values
  const displayTag = categoryTag || title;
  const displayMain = metricText || metric;
  const displaySub = subLabel || subtext;
  const displayLabel = label;

  // Position alignment
  const getDockStyles = (): React.CSSProperties => {
    const bottomPos = bottom ?? 180;
    switch (position) {
      case 'bottom-right':
        return { bottom: bottomPos, right: 80, alignItems: 'flex-end', textAlign: 'right' };
      case 'top-right':
        return { top: 90, right: 80, alignItems: 'flex-end', textAlign: 'right' };
      case 'bottom-left':
      default:
        return { bottom: bottomPos, left: 80, alignItems: 'flex-start', textAlign: 'left' };
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 50,
        pointerEvents: 'none',
        perspective: 1200,
        ...getDockStyles(),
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
          maxWidth: 680,
        }}
      >
        {/* Category Tag + Claude Spark Icon */}
        {displayTag && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 8,
            }}
          >
            <ClaudeSparkLogo size={22} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: accentColor,
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
              }}
            >
              {displayTag}
            </span>
          </div>
        )}

        {/* Main Metric: Either Numeric Rolling Odometer or Punchy Text */}
        {metricValue !== undefined ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 54,
              lineHeight: 1.05,
              color: '#FFFFFF',
              textShadow: '0 3px 14px rgba(0, 0, 0, 0.95)',
              letterSpacing: '-0.02em',
            }}
          >
            <Roll
              from={Math.round(metricValue * 0.4)}
              to={metricValue}
              start={3}
              dur={20}
              group=","
              prefix={metricPrefix}
              suffix={metricSuffix}
              fontSize={54}
              fontWeight={900}
              color="#FFFFFF"
            />
          </div>
        ) : displayMain ? (
          <div
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontWeight: 900,
              fontSize: 38,
              lineHeight: 1.15,
              color: '#FFFFFF',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.95)',
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
          >
            {displayMain}
          </div>
        ) : null}

        {/* Hairline 1px Divider Rule */}
        <div
          style={{
            width: '100%',
            height: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.16)',
            margin: '10px 0 8px 0',
          }}
        />

        {/* Primary Label if provided */}
        {displayLabel && (
          <div
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: '-0.01em',
              color: '#FFFFFF',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
              textTransform: 'uppercase',
            }}
          >
            {displayLabel}
          </div>
        )}

        {/* Secondary Context Subtitle */}
        {displaySub && (
          <div
            style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 17,
              fontWeight: 700,
              color: '#CBD5E1',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              lineHeight: 1.35,
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)',
            }}
          >
            {displaySub}
          </div>
        )}
      </div>
    </div>
  );
};
