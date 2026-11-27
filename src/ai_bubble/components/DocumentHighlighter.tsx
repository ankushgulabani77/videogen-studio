import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

export interface DocumentHighlighterProps {
  publication: string;
  date: string;
  badge?: string;
  headline: string;
  byline?: string;
  leadText?: string;
  highlightedText: string;
  tailText?: string;
  sourceNote?: string;
  delay?: number;
  highlightDelay?: number;
  duration?: number;
  scale?: number;
  top?: number;
  left?: number;
  width?: number;
  highlighterColor?: string;
  accentColor?: string;
}

export const DocumentHighlighter: React.FC<DocumentHighlighterProps> = ({
  publication,
  date,
  badge = 'EVIDENTIARY RECORD',
  headline,
  byline,
  leadText,
  highlightedText,
  tailText,
  sourceNote,
  delay = 10,
  highlightDelay = 35,
  duration = 140,
  scale = 1.0,
  top = 90,
  left = 90,
  width = 800,
  highlighterColor = 'rgba(250, 204, 21, 0.78)',
  accentColor = '#FF6B4A',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (paper sheet slides up and settles in 3D perspective)
  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Highlighter sweep progress across the highlighted phrase
  const highlightProgress = interpolate(
    frame,
    [highlightDelay, highlightDelay + 26],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtle continuous push-in to keep motion alive
  const cameraZoom = interpolate(frame, [0, duration], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  if (frame < delay) return null;

  // Exit transition
  const exitStart = delay + duration - 16;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -30]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  const translateY = interpolate(entrance, [0, 1], [50, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const rotateY = interpolate(entrance, [0, 1], [-6, -2]);
  const rotateX = interpolate(entrance, [0, 1], [8, 3]);

  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        width,
        perspective: 1200,
        zIndex: 35,
        pointerEvents: 'none',
      }}
    >
      {/* Sound Effects */}
      {frame === delay && (
        <Audio src={staticFile('ai_bubble/audio/paper_slide.wav')} volume={0.65} />
      )}
      {frame === highlightDelay && (
        <Audio src={staticFile('ai_bubble/audio/highlighter.wav')} volume={0.55} />
      )}

      {/* 3D Paper Sheet with realistic drop shadow and border accent */}
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${entrance * scale * cameraZoom}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          opacity,
          transformOrigin: 'top left',
          backgroundColor: '#F8FAFC',
          borderRadius: 14,
          padding: '26px 34px',
          boxShadow: 'none',
          border: '1.5px solid #E2E8F0',
          borderLeft: `6px solid ${accentColor}`,
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#0F172A',
        }}
      >
        {/* Publication Masthead Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #E2E8F0',
            paddingBottom: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '-0.4px',
                color: '#0F172A',
                textTransform: 'uppercase',
              }}
            >
              {publication}
            </span>
            <span
              style={{
                backgroundColor: accentColor,
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
                padding: '4px 10px',
                borderRadius: 4,
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
              }}
            >
              {badge}
            </span>
          </div>

          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              color: '#64748B',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            {date}
          </div>
        </div>

        {/* Headline */}
        <h2
          style={{
            margin: '0 0 12px 0',
            fontFamily: 'Georgia, serif',
            fontSize: 28,
            fontWeight: 800,
            lineHeight: 1.25,
            letterSpacing: '-0.4px',
            color: '#0F172A',
          }}
        >
          {headline}
        </h2>

        {/* Byline if provided */}
        {byline && (
          <div
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: '#64748B',
              marginBottom: 16,
            }}
          >
            {byline}
          </div>
        )}

        {/* Evidentiary Quote with Vox-style Highlighter Sweep */}
        <div
          style={{
            position: 'relative',
            fontSize: 21,
            lineHeight: 1.55,
            color: '#334155',
            fontFamily: 'Georgia, serif',
            padding: '4px 0',
          }}
        >
          {leadText && `${leadText} `}
          <span
            style={{
              position: 'relative',
              fontWeight: 800,
              color: '#0F172A',
              display: 'inline',
              whiteSpace: 'normal',
            }}
          >
            {/* Highlighter Background Rectangle Sweep */}
            <span
              style={{
                position: 'absolute',
                top: -2,
                left: -4,
                height: '112%',
                width: `${highlightProgress}%`,
                backgroundColor: highlighterColor,
                borderRadius: 4,
                zIndex: 0,
                boxShadow: 'none',
                transition: 'width 0.05s linear',
              }}
            />
            <span style={{ position: 'relative', zIndex: 1 }}>
              {highlightedText}
            </span>
          </span>
          {tailText && ` ${tailText}`}
        </div>

        {/* Source Citation Footer */}
        {sourceNote && (
          <div
            style={{
              marginTop: 18,
              paddingTop: 12,
              borderTop: '1px dashed #CBD5E1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 13,
              color: '#64748B',
              fontWeight: 700,
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            <span>{sourceNote}</span>
            <span>OFFICIAL RECORD</span>
          </div>
        )}
      </div>
    </div>
  );
};
