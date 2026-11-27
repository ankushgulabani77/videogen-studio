import React from 'react';
import { useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

export const LowerThird: React.FC<{
  name: string;
  title: string;
  from?: number;
}> = ({ name, title, from = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const slide = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 160 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 90,
        left: 80,
        zIndex: 20,
        transform: `translateX(${(1 - slide) * -120}px)`,
        opacity: slide,
        backgroundColor: '#FFFFFF',
        borderLeft: '8px solid #2563EB',
        padding: '16px 28px',
        borderRadius: 12,
        boxShadow: '0 12px 35px -6px rgba(0,0,0,0.22)',
        border: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <div
        style={{
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontWeight: 800,
          fontSize: 32,
          color: '#1A1A1A',
          letterSpacing: '-0.02em',
        }}
      >
        {name}
      </div>
      <div
        style={{
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          fontWeight: 600,
          fontSize: 18,
          color: '#475569',
          marginTop: 4,
        }}
      >
        {title}
      </div>
    </div>
  );
};
