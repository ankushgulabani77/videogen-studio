import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const KineticCaption: React.FC<{
  text: string;
  style?: 'fadeUp' | 'popIn';
  from?: number;
}> = ({ text, style = 'popIn', from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const opacity = interpolate(localFrame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  const translateY = interpolate(localFrame, [0, 12], [24, 0], { extrapolateRight: 'clamp' });
  const scale = spring({ frame: localFrame, fps, config: { damping: 13, stiffness: 190 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 110,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <div
        style={{
          opacity,
          transform: style === 'popIn' ? `scale(${scale})` : `translateY(${translateY}px)`,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          color: '#1A1A1A',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontWeight: 800,
          fontSize: 44,
          padding: '14px 36px',
          borderRadius: 16,
          boxShadow: '0 12px 35px -5px rgba(0, 0, 0, 0.2), 0 4px 12px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0, 0, 0, 0.06)',
          letterSpacing: '-0.01em',
          maxWidth: '85%',
          textAlign: 'center',
        }}
      >
        {text}
      </div>
    </div>
  );
};
