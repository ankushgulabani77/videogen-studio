import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface EditorialChyronProps {
  category: string;
  headline: string;
  sourceTag?: string;
  delay?: number;
  duration?: number;
  align?: 'left' | 'right';
}

export const EditorialChyron: React.FC<EditorialChyronProps> = ({
  category,
  headline,
  sourceTag = 'METAMUSE ARCHITECTURE',
  delay = 10,
  duration = 105,
  align = 'left',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY =
    interpolate(anim, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, -20]);
  const opacity =
    interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);
  const lineWidth = interpolate(anim, [0, 1], [0, 100]);

  const isRight = align === 'right';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: isRight ? 'auto' : 80,
        right: isRight ? 80 : 'auto',
        maxWidth: 540,
        opacity,
        transform: `translateY(${translateY}px)`,
        zIndex: 50,
        backgroundColor: 'rgba(6, 12, 26, 0.84)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        padding: '16px 24px',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderLeft: isRight ? '1px solid rgba(255, 255, 255, 0.12)' : '5px solid #FF6B4A',
        borderRight: isRight ? '5px solid #FF6B4A' : '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        textAlign: isRight ? 'right' : 'left',
        alignItems: isRight ? 'flex-end' : 'flex-start',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexDirection: isRight ? 'row-reverse' : 'row',
        }}
      >
        <span
          style={{
            fontFamily: 'Courier New, monospace',
            fontSize: '11px',
            fontWeight: 800,
            letterSpacing: '1.5px',
            color: '#FF6B4A',
            textTransform: 'uppercase',
          }}
        >
          // {category}
        </span>
        <span
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.16)',
            backdropFilter: 'blur(10px)',
            color: 'rgba(255, 255, 255, 0.85)',
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '1px',
            padding: '2px 8px',
            borderRadius: '4px',
            textTransform: 'uppercase',
          }}
        >
          {sourceTag}
        </span>
      </div>

      <div
        style={{
          fontFamily: 'Georgia, serif',
          fontSize: '26px',
          fontWeight: 800,
          lineHeight: '1.25',
          color: '#FFFFFF',
          letterSpacing: '-0.3px',
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.95)',
        }}
      >
        {headline}
      </div>

      <div
        style={{
          width: `${lineWidth}%`,
          maxWidth: '380px',
          height: '2px',
          background: isRight
            ? 'linear-gradient(to left, #FF6B4A, rgba(255, 107, 74, 0))'
            : 'linear-gradient(to right, #FF6B4A, rgba(255, 107, 74, 0))',
          borderRadius: '1px',
          marginTop: '2px',
        }}
      />
    </div>
  );
};
