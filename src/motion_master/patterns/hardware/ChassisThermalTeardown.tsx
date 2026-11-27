import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export interface ChassisThermalTeardownProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

export const ChassisThermalTeardown: React.FC<ChassisThermalTeardownProps> = ({
  theme = THEMES.dave2dMatte,
  title = 'THERMAL ARCHITECTURE & ACOUSTICS',
  subtitle = 'VAPOR CHAMBER DISSIPATION & DUAL FAN SOUND PROFILE',
  durationInFrames = 140,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isLight = theme.isLight;

  // Master Entrance Spring
  const entrance = spring({
    frame,
    fps,
    config: SPR.smooth,
  });

  // Exit transition in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Camera drift & scale
  const scale = interpolate(entrance, [0, 1], [0.92, 1.0]) * (1 + (frame / durationInFrames) * 0.02) * (1 - exitProgress * 0.04);
  const translateY = interpolate(entrance, [0, 1], [25, 0]) - exitProgress * 20;
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]) * (1 - exitProgress);

  // Dynamic Temperature Ramping (Simulating sustained Cinebench / Blender stress test)
  const currentTemp = interpolate(frame, [15, 100], [32, 78], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fan RPM ramping
  const currentRPM = Math.round(
    interpolate(frame, [20, 110], [1200, 3650], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Sound dB level ramping (21.8 dB -> 33.4 dB)
  const currentDB = interpolate(frame, [20, 110], [21.8, 33.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fan blade rotation angles
  const fanRotation = frame * 18;

  // Heat map spread radius (percentage)
  const heatSpread = interpolate(frame, [15, 90], [20, 95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Styling tokens
  const containerBg = isLight
    ? 'radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #EDEDF2 65%, #DFDFE6 100%)'
    : 'radial-gradient(ellipse at 50% 40%, rgba(20, 24, 34, 0.9) 0%, #0A0C10 85%)';

  const cardBacking = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(18, 22, 30, 0.88)';
  const cardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.12)';
  const hairlineDivider = isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.12)';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: containerBg,
        overflow: 'hidden',
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        opacity,
        ...style,
      }}
    >
      {/* Background Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 900,
          height: 500,
          background: `radial-gradient(circle, rgba(239, 68, 68, ${0.12 * (heatSpread / 100)}) 0%, rgba(245, 158, 11, 0.08) 50%, transparent 75%)`,
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      {/* Header Bug */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 96,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
          zIndex: 40,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <AppleLogo size={28} color={theme.textPrimary} />
          <span style={{ fontSize: 32, fontWeight: 900, letterSpacing: -0.5, color: theme.textPrimary }}>
            {title}
          </span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 20,
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: '#EF4444',
              textTransform: 'uppercase',
            }}
          >
            FLIR THERMAL IMAGING
          </span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
          {subtitle}
        </span>
      </div>

      {/* Main Content Layout: Schematic Left (60%) + Telemetry HUD Right (40%) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '120px 96px 80px 96px',
          gap: 48,
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      >
        {/* LEFT: Top-Down Chassis Thermal Visualization */}
        <div
          style={{
            flex: '1.2',
            height: '100%',
            backgroundColor: cardBacking,
            border: cardBorder,
            borderRadius: 24,
            padding: 32,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
          }}
        >
          {/* Top Label */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.5 }}>
              TOP-DOWN INTERNAL HEAT SPREAD
            </span>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#10B981', letterSpacing: 1 }}>
              ZERO THROTTLING SUSTAINED
            </span>
          </div>

          {/* Chassis Schematic Container */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 380,
              borderRadius: 16,
              background: isLight ? '#E5E7EB' : '#11141B',
              border: `1px solid ${hairlineDivider}`,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Left Centrifugal Exhaust Fan */}
            <div
              style={{
                position: 'absolute',
                top: 40,
                left: 60,
                width: 140,
                height: 140,
                borderRadius: '50%',
                backgroundColor: isLight ? '#D1D5DB' : '#1A1E29',
                border: '2px solid rgba(56, 189, 248, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '88%',
                  height: '88%',
                  transform: `rotate(${fanRotation}deg)`,
                  position: 'relative',
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: 50,
                      height: 4,
                      backgroundColor: '#38BDF8',
                      borderRadius: 2,
                      transformOrigin: '0% 50%',
                      transform: `rotate(${i * 45}deg)`,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  position: 'absolute',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: '#0F172A',
                }}
              />
            </div>

            {/* Right Centrifugal Exhaust Fan */}
            <div
              style={{
                position: 'absolute',
                top: 40,
                right: 60,
                width: 140,
                height: 140,
                borderRadius: '50%',
                backgroundColor: isLight ? '#D1D5DB' : '#1A1E29',
                border: '2px solid rgba(56, 189, 248, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '88%',
                  height: '88%',
                  transform: `rotate(${-fanRotation}deg)`,
                  position: 'relative',
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: 50,
                      height: 4,
                      backgroundColor: '#38BDF8',
                      borderRadius: 2,
                      transformOrigin: '0% 50%',
                      transform: `rotate(${i * 45}deg)`,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  position: 'absolute',
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: '#0F172A',
                }}
              />
            </div>

            {/* Sintered Copper Heatpipe Bridge connecting Fans to SoC */}
            <div
              style={{
                position: 'absolute',
                top: 96,
                left: 170,
                right: 170,
                height: 28,
                background: 'linear-gradient(90deg, #D97706 0%, #F59E0B 50%, #D97706 100%)',
                borderRadius: 14,
                boxShadow: '0 4px 12px rgba(217, 119, 6, 0.4)',
              }}
            />

            {/* Central SoC Die & Vapor Chamber Heat Source */}
            <div
              style={{
                position: 'absolute',
                top: 80,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 160,
                height: 140,
                borderRadius: 14,
                backgroundColor: '#1E293B',
                border: '2px solid #EF4444',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 20,
              }}
            >
              {/* Dynamic FLIR Thermal Color Overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 12,
                  background: `radial-gradient(circle, rgba(239, 68, 68, 0.85) 0%, rgba(245, 158, 11, 0.7) ${heatSpread * 0.7}%, rgba(37, 99, 235, 0.2) 100%)`,
                }}
              />
              <AppleLogo size={28} color="#FFFFFF" />
              <span style={{ fontSize: 16, fontWeight: 900, color: '#FFFFFF', zIndex: 10, marginTop: 4 }}>
                M5 MAX
              </span>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#FFFFFF', zIndex: 10 }}>
                {currentTemp.toFixed(1)}°C
              </span>
            </div>

            {/* Palmrest Cool Zone (Showing users hands stay at 31°C) */}
            <div
              style={{
                position: 'absolute',
                bottom: 24,
                left: 60,
                right: 60,
                height: 80,
                borderRadius: 12,
                backgroundColor: 'rgba(37, 99, 235, 0.15)',
                border: '1px solid rgba(37, 99, 235, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#2563EB' }} />
                <span style={{ fontSize: 14, fontWeight: 800, color: '#60A5FA' }}>
                  PALMREST SKIN TEMPERATURE
                </span>
              </div>
              <span style={{ fontSize: 24, fontWeight: 900, color: '#93C5FD' }}>
                31.4°C (COOL TOUCH)
              </span>
            </div>
          </div>

          {/* FLIR Color Legend Scale */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#38BDF8' }}>28°C AMBIENT</span>
            <div
              style={{
                flex: 1,
                height: 8,
                borderRadius: 4,
                background: 'linear-gradient(90deg, #2563EB 0%, #06B6D4 25%, #F59E0B 70%, #EF4444 100%)',
              }}
            />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#EF4444' }}>78°C PEAK LOAD</span>
          </div>
        </div>

        {/* RIGHT: Telemetry Gauges & Acoustic Sound Meter */}
        <div
          style={{
            flex: '0.8',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {/* Metric 1: SoC Temperature Large Gauge */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '24px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
              CORE DIE TEMPERATURE
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  letterSpacing: -1,
                  color: currentTemp > 70 ? '#EF4444' : '#F59E0B',
                }}
              >
                {currentTemp.toFixed(1)}
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>°C</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              Target Ceiling: 100°C · 22°C Thermal Headroom Margin
            </div>
          </div>

          {/* Metric 2: Fan Speed RPM */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '24px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
              DUAL CENTRIFUGAL FAN VELOCITY
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1, color: '#38BDF8' }}>
                {currentRPM}
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>RPM</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              Fluid Dynamic Bearings · Zero High-Frequency Whine
            </div>
          </div>

          {/* Metric 3: Acoustic Noise dB Spectrum */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '24px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
                ACOUSTIC SOUND LEVEL
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 4,
                  backgroundColor: 'rgba(16, 185, 129, 0.15)',
                  color: '#10B981',
                }}
              >
                SUB-40dB SILENT
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1, color: '#10B981' }}>
                {currentDB.toFixed(1)}
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>dBA</span>
            </div>

            {/* Audio Waveform / Spectrum Bars */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 5,
                height: 36,
                marginTop: 12,
              }}
            >
              {Array.from({ length: 24 }).map((_, i) => {
                const barHeight = Math.max(
                  6,
                  Math.sin(frame * 0.2 + i * 0.4) * 14 + (currentDB / 35) * 18
                );
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: barHeight,
                      backgroundColor: i > 18 ? '#F59E0B' : '#10B981',
                      borderRadius: 2,
                      opacity: 0.85,
                    }}
                  />
                );
              })}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: theme.textMuted, marginTop: 8 }}>
              Competitor Gaming Laptop: 48.5 dBA (+15.1 dBA Louder)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Aliased export for compatibility
export const ThermalsAndFanAcoustics = ChassisThermalTeardown;
