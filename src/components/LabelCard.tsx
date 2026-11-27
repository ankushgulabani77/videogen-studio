import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';

interface LabelCardProps {
  text: string;
  textColor?: string;
  bgColor?: string;
  style?: React.CSSProperties;
  entryFrame?: number;
}

export const LabelCard: React.FC<LabelCardProps> = ({
  text,
  textColor = '#FFF',
  bgColor = '#E50914',
  style = {},
  entryFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame: Math.max(0, frame - entryFrame),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  return (
    <div
      style={{
        padding: '12px 24px',
        background: bgColor,
        color: textColor,
        fontWeight: 800,
        fontSize: '28px',
        borderRadius: '12px',
        fontFamily: 'system-ui, sans-serif',
        textTransform: 'uppercase',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        transform: `scale(${scale})`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
