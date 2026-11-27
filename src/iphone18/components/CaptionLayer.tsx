import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { theme } from '../theme/designTokens';
import transcriptData from '../data/transcript.json';

// Transcript types
interface TranscriptWord {
  word: string;
  start: number;
  end: number;
  emphasis?: boolean;
  source?: string;
}

interface TranscriptLine {
  id: string;
  start: number;
  end: number;
  source?: string | null;
  words: TranscriptWord[];
}

const transcript = transcriptData as { lines: TranscriptLine[] };

// Source badge component
const SourceBadge: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => {
  const scale = interpolate(opacity, [0, 1], [0.7, 1]);
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        backgroundColor: 'rgba(0,212,255,0.12)',
        border: `1px solid ${theme.colors.accent}55`,
        borderRadius: 8,
        padding: '6px 14px',
        marginTop: 16,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'bottom left',
      }}
    >
      <span style={{ fontSize: 20, lineHeight: 1 }}>📡</span>
      <span style={{ color: theme.colors.accent, fontFamily: theme.fonts.mono, fontSize: 22, fontWeight: 600, letterSpacing: 1 }}>
        SOURCE: {text}
      </span>
    </div>
  );
};

export const CaptionLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const activeLine = transcript.lines.find(
    (l) => currentTime >= l.start && currentTime < l.end
  );

  if (!activeLine) return null;

  const lineProgress = interpolate(
    currentTime,
    [activeLine.start, activeLine.start + 0.3],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const showSource =
    activeLine.source &&
    currentTime >= activeLine.end - 1.0 &&
    currentTime < activeLine.end;

  const sourceFade = activeLine.source
    ? interpolate(currentTime, [activeLine.end - 1.0, activeLine.end - 0.5], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Caption container — bottom safe zone, above Shorts chrome */}
      <div
        style={{
          position: 'absolute',
          bottom: 240,
          left: theme.safeArea.sides,
          right: theme.safeArea.sides,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Word tokens */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 12px',
            opacity: lineProgress,
            transform: `translateY(${interpolate(lineProgress, [0, 1], [20, 0])}px)`,
          }}
        >
          {activeLine.words.map((w, i) => {
            const wordActive = currentTime >= w.start;
            const wordProgress = interpolate(
              currentTime,
              [w.start, w.start + 0.15],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );

            if (w.emphasis) {
              // Karaoke highlight: gradient sweeps behind the word
              return (
                <span
                  key={i}
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 58,
                    fontWeight: 800,
                    lineHeight: 1.15,
                    letterSpacing: -0.5,
                    color: wordActive ? theme.colors.primary : theme.colors.textDim,
                    textShadow: wordActive
                      ? `0 0 24px ${theme.colors.primary}99, 0 0 60px ${theme.colors.primary}44`
                      : 'none',
                    transition: 'color 0.1s, text-shadow 0.1s',
                    WebkitTextStroke: '0px transparent',
                  }}
                >
                  {w.word}
                </span>
              );
            }

            return (
              <span
                key={i}
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: 52,
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: wordActive ? theme.colors.text : `${theme.colors.text}66`,
                  transition: 'color 0.1s',
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>

        {/* Source badge */}
        {activeLine.source && showSource && (
          <SourceBadge text={activeLine.source} opacity={sourceFade} />
        )}
      </div>
    </AbsoluteFill>
  );
};
