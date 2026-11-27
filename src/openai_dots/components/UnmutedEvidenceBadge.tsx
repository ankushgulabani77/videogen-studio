import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface UnmutedEvidenceBadgeProps {
  speaker: string;
  role: string;
  subtitles?: string;
  source?: string;
}

export const UnmutedEvidenceBadge: React.FC<UnmutedEvidenceBadgeProps> = ({
  speaker,
  role,
  subtitles,
  source = 'OPENAI DEV DAY 2026 KEYNOTE',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 95 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const translateY = interpolate(entrance, [0, 1], [25, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strictly above 160px CC safe zone
        left: 80,
        right: 80,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        pointerEvents: 'none',
        zIndex: 40,
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      {/* Top Header Tag */}
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '6px 20px',
          borderRadius: 20,
          backgroundColor: '#FF6B4A',
          boxShadow: '0 4px 15px rgba(255, 107, 74, 0.45)',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          AUTHENTIC RECORDING · UNMUTED SPEECH
        </span>
        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>•</span>
        <span
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 11,
            color: '#FFFFFF',
            letterSpacing: '0.08em',
          }}
        >
          {source}
        </span>
      </div>

      {/* Main Glass Subtitle & Speaker Dock */}
      <div
        style={{
          width: '100%',
          maxWidth: 960,
          padding: '18px 30px',
          borderRadius: 18,
          backgroundColor: 'rgba(255, 255, 255, 0.20)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '5px solid #FF6B4A',
          boxShadow: '0 15px 40px rgba(0, 0, 0, 0.65)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        {/* Speaker Name & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontFamily: "'Anton', 'Bebas Neue', sans-serif",
              fontSize: 20,
              letterSpacing: '0.04em',
              color: '#FFFFFF',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
            }}
          >
            {speaker.toUpperCase()}
          </span>
          <span style={{ color: '#FF6B4A', fontSize: 14 }}>/</span>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              fontWeight: 600,
              color: '#FACC15',
              letterSpacing: '0.06em',
            }}
          >
            {role}
          </span>
        </div>

        {/* Dynamic Spoken Text / Subtitles */}
        {subtitles && (
          <p
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 21,
              fontStyle: 'italic',
              lineHeight: 1.35,
              color: '#FFFFFF',
              margin: 0,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
            }}
          >
            "{subtitles}"
          </p>
        )}
      </div>
    </div>
  );
};
