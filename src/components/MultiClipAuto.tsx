// src/components/MultiClipAuto.tsx
import React from 'react';
import { MultiClipSection } from './MultiClipSection';

export const MultiClipAuto: React.FC<{
  filename: string;
  totalDuration: number;   // section duration in frames
  startFrom?: number;      // base offset into the video
  splits?: number;         // how many cuts (default 3)
  colorFilter?: string;    // pass-through grade
}> = ({
  filename,
  totalDuration,
  startFrom = 0,
  splits = 3,
  colorFilter,
}) => {
  const safeSplits = Math.max(2, Math.min(4, splits));
  const STEP = 60; // 2s @ 30fps — safe hop to skip dead intros
  const clips = Array.from({ length: safeSplits }).map((_, i) => ({
    filename,
    startFrom: startFrom + i * STEP,
  }));
  return (
    <MultiClipSection
      clips={clips}
      totalDuration={totalDuration}
      colorFilter={colorFilter}
    />
  );
};
