import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';

interface CinematicTitleSlamProps {
  category?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtext?: string;
  startFrame?: number;
  durationFrames?: number;
  accentColor?: string;
}

export const CinematicTitleSlam: React.FC<CinematicTitleSlamProps> = ({
  category = 'DREAMS UNTOLD INVESTIGATIVE SPECIAL · 2026 AUDIT',
  titleLine1 = 'THE PHYSICAL AI WAR',
  titleLine2 = 'TESLA VS GOOGLE DEEPMIND',
  subtext = 'THE 168-HOUR MACHINE · THE $50 TRILLION BATTLE FOR PHYSICAL REALITY',
  startFrame = 0,
  durationFrames = 70,
  accentColor = '#FACC15', // High-contrast Electric Amber for YouTube readability
}) => {
  const frame = useCurrentFrame();
  const fps = 30;

  const relFrame = frame - startFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  // Kinetic slam entrance: high stiffness, fast settle with heavy impact
  const slam = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.8 },
  });

  // Exit transition in final 14 frames
  const exitStart = durationFrames - 14;
  const exitProgress = interpolate(relFrame, [exitStart, durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(slam, [0, 1], [1.14, 1.0]) * interpolate(exitProgress, [0, 1], [1.0, 1.04]);
  const opacity = interpolate(slam, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1.0, 0]);

  // Laser beam / horizontal light flare expansion
  const beamWidth = interpolate(slam, [0, 1], [0, 960], {
    extrapolateRight: 'clamp',
  });

  // Camera impact micro-shake on frame 1 to 8
  const shakeY = relFrame < 8 ? Math.sin(relFrame * 2.5) * (8 - relFrame) * 0.8 : 0;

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
        opacity,
        transform: `translateY(${shakeY}px)`,
      }}
    >
      {/* Cinematic dark atmospheric wash (preserves underlying video b-roll glow) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(6, 10, 18, 0.15) 0%, rgba(6, 10, 18, 0.45) 75%, rgba(6, 10, 18, 0.70) 100%)',
          zIndex: 1,
        }}
      />

      {/* Subtle Technical Grid Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          zIndex: 2,
        }}
      />

      {/* Title Container */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${scale})`,
          padding: '0 40px',
        }}
      >
        {/* Top Archival Docket Badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: '#14171F',
            border: '1px solid rgba(255, 255, 255, 0.20)',
            borderLeft: '4px solid #B91C1C',
            padding: '6px 20px',
            marginBottom: 20,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.85)',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#DC2626',
              boxShadow: '0 0 10px #DC2626',
            }}
          />
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.18em',
              color: '#FAF7F0',
              textTransform: 'uppercase',
            }}
          >
            {category}
          </span>
        </div>

        {/* Line 1: Pure Luminous White Power Headline */}
        <h1
          style={{
            fontFamily: "'Anton', 'Bebas Neue', 'Impact', sans-serif",
            fontSize: 92,
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            margin: 0,
            lineHeight: 1.0,
            textAlign: 'center',
            textTransform: 'uppercase',
            textShadow:
              '0 4px 30px rgba(0, 0, 0, 0.95), 0 0 60px rgba(255, 255, 255, 0.30)',
          }}
        >
          {titleLine1}
        </h1>

        {/* Center Laser Divider / Flare Beam */}
        <div
          style={{
            width: beamWidth,
            height: 2,
            background:
              'linear-gradient(90deg, transparent 0%, #B91C1C 20%, #FACC15 50%, #B91C1C 80%, transparent 100%)',
            boxShadow: '0 0 20px #FACC15, 0 0 40px #B91C1C',
            margin: '14px 0',
          }}
        />

        {/* Line 2: Clash of Titans with Electric Amber Highlight */}
        <div
          style={{
            fontFamily: "'Anton', 'Bebas Neue', 'Impact', sans-serif",
            fontSize: 78,
            fontWeight: 900,
            letterSpacing: '0.05em',
            margin: 0,
            lineHeight: 1.05,
            textAlign: 'center',
            textTransform: 'uppercase',
            display: 'flex',
            gap: 16,
            alignItems: 'center',
            textShadow: '0 4px 30px rgba(0, 0, 0, 0.95)',
          }}
        >
          <span style={{ color: '#FFFFFF' }}>TESLA</span>
          <span
            style={{
              color: '#FAF7F0',
              fontSize: 48,
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: 'italic',
              fontWeight: 400,
              opacity: 0.85,
            }}
          >
            vs
          </span>
          <span
            style={{
              color: accentColor,
              textShadow: `0 4px 30px rgba(0, 0, 0, 0.95), 0 0 40px ${accentColor}66`,
            }}
          >
            GOOGLE DEEPMIND
          </span>
        </div>

        {/* Bottom Subtext Docket Card */}
        {subtext && (
          <div
            style={{
              marginTop: 24,
              backgroundColor: '#14171F',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderBottom: '3px solid #B91C1C',
              padding: '10px 28px',
              boxShadow: '0 14px 40px rgba(0, 0, 0, 0.85)',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: '#FAF7F0',
                textTransform: 'uppercase',
              }}
            >
              {subtext}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
