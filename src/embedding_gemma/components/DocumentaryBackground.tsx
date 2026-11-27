import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLOR_NAVY, COLOR_SURFACE } from '../constants';

export const DocumentaryBackground: React.FC<{
  accentColor?: string;
  intensity?: number;
}> = ({ accentColor = '#38BDF8', intensity = 0.15 }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 900], [0, 40], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLOR_NAVY,
        overflow: 'hidden',
      }}
    >
      {/* Deep atmospheric mesh gradients */}
      <div
        style={{
          position: 'absolute',
          top: -120 + drift * 0.5,
          left: -100,
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 70%)`,
          opacity: intensity,
          filter: 'blur(120px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -150 - drift * 0.3,
          right: -100,
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, #0F2347 0%, transparent 70%)`,
          opacity: 0.35,
          filter: 'blur(100px)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle blueprint grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
          opacity: 0.7,
        }}
      />
    </AbsoluteFill>
  );
};
