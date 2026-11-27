import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { NvidiaLogo } from './BrandLogos';

export interface CityPowerComparisonGaugeProps {
  durationInFrames?: number;
  title?: string;
}

export const CityPowerComparisonGauge: React.FC<CityPowerComparisonGaugeProps> = ({
  durationInFrames = 120, // 4.0s @ 30fps
  title = 'FAB ELECTRICAL GRID DEMAND',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Disney spring entrance: stiffness 220, damping 18
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  // Animated spring exit in final 16 frames
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitSpring = spring({
    frame: Math.max(0, frame - exitStart),
    fps,
    config: { stiffness: 220, damping: 18 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * interpolate(exitSpring, [0, 1], [1, 0]);
  const translateY = interpolate(enterSpring, [0, 1], [40, 0]) + interpolate(exitSpring, [0, 1], [0, -20]);
  const scale = interpolate(enterSpring, [0, 1], [0.95, 1]) * interpolate(exitSpring, [0, 1], [1, 0.96]);

  // Gauge bar fill interpolation
  const cpuFill = interpolate(enterSpring, [0, 1], [0, 100]);
  const gpuFill = interpolate(enterSpring, [0, 1], [0, 14.3]); // 5MW / 35MW = ~14.3%

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180, // Strictly clears bottom 160px YouTube CC safe zone
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity,
        zIndex: 60,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 1540,
          backgroundColor: 'rgba(8, 14, 28, 0.94)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 24,
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 50px rgba(118, 185, 0, 0.15)',
          padding: '32px 44px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Top Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            paddingBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: '#EF4444',
                boxShadow: '0 0 16px #EF4444',
                transform: `scale(${1 + Math.sin(frame * 0.25) * 0.25})`,
              }}
            />
            <span
              style={{
                color: '#FFFFFF',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 48, // Mobile-first headline >= 48px
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              {title}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 18px',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              borderRadius: 12,
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            <span
              style={{
                color: '#CBD5E1',
                fontFamily: 'ui-monospace, monospace',
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: '0.08em',
              }}
            >
              COMPUTATIONAL LITHOGRAPHY POWER BENCHMARK
            </span>
          </div>
        </div>

        {/* Comparison Cards: CPU (35MW) vs GPU (5MW) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 100px 1fr',
            gap: 20,
            alignItems: 'stretch',
          }}
        >
          {/* ==============================================================
              LEFT CARD: 40,000 CPU SERVERS · 35 MEGAWATTS
             ============================================================== */}
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.05)',
              borderRadius: 20,
              border: '1.5px solid rgba(239, 68, 68, 0.4)',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            {/* Top row: City Grid Vector Icon & Category */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {/* Authentic City Grid Vector SVG */}
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <rect x="2" y="16" width="10" height="26" rx="2" fill="#EF4444" opacity="0.8" />
                  <rect x="14" y="8" width="12" height="34" rx="2" fill="#F87171" opacity="0.9" />
                  <rect x="28" y="20" width="14" height="22" rx="2" fill="#EF4444" opacity="0.75" />
                  {/* Transmission lines */}
                  <path d="M7 16 L20 8 L35 20" stroke="#FCA5A5" strokeWidth="2" strokeDasharray="3 3" />
                  {/* High voltage bolt */}
                  <path d="M20 22L17 30H23L20 38" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span
                  style={{
                    color: '#EF4444',
                    fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                  }}
                >
                  TRADITIONAL CPU FARM
                </span>
              </div>

              <span
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.2)',
                  color: '#FCA5A5',
                  padding: '4px 12px',
                  borderRadius: 8,
                  fontSize: 16,
                  fontFamily: 'ui-monospace, monospace',
                  fontWeight: 700,
                }}
              >
                GRID OVERLOAD
              </span>
            </div>

            {/* Giant Stat Numbers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span
                style={{
                  color: '#EF4444',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 56, // Mobile-first primary stat
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  textShadow: '0 0 25px rgba(239, 68, 68, 0.4)',
                }}
              >
                35 MEGAWATTS
              </span>
              <span
                style={{
                  color: '#FCA5A5',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34, // Mobile-first >= 32px
                  fontWeight: 800,
                  letterSpacing: '-0.01em',
                }}
              >
                40,000 CPU SERVERS
              </span>
            </div>

            {/* Power Consumption Gauge Bar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div
                style={{
                  width: '100%',
                  height: 14,
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  borderRadius: 7,
                  overflow: 'hidden',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                }}
              >
                <div
                  style={{
                    width: `${cpuFill}%`,
                    height: '100%',
                    backgroundColor: '#EF4444',
                    boxShadow: '0 0 12px #EF4444',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: 14, fontFamily: 'ui-monospace, monospace' }}>
                <span>LOAD CAPACITY</span>
                <span style={{ color: '#EF4444', fontWeight: 800 }}>100% MAXIMUM DRAW</span>
              </div>
            </div>

            {/* Context Badge: Powers 30,000 homes */}
            <div
              style={{
                backgroundColor: 'rgba(239, 68, 68, 0.22)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                padding: '12px 18px',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  color: '#FECACA',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 32, // Mobile-first >= 32px
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  textAlign: 'center',
                }}
              >
                POWERS 30,000 HOMES
              </span>
            </div>
          </div>

          {/* ==============================================================
              CENTER DELTA PILL (-85% POWER)
             ============================================================== */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <div style={{ width: 1, flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />
            <div
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '2px solid rgba(118, 185, 0, 0.5)',
                borderRadius: 18,
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 4,
                boxShadow: '0 0 25px rgba(118, 185, 0, 0.25)',
              }}
            >
              <span
                style={{
                  color: '#76B900',
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: 28,
                  fontWeight: 900,
                  lineHeight: 1,
                  textAlign: 'center',
                }}
              >
                -85%
              </span>
              <span
                style={{
                  color: '#A3E635',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textAlign: 'center',
                }}
              >
                POWER
              </span>
            </div>
            <div style={{ width: 1, flex: 1, backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />
          </div>

          {/* ==============================================================
              RIGHT CARD: 500 NVIDIA GPUS · 5 MEGAWATTS
             ============================================================== */}
          <div
            style={{
              backgroundColor: 'rgba(118, 185, 0, 0.08)',
              borderRadius: 20,
              border: '1.5px solid rgba(118, 185, 0, 0.55)',
              padding: '24px 28px',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              boxShadow: '0 0 35px rgba(118, 185, 0, 0.12)',
            }}
          >
            {/* Top row: NVIDIA Logo & Category */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <NvidiaLogo size={38} />
                <span
                  style={{
                    color: '#76B900',
                    fontFamily: 'ui-monospace, SFMono-Regular, monospace',
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                  }}
                >
                  NVIDIA cuLitho SYSTEM
                </span>
              </div>

              <span
                style={{
                  backgroundColor: 'rgba(118, 185, 0, 0.22)',
                  color: '#A3E635',
                  padding: '4px 12px',
                  borderRadius: 8,
                  fontSize: 16,
                  fontFamily: 'ui-monospace, monospace',
                  fontWeight: 800,
                }}
              >
                40X MORE EFFICIENT
              </span>
            </div>

            {/* Giant Stat Numbers */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span
                style={{
                  color: '#76B900',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 56, // Mobile-first primary stat
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  textShadow: '0 0 25px rgba(118, 185, 0, 0.5)',
                }}
              >
                5 MEGAWATTS
              </span>
              <span
                style={{
                  color: '#A3E635',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 34, // Mobile-first >= 32px
                  fontWeight: 800,
                  letterSpacing: '-0.01em',
                }}
              >
                500 NVIDIA GPUS
              </span>
            </div>

            {/* Power Consumption Gauge Bar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div
                style={{
                  width: '100%',
                  height: 14,
                  backgroundColor: 'rgba(0, 0, 0, 0.6)',
                  borderRadius: 7,
                  overflow: 'hidden',
                  border: '1px solid rgba(118, 185, 0, 0.3)',
                }}
              >
                <div
                  style={{
                    width: `${gpuFill}%`,
                    height: '100%',
                    backgroundColor: '#76B900',
                    boxShadow: '0 0 12px #76B900',
                  }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#94A3B8', fontSize: 14, fontFamily: 'ui-monospace, monospace' }}>
                <span>LOAD CAPACITY</span>
                <span style={{ color: '#A3E635', fontWeight: 800 }}>14.3% NOMINAL DRAW (-85%)</span>
              </div>
            </div>

            {/* Context Badge: -85% Power */}
            <div
              style={{
                backgroundColor: 'rgba(118, 185, 0, 0.22)',
                border: '1px solid rgba(118, 185, 0, 0.5)',
                padding: '12px 18px',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  color: '#BBF7D0',
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 32, // Mobile-first >= 32px
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  textAlign: 'center',
                }}
              >
                -85% POWER SAVINGS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
