// src/compositions/ui/LeakConfidenceBadge.tsx
// Confidence indicator pill: HIGH / MEDIUM / LOW with source tag
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../lib/colors";
import { LeakConfidence } from "../lib/data";

interface LeakConfidenceBadgeProps {
  confidence: LeakConfidence;
  sourceTag: string;
  startFrame?: number;
}

export const LeakConfidenceBadge: React.FC<LeakConfidenceBadgeProps> = ({
  confidence,
  sourceTag,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(frame - startFrame, 0);
  const spr = spring({ frame: localFrame, fps, config: { stiffness: 280, damping: 30 } });
  const opacity = interpolate(spr, [0, 1], [0, 1]);
  const y = interpolate(spr, [0, 1], [8, 0]);

  const color = colors.confidence[confidence];

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 10px",
        background: `${color}18`,
        border: `1px solid ${color}50`,
        borderRadius: 999,
        opacity,
        transform: `translateY(${y}px)`,
        whiteSpace: "nowrap",
      }}
    >
      <div
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 6px ${color}`,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: 9,
          fontWeight: 700,
          color,
          textTransform: "uppercase",
          letterSpacing: 0.6,
          fontFamily: "SF Pro Rounded, -apple-system, system-ui",
        }}
      >
        {confidence}
      </span>
      <span
        style={{
          fontSize: 9,
          color: colors.text.tertiary,
          fontFamily: "SF Pro Rounded, -apple-system, system-ui",
        }}
      >
        · {sourceTag}
      </span>
    </div>
  );
};
