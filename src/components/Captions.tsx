import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';

export type CaptionLine = { text: string; startFrame: number; endFrame: number };

export const Captions: React.FC<{ lines: CaptionLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const active = lines.find((l) => frame >= l.startFrame && frame <= l.endFrame);
  if (!active) return null;

  return (
    <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 90, pointerEvents: 'none' }}>
      <div
        style={{
          fontFamily: 'Source Sans Pro, sans-serif',
          fontSize: 42,
          color: '#fff',
          WebkitTextStroke: '3px black',
          textAlign: 'center',
          maxWidth: '80%',
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
