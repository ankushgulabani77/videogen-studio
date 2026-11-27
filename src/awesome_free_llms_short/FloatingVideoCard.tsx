import React from 'react';
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  OffthreadVideo,
  staticFile,
} from 'remotion';
import { StudioDecorativeAccents } from './StudioDecorativeAccents';

export type VideoCardState = 'HERO' | 'DOCKED_TOP' | 'PORTRAIT' | 'HIDDEN';

interface FloatingVideoCardProps {
  videoSrc?: string;
  state?: VideoCardState;
  customComponent?: React.ReactNode;
  width?: number;
  height?: number;
  top?: number;
  delay?: number;
  showAccents?: boolean;
  accentColor?: string;
  borderRadius?: number;
  badgeText?: string;
  startFrom?: number;
}

export const FloatingVideoCard: React.FC<FloatingVideoCardProps> = ({
  videoSrc,
  state = 'DOCKED_TOP',
  customComponent,
  width,
  height,
  top,
  delay = 0,
  showAccents = false,
  accentColor = '#FF6B4A',
  borderRadius = 32,
  badgeText,
  startFrom,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  // Argon spring formula: mass: 1, damping: 16, stiffness: 140
  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: { mass: 1, damping: 16, stiffness: 140 },
  });

  // Calculate dimensions based on state
  const isPortrait = state === 'PORTRAIT';
  const finalWidth = width || (isPortrait ? 720 : 940);
  const finalHeight = height || (isPortrait ? 940 : 528);

  // Position formula
  let targetY = top !== undefined
    ? top
    : state === 'HERO'
    ? 580
    : state === 'PORTRAIT'
    ? 380
    : 190;

  const translateY = interpolate(spr, [0, 1], [targetY + 40, targetY]);
  const scale = interpolate(spr, [0, 1], [0.92, 1]);
  const opacity = interpolate(adjustedFrame, [0, 8], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Continuous subtle idle drift
  const idleY = Math.sin(adjustedFrame * 0.04) * 5;

  // Resolve source safely (avoid double staticFile)
  const resolvedSrc = videoSrc
    ? videoSrc.startsWith('http') || videoSrc.startsWith('/static')
      ? videoSrc
      : staticFile(videoSrc)
    : undefined;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: `translateX(-50%) translateY(${Number(translateY) + idleY}px) scale(${scale})`,
        opacity: state === 'HIDDEN' ? 0 : opacity,
        width: finalWidth,
        height: finalHeight,
        zIndex: 20,
      }}
    >
      {/* Decorative Burst Accents peeking out from corners */}
      {showAccents && <StudioDecorativeAccents color={accentColor} delay={delay + 4} />}

      {/* Floating Card Body */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius,
          border: '3px solid rgba(255, 255, 255, 0.95)',
          overflow: 'hidden',
          backgroundColor: '#0F172A',
          boxShadow: `
            0 36px 72px -15px rgba(0, 0, 0, 0.28),
            0 12px 28px -6px rgba(0, 0, 0, 0.12)
          `,
          position: 'relative',
        }}
      >
        {resolvedSrc ? (
          <OffthreadVideo
            src={resolvedSrc}
            startFrom={startFrom}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          customComponent
        )}

        {/* Floating Top Badge */}
        {badgeText && (
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: 20,
              backgroundColor: 'rgba(17, 17, 17, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: 100,
              padding: '6px 18px',
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.04em',
              backdropFilter: 'blur(12px)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: accentColor }} />
            <span>{badgeText}</span>
          </div>
        )}
      </div>
    </div>
  );
};
