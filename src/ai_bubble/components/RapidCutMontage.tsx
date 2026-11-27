import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export interface MontageItem {
  src: string;
  tag?: string;
  title?: string;
  accentColor?: string;
}

interface RapidCutMontageProps {
  items: MontageItem[];
  durationInFrames: number;
}

export const RapidCutMontage: React.FC<RapidCutMontageProps> = ({
  items,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const totalItems = items.length;
  if (totalItems === 0) return null;
  const cutDuration = Math.max(1, Math.floor(durationInFrames / totalItems));
  const currentIndex = Math.min(totalItems - 1, Math.floor(frame / cutDuration));
  const frameInCut = frame - currentIndex * cutDuration;

  const currentItem = items[currentIndex] || items[0];

  // Subtle continuous push-in zoom per cut (1.0 -> 1.05)
  const scale = interpolate(frameInCut, [0, cutDuration], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  // Micro flash at the exact instant of the cut
  const flashOpacity = interpolate(frameInCut, [0, 2], [0.20, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -20,
          transform: `scale(${scale})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(currentItem.src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </div>

      {/* Edge Shading & Cinematic Vignette */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(6, 12, 26, 0.65) 100%), linear-gradient(to bottom, rgba(6, 12, 26, 0.40) 0%, transparent 20%, transparent 80%, rgba(6, 12, 26, 0.50) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Micro flash */}
      {flashOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FFFFFF',
            opacity: flashOpacity,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
