import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export interface DieShotWaferScanProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  chipName?: string;
  transistorCountBillion?: number;
  dieAreaMm2?: number;
  memoryBandwidthGBs?: number;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

export const DieShotWaferScan: React.FC<DieShotWaferScanProps> = ({
  theme = THEMES.tsmcLithography,
  title = 'TSMC 3NM SILICON DIE SCAN',
  subtitle = 'N3E FINFET LITHOGRAPHY ARCHITECTURE & TRANSISTOR DENSITY',
  chipName = 'APPLE M5 MAX',
  transistorCountBillion = 125,
  dieAreaMm2 = 412,
  memoryBandwidthGBs = 800,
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

  // Macro zoom drift (continuous camera push)
  const cameraZoom = interpolate(entrance, [0, 1], [0.9, 1.0]) * (1 + (frame / durationInFrames) * 0.05) * (1 - exitProgress * 0.04);
  const cameraPanX = interpolate(frame, [0, durationInFrames], [15, -20]);
  const cameraPanY = interpolate(frame, [0, durationInFrames], [10, -15]);
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]) * (1 - exitProgress);

  // Scanning laser line position (travels down the die and loops smoothly)
  const scanProgress = (frame * 1.8) % 100;

  // Real-time transistor counter
  const animatedTransistors = interpolate(frame, [15, 80], [0, transistorCountBillion], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Active targeted block based on scan position
  let activeBlock = 'NEURAL ENGINE (32-CORE NPU)';
  let activeMetric = '58 TOPS INT8 COMPUTE';
  if (scanProgress < 30) {
    activeBlock = 'CPU COMPLEX (16 HIGH-PERFORMANCE CORES)';
    activeMetric = '4.5 GHz BOOST · 48MB L2 CACHE';
  } else if (scanProgress < 70) {
    activeBlock = 'GPU MATRIX (40 NEXT-GEN COMPUTE UNITS)';
    activeMetric = '92.4 TFLOPS · HARDWARE RAY TRACING';
  } else {
    activeBlock = 'UNIFIED MEMORY CONTROLLER (512-BIT BUS)';
    activeMetric = `${memoryBandwidthGBs} GB/s ULTRA-HIGH BANDWIDTH`;
  }

  // Styling tokens
  const containerBg = isLight
    ? 'radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #EDEDF2 65%, #DFDFE6 100%)'
    : 'radial-gradient(ellipse at 50% 40%, rgba(30, 24, 16, 0.9) 0%, #08090C 85%)';

  const cardBacking = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(18, 20, 26, 0.88)';
  const cardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.12)';
  const copperAccent = theme.accent || '#D97706';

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
      {/* Background Lithography Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isLight
            ? 'linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px)'
            : 'linear-gradient(rgba(217, 119, 6, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(217, 119, 6, 0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.8,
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
              background: 'rgba(217, 119, 6, 0.15)',
              border: '1px solid rgba(217, 119, 6, 0.35)',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 1.2,
              color: copperAccent,
              textTransform: 'uppercase',
            }}
          >
            {chipName}
          </span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
          {subtitle}
        </span>
      </div>

      {/* Center Layout: Die Floorplan (Left) + Lithography Telemetry (Right) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '120px 96px 80px 96px',
          gap: 56,
          transform: `scale(${cameraZoom}) translate(${cameraPanX}px, ${cameraPanY}px)`,
        }}
      >
        {/* LEFT: Silicon Die Floorplan with Laser Scan */}
        <div
          style={{
            flex: '1.2',
            height: '100%',
            backgroundColor: isLight ? '#E5E7EB' : '#0E1117',
            border: isLight ? '2px solid #D1D5DB' : '2px solid rgba(217, 119, 6, 0.3)',
            borderRadius: 20,
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.75)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            padding: 24,
          }}
        >
          {/* Functional Die Blocks Grid */}
          <div
            style={{
              flex: 1,
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gridTemplateRows: 'repeat(3, 1fr)',
              gap: 12,
              position: 'relative',
            }}
          >
            {/* Block 1: CPU Cluster */}
            <div
              style={{
                gridColumn: '1 / 3',
                gridRow: '1',
                backgroundColor: isLight ? '#FFFFFF' : 'rgba(30, 41, 59, 0.7)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 800, color: '#38BDF8' }}>
                16-CORE CPU COMPLEX
              </span>
              <span style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted }}>
                12 Performance (Lion) + 4 Efficiency (Icelake)
              </span>
            </div>

            {/* Block 2: Neural Engine */}
            <div
              style={{
                gridColumn: '3',
                gridRow: '1 / 3',
                backgroundColor: isLight ? '#FFFFFF' : 'rgba(30, 41, 59, 0.7)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 800, color: '#10B981' }}>
                32-CORE NPU
              </span>
              <span style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted }}>
                58 TOPS Direct Tensor
              </span>
            </div>

            {/* Block 3: GPU Array */}
            <div
              style={{
                gridColumn: '1 / 3',
                gridRow: '2 / 4',
                backgroundColor: isLight ? '#FFFFFF' : 'rgba(30, 41, 59, 0.7)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 14, fontWeight: 800, color: '#F59E0B' }}>
                40-CORE GPU MATRIX
              </span>
              <span style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted }}>
                Hardware Mesh Shading & Dynamic Caching
              </span>
            </div>

            {/* Block 4: Memory Controllers */}
            <div
              style={{
                gridColumn: '3',
                gridRow: '3',
                backgroundColor: isLight ? '#FFFFFF' : 'rgba(30, 41, 59, 0.7)',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                borderRadius: 8,
                padding: 12,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 800, color: '#A855F7' }}>
                512-BIT UMA
              </span>
              <span style={{ fontSize: 11, fontWeight: 600, color: theme.textMuted }}>
                800 GB/s Fabric
              </span>
            </div>

            {/* Moving Laser Scan Line */}
            <div
              style={{
                position: 'absolute',
                top: `${scanProgress}%`,
                left: 0,
                right: 0,
                height: 3,
                backgroundColor: copperAccent,
                boxShadow: `0 0 16px ${copperAccent}`,
                pointerEvents: 'none',
                zIndex: 30,
              }}
            />

            {/* Laser Scan Ambient Glow Wave */}
            <div
              style={{
                position: 'absolute',
                top: `calc(${scanProgress}% - 40px)`,
                left: 0,
                right: 0,
                height: 40,
                background: `linear-gradient(to top, rgba(217, 119, 6, 0.25) 0%, transparent 100%)`,
                pointerEvents: 'none',
                zIndex: 25,
              }}
            />
          </div>

          {/* Active Target Banner at bottom of die */}
          <div
            style={{
              marginTop: 16,
              padding: '10px 16px',
              borderRadius: 8,
              backgroundColor: isLight ? '#F3F4F6' : '#141822',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: copperAccent,
                  boxShadow: `0 0 8px ${copperAccent}`,
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 800, color: theme.textPrimary }}>
                {activeBlock}
              </span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: copperAccent }}>
              {activeMetric}
            </span>
          </div>
        </div>

        {/* RIGHT: High-Precision Lithography Telemetry */}
        <div
          style={{
            flex: '0.8',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          {/* Card 1: Transistor Count */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '24px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
              TOTAL TRANSISTOR BUDGET
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1, color: copperAccent }}>
                {Math.round(animatedTransistors)}
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>BILLION</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              TSMC N3E 3-Nanometer Gate-All-Around Node
            </div>
          </div>

          {/* Card 2: Die Area & Density */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '24px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
              DIE SIZE & DENSITY
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1, color: '#38BDF8' }}>
                {dieAreaMm2}
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>MM²</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              303 Million Transistors per mm² Packaging Efficiency
            </div>
          </div>

          {/* Card 3: Coordinates & Reticle */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '20px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: theme.textMuted }}>
              <span>WAFER CARRIER: 300MM</span>
              <span>RETICLE STEPPER: ASML EUV</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 800, color: theme.textPrimary, letterSpacing: 1 }}>
              SCAN LOC: X: 142.88mm · Y: 89.24mm · Z: +0.00mm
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
        <span>CONTINUOUS MACRO SCAN · OPTICAL WAFER RETICLE</span>
        <span style={{ color: copperAccent }}>DREAMS UNTOLD SEMICONDUCTOR LAB</span>
      </div>
    </div>
  );
};
