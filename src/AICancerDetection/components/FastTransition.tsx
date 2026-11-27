// FastTransition.tsx — 6-frame Vox-style cut flash
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';
import { DESIGN } from '../Design';

export const FastTransition: React.FC<{ color?: string }> = ({ color = '#FFFFFF' }) => {
  const frame = useCurrentFrame();
  if (frame > DESIGN.timing.transitionFrames) return null;
  const opacity = interpolate(frame, [0, 1, DESIGN.timing.transitionFrames], [0, 0.7, 0], {
    easing: Easing.out(Easing.ease), extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 1000 }}>
      <div style={{ position: 'absolute', inset: 0, background: color, opacity }} />
    </AbsoluteFill>
  );
};
