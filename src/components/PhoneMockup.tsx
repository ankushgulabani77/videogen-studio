import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

interface PhoneMockupProps {
  children: React.ReactNode;
  glowColor?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  entryFrame?: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  children,
  glowColor = '#00F3FF',
  width = 260,
  height = 520,
  style = {},
  entryFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Dynamic glow pulse
  const pulse = 40 + Math.sin(frame * 0.08) * 20;
  
  // Spring entry animation
  const scale = spring({
    frame: Math.max(0, frame - entryFrame),
    fps,
    config: { damping: 22, stiffness: 280 },
  });

  return (
    <div
      style={{
        width: `${width}px`,
        height: `${height}px`,
        borderRadius: '40px',
        background: '#0A0A0F',
        border: '8px solid #2D2D44',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: `0 40px 100px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.06), 0 0 ${pulse}px ${glowColor}44`,
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '80px',
          height: '24px',
          background: '#2D2D44',
          borderBottomLeftRadius: '16px',
          borderBottomRightRadius: '16px',
          zIndex: 10,
        }}
      />
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#050505',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
};
