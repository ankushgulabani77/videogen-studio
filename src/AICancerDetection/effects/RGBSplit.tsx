// effects/RGBSplit.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// EFFECT BLOCK 5 — RGB Split / Chromatic Aberration
// Wrap any children to apply glitch split
// Use <RGBSplit intensity={0} /> at calm, spike to 12 on glitch frames
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

interface RGBSplitProps {
  children: React.ReactNode;
  /** 0 = off, 12 = strong glitch, 20 = maximum chaos */
  intensity?: number;
  /** Frame ranges where glitch spikes: [[startFrame, endFrame, peakIntensity]] */
  glitchBursts?: Array<[number, number, number]>;
}

export const RGBSplit: React.FC<RGBSplitProps> = ({
  children,
  intensity = 0,
  glitchBursts = [],
}) => {
  const frame = useCurrentFrame();

  // Calculate current glitch intensity
  let currentIntensity = intensity;
  for (const [start, end, peak] of glitchBursts) {
    if (frame >= start && frame <= end) {
      const mid = (start + end) / 2;
      currentIntensity = Math.max(
        currentIntensity,
        frame <= mid
          ? interpolate(frame, [start, mid], [0, peak])
          : interpolate(frame, [mid, end], [peak, 0])
      );
    }
  }

  if (currentIntensity < 0.5) return <>{children}</>;

  const px = currentIntensity;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Red channel — shift right */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `translateX(${px}px)`,
        mixBlendMode: 'screen',
        filter: 'saturate(0) sepia(1) hue-rotate(-30deg) brightness(1.5)',
        opacity: 0.6,
      }}>
        {children}
      </div>
      {/* Green channel — center */}
      <div style={{ position: 'absolute', inset: 0 }}>
        {children}
      </div>
      {/* Blue channel — shift left */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `translateX(-${px}px)`,
        mixBlendMode: 'screen',
        filter: 'saturate(0) sepia(1) hue-rotate(210deg) brightness(1.5)',
        opacity: 0.6,
      }}>
        {children}
      </div>
    </div>
  );
};
