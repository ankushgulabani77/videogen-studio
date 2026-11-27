import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const KineticCaption: React.FC<{
  text: string;
  style?: 'fadeUp' | 'popIn';
  from?: number;
  bottom?: number;
}> = ({ text, style = 'popIn', from = 0, bottom = 180 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(localFrame, [0, 12], [20, 0], { extrapolateRight: 'clamp' });
  const scale = spring({ frame: localFrame, fps, config: { damping: 18, stiffness: 200 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 25,
      }}
    >
      <div
        style={{
          opacity,
          transform: style === 'popIn' ? `scale(${scale})` : `translateY(${translateY}px)`,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          color: '#FFFFFF',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
          fontWeight: 900,
          fontSize: 36,
          padding: '14px 38px',
          borderRadius: 18,
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.6)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderBottom: '5px solid #FF6B4A',
          letterSpacing: '-0.01em',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.8)',
          maxWidth: '85%',
          textAlign: 'center',
        }}
      >
        {text}
      </div>
    </div>
  );
};
