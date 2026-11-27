// src/compositions/ui/ComparisonBar.tsx
// Horizontal animated bar chart — pure SVG, no external libs
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface BarData {
  label: string;
  value: number;
  maxValue: number;
  color: string;
}

interface ComparisonBarProps {
  data: BarData[];
  startFrame?: number;
  width?: number;
}

export const ComparisonBar: React.FC<ComparisonBarProps> = ({
  data,
  startFrame = 0,
  width = 440,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barH = 28;
  const gap = 20;
  const labelW = 160;
  const trackStart = labelW + 16;
  const trackW = width - trackStart - 60;
  const totalH = data.length * (barH + gap) + 8;

  return (
    <svg width={width} height={totalH} style={{ overflow: "visible" }}>
      <defs>
        <filter id="barGlow" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {data.map((d, i) => {
        const itemDelay = i * 6;
        const localFrame = Math.max(frame - startFrame - itemDelay, 0);
        const spr = spring({ frame: localFrame, fps, config: { stiffness: 260, damping: 32 } });
        const barW = Math.max(0, interpolate(spr, [0, 1], [0, (d.value / d.maxValue) * trackW]));
        const opacity = interpolate(spr, [0, 0.15, 1], [0, 1, 1]);
        const cy = i * (barH + gap) + barH / 2 + 4;

        return (
          <g key={d.label} opacity={opacity}>
            {/* Label */}
            <text
              x={labelW - 8}
              y={cy + 5}
              fill="#86868B"
              fontSize={12}
              fontWeight={500}
              fontFamily="SF Pro Rounded, -apple-system, system-ui"
              textAnchor="end"
            >
              {d.label}
            </text>
            {/* Track background */}
            <rect
              x={trackStart}
              y={cy - barH / 2}
              width={trackW}
              height={barH}
              rx={barH / 2}
              fill="rgba(255,255,255,0.06)"
            />
            {/* Animated bar */}
            <rect
              x={trackStart}
              y={cy - barH / 2}
              width={barW}
              height={barH}
              rx={barH / 2}
              fill={d.color}
              filter="url(#barGlow)"
            />
            {/* Value label */}
            <text
              x={trackStart + barW + 10}
              y={cy + 5}
              fill="#FFFFFF"
              fontSize={13}
              fontWeight={700}
              fontFamily="SF Pro Rounded, -apple-system, system-ui"
            >
              {d.value.toLocaleString()}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
