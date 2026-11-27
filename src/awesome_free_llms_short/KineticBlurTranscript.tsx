import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface KineticWord {
  word: string;
  startFrame: number;
  isBold?: boolean;
  isHero?: boolean; // Ultra-large hero punch word (90px+)
  isPill?: boolean;
  pillBg?: string;
  pillColor?: string;
  subtext?: string;
}

export interface KineticLine {
  words: KineticWord[];
  prefixIcon?: 'star' | 'arrow' | 'cross' | 'bolt' | 'check' | 'none';
  iconColor?: string;
  iconBg?: string;
  subtext?: string;
}

interface KineticBlurTranscriptProps {
  lines: KineticLine[];
  fontSize?: number;
  align?: 'center' | 'left';
  maxWidth?: number;
  gap?: number;
  previewUnspokenLines?: boolean;
}

export const KineticBlurTranscript: React.FC<KineticBlurTranscriptProps> = ({
  lines,
  fontSize = 52,
  align = 'center',
  maxWidth = 920,
  gap = 24,
  previewUnspokenLines = false,
}) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const renderIcon = (type?: KineticLine['prefixIcon'], color?: string, bg?: string) => {
    if (!type || type === 'none') return null;

    let iconSymbol = '✦';
    let defaultBg = '#111111';
    let defaultColor = '#FFFFFF';

    if (type === 'star') {
      iconSymbol = '✦';
      defaultBg = '#111111';
      defaultColor = '#FFFFFF';
    } else if (type === 'arrow') {
      iconSymbol = '➔';
      defaultBg = '#111111';
      defaultColor = '#FFFFFF';
    } else if (type === 'bolt') {
      iconSymbol = '⚡';
      defaultBg = '#F59E0B';
      defaultColor = '#000000';
    } else if (type === 'check') {
      iconSymbol = '✓';
      defaultBg = '#10B981';
      defaultColor = '#FFFFFF';
    } else if (type === 'cross') {
      iconSymbol = '✕';
      defaultBg = '#1E293B';
      defaultColor = '#FFFFFF';
    }

    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 50,
          height: 50,
          borderRadius: '50%',
          backgroundColor: bg || defaultBg,
          color: color || defaultColor,
          fontSize: 24,
          fontWeight: 900,
          marginRight: 20,
          flexShrink: 0,
          verticalAlign: 'middle',
          boxShadow: '0 4px 14px rgba(0,0,0,0.12)',
        }}
      >
        {iconSymbol}
      </span>
    );
  };

  return (
    <div
      style={{
        maxWidth,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        gap,
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {lines.map((line, lineIdx) => {
        // Line-level entrance: line enters when its first word starts
        const lineStartFrame = line.words.length > 0 ? line.words[0].startFrame : 0;
        const lineDelay = Math.max(0, currentFrame - lineStartFrame);
        const lineIsStarted = currentFrame >= lineStartFrame;

        const lineSpr = spring({
          frame: lineDelay,
          fps,
          config: { damping: 16, stiffness: 180, mass: 0.9 },
        });

        const lineOpacity = lineIsStarted
          ? interpolate(lineSpr, [0, 1], [previewUnspokenLines ? 0.35 : 0, 1])
          : previewUnspokenLines
          ? 0.35
          : 0;
        const lineTranslateY = lineIsStarted
          ? interpolate(lineSpr, [0, 1], [14, 0])
          : previewUnspokenLines
          ? 0
          : 14;

        return (
          <div
            key={lineIdx}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: align === 'center' ? 'center' : 'flex-start',
              width: '100%',
              opacity: lineOpacity,
              transform: `translateY(${lineTranslateY}px)`,
              transition: 'opacity 0.15s ease',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: align === 'center' ? 'center' : 'flex-start',
                flexWrap: 'wrap',
                lineHeight: 1.28,
                width: '100%',
              }}
            >
              {renderIcon(line.prefixIcon, line.iconColor, line.iconBg)}

              {line.words.map((w, wIdx) => {
                const wordDelay = Math.max(0, currentFrame - w.startFrame);
                const isStarted = currentFrame >= w.startFrame;

                const progress = spring({
                  frame: wordDelay,
                  fps,
                  config: { damping: 16, stiffness: 220, mass: 0.8 },
                });

                // NO UGLY 8PX BLUR! Crisp text always.
                // Pre-spoken words are clean soft gray (#A0A0A6)
                // Spoken words spring into deep #111111 or highlight pill
                const wordScale = isStarted ? interpolate(progress, [0, 1], [0.94, 1.0]) : 1.0;
                const wordTranslateY = isStarted ? interpolate(progress, [0, 1], [6, 0]) : 0;

                if (w.isHero) {
                  return (
                    <span
                      key={wIdx}
                      style={{
                        display: 'inline-block',
                        color: isStarted ? '#111111' : '#9E9EA4',
                        fontSize: fontSize * 1.7,
                        fontWeight: 900,
                        letterSpacing: '-0.04em',
                        lineHeight: 1.1,
                        marginRight: '0.25em',
                        marginBottom: '0.1em',
                        transform: `translateY(${wordTranslateY}px) scale(${wordScale})`,
                        transition: 'color 0.15s ease',
                      }}
                    >
                      {w.word}
                    </span>
                  );
                }

                if (w.isPill) {
                  return (
                    <span
                      key={wIdx}
                      style={{
                        display: 'inline-block',
                        backgroundColor: isStarted ? w.pillBg || '#1D1D1F' : 'rgba(29, 29, 31, 0.15)',
                        color: isStarted ? w.pillColor || '#FFFFFF' : '#64748B',
                        borderRadius: 14,
                        padding: '6px 22px',
                        fontSize: fontSize * 1.05,
                        fontWeight: 850,
                        letterSpacing: '-0.02em',
                        marginRight: '0.3em',
                        marginBottom: '0.15em',
                        transform: `translateY(${wordTranslateY}px) scale(${wordScale})`,
                        boxShadow: isStarted ? '0 6px 20px rgba(0,0,0,0.14)' : 'none',
                        transition: 'background-color 0.15s ease, color 0.15s ease',
                      }}
                    >
                      {w.word}
                    </span>
                  );
                }

                return (
                  <span
                    key={wIdx}
                    style={{
                      display: 'inline-block',
                      color: isStarted ? '#111111' : '#9E9EA4',
                      fontSize: w.isBold ? fontSize * 1.15 : fontSize,
                      fontWeight: w.isBold ? 850 : 500,
                      letterSpacing: w.isBold ? '-0.03em' : '-0.015em',
                      marginRight: '0.28em',
                      marginBottom: '0.12em',
                      transform: `translateY(${wordTranslateY}px) scale(${wordScale})`,
                      transition: 'color 0.15s ease',
                    }}
                  >
                    {w.word}
                  </span>
                );
              })}
            </div>

            {/* Optional subtext under line */}
            {line.subtext && lineIsStarted && (
              <div
                style={{
                  color: '#64748B',
                  fontSize: fontSize * 0.58,
                  fontWeight: 600,
                  marginTop: 6,
                  marginLeft: line.prefixIcon && line.prefixIcon !== 'none' ? 70 : 0,
                  letterSpacing: '0.01em',
                }}
              >
                {line.subtext}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
