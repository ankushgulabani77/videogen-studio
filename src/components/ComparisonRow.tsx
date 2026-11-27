import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface ComparisonRowProps {
  label: string;
  color: string;
  fillPercentage: number; // 0 to 1
  entryFrame?: number;
  isFast?: boolean;
}

export const ComparisonRow: React.FC<ComparisonRowProps> = ({
  label,
  color,
  fillPercentage,
  entryFrame = 0,
  isFast = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // The bar fills up
  const fillProgress = spring({
    frame: Math.max(0, frame - entryFrame),
    fps,
    config: { damping: isFast ? 14 : 30, stiffness: isFast ? 300 : 100 },
  });

  const widthPct = interpolate(fillProgress, [0, 1], [0, fillPercentage * 100]);

  return (
    <div style={{ marginBottom: '24px', width: '600px' }}>
      <div
        style={{
          color: '#FFF',
          fontSize: '24px',
          fontWeight: 700,
          fontFamily: 'system-ui, sans-serif',
          marginBottom: '8px',
          textTransform: 'uppercase',
          letterSpacing: '2px',
        }}
      >
        {label}
      </div>
      <div
        style={{
          width: '100%',
          height: '24px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${widthPct}%`,
            background: color,
            boxShadow: `0 0 20px ${color}`,
            borderRadius: '12px',
          }}
        />
      </div>
    </div>
  );
};
