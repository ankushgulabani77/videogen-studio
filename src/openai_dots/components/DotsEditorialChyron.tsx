import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface DotsEditorialChyronProps {
  tag: string;
  headline: string;
  subtext: string;
  stat?: string;
  statLabel?: string;
}

export const DotsEditorialChyron: React.FC<DotsEditorialChyronProps> = ({
  tag,
  headline,
  subtext,
  stat,
  statLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [20, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strictly above 160px CC safe zone
        left: 80,
        maxWidth: 760,
        zIndex: 35,
        pointerEvents: 'none',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          padding: '18px 26px',
          borderRadius: 18,
          backgroundColor: 'rgba(255, 255, 255, 0.18)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          boxShadow: '0 16px 45px rgba(0, 0, 0, 0.65)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {/* Tag Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 14px',
              borderRadius: 20,
              backgroundColor: '#FF6B4A',
              alignSelf: 'flex-start',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              {tag}
            </span>
          </div>

          {/* Headline */}
          <h3
            style={{
              fontFamily: "'Anton', 'Bebas Neue', sans-serif",
              fontSize: 28,
              fontWeight: 900,
              letterSpacing: '0.03em',
              color: '#FFFFFF',
              margin: 0,
              lineHeight: 1.15,
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
              textTransform: 'uppercase',
            }}
          >
            {headline}
          </h3>

          {/* Subtext */}
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 16,
              fontStyle: 'italic',
              color: '#FAF7F0',
              margin: 0,
              lineHeight: 1.3,
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.8)',
            }}
          >
            {subtext}
          </p>
        </div>

        {/* Optional Right Stat Callout */}
        {stat && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              paddingLeft: 20,
              borderLeft: '1px solid rgba(255, 255, 255, 0.25)',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 32,
                fontWeight: 700,
                color: '#FACC15',
                lineHeight: 1.0,
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
              }}
            >
              {stat}
            </span>
            {statLabel && (
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  fontWeight: 600,
                  color: 'rgba(255, 255, 255, 0.85)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginTop: 4,
                }}
              >
                {statLabel}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
