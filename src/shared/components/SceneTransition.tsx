import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from 'remotion';

const TRANSITION_FRAMES = 8; // ~0.27s at 30fps — fast, doesn't slow pacing

export const SceneTransition: React.FC<{
  color?: string;
}> = ({ color = '#FFFFFF' }) => {
  const frame = useCurrentFrame(); // relative frame from Sequence start

  if (frame > TRANSITION_FRAMES) return null;

  const shutterOpacity = interpolate(
    frame,
    [0, 1, TRANSITION_FRAMES],
    [0, 0.85, 0],
    { easing: Easing.out(Easing.cubic), extrapolateRight: 'clamp' }
  );

  const blurAmount = interpolate(frame, [0, 2, TRANSITION_FRAMES], [0, 18, 0], {
    extrapolateRight: 'clamp',
  });

  const chromaOffset = interpolate(frame, [0, 2, TRANSITION_FRAMES], [0, 6, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 500 }}>
      {/* Motion blur streak flash */}
      <AbsoluteFill
        style={{
          background: color,
          opacity: shutterOpacity,
          filter: `blur(${blurAmount}px)`,
        }}
      />
      {/* Chromatic aberration snap (RGB split ghost) */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, rgba(255,0,80,0.25), transparent, rgba(0,150,255,0.25))`,
          opacity: shutterOpacity * 0.6,
          transform: `translateX(${chromaOffset}px)`,
          mixBlendMode: 'screen',
        }}
      />
      {frame === 0 && (
        <div data-sfx="whoosh_cinematic_riser" style={{ opacity: 0 }} />
      )}
    </AbsoluteFill>
  );
};
