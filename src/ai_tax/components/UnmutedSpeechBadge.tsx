import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface UnmutedSpeechBadgeProps {
  speakerName?: string;
  speaker?: string;
  role?: string;
  source?: string;
  quote?: string;
  delay?: number;
  duration?: number;
}

export const UnmutedSpeechBadge: React.FC<UnmutedSpeechBadgeProps> = ({
  speakerName,
  speaker,
  role,
  source = 'LIVE BROADCAST ARCHIVE',
  quote,
  delay = 0,
  duration = 180,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveSpeaker = speakerName || speaker || 'OFFICIAL TESTIMONY';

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
        top: 80,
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
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          padding: '14px 24px 16px 20px',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          borderLeft: '5px solid #B91C1C',
          boxShadow: '0 18px 45px rgba(0, 0, 0, 0.90), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
          display: 'flex',
          flexDirection: 'column',
          gap: '7px',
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
            paddingBottom: '6px',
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
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '1.8px',
                color: '#FAF7F0',
                textTransform: 'uppercase',
              }}
            >
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </span>
          </div>

          {/* Active 8-Band LED Spectrum Visualizer */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '18px', paddingBottom: '2px' }}>
            {[wave1, wave2, wave3, wave4, wave5, wave6, wave7, wave8].map((h, idx) => (
              <div
                key={idx}
                style={{
                  width: '3px',
                  height: `${Math.max(4, Math.min(18, h))}px`,
                  backgroundColor: idx < 5 ? '#FAF7F0' : '#B91C1C',
                  borderRadius: '1px',
                }}
              />
            ))}
          </div>
        </div>

        {/* Speaker Name in Prominent Editorial Serif */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontSize: '22px',
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: '-0.2px',
              lineHeight: 1.15,
            }}
          >
            {effectiveSpeaker}
          </div>

          {role && (
            <div
              style={{
                fontFamily: "'Space Mono', 'Courier New', monospace",
                fontSize: '11px',
                fontWeight: 700,
                color: '#94A3B8',
                letterSpacing: '0.8px',
                marginTop: '4px',
                textTransform: 'uppercase',
              }}
            >
              {role}
            </div>
          )}
        </div>

        {quote && (
          <div
            style={{
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontStyle: 'italic',
              fontSize: '15px',
              color: 'rgba(255, 255, 255, 0.88)',
              marginTop: '4px',
              lineHeight: 1.35,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              paddingTop: '6px',
            }}
          >
            "{quote}"
          </div>
        )}
      </div>
    </div>
  );
};
