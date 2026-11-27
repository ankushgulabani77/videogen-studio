import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { SPR } from '../../shared/motion';
import { AppleLogo } from '../../shared/BrandLogos';

export interface PortAndConnectivityHUDProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  durationInFrames?: number;
  style?: React.CSSProperties;
}

export const PortAndConnectivityHUD: React.FC<PortAndConnectivityHUDProps> = ({
  theme = THEMES.dave2dMatte,
  title = 'NEXT-GEN I/O CONNECTIVITY HUD',
  subtitle = 'THUNDERBOLT 5 ASYMMETRIC 120 GBPS & MAGSAFE 3 CHARGING',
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

  // Macro zoom & camera glide across the ports
  const cameraZoom = interpolate(entrance, [0, 1], [0.9, 1.0]) * (1 + (frame / durationInFrames) * 0.04) * (1 - exitProgress * 0.04);
  const cameraPanX = interpolate(frame, [0, durationInFrames], [20, -25]);
  const opacity = interpolate(entrance, [0, 0.4, 1], [0, 0.85, 1]) * (1 - exitProgress);

  // Live Bandwidth Telemetry Ramping (0 -> 120 Gbps)
  const currentBandwidth = interpolate(frame, [15, 85], [0, 120], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // MagSafe LED state: switches from Amber (Charging) to Green (100% Full) around frame 65
  const isMagSafeGreen = frame > 65;

  // Styling tokens
  const containerBg = isLight
    ? 'radial-gradient(ellipse at 50% 35%, #FFFFFF 0%, #EDEDF2 65%, #DFDFE6 100%)'
    : 'radial-gradient(ellipse at 50% 40%, rgba(20, 24, 38, 0.9) 0%, #0A0C10 85%)';

  const cardBacking = isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(18, 22, 30, 0.88)';
  const cardBorder = isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.12)';
  const accentColor = theme.accent || '#06B6D4';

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
            PAM-3 ENCODING · 120 GBPS
          </span>
        </div>
        <span style={{ fontSize: 13, fontWeight: 700, color: theme.textMuted, letterSpacing: 1.5 }}>
          {subtitle}
        </span>
      </div>

      {/* Main Layout: Machined Port Chassis View (Top) + Telemetry Matrix (Bottom) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '120px 96px 70px 96px',
          gap: 36,
          transform: `scale(${cameraZoom}) translateX(${cameraPanX}px)`,
        }}
      >
        {/* TOP: Precision Machined CNC Aluminum Edge with Realistic Ports */}
        <div
          style={{
            backgroundColor: cardBacking,
            border: cardBorder,
            borderRadius: 24,
            padding: '36px 48px',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Chamfer Highlight Line along Top Edge */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
            }}
          />

          {/* PORT 1: MagSafe 3 Connector */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 130,
                height: 52,
                borderRadius: 26,
                backgroundColor: isLight ? '#D1D5DB' : '#0B0D13',
                border: isLight ? '2px solid #9CA3AF' : '2px solid rgba(255, 255, 255, 0.25)',
                boxShadow: 'inset 0 4px 10px rgba(0, 0, 0, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                position: 'relative',
              }}
            >
              {/* 5 Precision Gold Pins */}
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    backgroundColor: '#F59E0B',
                    boxShadow: '0 0 4px rgba(245, 158, 11, 0.8)',
                  }}
                />
              ))}

              {/* Status LED Indicator */}
              <div
                style={{
                  position: 'absolute',
                  top: -8,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: isMagSafeGreen ? '#10B981' : '#F59E0B',
                  boxShadow: isMagSafeGreen
                    ? '0 0 10px #10B981'
                    : '0 0 10px #F59E0B',
                }}
              />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: theme.textPrimary }}>MagSafe 3</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: theme.textMuted }}>
                140W Fast Charge (50% in 30m)
              </div>
            </div>
          </div>

          {/* PORT 2: Thunderbolt 5 (USB-C 1) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 110,
                height: 48,
                borderRadius: 24,
                backgroundColor: isLight ? '#D1D5DB' : '#0B0D13',
                border: `2px solid ${accentColor}`,
                boxShadow: `inset 0 4px 10px rgba(0, 0, 0, 0.8), 0 0 15px ${accentColor}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              {/* Internal USB-C Center Tongue */}
              <div
                style={{
                  width: 60,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: '#1E293B',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              />
              {/* Lightning Icon Badge */}
              <svg
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill={accentColor}
                style={{ position: 'absolute', top: -14 }}
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: accentColor }}>Thunderbolt 5 (#1)</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: theme.textMuted }}>
                120 Gbps Asymmetric Boost
              </div>
            </div>
          </div>

          {/* PORT 3: Thunderbolt 5 (USB-C 2) */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 110,
                height: 48,
                borderRadius: 24,
                backgroundColor: isLight ? '#D1D5DB' : '#0B0D13',
                border: `2px solid ${accentColor}`,
                boxShadow: `inset 0 4px 10px rgba(0, 0, 0, 0.8), 0 0 15px ${accentColor}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: 60,
                  height: 10,
                  borderRadius: 5,
                  backgroundColor: '#1E293B',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              />
              <svg
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill={accentColor}
                style={{ position: 'absolute', top: -14 }}
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: accentColor }}>Thunderbolt 5 (#2)</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: theme.textMuted }}>
                Dual 8K 60Hz Displays
              </div>
            </div>
          </div>

          {/* PORT 4: SDXC UHS-II Slot */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 140,
                height: 16,
                borderRadius: 4,
                backgroundColor: isLight ? '#9CA3AF' : '#090B10',
                border: isLight ? '1px solid #6B7280' : '1px solid rgba(255, 255, 255, 0.2)',
                boxShadow: 'inset 0 3px 6px rgba(0, 0, 0, 0.9)',
              }}
            />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: theme.textPrimary }}>SDXC UHS-II</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: theme.textMuted }}>
                312 MB/s Direct Media Ingest
              </div>
            </div>
          </div>

          {/* PORT 5: 3.5mm Headphone Jack */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: isLight ? '#D1D5DB' : '#0B0D13',
                border: isLight ? '2px solid #9CA3AF' : '2px solid rgba(255, 255, 255, 0.3)',
                boxShadow: 'inset 0 3px 8px rgba(0, 0, 0, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#000000' }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16, fontWeight: 900, color: theme.textPrimary }}>3.5mm DAC</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: theme.textMuted }}>
                Auto-Impedance (up to 300Ω)
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM: Live Throughput Comparison Matrix */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {/* Card 1: Live Bandwidth Ramping Gauge */}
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
              THUNDERBOLT 5 PEAK BANDWIDTH
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1, color: accentColor }}>
                {Math.round(currentBandwidth)}
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>GBPS</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              PAM-3 Modulation · 3x Throughput Over TB4
            </div>
          </div>

          {/* Card 2: Protocol Support Matrix */}
          <div
            style={{
              backgroundColor: cardBacking,
              border: cardBorder,
              borderRadius: 20,
              padding: '24px 28px',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, color: theme.textMuted, letterSpacing: 1.2 }}>
              HARDWARE PROTOCOLS SUPPORTED
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: theme.textPrimary }}>
              • PCIe 4.0 x4 Tunneling (64 Gbps Native)
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: theme.textPrimary }}>
              • DisplayPort 2.1 UHBR20 (80 Gbps Video)
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: accentColor }}>
              • USB-PD 3.1 Extended Power (up to 240W)
            </div>
          </div>

          {/* Card 3: External Display Capacity */}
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
              EXTERNAL DISPLAY CAPABILITY
            </span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
              <span style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1, color: '#10B981' }}>
                4X
              </span>
              <span style={{ fontSize: 24, fontWeight: 800, color: theme.textMuted }}>6K XDR</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: theme.textSecondary, marginTop: 2 }}>
              Or Dual 8K 60Hz Displays with Zero Latency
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
        <span>PHYSICAL CNC PORT ALIGNMENT · ZERO COMPROMISE I/O</span>
        <span style={{ color: accentColor }}>DREAMS UNTOLD CONNECTIVITY STANDARD</span>
      </div>
    </div>
  );
};
