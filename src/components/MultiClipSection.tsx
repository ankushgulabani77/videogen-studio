// src/components/MultiClipSection.tsx
import React from 'react';
import { AbsoluteFill, Video, staticFile, useCurrentFrame, interpolate } from 'remotion';

type Clip = { filename: string; startFrom?: number };

export const MultiClipSection: React.FC<{
  clips: Clip[];
  totalDuration: number;
  colorFilter?: string;
  fadeInFrames?: number;
  fadeOutFrames?: number;
}> = ({ clips, totalDuration, colorFilter, fadeInFrames = 10, fadeOutFrames = 12 }) => {
  const frame = useCurrentFrame();
  const n = clips.length;
  if (n === 0) return null;

  const segStarts = clips.map((_, i) => Math.floor((i * totalDuration) / n));
  const segEnds = clips.map((_, i) => (i === n - 1 ? totalDuration : Math.floor(((i + 1) * totalDuration) / n)));

  return (
    <AbsoluteFill>
      {clips.map((c, i) => {
        const segStart = segStarts[i];
        const segEnd = segEnds[i];
        const alive = frame >= segStart && frame < segEnd;
        if (!alive) return null;

        const local = frame - segStart;
        const fadeIn = interpolate(local, [0, fadeInFrames], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const fadeOut = interpolate(frame, [segEnd - fadeOutFrames, segEnd], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const opacity = Math.min(fadeIn, fadeOut);

        return (
          <AbsoluteFill key={i} style={{ opacity }}>
            <Video
              src={staticFile(c.filename)}
              muted
              startFrom={c.startFrom ?? 0}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: colorFilter ?? 'contrast(1.12) saturate(1.08) brightness(0.96)',
              }}
            />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
