import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { StudioDecorativeAccents } from './StudioDecorativeAccents';

interface StudioFloatingHeroCardProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  borderRadius?: number;
  delay?: number;
  showAccents?: boolean;
  accentColor?: string;
  hasBorder?: boolean;
  borderColor?: string;
  backgroundColor?: string;
}

export const StudioFloatingHeroCard: React.FC<StudioFloatingHeroCardProps> = ({
  children,
  width = 920,
  height,
  borderRadius = 28,
  delay = 0,
  showAccents = false,
  accentColor = '#FF6B4A',
  hasBorder = true,
  borderColor = 'rgba(255, 255, 255, 0.85)',
  backgroundColor = '#0F172A',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 125, mass: 0.8 },
  });

  const scale = interpolate(spr, [0, 1], [0.9, 1]);
  const translateY = interpolate(spr, [0, 1], [35, 0]);
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous floating idle drift
  const idleY = Math.sin((frame - delay) * 0.05) * 5;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
      }}
    >
      {/* Decorative Burst Accents (pops from behind card) */}
      {showAccents && <StudioDecorativeAccents color={accentColor} delay={delay + 4} />}

      {/* The Physical Floating Card */}
      <div
        style={{
          width: '100%',
          height: height ? '100%' : 'auto',
          backgroundColor,
          borderRadius,
          border: hasBorder ? `1.5px solid ${borderColor}` : 'none',
          boxShadow: `
            0 35px 80px -15px rgba(0, 0, 0, 0.32),
            0 15px 30px -10px rgba(0, 0, 0, 0.15)
          `,
          overflow: 'hidden',
          transform: `translateY(${translateY + idleY}px) scale(${scale})`,
          opacity,
          position: 'relative',
          zIndex: 10,
        }}
      >
        {children}
      </div>
    </div>
  );
};
