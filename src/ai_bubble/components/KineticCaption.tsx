import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const KineticCaption: React.FC<{
  text: string;
  style?: 'fadeUp' | 'popIn';
  from?: number;
  bottom?: number;
}> = ({ text, style = 'popIn', from = 0, bottom = 245 }) => {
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
        zIndex: 40,
      }}
    >
      <div
        style={{
          opacity,
          transform: style === 'popIn' ? 'scale(' + scale + ')' : 'translateY(' + translateY + 'px)',
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          color: '#FFFFFF',
          fontFamily: 'Inter, -apple-system, sans-serif',
          fontWeight: 900,
          fontSize: 34,
          padding: '12px 36px',
          borderRadius: 18,
          boxShadow: 'none',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderBottom: '5px solid #FF6B4A',
          letterSpacing: '-0.01em',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
          maxWidth: '85%',
          textAlign: 'center',
        }}
      >
        {text}
      </div>
    </div>
  );
};
