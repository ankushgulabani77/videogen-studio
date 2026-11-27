import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from 'remotion';

export const RingPulse: React.FC<{ inFrame: number }> = ({ inFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - inFrame;
  if (local < 0) return null;

  const introOpacity = interpolate(local, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const introScale = interpolate(local, [0, 15], [0.8, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const breathe =
    local > 60
      ? 0.85 + 0.15 * (0.5 + 0.5 * Math.sin((local - 60) / 20))
      : 1;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          top: '45%',
          left: '52%',
          width: 220,
          height: 220,
          transform: `translate(-50%, -50%) scale(${introScale})`,
          opacity: introOpacity * breathe,
          borderRadius: '50%',
          border: '4px solid #00D4C8',
          boxShadow: '0 0 30px rgba(0,212,200,0.6)',
          mixBlendMode: 'screen',
        }}
      />
    </AbsoluteFill>
  );
};
