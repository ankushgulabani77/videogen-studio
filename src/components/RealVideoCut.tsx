import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, interpolate } from 'remotion';

export const RealVideoCut: React.FC<{
  videoPath: string;
  durationInFrames: number;
  direction?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right';
}> = ({ videoPath, durationInFrames, direction = 'zoom-in' }) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let scale = 1.05;
  let translateX = 0;
  let translateY = 0;

  if (direction === 'zoom-in') {
    scale = 1.05 + 0.05 * progress;
  } else if (direction === 'zoom-out') {
    scale = 1.10 - 0.05 * progress;
  } else if (direction === 'pan-left') {
    scale = 1.08;
    translateX = -2 * progress;
  } else if (direction === 'pan-right') {
    scale = 1.08;
    translateX = 2 * progress;
  }

  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#000' }}>
      <Video
        src={staticFile(videoPath)}
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${translateX}%, ${translateY}%)`,
          transformOrigin: 'center center',
        }}
      />
    </AbsoluteFill>
  );
};
