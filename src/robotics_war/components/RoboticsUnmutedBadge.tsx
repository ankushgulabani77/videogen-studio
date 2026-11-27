import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface RoboticsUnmutedBadgeProps {
  speakerName?: string;
  speaker?: string;
  role?: string;
  source?: string;
  quote?: string;
  delay?: number;
  duration?: number;
  accentColor?: string;
}

export const RoboticsUnmutedBadge: React.FC<RoboticsUnmutedBadgeProps> = ({
  speakerName,
  speaker,
  role,
  source = 'AUTHENTIC RECORDING',
  quote,
  delay = 0,
  duration = 180,
  accentColor = '#FACC15',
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
        maxWidth: 780,
        opacity,
        transform: `translateX(${translateX}px) translateY(${exitTranslateY}px)`,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      {/* Bloomberg / Apple Frosted Obsidian Glass Standard */}
      <div
        style={{
          background: 'rgba(10, 16, 26, 0.84)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          padding: '16px 26px 18px 24px',
          border: '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `5px solid ${accentColor}`,
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(255, 255, 255, 0.20)',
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
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
            paddingBottom: '8px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: accentColor,
                transform: `scale(${livePipPulse})`,
                boxShadow: `0 0 10px ${accentColor}`,
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FAF7F0',
                textTransform: 'uppercase',
              }}
            >
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </span>
          </div>

          {/* Active 8-Band Spectrum Visualizer */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '18px', paddingBottom: '2px' }}>
            {[wave1, wave2, wave3, wave4, wave5, wave6, wave7, wave8].map((h, idx) => (
              <div
                key={idx}
                style={{
                  width: '3.5px',
                  height: `${Math.max(4, Math.min(18, h))}px`,
                  backgroundColor: idx < 6 ? accentColor : '#38BDF8',
                  borderRadius: '1px',
                }}
              />
            ))}
          </div>
        </div>

        {/* Speaker Name in Prominent Heavy Grotesque / Editorial Serif */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
          <div
            style={{
              fontFamily: "'Anton', 'Bebas Neue', sans-serif",
              fontSize: '26px',
              fontWeight: 400,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              lineHeight: 1.15,
              textTransform: 'uppercase',
              textShadow: '0 2px 10px rgba(0,0,0,0.85)',
            }}
          >
            {effectiveSpeaker}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {role && (
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '11px',
                  fontWeight: 700,
                  color: accentColor,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {role}
              </span>
            )}
            {source && (
              <>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>//</span>
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#94A3B8',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  {source}
                </span>
              </>
            )}
          </div>
        </div>

        {quote && (
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: 'italic',
              fontSize: '15px',
              color: '#FAF7F0',
              marginTop: '4px',
              lineHeight: 1.4,
              borderTop: '1px solid rgba(255, 255, 255, 0.10)',
              paddingTop: '8px',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            "{quote}"
          </div>
        )}
      </div>
    </div>
  );
};
