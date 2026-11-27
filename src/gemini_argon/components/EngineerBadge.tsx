import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GoogleGLogo, DeepMindSparkLogo } from './BrandLogos';
import { SPR } from '../../shared/motion';

export interface EngineerBadgeProps {
  name: string;
  title: string;
  team?: string;
  logoType?: 'google' | 'deepmind';
  startFrame?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

/**
 * EngineerBadge
 * Broadcast-grade lower-third engineer attribution badge in Apple/Bloomberg documentary style.
 * Strictly clears the bottom 160px YouTube closed-caption safe zone.
 */
export const EngineerBadge: React.FC<EngineerBadgeProps> = ({
  name,
  title,
  team = 'GOOGLE DEEPMIND',
  logoType = 'google',
  startFrame = 0,
  durationInFrames = 135,
  style,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = currentFrame - startFrame;
  if (localFrame < 0 || localFrame >= durationInFrames) {
    return null;
  }

  // Smooth calm spring entrance
  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: SPR.calm,
  });

  // Smooth slide-down & fade exit
  const exitProgress = interpolate(
    localFrame,
    [durationInFrames - 16, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const opacity = enterSpring * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [24, 0]) + interpolate(exitProgress, [0, 1], [0, 16]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 190,
        left: 100,
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(8, 12, 22, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 20px 48px rgba(0, 0, 0, 0.75), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
        borderRadius: 14,
        padding: '16px 28px',
        backdropFilter: 'blur(16px)',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* Brand Icon */}
      <div
        style={{
          marginRight: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {logoType === 'google' ? (
          <GoogleGLogo size={44} />
        ) : (
          <DeepMindSparkLogo size={44} />
        )}
      </div>

      {/* Vertical Hairline Separator */}
      <div
        style={{
          width: 1,
          height: 48,
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          marginRight: 20,
        }}
      />

      {/* Engineer Details */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: 32,
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            lineHeight: 1.2,
            fontFamily: 'Inter, -apple-system, sans-serif',
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 600,
            color: '#94A3B8',
            marginTop: 3,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontFamily: 'Inter, -apple-system, sans-serif',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span>{title}</span>
          <span style={{ color: 'rgba(255, 255, 255, 0.3)' }}>•</span>
          <span style={{ color: '#8AB4F8' }}>{team}</span>
        </div>
      </div>
    </div>
  );
};
