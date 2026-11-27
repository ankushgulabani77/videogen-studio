import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface TactileTelemetryOverlayProps {
  startFrame?: number;
  durationFrames?: number;
  targetForceNewtons?: number;
  tactileResolution?: string;
  hardwareName?: string;
  accentColor?: string;
  theme?: 'glass' | 'cream';
}

export const TactileTelemetryOverlay: React.FC<TactileTelemetryOverlayProps> = ({
  startFrame = 0,
  durationFrames = 180,
  targetForceNewtons = 0.38,
  tactileResolution = '1,024 TACTELS / FINGER',
  hardwareName = 'TESLA OPTIMUS GEN 2 · TACTILE SENSOR ARRAY',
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

  // Real-time micro sensor fluctuation for authenticity
  const noise = Math.sin(relFrame * 0.18) * 0.038 + Math.cos(relFrame * 0.35) * 0.015;
  const currentForce = Math.max(0.08, targetForceNewtons + noise);

  // Pulse rate for active sensor scan
  const pulseScale = 1 + Math.sin(relFrame * 0.25) * 0.15;
  const isCream = theme === 'cream';
  const effectiveAccent = accentColor || '#FACC15';

  // Force percentage of 3.5N crush threshold
  const forcePct = Math.min(100, Math.max(0, (currentForce / 3.5) * 100));

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // strict compliance: safely above bottom 160px safe zone
        left: 80,
        width: 720,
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
          gap: 12,
        }}
      >
        {/* Top Header Row */}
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
            {/* Live pulsating green sensor status */}
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#10B981',
                transform: `scale(${pulseScale})`,
                boxShadow: '0 0 10px #10B981',
              }}
            />
            {/* Hardware Name */}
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
              {hardwareName}
            </span>
          </div>

          {/* Telemetry Loop Pill */}
          <div
            style={{
              backgroundColor: isCream
                ? 'rgba(16, 185, 129, 0.15)'
                : 'rgba(16, 185, 129, 0.18)',
              border: isCream
                ? '1px solid #10B981'
                : '1px solid rgba(16, 185, 129, 0.50)',
              color: isCream ? '#065F46' : '#34D399',
              padding: '2px 8px',
              borderRadius: 4,
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.08em',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span>500 Hz CLOSED LOOP</span>
            <span>·</span>
            <span>SLIP: 0.00%</span>
          </div>
        </div>

        {/* 3-Column Telemetry Data Readouts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.1fr 0.9fr', gap: 18, alignItems: 'center' }}>
          {/* Block 1: Contact Force */}
          <div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                color: isCream ? '#475569' : '#E2E8F0',
                fontWeight: 700,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                textShadow: isCream ? 'none' : '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              CONTACT NORMAL FORCE
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 3 }}>
              <span
                style={{
                  fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                  fontSize: 44,
                  fontWeight: 900,
                  color: isCream ? '#0A131F' : effectiveAccent,
                  lineHeight: 1.0,
                  letterSpacing: '0.02em',
                  textShadow: isCream ? 'none' : `0 0 16px rgba(250, 204, 21, 0.45)`,
                }}
              >
                {currentForce.toFixed(2)}
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 16,
                  fontWeight: 700,
                  color: isCream ? '#0A131F' : '#FFFFFF',
                }}
              >
                N
              </span>
              <span
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  color: isCream ? '#0284C7' : '#38BDF8',
                  fontWeight: 700,
                  marginLeft: 6,
                }}
              >
                (MAX: 3.50 N)
              </span>
            </div>
          </div>

          {/* Block 2: Tactile Matrix Resolution */}
          <div
            style={{
              borderLeft: isCream
                ? '1px solid rgba(10, 19, 31, 0.15)'
                : '1px solid rgba(255, 255, 255, 0.14)',
              paddingLeft: 18,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 10,
                color: isCream ? '#475569' : '#E2E8F0',
                fontWeight: 700,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                textShadow: isCream ? 'none' : '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              TACTILE RESOLUTION
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                fontSize: 26,
                fontWeight: 900,
                color: isCream ? '#0A131F' : '#FFFFFF',
                marginTop: 4,
                letterSpacing: '0.04em',
                lineHeight: 1.1,
              }}
            >
              {tactileResolution}
            </div>
          </div>

          {/* Block 3: Dynamic Tactel Micro-Array Grid */}
          <div
            style={{
              borderLeft: isCream
                ? '1px solid rgba(10, 19, 31, 0.15)'
                : '1px solid rgba(255, 255, 255, 0.14)',
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 9.5,
                color: isCream ? '#475569' : '#E2E8F0',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              SENSOR MATRIX
            </div>
            {/* 4x4 Micro Tactel Matrix */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 12px)',
                gap: 3,
                marginTop: 2,
              }}
            >
              {Array.from({ length: 16 }).map((_, i) => {
                const cellIntensity = Math.sin(relFrame * 0.2 + i * 0.7) * 0.35 + 0.65;
                return (
                  <div
                    key={i}
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 2,
                      backgroundColor:
                        i === 5 || i === 6 || i === 9 || i === 10
                          ? `rgba(250, 204, 21, ${cellIntensity})`
                          : `rgba(16, 185, 129, ${cellIntensity * 0.75})`,
                      boxShadow:
                        i === 5 || i === 6 || i === 9 || i === 10
                          ? '0 0 4px rgba(250, 204, 21, 0.6)'
                          : 'none',
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Precision Force Meter Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {/* Calibrated Gauge Track */}
          <div
            style={{
              width: '100%',
              height: 7,
              backgroundColor: isCream ? 'rgba(0,0,0,0.10)' : 'rgba(255, 255, 255, 0.08)',
              borderRadius: 3.5,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Color Zone Gradient */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(90deg, #10B981 0%, #34D399 40%, #FACC15 70%, #EF4444 100%)',
                opacity: 0.25,
              }}
            />
            {/* Active Force Gauge Fill */}
            <div
              style={{
                width: `${forcePct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #10B981 0%, #FACC15 100%)',
                boxShadow: '0 0 10px rgba(250, 204, 21, 0.8)',
                transition: 'width 0.1s ease-out',
              }}
            />
          </div>

          {/* Meter Tick Labels */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: "'Space Mono', monospace",
              fontSize: 9,
              color: isCream ? '#64748B' : '#E2E8F0',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}
          >
            <span>0.0 N (CONTACT)</span>
            <span style={{ color: '#10B981' }}>OPTIMAL RANGE: 0.25N - 0.65N</span>
            <span style={{ color: '#EF4444' }}>3.50 N (CRUSH ZONE)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
