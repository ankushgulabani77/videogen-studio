import React from 'react';
import { useCurrentFrame } from 'remotion';
import { NETA_CAPTION_WORDS } from './captions';

interface NetaArtCaptionsProps {
  fontSize?: number;
  highlightColor?: string;
}

export const NetaArtCaptions: React.FC<NetaArtCaptionsProps> = ({
  fontSize = 58,
  highlightColor = '#A855F7',
}) => {
  const currentFrame = useCurrentFrame();

  const activeIndex = NETA_CAPTION_WORDS.findIndex(
    (w) => currentFrame >= w.startFrame && currentFrame <= w.endFrame + 4
  );

  if (activeIndex === -1) {
    const pastWordIndex = NETA_CAPTION_WORDS.slice().reverse().findIndex(w => currentFrame >= w.endFrame);
    if (pastWordIndex === -1) return null;
  }

  const targetIndex = activeIndex !== -1 ? activeIndex : 0;
  const windowSize = 5;
  const startIndex = Math.max(0, targetIndex - 2);
  const visibleWords = NETA_CAPTION_WORDS.slice(startIndex, startIndex + windowSize);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '12px 16px',
        maxWidth: 960,
        padding: '24px 32px',
        backgroundColor: 'rgba(15, 12, 28, 0.9)',
        border: '1px solid rgba(168, 85, 247, 0.25)',
        borderRadius: 24,
        backdropFilter: 'blur(16px)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(168, 85, 247, 0.12)',
      }}
    >
      {visibleWords.map((item, idx) => {
        const isCurrent = currentFrame >= item.startFrame && currentFrame <= item.endFrame + 3;
        const isPast = currentFrame > item.endFrame + 3;

        return (
          <span
            key={`${item.startFrame}-${idx}`}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize,
              fontWeight: 900,
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              textTransform: 'uppercase',
              color: isCurrent
                ? highlightColor
                : isPast
                ? '#FFFFFF'
                : 'rgba(255, 255, 255, 0.45)',
              transform: isCurrent ? 'scale(1.08)' : 'scale(1.0)',
              transition: 'all 0.12s cubic-bezier(0.16, 1, 0.3, 1)',
              textShadow: isCurrent ? `0 0 24px ${highlightColor}AA` : 'none',
              display: 'inline-block',
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
