import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../types';

export const CornerReminder: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance slide in (frames 0 to 20)
  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // Exit slide out (frames 155 to 180)
  const exit = spring({
    frame: frame - 155,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // Click spring at frame 68
  const clickSpring = spring({
    frame: frame - 68,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const isSubscribed = frame >= 70;
  const clickScale = frame >= 68 && frame < 80 ? interpolate(clickSpring, [0, 0.5, 1], [1.0, 0.88, 1.0]) : 1.0;

  // Opacity & Translation
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * interpolate(exit, [0, 1], [1, 0]);
  const translateX = interpolate(entrance, [0, 1], [-80, 0]) + interpolate(exit, [0, 1], [0, -80]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 52,
        transform: 'translateX(' + translateX + 'px) scale(' + clickScale + ')',
        opacity,
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '10px 22px',
          borderRadius: 30,
          backgroundColor: isSubscribed ? TOKENS.GLASS_BG : TOKENS.PEACH,
          backdropFilter: 'blur(25px) saturate(180%)',
          WebkitBackdropFilter: 'blur(25px) saturate(180%)',
          border: isSubscribed ? '1.5px solid rgba(255, 255, 255, 0.6)' : '1.5px solid ' + TOKENS.PEACH_LIGHT,
          boxShadow: isSubscribed ? 'none' : '0 4px 20px rgba(255, 107, 74, 0.45)',
          transition: 'background-color 0.2s ease',
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>

        <span
          style={{
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: '1px',
            fontFamily: 'Inter, system-ui, sans-serif',
            textTransform: 'uppercase',
            textShadow: '0 1px 4px rgba(0,0,0,0.6)',
          }}
        >
          {isSubscribed ? 'SUBSCRIBED' : 'SUBSCRIBE'}
        </span>
      </div>
    </div>
  );
};

