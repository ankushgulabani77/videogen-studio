import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from 'remotion';

type Direction = 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right';

export const KenBurns: React.FC<{
  children: React.ReactNode;
  durationInFrames: number;
  direction?: Direction;
}> = ({ children, durationInFrames, direction = 'zoom-in' }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
  });

  let transform = 'scale(1.06)';
  if (direction === 'zoom-in') transform = `scale(${1 + 0.06 * progress})`;
  if (direction === 'zoom-out') transform = `scale(${1.06 - 0.06 * progress})`;
  if (direction === 'pan-left') transform = `scale(1.06) translateX(${-3 * progress}%)`;
  if (direction === 'pan-right') transform = `scale(1.06) translateX(${3 * progress}%)`;

  return (
    <AbsoluteFill style={{ transform, transformOrigin: 'center' }}>
      {children}
    </AbsoluteFill>
  );
};
