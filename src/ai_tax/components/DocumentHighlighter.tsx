import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface DocumentHighlighterProps {
  text?: string;
  publication?: string;
  headline?: string;
  quote?: string;
  byline?: string;
  date?: string;
  sourceTag?: string;
  color?: string;
  delay?: number;
  startFrame?: number;
  highlightDelay?: number;
  duration?: number;
  width?: number;
  scale?: number;
}

export const DocumentHighlighter: React.FC<DocumentHighlighterProps> = ({
  text,
  publication = 'U.S. DISTRICT COURT OFFICIAL RECORD',
  headline = 'Antitrust Enforcement & Price Fixing Docket',
  quote,
  byline = 'Federal Trade Commission & U.S. Department of Justice',
  date = 'June 2026',
  sourceTag = 'LEGAL EXHIBIT',
  color = '#F59E0B',
  delay = 0,
  startFrame,
  highlightDelay = 25,
  duration = 135,
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveDelay = startFrame !== undefined ? startFrame : delay;
  const effectiveQuote = quote || text || 'Coordinated restriction of consumer memory chip supply.';

  if (frame < effectiveDelay) return null;

  // Entrance spring (tactile paper slide in with 3D rotation)
  const entrance = spring({
    frame: frame - effectiveDelay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Highlighter sweep progress
  const highlightProgress = interpolate(
    frame - effectiveDelay,
    [highlightDelay, highlightDelay + 24],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtle continuous push-in
  const cameraZoom = interpolate(frame - effectiveDelay, [0, duration], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  // Exit transition
  const exitStart = effectiveDelay + duration - 18;
  const exitProgress = interpolate(frame, [exitStart, effectiveDelay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -30]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.96]);

  const translateY = interpolate(entrance, [0, 1], [40, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const rotateY = interpolate(entrance, [0, 1], [-4, -1]);
  const rotateX = interpolate(entrance, [0, 1], [6, 2]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        marginLeft: -460,
        width: 920,
        perspective: 1200,
        zIndex: 45,
        pointerEvents: 'none',
      }}
    >
      {/* 3D Physical Paper Sheet */}
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${entrance * scale * cameraZoom * exitScale}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          opacity,
          transformOrigin: 'center bottom',
          backgroundColor: '#FAF7F0',
          borderRadius: '4px',
          padding: '22px 32px 20px 32px',
          boxShadow: '0 25px 65px rgba(0, 0, 0, 0.85), 0 2px 10px rgba(0, 0, 0, 0.25), inset 0 0 40px rgba(0, 0, 0, 0.02)',
          border: '1px solid rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* Masthead Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1.5px solid #0A131F',
            paddingBottom: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                backgroundColor: '#991B1B',
                color: '#FAF7F0',
                fontSize: '10px',
                fontWeight: 800,
                fontFamily: "'Space Mono', 'Courier New', monospace",
                letterSpacing: '1.5px',
                padding: '3px 8px',
                textTransform: 'uppercase',
              }}
            >
              {sourceTag}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', 'Courier New', monospace",
                fontSize: '11px',
                fontWeight: 700,
                color: '#1C1F24',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              {publication}
            </div>
          </div>

          <div
            style={{
              fontFamily: "'Space Mono', 'Courier New', monospace",
              fontSize: '11px',
              fontWeight: 700,
              color: '#57534E',
              letterSpacing: '0.8px',
            }}
          >
            {date}
          </div>
        </div>

        {/* Docket / Case Title */}
        <div
          style={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontSize: '18px',
            fontWeight: 800,
            color: '#0A131F',
            letterSpacing: '-0.2px',
            lineHeight: 1.2,
          }}
        >
          {headline}
        </div>

        {/* Sub-byline */}
        <div
          style={{
            fontFamily: "'Space Mono', 'Courier New', monospace",
            fontSize: '10px',
            color: '#78716C',
            letterSpacing: '0.5px',
          }}
        >
          {byline}
        </div>

        {/* Core Evidence Quote with Yellow Highlighter Sweep */}
        <div
          style={{
            marginTop: '6px',
            backgroundColor: '#F5EFE6',
            borderLeft: '4px solid #D97706',
            padding: '10px 14px',
            position: 'relative',
          }}
        >
          <div
            style={{
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontSize: '20px',
              fontWeight: 700,
              color: '#1C1F24',
              lineHeight: 1.35,
              position: 'relative',
              zIndex: 2,
            }}
          >
            "{effectiveQuote}"
          </div>

          {/* Yellow felt-tip highlighter sweep */}
          <div
            style={{
              position: 'absolute',
              left: '10px',
              right: '10px',
              top: '55%',
              bottom: '12%',
              width: `${highlightProgress}%`,
              maxWidth: 'calc(100% - 20px)',
              backgroundColor: color,
              opacity: 0.42,
              borderRadius: '2px',
              zIndex: 1,
            }}
          />
        </div>
      </div>
    </div>
  );
};
