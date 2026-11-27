import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface ExecutivePillProps {
  name: string;
  role: string;
  color?: string;
  delay?: number;
  duration?: number;
}

export const ExecutivePill: React.FC<ExecutivePillProps> = ({
  name,
  role,
  color = '#FF6B4A',
  delay = 5,
  duration = 90,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  if (frame < delay) return null;

  // Exit transition in final 12 frames
  const exitStart = delay + duration - 12;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateX = interpolate(exitProgress, [0, 1], [0, -30]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const translateX = interpolate(entrance, [0, 1], [-30, 0]) + exitTranslateX;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        height: 44,
        backgroundColor: 'rgba(6, 12, 26, 0.90)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.25)',
        borderLeft: '4px solid ' + color,
        borderRadius: 22,
        padding: '0 18px',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        transform: 'translateX(' + translateX + 'px)',
        opacity,
        zIndex: 25,
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.6)',
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: 4,
          backgroundColor: color,
          boxShadow: '0 0 8px ' + color,
        }}
      />
      <span style={{ color: '#FFFFFF', fontSize: 14, fontWeight: 900, letterSpacing: '0.3px' }}>
        {name}
      </span>
      <span style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: 13, fontWeight: 600 }}>
        {role}
      </span>
    </div>
  );
};
