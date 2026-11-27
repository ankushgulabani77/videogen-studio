import React from 'react';
import { AbsoluteFill } from 'remotion';

export const ColorGrade: React.FC<{
  children: React.ReactNode;
  cool?: boolean;
}> = ({ children, cool = false }) => (
  <AbsoluteFill
    style={{
      filter: cool
        ? 'saturate(0.9) contrast(1.03) brightness(0.98) hue-rotate(-4deg)'
        : 'saturate(0.92) contrast(1.03) brightness(1.01)',
    }}
  >
    {children}
  </AbsoluteFill>
);
