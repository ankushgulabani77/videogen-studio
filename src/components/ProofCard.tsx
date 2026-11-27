import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

export const ProofCard: React.FC<{
  startFrame: number;
  holdFrames: number;
  title: string;
  citation: string;
}> = ({ startFrame, holdFrames, title, citation }) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;
  const slideIn = interpolate(local, [0, 10], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = interpolate(
    local,
    [0, 10, holdFrames - 8, holdFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  if (local < 0 || local > holdFrames) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: 60,
          bottom: 60 + slideIn,
          opacity,
          background: '#fff',
          border: '2px solid #1A1A1A',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          padding: '14px 18px',
          maxWidth: 420,
          fontFamily: 'Source Sans Pro, sans-serif',
        }}
      >
        <div style={{ fontSize: 18, color: '#1A1A1A', fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 14, color: '#666666', textAlign: 'right', marginTop: 6 }}>
          {citation}
        </div>
      </div>
    </AbsoluteFill>
  );
};
