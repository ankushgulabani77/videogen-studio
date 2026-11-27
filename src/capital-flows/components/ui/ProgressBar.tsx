import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../../lib/constants';

interface Props {
  totalFrames: number;
  accentColor?: string;
}

export const ProgressBar: React.FC<Props> = ({ totalFrames, accentColor = COLORS.accent }) => {
  const frame = useCurrentFrame();
  const pct   = Math.min(100, (frame / totalFrames) * 100);

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 3,
    }}>
      <div style={{
        height: '100%', width: `${pct}%`,
        background: `linear-gradient(90deg, ${accentColor}, ${COLORS.gold})`,
        transition: 'none',
        boxShadow: `0 0 8px ${accentColor}`,
      }} />
    </div>
  );
};
