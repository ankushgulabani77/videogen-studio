import React from 'react';
import { spring, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';

interface KineticShortTitleProps {
  lines: Array<{
    text: string;
    isEmphasis?: boolean;
    color?: string;
  }>;
  fontSize?: number;
  textAlign?: 'center' | 'left';
  delay?: number;
}

export const KineticShortTitle: React.FC<KineticShortTitleProps> = ({
  lines,
  fontSize = 58,
  textAlign = 'center',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);

  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: {
      damping: 14,
      stiffness: 160,
    },
  });

  const translateY = interpolate(spr, [0, 1], [25, 0]);
  const opacity = interpolate(adjustedFrame, [0, 6], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: textAlign === 'center' ? 'center' : 'flex-start',
        textAlign,
        opacity,
        transform: `translateY(${translateY}px)`,
        maxWidth: 960,
        zIndex: 50,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {lines.map((line, idx) => (
        <span
          key={idx}
          style={{
            fontSize: line.isEmphasis ? fontSize * 1.18 : fontSize,
            fontWeight: line.isEmphasis ? 900 : 700,
            color: line.color || (line.isEmphasis ? '#18181B' : '#52525B'),
            letterSpacing: line.isEmphasis ? '-0.03em' : '-0.01em',
            lineHeight: 1.15,
            display: 'block',
          }}
        >
          {line.text}
        </span>
      ))}
    </div>
  );
};
