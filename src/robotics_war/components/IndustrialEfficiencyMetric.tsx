import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface IndustrialEfficiencyMetricProps {
  startFrame?: number;
  durationFrames?: number;
  accentColor?: string;
  theme?: 'glass' | 'cream';
}

export const IndustrialEfficiencyMetric: React.FC<IndustrialEfficiencyMetricProps> = ({
  startFrame = 0,
  durationFrames = 180,
  accentColor = '#FACC15',
  theme = 'glass',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - startFrame;
  if (relFrame < 0 || relFrame > durationFrames) return null;

  // Spring entrance with smooth damping
  const enterSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  // Smooth exit fade in last 20 frames
  const exitFade = interpolate(relFrame, [durationFrames - 20, durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterSpring, [0, 1], [30, 0]);
  const opacity = enterSpring * exitFade;

  // Dynamic progress fill animation
  const fillAnim = spring({
    frame: Math.max(0, relFrame - 10),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  const isCream = theme === 'cream';
  const effectiveAccent = accentColor || '#FACC15';

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strict compliance: safely above bottom 160px safe zone
        left: 80,
        maxWidth: 840, // compact bottom dock: leaves 50%+ of screen visible
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,600&family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap');
      `}</style>

      <div
        style={{
          background: isCream
            ? '#FAF7F0'
            : 'linear-gradient(135deg, rgba(10, 16, 26, 0.82) 0%, rgba(15, 23, 42, 0.74) 100%)',
          backdropFilter: 'blur(28px) saturate(190%)',
          WebkitBackdropFilter: 'blur(28px) saturate(190%)',
          border: isCream ? '1.5px solid #0A131F' : '1.5px solid rgba(255, 255, 255, 0.22)',
          borderLeft: `5px solid ${effectiveAccent}`,
          borderRadius: 14,
          padding: '18px 24px',
          boxShadow: isCream
            ? '0 20px 50px rgba(0, 0, 0, 0.65)'
            : '0 20px 50px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.20), 0 0 25px rgba(250, 204, 21, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: isCream
              ? '1px solid rgba(10, 19, 31, 0.15)'
              : '1px solid rgba(255, 255, 255, 0.14)',
            paddingBottom: 8,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            {/* SVG Factory Gear Icon */}
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={effectiveAccent} strokeWidth="2.5">
              <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z" />
            </svg>
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.14em',
                color: isCream ? '#0A131F' : '#FFFFFF',
                textTransform: 'uppercase',
              }}
            >
              PRODUCTION CAPACITY AUDIT · 24/7 LIGHTS-OUT FACTORY
            </span>
          </div>

          {/* High-Contrast Ratio Pill */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(185, 28, 28, 0.12)'
                : 'rgba(250, 204, 21, 0.16)',
              border: isCream
                ? '1.5px solid #B91C1C'
                : '1px solid rgba(250, 204, 21, 0.50)',
              color: isCream ? '#B91C1C' : '#FACC15',
              padding: '3px 10px',
              borderRadius: 6,
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.10em',
              boxShadow: isCream ? 'none' : '0 0 12px rgba(250, 204, 21, 0.25)',
            }}
          >
            4.2x CONTINUOUS YIELD
          </div>
        </div>

        {/* 2-Column Comparison Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.15fr', gap: 18 }}>
          {/* Left Side: Biological Human Shift */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(239, 68, 68, 0.06)'
                : 'rgba(239, 68, 68, 0.10)',
              border: isCream
                ? '1px solid rgba(239, 68, 68, 0.25)'
                : '1.5px solid rgba(239, 68, 68, 0.35)',
              borderRadius: 10,
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10.5,
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: isCream ? '#991B1B' : '#F87171',
                  textTransform: 'uppercase',
                }}
              >
                BIOLOGICAL WORKFORCE
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                  fontSize: 46,
                  fontWeight: 900,
                  color: isCream ? '#0A131F' : '#FFFFFF',
                  lineHeight: 1.0,
                  letterSpacing: '0.02em',
                  textShadow: isCream ? 'none' : '0 2px 10px rgba(0, 0, 0, 0.85)',
                }}
              >
                40
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  color: isCream ? '#991B1B' : '#FECACA',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                HOURS / WEEK
              </span>
            </div>

            {/* Visual Capacity Bar */}
            <div
              style={{
                width: '100%',
                height: 6,
                backgroundColor: isCream ? 'rgba(0,0,0,0.10)' : 'rgba(255, 255, 255, 0.08)',
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${(40 / 168) * 100 * fillAnim}%`,
                  height: '100%',
                  backgroundColor: '#EF4444',
                  boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)',
                }}
              />
            </div>

            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 12.5,
                color: isCream ? '#475569' : '#F1F5F9',
                lineHeight: 1.35,
              }}
            >
              3-shift rotation · Peak micro-sleep error rates at 03:00 AM · Repetitive fatigue limits.
            </div>
          </div>

          {/* Right Side: The 168-Hour Autonomous Machine */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(250, 204, 21, 0.10)'
                : 'rgba(250, 204, 21, 0.12)',
              border: isCream
                ? '1.5px solid #FACC15'
                : '1.5px solid rgba(250, 204, 21, 0.45)',
              borderLeft: `4px solid ${effectiveAccent}`,
              borderRadius: 10,
              padding: '14px 18px',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: isCream ? 'none' : '0 0 20px rgba(250, 204, 21, 0.12)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={effectiveAccent} strokeWidth="2.5">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10.5,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    color: isCream ? '#0A131F' : '#FACC15',
                    textTransform: 'uppercase',
                  }}
                >
                  AUTONOMOUS FLEET (LIGHTS-OUT)
                </span>
              </div>

              <span
                style={{
                  backgroundColor: isCream ? '#0A131F' : 'rgba(250, 204, 21, 0.25)',
                  color: isCream ? '#FAF7F0' : '#FFFFFF',
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: 4,
                  letterSpacing: '0.06em',
                }}
              >
                +320% DWELL TIME
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                  fontSize: 46,
                  fontWeight: 900,
                  color: isCream ? '#0A131F' : effectiveAccent,
                  lineHeight: 1.0,
                  letterSpacing: '0.02em',
                  textShadow: isCream ? 'none' : `0 0 20px rgba(250, 204, 21, 0.45)`,
                }}
              >
                168
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 11,
                  color: isCream ? '#0A131F' : '#FFFFFF',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                }}
              >
                HOURS / WEEK
              </span>
            </div>

            {/* Visual Full Capacity Bar */}
            <div
              style={{
                width: '100%',
                height: 6,
                backgroundColor: isCream ? 'rgba(0,0,0,0.10)' : 'rgba(255, 255, 255, 0.08)',
                borderRadius: 3,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${100 * fillAnim}%`,
                  height: '100%',
                  backgroundColor: effectiveAccent,
                  boxShadow: `0 0 10px ${effectiveAccent}`,
                }}
              />
            </div>

            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontStyle: 'italic',
                fontSize: 12.5,
                color: isCream ? '#1E293B' : '#F1F5F9',
                lineHeight: 1.35,
              }}
            >
              Zero lighting or HVAC required · Constant 50Hz precision torque · Instant fleet-wide deployment.
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: isCream ? '1px solid rgba(10, 19, 31, 0.12)' : '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: 8,
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: isCream ? '#475569' : '#E2E8F0',
              textTransform: 'uppercase',
              textShadow: isCream ? 'none' : '0 1px 4px rgba(0,0,0,0.8)',
            }}
          >
            BENCHMARK: AUTOMOTIVE &amp; SEMICONDUCTOR GIGAFACTORY AUDIT
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              color: isCream ? '#B91C1C' : '#38BDF8',
            }}
          >
            ZERO SHIFT DOWNTIME
          </span>
        </div>
      </div>
    </div>
  );
};
