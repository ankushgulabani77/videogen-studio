import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface SplitScreenProps {
  topComponent: React.ReactNode;
  bottomComponent: React.ReactNode;
  entryFrame?: number;
  splitType?: 'vertical' | 'diagonal';
}

export const SplitScreen: React.FC<SplitScreenProps> = ({
  topComponent,
  bottomComponent,
  entryFrame = 0,
  splitType = 'vertical',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Snappy mask reveal
  const reveal = spring({
    frame: Math.max(0, frame - entryFrame),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const percent = interpolate(reveal, [0, 1], [0, 50]);

  // If vertical, split at 50% height. If diagonal, use polygon.
  const topClipPath = splitType === 'vertical'
    ? `polygon(0 0, 100% 0, 100% ${percent}%, 0 ${percent}%)`
    : `polygon(0 0, 100% 0, 100% ${percent - 10}%, 0 ${percent + 10}%)`;

  const bottomClipPath = splitType === 'vertical'
    ? `polygon(0 ${100 - percent}%, 100% ${100 - percent}%, 100% 100%, 0 100%)`
    : `polygon(0 ${100 - percent + 10}%, 100% ${100 - percent - 10}%, 100% 100%, 0 100%)`;

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      {/* TOP / LEFT component */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          clipPath: topClipPath,
          background: '#111',
          borderBottom: '4px solid #FFF', // divider line
        }}
      >
        {topComponent}
      </div>

      {/* BOTTOM / RIGHT component */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'absolute',
          clipPath: bottomClipPath,
          background: '#050505',
          borderTop: '4px solid #FFF', // divider line
        }}
      >
        {bottomComponent}
      </div>
    </div>
  );
};
