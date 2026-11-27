// VideoBackground.tsx
// Semi-transparent video behind every data/text scene
// Gives the Vox/documentary feel without obscuring the data

import React from 'react';
import { Video, staticFile, useCurrentFrame, interpolate } from 'remotion';
import { DESIGN } from '../Design';

interface VideoBackgroundProps {
  /** Path relative to /public — e.g. 'assets/broll/research_lab_scientists.mp4' */
  src: string;
  /** 0-1, how dark the dimming overlay is. Default 0.78 */
  dimAmount?: number;
  /** Optional tint color over the dim */
  tintColor?: string;
  /** Brightness filter 0-1 */
  brightness?: number;
  /** Saturation filter */
  saturation?: number;
  /** Blur px */
  blur?: number;
  /** start offset in seconds in the source video */
  startFrom?: number;
  /** Fade in over N frames */
  fadeInFrames?: number;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({
  src,
  dimAmount = 0.78,
  tintColor,
  brightness = 0.6,
  saturation = 0.85,
  blur = 0,
  startFrom = 0,
  fadeInFrames = 12,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, fadeInFrames], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <>
      {/* Video layer */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden',
        opacity: fadeIn,
      }}>
        <Video
          src={staticFile(src)}
          startFrom={Math.round(startFrom * 30)}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            filter: `brightness(${brightness}) saturate(${saturation})${blur > 0 ? ` blur(${blur}px)` : ''}`,
            transform: 'scale(1.05)', // slight overscan to hide blur edges
          }}
          muted
          loop
        />
      </div>

      {/* Primary dim overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `rgba(10,12,16,${dimAmount})`,
        opacity: fadeIn,
      }} />

      {/* Optional color tint */}
      {tintColor && (
        <div style={{
          position: 'absolute', inset: 0,
          background: tintColor,
          opacity: fadeIn * 0.12,
          mixBlendMode: 'screen',
        }} />
      )}

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(0,0,0,0.65) 100%)',
        opacity: fadeIn,
      }} />

      {/* Subtle film grain texture via CSS noise */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E")`,
        opacity: 0.4,
        pointerEvents: 'none',
      }} />
    </>
  );
};
