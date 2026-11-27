import React from 'react';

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

interface KineticShortSubtitlesProps {
  chunks: SubtitleChunk[];
  currentSec: number;
  top?: number;
}

export const KineticShortSubtitles: React.FC<KineticShortSubtitlesProps> = ({
  chunks,
  currentSec,
  top = 1290,
}) => {
  // Find current active chunk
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
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* 100% Human Creator Subtitle Engine: Crisp spacing, zero AI box */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 28,
          maxWidth: 980,
          padding: '0 24px',
        }}
      >
        {activeChunk.words.map((item, idx) => {
          const isActive = idx === activeWordIdx;

          return (
            <span
              key={`${activeChunk?.chunk_id}-${idx}-${item.word}`}
              style={{
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                fontWeight: 900,
                fontSize: isActive ? 66 : 62,
                color: isActive ? '#00FF66' : '#FFFFFF',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                transform: isActive ? 'scale(1.1) translateY(-3px)' : 'scale(1.0)',
                transition: 'transform 0.08s cubic-bezier(0.175, 0.885, 0.32, 1.275), color 0.08s ease',
                WebkitTextStroke: isActive ? '4.5px #000000' : '4px #000000',
                paintOrder: 'stroke fill',
                filter: isActive
                  ? 'drop-shadow(0 4px 16px rgba(0, 0, 0, 0.95)) drop-shadow(0 8px 30px rgba(0, 0, 0, 0.9))'
                  : 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.85))',
                display: 'inline-block',
              }}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
