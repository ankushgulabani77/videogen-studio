import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate } from 'remotion';

export const Shot4_TimeReveal: React.FC = () => {
  const frame = useCurrentFrame();

  const line1 = interpolate(frame, [0, 9], [0, 1], { extrapolateRight: 'clamp' });
  const line1Y = interpolate(frame, [0, 9], [8, 0], { extrapolateRight: 'clamp' });

  const line2 = interpolate(frame, [15, 24], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const line2Y = interpolate(frame, [15, 24], [8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const cardOpacity = interpolate(frame, [60, 72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 90,
            color: '#fff',
            letterSpacing: '2%',
            opacity: line1,
            transform: `translateY(${line1Y}px)`,
          }}
        >
          Stage 3.
        </div>
        <div
          style={{
            fontFamily: 'Bebas Neue, sans-serif',
            fontSize: 90,
            color: '#fff',
            letterSpacing: '2%',
            opacity: line2,
            transform: `translateY(${line2Y}px)`,
            marginTop: 10,
          }}
        >
          3 years undetected.
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 50, right: 50, width: '20%', opacity: cardOpacity }}>
        <Img src={staticFile('assets/papers/screenshot_001_mayo_gut.png')} style={{ width: '100%' }} />
      </div>
    </AbsoluteFill>
  );
};
