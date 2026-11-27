import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface UnmutedSpeechBadgeProps {
  speaker: string;
  role: string;
  source: string;
  quote?: string;
  delay?: number;
  duration?: number;
}

export const UnmutedSpeechBadge: React.FC<UnmutedSpeechBadgeProps> = ({
  speaker,
  role,
  source,
  quote,
  delay = 5,
  duration = 180,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < delay) return null;

  const anim = spring({
    frame: frame - delay,
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateX = interpolate(anim, [0, 1], [-30, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, -10]);
  const opacity = interpolate(anim, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);

  // Realistic broadcast hardware audio visualizer wave physics (8-band spectrum)
  const wave1 = 6 + Math.sin(frame * 0.45) * 5;
  const wave2 = 12 + Math.sin(frame * 0.52 + 0.8) * 8;
  const wave3 = 18 + Math.sin(frame * 0.38 + 1.6) * 9;
  const wave4 = 14 + Math.sin(frame * 0.60 + 2.4) * 8;
  const wave5 = 20 + Math.sin(frame * 0.32 + 3.2) * 10;
  const wave6 = 16 + Math.sin(frame * 0.48 + 4.0) * 8;
  const wave7 = 11 + Math.sin(frame * 0.55 + 4.8) * 7;
  const wave8 = 7 + Math.sin(frame * 0.42 + 5.6) * 5;

  const livePipPulse = 1 + Math.sin(frame * 0.22) * 0.2;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strictly above YouTube CC and UI safe zone
        left: 80,
        maxWidth: 740,
        opacity,
        transform: `translateX(${translateX}px) translateY(${exitTranslateY}px)`,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      {/* Deposition & Broadcast Archive Docket: Matte Charcoal with Oxblood Border */}
      <div
        style={{
          backgroundColor: '#121620',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          padding: '16px 26px 18px 22px',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          borderLeft: '5px solid #B91C1C',
          boxShadow: '0 18px 45px rgba(0, 0, 0, 0.90), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* Top Header: Authentic Recording + Broadcast Spectrum Meter */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#DC2626',
                transform: `scale(${livePipPulse})`,
                boxShadow: '0 0 8px #DC2626',
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', 'Courier New', monospace",
                fontSize: '11px',
                fontWeight: 900,
                letterSpacing: '2px',
                color: '#DC2626',
                textTransform: 'uppercase',
              }}
            >
              AUTHENTIC ARCHIVE RECORDING
            </span>
            <span style={{ color: 'rgba(255, 255, 255, 0.3)', fontSize: '10px' }}>&bull;</span>
            <span
              style={{
                fontFamily: "'Space Mono', 'Courier New', monospace",
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '1.2px',
                color: '#FAF7F0',
                textTransform: 'uppercase',
              }}
            >
              UNMUTED SPEECH
            </span>
          </div>

          {/* Broadcast Hardware Console Equalizer (Green -> Amber -> Oxblood) */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '18px', paddingRight: '8px' }}>
            <div style={{ width: '3px', height: `${wave1}px`, backgroundColor: '#10B981', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave2}px`, backgroundColor: '#10B981', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave3}px`, backgroundColor: '#F59E0B', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave4}px`, backgroundColor: '#F59E0B', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave5}px`, backgroundColor: '#B91C1C', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave6}px`, backgroundColor: '#B91C1C', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave7}px`, backgroundColor: '#F59E0B', borderRadius: '1px' }} />
            <div style={{ width: '3px', height: `${wave8}px`, backgroundColor: '#10B981', borderRadius: '1px' }} />
          </div>
        </div>

        {/* Speaker Name in Prominent Editorial Serif & Tabular Monospace Citation */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
          <span
            style={{
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontSize: '26px',
              fontWeight: 800,
              color: '#FAF7F0',
              letterSpacing: '-0.3px',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.95)',
            }}
          >
            {speaker}
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', 'Courier New', monospace",
              fontSize: '11px',
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.78)',
              letterSpacing: '0.8px',
              textTransform: 'uppercase',
            }}
          >
            {role} <span style={{ color: '#D97706' }}>//</span> {source}
          </span>
        </div>

        {/* Verbatim Testimony Quote in Elegant Serif Italic */}
        {quote && (
          <div
            style={{
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontStyle: 'italic',
              fontSize: '16px',
              color: 'rgba(250, 247, 240, 0.95)',
              lineHeight: 1.45,
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              paddingTop: '8px',
              marginTop: '3px',
              textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)',
            }}
          >
            &ldquo;{quote}&rdquo;
          </div>
        )}
      </div>
    </div>
  );
};
