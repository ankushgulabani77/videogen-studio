import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { FONT_HEAD, FONT_BODY } from './Shared';

export const ChapterTitle: React.FC<{ number: string; title: string }> = ({ number, title }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, 48, 60], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineW = interpolate(frame, [10, 30], [0, 48], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
      <div style={{ opacity, textAlign: 'center' }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 20, color: '#999', letterSpacing: 4 }}>
          PART {number}
        </div>
        <div style={{ fontFamily: FONT_HEAD, fontSize: 56, color: '#FFFFFF', letterSpacing: 1, marginTop: 6 }}>
          {title}
        </div>
        <div style={{ width: lineW, height: 2, backgroundColor: '#E63329', margin: '14px auto 0' }} />
      </div>
    </AbsoluteFill>
  );
};
