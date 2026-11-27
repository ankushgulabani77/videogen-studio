import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface ChunkWord {
  word: string;
  start: number;
  end: number;
}

export interface SubtitleChunk {
  chunk_id: number;
  start: number;
  end: number;
  text: string;
  words: ChunkWord[];
}

interface StarshipSubtitlesProps {
  chunks: SubtitleChunk[];
  currentSec: number;
  top?: number;
}

export const StarshipSubtitles: React.FC<StarshipSubtitlesProps> = ({
  chunks,
  currentSec,
  top = 1380,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Find active chunk
  let activeChunk: SubtitleChunk | null = null;
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const nextStart = i + 1 < chunks.length ? chunks[i + 1].start : chunk.end + 0.3;
    const holdEnd = Math.min(nextStart, chunk.end + 0.25);

    if (currentSec >= chunk.start && currentSec < holdEnd) {
      activeChunk = chunk;
      break;
    }
  }

  if (!activeChunk) {
    return null;
  }

  // Find active word inside the chunk
  let activeWordIdx = 0;
  for (let i = 0; i < activeChunk.words.length; i++) {
    const w = activeChunk.words[i];
    if (currentSec >= w.start) {
      activeWordIdx = i;
    }
  }

  // Subtle pop-in spring for chunk reveal
  const chunkStartFrame = Math.round(activeChunk.start * fps);
  const chunkAge = frame - chunkStartFrame;
  const chunkScale = spring({
    frame: Math.max(0, chunkAge),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 40px',
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px 14px',
          background: 'rgba(8, 12, 20, 0.88)',
          backdropFilter: 'blur(16px)',
          padding: '16px 28px',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.75)',
          transform: `scale(${interpolate(chunkScale, [0, 1], [0.94, 1.0])})`,
          maxWidth: '960px',
        }}
      >
        {activeChunk.words.map((w, idx) => {
          const isCurrent = idx === activeWordIdx;
          const isSpoken = idx <= activeWordIdx;

          return (
            <span
              key={idx}
              style={{
                fontSize: '44px',
                fontWeight: isCurrent ? 800 : 700,
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
                letterSpacing: '-0.02em',
                color: isCurrent
                  ? '#FFD700' // High-contrast gold highlight
                  : isSpoken
                  ? '#FFFFFF'
                  : 'rgba(255, 255, 255, 0.45)',
                transform: isCurrent ? 'scale(1.08)' : 'scale(1.0)',
                transition: 'all 0.08s ease-out',
                textShadow: isCurrent
                  ? '0 0 20px rgba(255, 215, 0, 0.45)'
                  : '0 2px 8px rgba(0,0,0,0.8)',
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
