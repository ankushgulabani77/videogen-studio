import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

interface DocumentHighlighterProps {
  delay?: number;
  highlightDelay?: number;
  duration?: number;
  scale?: number;
}

export const DocumentHighlighter: React.FC<DocumentHighlighterProps> = ({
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
        top: 80,
        left: 90,
        width: 780,
        perspective: 1200,
        zIndex: 25,
      }}
    >
      {/* Sound Effects */}
      {frame === delay && (
        <Audio src={staticFile('stargate/audio/paper_slide.wav')} volume={0.65} />
      )}
      {frame === highlightDelay && (
        <Audio src={staticFile('stargate/audio/highlighter.wav')} volume={0.55} />
      )}

      {/* 3D Paper Sheet */}
      <div
        style={{
          transform: `translateY(${translateY}px) scale(${entrance * scale * cameraZoom}) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`,
          opacity,
          transformOrigin: 'top left',
          backgroundColor: '#F8FAFC',
          borderRadius: 14,
          padding: '28px 36px',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.15)',
          borderLeft: '5px solid #DC2626',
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
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '-0.5px',
                color: '#0F172A',
                textTransform: 'uppercase',
              }}
            >
              The Information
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
              Exclusive Leak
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
            March 29, 2024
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
            letterSpacing: '-0.5px',
            color: '#0F172A',
          }}
        >
          Microsoft and OpenAI Plot $100 Billion Stargate AI Supercomputer
        </h2>

        {/* Byline */}
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: '#64748B',
            marginBottom: 16,
          }}
        >
          By Anissa Gardizy & Aaron Holmes
        </div>

        {/* Evidentiary Paragraph with Animated Highlighter */}
        <div
          style={{
            position: 'relative',
            fontSize: 18,
            lineHeight: 1.55,
            color: '#334155',
            fontFamily: 'Georgia, serif',
            padding: '4px 0',
          }}
        >
          Microsoft and OpenAI executives have been drawing up plans for a data center project that{' '}
          <span
            style={{
              position: 'relative',
              fontWeight: 800,
              color: '#0F172A',
              display: 'inline',
              whiteSpace: 'normal',
            }}
          >
            {/* Animated Yellow Highlighter Background Overlay */}
            <span
              style={{
                position: 'absolute',
                top: -2,
                left: -4,
                height: '110%',
                width: `${highlightProgress}%`,
                backgroundColor: 'rgba(250, 204, 21, 0.72)',
                borderRadius: 4,
                zIndex: 0,
                boxShadow: '0 0 8px rgba(250, 204, 21, 0.5)',
                transition: 'width 0.05s linear',
              }}
            />
            <span style={{ position: 'relative', zIndex: 1 }}>
              could cost as much as $100 billion and include a supercomputer codenamed "Stargate"
            </span>
          </span>
          , slated for release in 2028.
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
