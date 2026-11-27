import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Img, staticFile } from 'remotion';

export interface MontageItem {
  src: string;
  tag: string;
  title: string;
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
  const { fps } = useVideoConfig();

  const totalItems = items.length;
  const cutDuration = Math.max(1, Math.floor(durationInFrames / totalItems));
  const currentIndex = Math.min(totalItems - 1, Math.floor(frame / cutDuration));
  const frameInCut = frame - currentIndex * cutDuration;

  const currentItem = items[currentIndex] || items[0];
  const accent = currentItem.accentColor || '#FF6B4A';

  // Subtle continuous push-in zoom per cut (1.0 -> 1.05)
  const scale = interpolate(frameInCut, [0, cutDuration], [1.0, 1.06], {
    extrapolateRight: 'clamp',
  });

  // Micro flash at the exact instant of the cut ("tick")
  const flashOpacity = interpolate(frameInCut, [0, 2], [0.25, 0], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#070A11',
        overflow: 'hidden',
      }}
    >
      {/* Background Image with Cinematic Push */}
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

      {/* Cinematic Vignette & Edge Shading */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 45%, rgba(11, 15, 25, 0.72) 100%), linear-gradient(to bottom, rgba(11, 15, 25, 0.45) 0%, transparent 25%, transparent 75%, rgba(11, 15, 25, 0.55) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Instant Cut Tick Flash */}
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
