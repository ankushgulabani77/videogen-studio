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
  publication = 'META SUPERINTELLIGENCE LABS',
  headline = 'Project Muse: Internal Architecture & 30% Transaction Monetization',
  quote = 'Free token tier secures default client runtime; primary monetization achieved via 30% commission on agent-to-agent transactions.',
  byline = 'Meta Platforms Inc. // Confidential Strategy Document',
  date = 'September 2026',
  sourceTag = 'Internal Memo',
  delay = 10,
  highlightDelay = 35,
  duration = 135,
  scale = 1.0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring (paper slide in with 3D rotation)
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
  const cameraZoom = interpolate(frame, [0, duration], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  if (frame < delay) return null;

  // Exit transition
  const exitStart = delay + duration - 18;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -35]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 0.96]);

  const translateY = interpolate(entrance, [0, 1], [60, 0]) + exitTranslateY;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const rotateY = interpolate(entrance, [0, 1], [-8, -3]);
  const rotateX = interpolate(entrance, [0, 1], [10, 4]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 130,
        left: '50%',
        marginLeft: -490,
        width: 980,
        perspective: 1200,
        zIndex: 25,
      }}
    >
      {/* Sound Effects */}
      {frame === delay && (
        <Audio src={staticFile('meta_muse/assets/audio/paper_slide.wav')} volume={0.65} />
      )}
      {frame === highlightDelay && (
        <Audio src={staticFile('meta_muse/assets/audio/highlighter.wav')} volume={0.55} />
      )}

      {/* 3D Paper Sheet */}
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${entrance * scale * cameraZoom}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          opacity,
          transformOrigin: 'center center',
          backgroundColor: '#F8FAFC',
          borderRadius: 14,
          padding: '28px 36px',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.15)',
          borderLeft: '6px solid #FF6B4A',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#0F172A',
        }}
      >
        {/* Newspaper / Publication Masthead */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '2px solid #E2E8F0',
            paddingBottom: 14,
            marginBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                fontFamily: 'Georgia, serif',
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: '-0.5px',
                color: '#FF6B4A',
                textTransform: 'uppercase',
              }}
            >
              {publication}
            </span>
            <span
              style={{
                backgroundColor: '#DC2626',
                color: '#FFFFFF',
                fontSize: 11,
                fontWeight: 800,
                padding: '3px 8px',
                borderRadius: 4,
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
              }}
            >
              {sourceTag}
            </span>
          </div>

          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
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
            margin: '0 0 10px 0',
            fontFamily: 'Georgia, serif',
            fontSize: 26,
            fontWeight: 800,
            lineHeight: 1.25,
            letterSpacing: '-0.5px',
            color: '#0F172A',
          }}
        >
          {headline}
        </h2>

        {/* Byline */}
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: '#64748B',
            marginBottom: 16,
          }}
        >
          {byline}
        </div>

        {/* Evidentiary Paragraph with Animated Highlighter */}
        <div
          style={{
            position: 'relative',
            fontSize: 17,
            lineHeight: 1.55,
            color: '#334155',
            fontFamily: 'Georgia, serif',
            padding: '8px 12px',
            backgroundColor: '#F1F5F9',
            borderRadius: 6,
          }}
        >
          <span style={{ position: 'relative', zIndex: 2 }}>
            "{quote}"
          </span>
          <span
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              bottom: 0,
              width: `${highlightProgress}%`,
              backgroundColor: 'rgba(250, 204, 21, 0.45)',
              borderRadius: 4,
              zIndex: 1,
              pointerEvents: 'none',
              boxShadow: '0 0 8px rgba(250, 204, 21, 0.5)',
            }}
          />
        </div>

        {/* Authentic Footnote Source */}
        <div
          style={{
            marginTop: 18,
            paddingTop: 12,
            borderTop: '1px dashed #CBD5E1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 11,
            color: '#94A3B8',
            fontWeight: 700,
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
          }}
        >
          <span>Source: The Information Investigative Scoop</span>
          <span>Verified Internal Estimates</span>
        </div>
      </div>
    </div>
  );
};
