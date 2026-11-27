import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

interface DocumentHighlighterProps {
  publication?: string;
  headline?: string;
  quote?: string;
  byline?: string;
  date?: string;
  sourceTag?: string;
  delay?: number;
  highlightDelay?: number;
  duration?: number;
  scale?: number;
}

export const DocumentHighlighter: React.FC<DocumentHighlighterProps> = ({
  publication = 'U.S. SENATE OFFICIAL RECORD',
  headline = 'Testimony on Oversight of Artificial Intelligence',
  quote = 'Development of superhuman machine intelligence is probably the greatest threat to the continued existence of humanity.',
  byline = 'Hearing Before the Subcommittee on Privacy, Technology, and the Law',
  date = 'May 16, 2023',
  sourceTag = 'SWORN TESTIMONY',
  delay = 10,
  highlightDelay = 35,
  duration = 135,
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (tactile paper slide in with 3D rotation)
  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Highlighter sweep progress
  const highlightProgress = interpolate(
    frame,
    [highlightDelay, highlightDelay + 24],
    [0, 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtle continuous push-in
  const cameraZoom = interpolate(frame, [0, duration], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  if (frame < delay) return null;

  // Exit transition
  const exitStart = delay + duration - 18;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -30]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.96]);

  const translateY = interpolate(entrance, [0, 1], [50, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const rotateY = interpolate(entrance, [0, 1], [-6, -2]);
  const rotateX = interpolate(entrance, [0, 1], [8, 3]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: '50%',
        marginLeft: -480,
        width: 960,
        perspective: 1200,
        zIndex: 45,
        pointerEvents: 'none',
      }}
    >
      {/* Sound Effects */}
      {frame === delay && (
        <Audio src={staticFile('ai_apocalypse/assets/audio/paper_slide.wav')} volume={0.35} />
      )}
      {frame === highlightDelay && (
        <Audio src={staticFile('ai_apocalypse/assets/audio/highlighter.wav')} volume={0.35} />
      )}

      {/* 3D Physical Paper Sheet */}
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${entrance * scale * cameraZoom * exitScale}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          opacity,
          transformOrigin: 'center bottom',
          backgroundColor: '#FAF7F0',
          borderRadius: '4px',
          padding: '24px 34px 22px 34px',
          boxShadow: '0 25px 65px rgba(0, 0, 0, 0.85), 0 2px 10px rgba(0, 0, 0, 0.25), inset 0 0 40px rgba(0, 0, 0, 0.02)',
          border: '1px solid rgba(0, 0, 0, 0.12)',
          borderLeft: '5px solid #DC2626',
          position: 'relative',
        }}
      >
        {/* Declassified Red Rubber Stamp */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            right: 28,
            border: '2px solid #DC2626',
            color: '#DC2626',
            fontFamily: "'Space Mono', monospace",
            fontSize: '11px',
            fontWeight: 900,
            letterSpacing: '1.5px',
            padding: '4px 10px',
            textTransform: 'uppercase',
            transform: 'rotate(-3deg)',
            backgroundColor: 'rgba(220, 38, 38, 0.04)',
            boxShadow: '0 0 6px rgba(220, 38, 38, 0.2)',
          }}
        >
          {sourceTag}
        </div>

        {/* Publication Masthead */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '12px',
            borderBottom: '1.5px solid #1C1917',
            paddingBottom: '10px',
            marginBottom: '12px',
            paddingRight: '140px',
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '20px',
              fontWeight: 900,
              letterSpacing: '-0.3px',
              color: '#1C1917',
              textTransform: 'uppercase',
            }}
          >
            {publication}
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '11px',
              color: '#78716C',
              letterSpacing: '0.8px',
            }}
          >
            {date}
          </span>
        </div>

        {/* Headline */}
        <h2
          style={{
            margin: '0 0 6px 0',
            fontFamily: "'Georgia', 'Playfair Display', serif",
            fontSize: '22px',
            fontWeight: 800,
            lineHeight: 1.25,
            letterSpacing: '-0.3px',
            color: '#0F172A',
          }}
        >
          {headline}
        </h2>

        {/* Byline / Docket */}
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '11px',
            fontWeight: 700,
            color: '#64748B',
            marginBottom: '12px',
            letterSpacing: '0.4px',
          }}
        >
          {byline}
        </div>

        {/* Evidentiary Paragraph with Animated Felt-Tip Highlighter Sweep */}
        <div
          style={{
            position: 'relative',
            fontSize: '18px',
            lineHeight: 1.5,
            color: '#1E293B',
            fontFamily: "'Playfair Display', Georgia, serif",
            padding: '10px 14px',
            backgroundColor: '#F1ECE1',
            border: '1px solid rgba(0, 0, 0, 0.06)',
            borderRadius: '2px',
          }}
        >
          <span style={{ position: 'relative', zIndex: 2 }}>
            &ldquo;{quote}&rdquo;
          </span>
          <span
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: `${highlightProgress}%`,
              backgroundColor: 'rgba(250, 204, 21, 0.48)',
              borderRadius: '2px',
              zIndex: 1,
              pointerEvents: 'none',
              boxShadow: '0 0 10px rgba(250, 204, 21, 0.4)',
            }}
          />
        </div>

        {/* Authentic Footnote Source */}
        <div
          style={{
            marginTop: '12px',
            paddingTop: '8px',
            borderTop: '1px dashed #CBD5E1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '10px',
            fontFamily: "'Space Mono', monospace",
            color: '#64748B',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          }}
        >
          <span>Official Public Hearing Archive</span>
          <span>Admitted into Congressional Record</span>
        </div>
      </div>
    </div>
  );
};
