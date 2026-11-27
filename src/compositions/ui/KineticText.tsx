// src/compositions/ui/KineticText.tsx
// Word/Char spring-reveal for Apple Keynote style text entrances
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface KineticTextProps {
  text: string;
  splitBy?: "chars" | "words" | "lines";
  delay?: number; // delay in frames before animation starts
  style?: React.CSSProperties;
}

export const KineticText: React.FC<KineticTextProps> = ({
  text,
  splitBy = "words",
  delay = 0,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const segments =
    splitBy === "chars"
      ? text.split("")
      : splitBy === "words"
      ? text.split(" ")
      : text.split("\n");

  return (
    <span style={{ display: "inline-flex", flexWrap: "wrap", gap: splitBy === "chars" ? 0 : "0.25em", ...style }}>
      {segments.map((seg, i) => {
        const segDelay = delay + i * 3;
        const localFrame = Math.max(frame - segDelay, 0);
        const spr = spring({
          frame: localFrame,
          fps,
          config: { stiffness: 380, damping: 28 },
        });
        const opacity = interpolate(spr, [0, 1], [0, 1]);
        const y = interpolate(spr, [0, 1], [28, 0]);
        const blur = interpolate(spr, [0, 1], [6, 0]);

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity,
              transform: `translateY(${y}px)`,
              filter: `blur(${blur}px)`,
              willChange: "transform, opacity, filter",
            }}
          >
            {seg}
          </span>
        );
      })}
    </span>
  );
};
