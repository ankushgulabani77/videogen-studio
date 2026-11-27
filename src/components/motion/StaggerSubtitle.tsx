import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from 'remotion';

interface StaggerSubtitleProps {
  text: string;
  startFrame?: number;
  position?: 'top' | 'bottom';
}

export const StaggerSubtitle: React.FC<StaggerSubtitleProps> = ({
  text,
  startFrame = 4,
  position = 'bottom',
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');

  // Accent bar — grows from 0 to full height over startFrame → startFrame+15
  const barProgress = interpolate(
    frame,
    [startFrame, startFrame + 15],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Estimated text block height in px — approximate for bar sizing
  const textBlockHeight = 48; // matches fontSize 34 * lineHeight 1.4 for 1 line

  return (
    <div
      style={{
        position: 'absolute',
        ...(position === 'bottom' ? { bottom: 0 } : { top: 0 }),
        left: 0,
        right: 0,
        height: 280,
        background: position === 'bottom' 
          ? 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.78) 100%)'
          : 'linear-gradient(180deg, rgba(0,0,0,0.78) 0%, transparent 100%)',
        display: 'flex',
        alignItems: position === 'bottom' ? 'flex-end' : 'flex-start',
        padding: position === 'bottom' ? '0 110px 160px' : '100px 110px 0',
      }}
    >
      {/* ── Left accent bar ── */}
      <div
        style={{
          position: 'absolute',
          left: 72,
          ...(position === 'bottom' ? { bottom: 148 } : { top: 100 }),
          width: 4,
          height: textBlockHeight * barProgress,
          background: '#c8a24d',
          boxShadow: '0 0 12px rgba(200,162,77,0.6)',
          borderRadius: 2,
          transformOrigin: position === 'bottom' ? 'bottom' : 'top',
        }}
      />

      {/* ── Words ── */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          gap: '0 8px',
          paddingLeft: 28, // clear the accent bar
        }}
      >
        {words.map((word, i) => {
          const wordDelay = startFrame + i * 3;
          const localFrame = Math.max(0, frame - wordDelay);

          const wordOpacity = interpolate(
            localFrame,
            [0, 10],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );

          const wordTranslateY = interpolate(
            localFrame,
            [0, 12],
            [28, 0],
            {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            }
          );

          return (
            <div
              key={i}
              style={{
                overflow: 'hidden',
                display: 'inline-block',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  opacity: wordOpacity,
                  transform: `translateY(${wordTranslateY}px)`,
                  fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
                  fontSize: 34,
                  fontWeight: 500,
                  color: '#f0f4f8',
                  lineHeight: 1.4,
                  textShadow: '0 2px 12px rgba(0,0,0,0.8)',
                  whiteSpace: 'nowrap',
                }}
              >
                {word}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
