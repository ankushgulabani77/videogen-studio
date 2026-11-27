import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { GATES_THEME } from '../types';

interface SubtitleSegment {
  start: number;
  end: number;
  text: string;
}

interface UnmutedSpeechOverlayProps {
  speakerName: string;
  speakerTitle: string;
  sourceEvent: string;
  subtitles: SubtitleSegment[];
  durationInFrames: number;
}

export const UnmutedSpeechOverlay: React.FC<UnmutedSpeechOverlayProps> = ({
  speakerName,
  speakerTitle,
  sourceEvent,
  subtitles,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance & Exit animation
  const badgeEntrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const exitStart = durationInFrames - 20;
  const exitOpacity = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active subtitle
  const activeSub = subtitles.find(
    (sub) => frame >= sub.start && frame < sub.end
  );

  // Audio wave pulse simulation
  const waveBars = [0.4, 0.8, 1.0, 0.6, 0.9, 0.5, 0.7, 0.95, 0.3];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        opacity: exitOpacity,
        fontFamily: GATES_THEME.fonts.cleanSans,
      }}
    >
      {/* Top-Left Authentic Recording Liquid Glass Badge */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 60,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: `6px solid ${GATES_THEME.peach}`,
          padding: '12px 22px',
          borderRadius: 12,
          boxShadow: 'none',
          transform: `translateY(${(1 - badgeEntrance) * -20}px)`,
          opacity: badgeEntrance,
        }}
      >
        {/* Pulsing Red Live Dot */}
        <div style={{ position: 'relative', width: 14, height: 14 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              backgroundColor: '#EF4444',
              opacity: 0.8 + Math.sin(frame * 0.2) * 0.2,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: -3,
              borderRadius: '50%',
              border: '2px solid #EF4444',
              opacity: (Math.sin(frame * 0.15) + 1) * 0.3,
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: '0.14em',
              color: GATES_THEME.peach,
              textTransform: 'uppercase',
            }}
          >
            AUTHENTIC RECORDING · UNMUTED SPEECH
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
            }}
          >
            {speakerName} <span style={{ opacity: 0.65, fontWeight: 400 }}>| {sourceEvent}</span>
          </div>
        </div>

        {/* Live Audio Equalizer Waveform */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, marginLeft: 16 }}>
          {waveBars.map((base, i) => {
            const h = interpolate(
              Math.sin(frame * 0.25 + i * 1.1),
              [-1, 1],
              [6, 22 * base]
            );
            return (
              <div
                key={i}
                style={{
                  width: 3,
                  height: h,
                  backgroundColor: GATES_THEME.peach,
                  borderRadius: 2,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Speaker Lower-Third Title */}
      <div
        style={{
          position: 'absolute',
          top: 122,
          left: 60,
          backgroundColor: 'rgba(255, 255, 255, 0.25)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.45)',
          padding: '5px 16px',
          borderRadius: 8,
          fontSize: 13,
          fontWeight: 600,
          color: '#FFFFFF',
          letterSpacing: '0.04em',
          textShadow: 'none',
          transform: `translateY(${(1 - badgeEntrance) * -10}px)`,
          opacity: badgeEntrance * 0.95,
        }}
      >
        {speakerTitle}
      </div>

      {/* Kinetic Live Subtitle Bar (CRITICAL: Placed strictly ABOVE the 160px safe zone at bottom: 180px) */}
      {activeSub && (
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            padding: '0 80px',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.22)',
              backdropFilter: 'blur(30px) saturate(190%)',
              WebkitBackdropFilter: 'blur(30px) saturate(190%)',
              border: '1.5px solid rgba(255, 255, 255, 0.55)',
              borderLeft: `6px solid ${GATES_THEME.peach}`,
              borderRadius: 16,
              padding: '16px 36px',
              maxWidth: 1200,
              textAlign: 'center',
              boxShadow: 'none',
            }}
          >
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.35,
                textShadow: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              "{activeSub.text}"
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
