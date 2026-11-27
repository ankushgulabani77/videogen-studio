import React from 'react';
import { interpolate, useCurrentFrame, Easing } from 'remotion';

export const TickCounter: React.FC<{
  from: number;
  to: number;
  startFrame: number;
  durationFrames: number;
  suffix?: string;
  prefix?: string;
  style?: React.CSSProperties;
}> = ({ from, to, startFrame, durationFrames, suffix = '', prefix = '', style }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const value = interpolate(local, [0, durationFrames], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  return (
    <span style={style}>
      {prefix}
      {Math.round(value)}
      {suffix}
    </span>
  );
};
