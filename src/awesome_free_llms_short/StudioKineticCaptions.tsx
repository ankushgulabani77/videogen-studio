import React from 'react';
import { useCurrentFrame } from 'remotion';
import { CAPTION_WORDS, CaptionWord } from './captions';

interface StudioKineticCaptionsProps {
  fontSize?: number;
  accentColor?: string;
  customWords?: CaptionWord[];
}

export const StudioKineticCaptions: React.FC<StudioKineticCaptionsProps> = ({
  fontSize = 72,
  accentColor = '#059669',
  customWords,
}) => {
  const currentFrame = useCurrentFrame();
  const wordsList = customWords || CAPTION_WORDS;

  // Find active word
  const activeIndex = wordsList.findIndex(
    (w) => currentFrame >= w.startFrame && currentFrame <= w.endFrame + 3
  );

  if (activeIndex === -1) {
    // Check if between words
    const pastWordIndex = wordsList.slice().reverse().findIndex((w) => currentFrame >= w.endFrame);
    if (pastWordIndex === -1 && currentFrame < (wordsList[0]?.startFrame || 0)) {
      return null;
    }
  }

  // Display a window of 5 to 7 words around the active word
  const targetIndex = activeIndex !== -1 ? activeIndex : Math.max(0, wordsList.length - 1);
  const windowSize = 6;
  const startIndex = Math.max(0, targetIndex - 2);
  const visibleWords = wordsList.slice(startIndex, startIndex + windowSize);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '14px 18px',
        maxWidth: 820,
        minHeight: 220,
        padding: '0 20px',
        textAlign: 'center',
      }}
    >
      {visibleWords.map((item, idx) => {
        const isCurrent = currentFrame >= item.startFrame && currentFrame <= item.endFrame + 3;
        const isPast = currentFrame > item.endFrame + 3;

        return (
          <span
            key={`${item.startFrame}-${idx}`}
            style={{
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontSize,
              fontWeight: isCurrent ? 900 : isPast ? 700 : 600,
              letterSpacing: '-0.03em',
              lineHeight: 1.25,
              color: isCurrent
                ? '#0F172A'
                : isPast
                ? '#334155'
                : '#94A3B8',
              transform: isCurrent ? 'scale(1.08)' : 'scale(1.0)',
              transition: 'all 0.12s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'inline-flex',
              alignItems: 'center',
              position: 'relative',
              padding: isCurrent ? '4px 14px' : '4px 0',
              backgroundColor: isCurrent ? `${accentColor}18` : 'transparent',
              borderRadius: isCurrent ? 12 : 0,
              borderBottom: isCurrent ? `3px solid ${accentColor}` : 'none',
            }}
          >
            {item.word}
          </span>
        );
      })}
    </div>
  );
};
