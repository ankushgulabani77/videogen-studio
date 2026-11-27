import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface StudioHeadlineProps {
  lines: string[];
  boldWords?: string[];
  accentWords?: string[];
  accentColor?: string;
  fontSize?: number;
  align?: 'center' | 'left';
  delay?: number;
  maxWidth?: number;
  letterSpacing?: string;
  lineHeight?: number;
}

export const StudioHeadline: React.FC<StudioHeadlineProps> = ({
  lines,
  boldWords = [],
  accentWords = [],
  accentColor = '#059669',
  fontSize = 62,
  align = 'center',
  delay = 0,
  maxWidth = 920,
  letterSpacing = '-0.03em',
  lineHeight = 1.18,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.7 },
  });

  const translateY = interpolate(spr, [0, 1], [30, 0]);
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isWordBold = (word: string) => {
    const clean = word.toLowerCase().replace(/[^a-z0-9$]/g, '');
    return boldWords.some((b) => b.toLowerCase().replace(/[^a-z0-9$]/g, '') === clean);
  };

  const isWordAccent = (word: string) => {
    const clean = word.toLowerCase().replace(/[^a-z0-9$]/g, '');
    return accentWords.some((a) => a.toLowerCase().replace(/[^a-z0-9$]/g, '') === clean);
  };

  return (
    <div
      style={{
        maxWidth,
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        transform: `translateY(${translateY}px)`,
        opacity,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {lines.map((line, lineIndex) => {
        const words = line.split(' ');

        return (
          <div
            key={lineIndex}
            style={{
              fontSize,
              lineHeight,
              letterSpacing,
              color: '#334155', // Slate-700
              fontWeight: 500,
            }}
          >
            {words.map((word, wordIndex) => {
              const bold = isWordBold(word);
              const accent = isWordAccent(word);

              return (
                <span
                  key={wordIndex}
                  style={{
                    color: accent ? accentColor : bold ? '#0F172A' : '#475569',
                    fontWeight: bold || accent ? 850 : 500,
                    marginRight: wordIndex === words.length - 1 ? 0 : '0.28em',
                    display: 'inline-block',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
