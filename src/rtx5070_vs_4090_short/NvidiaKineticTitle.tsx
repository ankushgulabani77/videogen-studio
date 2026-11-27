import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface TitleLine {
  text: string;
  isEmphasis?: boolean;
  color?: string;
}

interface NvidiaKineticTitleProps {
  lines: TitleLine[];
  fontSize?: number;
  delay?: number;
}

export const NvidiaKineticTitle: React.FC<NvidiaKineticTitleProps> = ({
  lines,
  fontSize = 54,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const adjustedFrame = Math.max(0, frame - delay);
  const spr = spring({
    frame: adjustedFrame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  const translateY = interpolate(spr, [0, 1], [-20, 0]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 6,
        transform: `translateY(${translateY}px)`,
        opacity: spr,
      }}
    >
      {lines.map((line, idx) => (
        <div
          key={idx}
          style={{
            fontFamily: line.isEmphasis ? 'Inter, sans-serif' : 'JetBrains Mono, monospace',
            fontSize: line.isEmphasis ? fontSize : Math.round(fontSize * 0.44),
            fontWeight: line.isEmphasis ? 900 : 700,
            color: line.color || (line.isEmphasis ? '#FFFFFF' : '#94A3B8'),
            letterSpacing: line.isEmphasis ? '-1px' : '1.5px',
            textTransform: 'uppercase',
            textShadow: line.isEmphasis ? '0 4px 20px rgba(0, 0, 0, 0.9)' : 'none',
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
};
