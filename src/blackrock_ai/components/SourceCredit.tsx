import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

export const SourceCredit: React.FC<{
  text: string;
  from?: number;
  bottom?: number;
  top?: number;
  right?: number;
  left?: number;
  durationInFrames?: number;
}> = ({ text, from = 0, bottom = 165, top, right = 54, left, durationInFrames = 105 }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - from;
  const fadeOutStart = Math.max(15, durationInFrames - 15);
  const opacity = interpolate(
    localFrame,
    [0, 15, fadeOutStart, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: top !== undefined ? undefined : bottom,
        top,
        right: left !== undefined ? undefined : right,
        left,
        opacity,
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: 20,
        fontWeight: 800,
        color: '#FFFFFF',
        letterSpacing: '0.02em',
        textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
        whiteSpace: 'nowrap',
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(32px) saturate(200%)',
        WebkitBackdropFilter: 'blur(32px) saturate(200%)',
        border: '2px solid rgba(255, 255, 255, 0.65)',
        borderLeft: '6px solid #FF6B4A',
        padding: '12px 26px',
        borderRadius: 14,
        boxShadow: 'none',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}
    >
      <span style={{ color: '#FF6B4A', fontSize: 20, flexShrink: 0 }}>●</span>
      <span style={{ whiteSpace: 'nowrap' }}>{text}</span>
    </div>
  );
};
