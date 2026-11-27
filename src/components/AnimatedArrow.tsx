import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface AnimatedArrowProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color?: string;
  strokeWidth?: number;
  curve?: number; // Curve intensity (control point offset)
  entryFrame?: number;
}

export const AnimatedArrow: React.FC<AnimatedArrowProps> = ({
  startX,
  startY,
  endX,
  endY,
  color = '#FF0033',
  strokeWidth = 6,
  curve = 0,
  entryFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Draw animation
  const progress = spring({
    frame: Math.max(0, frame - entryFrame),
    fps,
    config: { damping: 200, stiffness: 300, mass: 2 }, // Smooth draw
  });

  // Calculate mid-point for quadratic curve
  const midX = (startX + endX) / 2 + curve;
  const midY = (startY + endY) / 2 - curve;

  const pathData = curve === 0 
    ? `M ${startX} ${startY} L ${endX} ${endY}`
    : `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;

  // We use a high dash array to simulate drawing
  const pathLength = 1000; 
  const strokeDashoffset = interpolate(progress, [0, 1], [pathLength, 0]);

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      {/* Arrow Path */}
      <path
        d={pathData}
        fill="transparent"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={pathLength}
        strokeDashoffset={strokeDashoffset}
        strokeLinecap="round"
        style={{
          filter: `drop-shadow(0 0 8px ${color})`,
        }}
      />
      {/* Arrow Head (appears at end) */}
      <circle
        cx={endX}
        cy={endY}
        r={strokeWidth * 1.5}
        fill={color}
        opacity={progress > 0.8 ? 1 : 0}
        style={{
          filter: `drop-shadow(0 0 12px ${color})`,
          transition: 'opacity 0.1s',
        }}
      />
    </svg>
  );
};
