// src/compositions/ui/DataCounter.tsx
// Animated number counter with spring easing
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface DataCounterProps {
  value: number;
  unit?: string;
  prefix?: string;
  decimals?: number;
  startFrame?: number;
  style?: React.CSSProperties;
  unitStyle?: React.CSSProperties;
}

export const DataCounter: React.FC<DataCounterProps> = ({
  value,
  unit = "",
  prefix = "",
  decimals = 0,
  startFrame = 0,
  style = {},
  unitStyle = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(frame - startFrame, 0);
  const spr = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 180, damping: 28 },
  });
  const current = interpolate(spr, [0, 1], [0, value]);
  const formatted = current.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span style={{ fontVariantNumeric: "tabular-nums", ...style }}>
      {prefix}
      {formatted}
      {unit ? (
        <span
          style={{
            marginLeft: 4,
            fontSize: "0.65em",
            opacity: 0.65,
            fontWeight: 500,
            ...unitStyle,
          }}
        >
          {unit}
        </span>
      ) : null}
    </span>
  );
};
