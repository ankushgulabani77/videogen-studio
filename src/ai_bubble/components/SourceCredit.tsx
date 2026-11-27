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
}> = ({ text, from = 0, bottom = 180, top, right = 80, left, durationInFrames = 120 }) => {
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
        fontFamily: 'Inter, -apple-system, sans-serif',
        fontSize: 16,
        fontWeight: 700,
        color: '#FFFFFF',
        letterSpacing: '0.04em',
        textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
        whiteSpace: 'nowrap',
        backgroundColor: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: '5px solid #FF6B4A',
        padding: '10px 22px',
        borderRadius: 12,
        boxShadow: 'none',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span style={{ color: '#FF6B4A', fontSize: 16, flexShrink: 0 }}>●</span>
      <span>{text}</span>
    </div>
  );
};
