import React from 'react';
import { OffthreadVideo } from 'remotion';

export interface CinematicVideoClipProps {
  src: string;
  durationInFrames: number;
  direction?: 'in' | 'out' | 'pan_right' | 'pan_left';
  subtleDarkVignette?: boolean;
}

/**
 * CinematicVideoClip
 * Razor-Sharp 1080p Retina Video Playback.
 * 
 * Strict Anti-Shimmer & Anti-Lag Mandate (Rule 5.1):
 * - ZERO CSS transform: scale(...) or subpixel translation on video layers
 * - Prevents Chromium texture resampling jitter, micro-shaking, and aliasing shimmer
 * - 100% crisp 1080p native pixels with objectFit: 'cover'
 * - Instant zero-lag hardware decoding via <OffthreadVideo>
 */
export const CinematicVideoClip: React.FC<CinematicVideoClipProps> = ({
  src,
  subtleDarkVignette = false,
}) => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#020617',
      }}
    >
      <OffthreadVideo
        src={src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {subtleDarkVignette && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 65%, rgba(2, 6, 23, 0.45) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
};
