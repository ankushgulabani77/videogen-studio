import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from 'remotion';

export const Stamp: React.FC<{ landFrame: number }> = ({ landFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - landFrame;
  if (local < -4) return null;

  const scale = interpolate(local, [-4, 0], [1.4, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.exp),
  });
  const opacity = interpolate(local, [-4, -1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: '38%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${scale}) rotate(15deg)`,
          opacity,
          border: '6px solid #2E7D32',
          color: '#2E7D32',
          fontFamily: 'Bebas Neue, sans-serif',
          fontSize: 64,
          letterSpacing: '2%',
          padding: '8px 28px',
        }}
      >
        ALL CLEAR
      </div>
    </AbsoluteFill>
  );
};

export const StampGhostStrike: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  if (local < 0) return null;
  const strikeWidth = interpolate(local, [0, 9], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 90,
        left: 60,
        opacity: 0.4,
        fontFamily: 'Bebas Neue, sans-serif',
        fontSize: 32,
        color: '#2E7D32',
        transform: 'rotate(-6deg)',
      }}
    >
      <div style={{ position: 'relative' }}>
        ALL CLEAR
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: 0,
            height: 3,
            width: `${strikeWidth}%`,
            background: '#E63329',
          }}
        />
      </div>
    </div>
  );
};
