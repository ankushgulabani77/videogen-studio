import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface KineticWordPunchProps {
  category?: string;
  word?: string;
  word1?: string;
  words?: string[];
  subtext?: string;
  color?: string;
  accentColor?: string;
  transparentBg?: boolean;
  fontSize?: number;
  delay?: number;
  startFrame?: number;
  duration?: number;
  durationFrames?: number;
  align?: 'top' | 'center' | 'bottom';
}

export const KineticWordPunch: React.FC<KineticWordPunchProps> = ({
  category,
  word,
  word1,
  words,
  subtext,
  color = '#FFFFFF',
  accentColor,
  transparentBg = true,
  fontSize = 100,
  delay = 0,
  startFrame,
  duration = 80,
  durationFrames,
  align = 'center',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveDelay = startFrame !== undefined ? startFrame : delay;
  const effectiveDuration = durationFrames !== undefined ? durationFrames : duration;
  const effectiveColor = accentColor || color;
  const lines = words && words.length > 0 ? words : [word || word1 || ''];

  const entrance = spring({
    frame: frame - effectiveDelay,
    fps,
    config: { damping: 13, stiffness: 200, mass: 0.75 },
  });

  if (frame < effectiveDelay || frame > effectiveDelay + effectiveDuration) return null;

  // Exit transition in final 14 frames
  const exitStart = effectiveDelay + effectiveDuration - 14;
  const exitProgress = interpolate(frame, [exitStart, effectiveDelay + effectiveDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 1.06]);
  const exitOpacity = interpolate(exitProgress, [0, 1], [1.0, 0]);

  const scale = interpolate(entrance, [0, 1], [0.88, 1.0]) * exitScale;
  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const trackingExpand = interpolate(frame - effectiveDelay, [0, effectiveDuration], [1, 3.5], {
    extrapolateRight: 'clamp',
  });

  const justify =
    align === 'top' ? 'flex-start' : align === 'bottom' ? 'flex-end' : 'center';
  const paddingTop = align === 'top' ? 140 : 0;
  const paddingBottom = align === 'bottom' ? 220 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: justify,
        paddingTop,
        paddingBottom,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale})`,
          opacity,
          padding: '0 40px',
        }}
      >
        {/* Category Pill with Monospace Tracking & Oxblood Styling */}
        {category && (
          <div
            style={{
              backgroundColor: '#991B1B', // Oxblood classification tag
              color: '#FAF7F0',
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: '2.5px',
              fontFamily: "'Space Mono', 'Courier New', monospace",
              textTransform: 'uppercase',
              padding: '6px 20px',
              border: '1.5px solid rgba(255, 255, 255, 0.3)',
              marginBottom: 16,
              boxShadow: '0 4px 25px rgba(153, 27, 27, 0.5)',
            }}
          >
            {category}
          </div>
        )}

        {/* Visceral Heavy Condensed Grotesque Typography */}
        <div
          style={{
            fontFamily: "'Impact', 'Bebas Neue', 'Oswald', sans-serif",
            fontSize,
            fontWeight: 900,
            color: effectiveColor,
            textShadow: '0 4px 28px rgba(0, 0, 0, 0.95), 0 2px 8px rgba(0, 0, 0, 0.90)',
            letterSpacing: `${trackingExpand}px`,
            textTransform: 'uppercase',
            textAlign: 'center',
            lineHeight: 1.05,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {lines.map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </div>

        {/* Subtext Bar: Tabular Monospace Editorial Docket */}
        {subtext && (
          <div
            style={{
              marginTop: 18,
              backgroundColor: '#0A131F',
              border: '1.5px solid rgba(255, 255, 255, 0.20)',
              borderLeft: `5px solid ${effectiveColor || '#B91C1C'}`,
              padding: '8px 24px',
              color: '#FAF7F0',
              fontSize: 14,
              fontWeight: 800,
              fontFamily: "'Space Mono', 'Courier New', monospace",
              letterSpacing: '1.2px',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.8)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.8)',
            }}
          >
            {subtext}
          </div>
        )}
      </div>
    </div>
  );
};
