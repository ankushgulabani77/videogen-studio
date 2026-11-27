import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface DotsTitleSlamProps {
  title?: string;
  subtitle?: string;
  badge?: string;
}

export const DotsTitleSlam: React.FC<DotsTitleSlamProps> = ({
  title = 'THE DEATH OF SOFTWARE',
  subtitle = 'HOW OPENAI "DOTS" WILL PERMANENTLY CHANGE HOW HUMANS WORK',
  badge = 'OPENAI DEV DAY 2026 · GLOBAL INVESTIGATION',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 85, mass: 0.8 },
  });

  const scale = interpolate(entrance, [0, 1], [0.92, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 1200,
          padding: '40px 60px',
          borderRadius: 24,
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          backdropFilter: 'blur(35px) saturate(200%)',
          WebkitBackdropFilter: 'blur(35px) saturate(200%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '6px solid #FF6B4A',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7)',
          transform: `scale(${scale})`,
          opacity,
        }}
      >
        {/* Editorial Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 22px',
            borderRadius: 30,
            backgroundColor: '#FF6B4A',
            marginBottom: 20,
            boxShadow: '0 4px 16px rgba(255, 107, 74, 0.4)',
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              boxShadow: '0 0 8px #FFFFFF',
            }}
          />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
            }}
          >
            {badge}
          </span>
        </div>

        {/* Main Punch Title */}
        <h1
          style={{
            fontFamily: "'Anton', 'Bebas Neue', sans-serif",
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: '0.04em',
            lineHeight: 1.05,
            color: '#FFFFFF',
            margin: '0 0 16px 0',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.9)',
            textTransform: 'uppercase',
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 22,
            fontStyle: 'italic',
            lineHeight: 1.4,
            color: '#FAF7F0',
            margin: 0,
            maxWidth: 900,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
          }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
};
