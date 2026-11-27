import React from 'react';
import { useCurrentFrame } from 'remotion';
import { WordTiming } from '../types';

interface WordSubtitlesProps {
  words: WordTiming[];
  startFrameOffset?: number;
  fps?: number;
}

export const WordSubtitles: React.FC<WordSubtitlesProps> = ({
  words,
  startFrameOffset = 0,
  fps = 30,
}) => {
  const frame = useCurrentFrame();
  const currentSec = Math.max(0, (frame - startFrameOffset) / fps);

  if (!words || words.length === 0) return null;

  // Find active word index
  let activeIndex = -1;
  for (let i = 0; i < words.length; i++) {
    if (currentSec >= words[i].start && currentSec <= words[i].end) {
      activeIndex = i;
      break;
    }
  }

  // If between words, keep the closest previous word or next word
  if (activeIndex === -1) {
    for (let i = 0; i < words.length; i++) {
      if (currentSec < words[i].start) {
        activeIndex = Math.max(0, i - 1);
        break;
      }
    }
    if (activeIndex === -1 && currentSec >= words[words.length - 1].end) {
      // Audio finished
      return null;
    }
  }

  if (activeIndex < 0) return null;

  // Group into 4-6 word chunk centered around active word
  const chunkSize = 5;
  const chunkStart = Math.max(0, Math.floor(activeIndex / chunkSize) * chunkSize);
  const chunkEnd = Math.min(words.length, chunkStart + chunkSize);
  const currentChunk = words.slice(chunkStart, chunkEnd);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 80,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(10, 14, 23, 0.90)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 16,
          padding: '14px 28px',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '85%',
        }}
      >
        {currentChunk.map((w, idx) => {
          const globalIdx = chunkStart + idx;
          const isActive = globalIdx === activeIndex;
          const isPast = globalIdx < activeIndex;

          return (
            <span
              key={globalIdx}
              style={{
                fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                fontSize: 32,
                fontWeight: isActive ? 800 : 600,
                color: isActive
                  ? '#FFD700' // Canary Yellow active highlight
                  : isPast
                  ? 'rgba(255, 255, 255, 0.55)'
                  : '#FFFFFF',
                textTransform: 'none',
                letterSpacing: '-0.02em',
                transform: isActive ? 'scale(1.05)' : 'scale(1.0)',
                transition: 'all 0.08s ease-out',
                display: 'inline-block',
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
