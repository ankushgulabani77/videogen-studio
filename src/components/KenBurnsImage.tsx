import React from 'react';
import { useCurrentFrame, useVideoConfig, Img, interpolate } from 'remotion';

interface KenBurnsImageProps {
  src: string;
  panDirection?: 'left' | 'right' | 'up' | 'down' | 'center';
  startScale?: number;
  endScale?: number;
  style?: React.CSSProperties;
}

export const KenBurnsImage: React.FC<KenBurnsImageProps> = ({
  src,
  panDirection = 'center',
  startScale = 1,
  endScale = 1.15,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [startScale, endScale], {
    extrapolateRight: 'clamp',
  });

  let translateX = 0;
  let translateY = 0;
  const panAmount = 50; // pixels to pan over the duration

  const panProgress = interpolate(frame, [0, durationInFrames], [0, panAmount], {
    extrapolateRight: 'clamp',
  });

  if (panDirection === 'left') translateX = -panProgress;
  if (panDirection === 'right') translateX = panProgress;
  if (panDirection === 'up') translateY = -panProgress;
  if (panDirection === 'down') translateY = panProgress;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'absolute',
        top: 0,
        left: 0,
        ...style,
      }}
    >
      <Img
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
        }}
      />
    </div>
  );
};
