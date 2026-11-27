// src/ai-cancer-detection/components/CitationLowerThird.tsx
// Small, unobtrusive source citation — required for every numeric claim

import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const CitationLowerThird: React.FC<{
  source: string;
  delay?: number;
  durationFrames?: number;
}> = ({ source, delay = 0, durationFrames = 90 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - delay;

  if (localFrame < 0 || localFrame > durationFrames) return null;

  const opacity = interpolate(
    localFrame,
    [0, 10, durationFrames - 15, durationFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: 24,
        opacity,
        zIndex: 40,
        background: AI_CANCER.colors.glassBg,
        border: `1px solid ${AI_CANCER.colors.glassBorder}`,
        borderRadius: 6,
        padding: '5px 12px',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        style={{
          fontFamily: AI_CANCER.fonts.data,
          fontSize: 11,
          color: 'rgba(255,255,255,0.65)',
          letterSpacing: '0.03em',
        }}
      >
        📄 {source}
      </div>
    </div>
  );
};
