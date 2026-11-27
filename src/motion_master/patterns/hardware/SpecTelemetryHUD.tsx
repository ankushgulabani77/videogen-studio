import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export interface SpecTelemetryHUDProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  cpuSpec?: string;
  gpuSpec?: string;
  memorySpec?: string;
  displaySpec?: string;
  batterySpec?: string;
  durationInFrames?: number;
  isLowerThird?: boolean;
  style?: React.CSSProperties;
}

export const SpecTelemetryHUD: React.FC<SpecTelemetryHUDProps> = ({
  theme = THEMES.dave2dMatte,
  title = 'HARDWARE TELEMETRY HUD',
  subtitle = 'SYSTEM ARCHITECTURE & REAL-TIME BENCHMARKS',
  cpuSpec = '16-CORE CPU · 4.5 GHZ',
  gpuSpec = '40-CORE GPU · 92.4 TFLOPS',
  memorySpec = '128GB UNIFIED · 800 GB/S',
  displaySpec = 'TANDEM OLED · 1600 NITS',
  batterySpec = '100WH · 24-HR RUNTIME',
  durationInFrames = 135,
  isLowerThird = false,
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

  // Exit transition in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous camera drift
  const scale = interpolate(entrance, [0, 1], [0.93, 1.0]) * (1 + (frame / durationInFrames) * 0.02) * (1 - exitProgress * 0.04);
  const translateY = interpolate(entrance, [0, 1], [30, 0]) - exitProgress * 20;
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]) * (1 - exitProgress);

  // Live Bandwidth & Compute Ramping
  const computeTFLOPS = interpolate(frame, [10, 75], [0, 92.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const memoryBW = interpolate(frame, [15, 80], [0, 800], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Styling tokens
  const cardBacking = isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(18, 22, 30, 0.88)';
  const cardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.12)';
  const accentColor = theme.accent || '#06B6D4';

  if (isLowerThird) {
    // Docked lower-third telemetry pill (clearing the 160px CC safe zone)
    return (
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: '50%',
          transform: `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
          opacity,
          width: 1240,
          height: 140,
          backgroundColor: cardBacking,
          border: cardBorder,
          borderRadius: 20,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.8), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 40px',
          zIndex: 40,
          fontFamily: theme.fontSans,
          color: theme.textPrimary,
          ...style,
        }}
      >
        {/* Brand Anchor */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, borderRight: `1px solid ${theme.pillBorder || 'rgba(255,255,255,0.1)'}`, paddingRight: 32 }}>
          <AppleLogo size={36} color={theme.textPrimary} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: theme.textPrimary, letterSpacing: 0.5 }}>
              M5 MAX ARCHITECTURE
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1 }}>
              HARDWARE TELEMETRY
            </span>
          </div>
        </div>

        {/* Metric 1: Compute */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 48, fontWeight: 900, color: accentColor, letterSpacing: -1 }}>
              {computeTFLOPS.toFixed(1)}
            </span>
            <span style={{ fontSize: 16, fontWeight: 800, color: theme.textMuted }}>TFLOPS</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: theme.textSecondary, letterSpacing: 1 }}>
            40-CORE GPU MATRIX
          </span>
        </div>

        {/* Metric 2: Memory Bandwidth */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 48, fontWeight: 900, color: '#10B981', letterSpacing: -1 }}>
              {Math.round(memoryBW)}
            </span>
            <span style={{ fontSize: 16, fontWeight: 800, color: theme.textMuted }}>GB/S</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: theme.textSecondary, letterSpacing: 1 }}>
            UNIFIED MEMORY SUBSTRATE
          </span>
        </div>

        {/* Metric 3: Display Peak */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 48, fontWeight: 900, color: '#38BDF8', letterSpacing: -1 }}>
              1,600
            </span>
            <span style={{ fontSize: 16, fontWeight: 800, color: theme.textMuted }}>NITS</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: theme.textSecondary, letterSpacing: 1 }}>
            TANDEM OLED XDR
          </span>
        </div>
      </div>
    );
  }

  // Full-Screen Telemetry HUD Layout
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: theme.bgGradient || theme.bg,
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
          background: `radial-gradient(circle, ${theme.accentGlow || 'rgba(6, 182, 212, 0.15)'} 0%, transparent 75%)`,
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
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.35)',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: accentColor,
              textTransform: 'uppercase',
            }}
          >
            REAL-TIME TELEMETRY
          </span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
          {subtitle}
        </span>
      </div>

      {/* Center 4-Quadrant Telemetry Matrix */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '120px 96px 80px 96px',
          transform: `scale(${scale}) translateY(${translateY}px)`,
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 28,
          }}
        >
          {/* Card 1: Compute Engine */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '28px 32px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
                SILICON COMPUTE CLUSTER
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: accentColor }}>3NM NODE</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span style={{ fontSize: 52, fontWeight: 900, letterSpacing: -1, color: accentColor }}>
                {computeTFLOPS.toFixed(1)}
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: theme.textMuted }}>TFLOPS</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginTop: 6 }}>
              {cpuSpec}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              {gpuSpec}
            </div>
          </div>

          {/* Card 2: Memory Fabric */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '28px 32px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
                UNIFIED MEMORY SUBSTRATE
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#10B981' }}>ZERO-COPY UMA</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span style={{ fontSize: 52, fontWeight: 900, letterSpacing: -1, color: '#10B981' }}>
                {Math.round(memoryBW)}
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: theme.textMuted }}>GB/S</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginTop: 6 }}>
              {memorySpec}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              Shared Across CPU, GPU, & Neural Engine Matrix
            </div>
          </div>

          {/* Card 3: Display Subsystem */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '28px 32px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
                OPTICAL DISPLAY ENGINE
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#38BDF8' }}>DUAL-STACK OLED</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span style={{ fontSize: 52, fontWeight: 900, letterSpacing: -1, color: '#38BDF8' }}>
                1,600
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: theme.textMuted }}>NITS</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginTop: 6 }}>
              {displaySpec}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              1Hz–120Hz LTPO ProMotion · Nano-Texture Anti-Glare
            </div>
          </div>

          {/* Card 4: Battery & Efficiency */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '28px 32px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
                BATTERY & ACOUSTIC EFFICIENCY
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#F59E0B' }}>FLIGHT LEGAL 100WH</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span style={{ fontSize: 52, fontWeight: 900, letterSpacing: -1, color: '#F59E0B' }}>
                24.5
              </span>
              <span style={{ fontSize: 22, fontWeight: 800, color: theme.textMuted }}>HOURS</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: theme.textPrimary, marginTop: 6 }}>
              {batterySpec}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              Sub-40dB Fluid Dynamic Fans · 140W MagSafe Fast Charge
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: 96,
          right: 96,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: isLight ? '1px solid rgba(0,0,0,0.08)' : '1px solid rgba(255,255,255,0.08)',
          paddingTop: 16,
          fontSize: 12,
          fontWeight: 700,
          color: theme.textMuted,
          letterSpacing: 1.5,
          textTransform: 'uppercase',
        }}
      >
        <span>CONTINUOUS SYSTEM BENCHMARKS · 32PX+ MOBILE LEGIBILITY</span>
        <span style={{ color: accentColor }}>DREAMS UNTOLD HARDWARE SPEC LAB</span>
      </div>
    </div>
  );
};
