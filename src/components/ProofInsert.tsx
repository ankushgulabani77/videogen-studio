import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { FONT_BODY } from './Shared';

// Real broadcast-style document insert: actual image, subtle paper shadow,
// slight rotation for authenticity, a highlighter-sweep over the key line,
// and a real source citation. No emoji, no floating sticky-note text-only tag.
export const ProofInsert: React.FC<{
  imgPath: string;
  citation: string;
  highlightTopPct?: number; // where on the image the key stat/line sits
  showAt: number;
  holdFrames?: number;
  side?: 'left' | 'right';
}> = ({ imgPath, citation, highlightTopPct = 40, showAt, holdFrames = 90, side = 'left' }) => {
  const frame = useCurrentFrame();
  const local = frame - showAt;
  if (local < -10 || local > holdFrames + 20) return null;

  const slideIn = interpolate(local, [0, 16], [side === 'left' ? -60 : 60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(
    local,
    [0, 12, holdFrames, holdFrames + 18],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const highlightW = interpolate(local, [22, 55], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 70,
          [side]: 60 + slideIn,
          opacity,
          transform: 'rotate(-1.2deg)',
          width: 380,
          backgroundColor: '#FAFAF8',
          padding: 10,
          boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
          border: '1px solid #E4E2DC',
        } as React.CSSProperties}
      >
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <Img src={staticFile(imgPath)} style={{ width: '100%', display: 'block' }} />
          {/* Highlighter sweep over the key statistic line */}
          <div
            style={{
              position: 'absolute',
              top: `${highlightTopPct}%`,
              left: 0,
              width: `${highlightW}%`,
              height: 22,
              backgroundColor: 'rgba(255, 224, 0, 0.35)',
              mixBlendMode: 'multiply',
            }}
          />
        </div>
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 12,
            color: '#555',
            marginTop: 8,
            paddingTop: 6,
            borderTop: '1px solid #E4E2DC',
            letterSpacing: 0.2,
          }}
        >
          {citation}
        </div>
      </div>
    </AbsoluteFill>
  );
};
