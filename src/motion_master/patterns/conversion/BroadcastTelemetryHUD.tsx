import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface TelemetryMetrics {
  /** Target FPS (default 60) */
  fps?: number;
  /** Latency in milliseconds (default 41) */
  latencyMs?: number;
  /** Tokens per second if LLM (optional) */
  tokensPerSec?: number;
  /** GPU / Package temperature in Celsius (default 64) */
  tempC?: number;
  /** Power consumption in Watts (default 78) */
  wattage?: number;
  /** Memory / VRAM used in GB (default 14.8) */
  memoryUsedGb?: number;
  /** Memory / VRAM total in GB (default 32) */
  memoryTotalGb?: number;
  /** Video / Rendering resolution (default "3840 × 2160 UHD") */
  resolution?: string;
  /** Compute backend (e.g. "FP8 TENSORRT", "METAL 4", "VULKAN RT") */
  backend?: string;
}

export interface BroadcastTelemetryHUDProps {
  /** Name of the AI model, chip, or game engine under test */
  modelName?: string;
  /** Optional secondary label (e.g. "EXTENDED THINKING", "41MS WORLD ENGINE") */
  sublabel?: string;
  /** Telemetry metrics */
  metrics?: TelemetryMetrics;
  /** Display layout variant */
  variant?: 'cornerHUD' | 'bottomDock' | 'minimalBadge';
  /** Screen position dock */
  position?: 'top-right' | 'top-left' | 'bottom-dock' | 'bottom-left' | 'bottom-right';
  /** Total lifespan in frames (default 180 = 6s @ 30fps) */
  durationInFrames?: number;
  /** Whether to show a live pulsing indicator (e.g. "LIVE BENCHMARK") */
  showLiveIndicator?: boolean;
  /** Theme selection */
  theme?: MotionTheme;
}

export const BroadcastTelemetryHUD: React.FC<BroadcastTelemetryHUDProps> = ({
  modelName = 'CLAUDE 3.7 SONNET',
  sublabel = 'HYBRID REASONING · 128K CTX',
  metrics = {
    fps: 60,
    latencyMs: 41.2,
    tokensPerSec: 36.8,
    tempC: 64,
    wattage: 72,
    memoryUsedGb: 14.8,
    memoryTotalGb: 32,
    resolution: '3840 × 2160 UHD',
    backend: 'BF16 TENSORRT-LLM',
  },
  variant = 'cornerHUD',
  position = 'top-right',
  durationInFrames = 180,
  showLiveIndicator = true,
  theme = THEMES.anthropicObsidian,
}) => {
  const frame = useCurrentFrame();
  const { fps: videoFps, width, height } = useVideoConfig();

  // 1. ENTRANCE SPRING
  const entrance = spring({
    frame,
    fps: videoFps,
    config: { damping: 16, stiffness: 160 },
  });

  const entranceScale = interpolate(entrance, [0, 1], [0.94, 1.0]);
  const entranceOpacity = interpolate(entrance, [0, 0.4, 1], [0, 0.9, 1]);

  // 2. CONTINUOUS SUBTLE DRIFT (Zero Static Holds Rule)
  const driftY = interpolate(frame, [0, durationInFrames], [0, -4]);

  // 3. EXIT ANIMATION (Last 16 frames)
  const exitStart = Math.max(0, durationInFrames - 16);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [0, -18]);

  // 4. DETERMINISTIC LIVE TELEMETRY JITTER (No Math.random to prevent flicker in Remotion)
  const baseFps = metrics.fps ?? 60;
  const fpsJitter = (Math.sin(frame * 0.28) * 0.4 + Math.cos(frame * 0.15) * 0.2).toFixed(1);
  const liveFps = (baseFps + parseFloat(fpsJitter)).toFixed(1);

  const baseLatency = metrics.latencyMs ?? 41.2;
  const latencyJitter = (Math.sin(frame * 0.4) * 0.8 + Math.cos(frame * 0.22) * 0.5).toFixed(1);
  const liveLatency = Math.max(1, baseLatency + parseFloat(latencyJitter)).toFixed(1);

  const baseTemp = metrics.tempC ?? 64;
  const tempJitter = Math.floor(Math.sin(frame * 0.1) * 1.5);
  const liveTemp = baseTemp + tempJitter;

  // 5. LIVE PULSE INDICATOR
  const livePulse = Math.sin((frame / 12) * Math.PI) * 0.5 + 0.5;

  // 6. MINI SPARKLINE GRAPH (Generates 16 historical FPS bars)
  const sparklineBars = Array.from({ length: 16 }, (_, i) => {
    const historicalFrame = frame - (15 - i) * 3;
    const hJitter = Math.sin(historicalFrame * 0.28) * 0.4 + Math.cos(historicalFrame * 0.15) * 0.2;
    const heightPercent = Math.min(100, Math.max(30, ((baseFps + hJitter) / (baseFps * 1.2)) * 100));
    return heightPercent;
  });

  // Position Styling
  const getPositionStyle = (): React.CSSProperties => {
    if (variant === 'bottomDock' || position === 'bottom-dock') {
      return {
        bottom: 80,
        left: '50%',
        transform: `translateX(-50%) translateY(${driftY + exitY}px) scale(${entranceScale})`,
      };
    }

    switch (position) {
      case 'top-left':
        return {
          top: 64,
          left: 64,
          transform: `translateY(${driftY + exitY}px) scale(${entranceScale})`,
        };
      case 'bottom-left':
        return {
          bottom: 70,
          left: 64,
          transform: `translateY(${driftY + exitY}px) scale(${entranceScale})`,
        };
      case 'bottom-right':
        return {
          bottom: 70,
          right: 64,
          transform: `translateY(${driftY + exitY}px) scale(${entranceScale})`,
        };
      case 'top-right':
      default:
        return {
          top: 64,
          right: 64,
          transform: `translateY(${driftY + exitY}px) scale(${entranceScale})`,
        };
    }
  };

  // ==========================================
  // VARIANT A: BOTTOM DOCK TICKER
  // ==========================================
  if (variant === 'bottomDock') {
    return (
      <div
        style={{
          position: 'absolute',
          ...getPositionStyle(),
          zIndex: 45,
          pointerEvents: 'none',
          opacity: entranceOpacity * exitOpacity,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            padding: '10px 24px',
            borderRadius: 9999,
            backgroundColor: theme.isLight
              ? 'rgba(255, 255, 255, 0.94)'
              : 'rgba(15, 18, 24, 0.90)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: theme.cardBorder,
            boxShadow: theme.cardShadow,
          }}
        >
          {/* LIVE STATUS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: theme.accent,
                boxShadow: `0 0 10px ${theme.accentGlow}`,
                opacity: 0.4 + livePulse * 0.6,
              }}
            />
            <span
              style={{
                fontFamily: theme.fontMono,
                fontSize: 13,
                fontWeight: 700,
                color: theme.accent,
                letterSpacing: '0.12em',
              }}
            >
              LIVE BENCHMARK
            </span>
          </div>

          <div style={{ width: 1, height: 20, backgroundColor: theme.cardBorder }} />

          {/* MODEL NAME */}
          <div style={{ fontFamily: theme.fontSans, fontSize: 15, fontWeight: 700, color: theme.textPrimary }}>
            {modelName}
          </div>

          <div style={{ width: 1, height: 20, backgroundColor: theme.cardBorder }} />

          {/* FPS */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontFamily: theme.fontMono, fontSize: 18, fontWeight: 800, color: theme.textPrimary }}>
              {liveFps}
            </span>
            <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.textMuted }}>FPS</span>
          </div>

          <div style={{ width: 1, height: 20, backgroundColor: theme.cardBorder }} />

          {/* LATENCY */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontFamily: theme.fontMono, fontSize: 18, fontWeight: 800, color: theme.accent }}>
              {liveLatency}
            </span>
            <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.textMuted }}>MS LATENCY</span>
          </div>

          <div style={{ width: 1, height: 20, backgroundColor: theme.cardBorder }} />

          {/* THERMAL / WATTS */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontFamily: theme.fontMono, fontSize: 16, fontWeight: 700, color: theme.textSecondary }}>
              {liveTemp}°C
            </span>
            <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.textMuted }}>
              ({metrics.wattage ?? 72}W)
            </span>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VARIANT B: CORNER HUD (DEFAULT / DAVE2D)
  // ==========================================
  return (
    <div
      style={{
        position: 'absolute',
        ...getPositionStyle(),
        zIndex: 45,
        pointerEvents: 'none',
        opacity: entranceOpacity * exitOpacity,
        width: 380,
      }}
    >
      <div
        style={{
          borderRadius: 16,
          backgroundColor: theme.isLight
            ? 'rgba(255, 255, 255, 0.92)'
            : 'rgba(14, 16, 22, 0.88)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: theme.cardBorder,
          boxShadow: theme.cardShadow,
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* HEADER: MODEL & LIVE STATUS */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            borderBottom: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            paddingBottom: 12,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: theme.fontSans,
                fontSize: 16,
                fontWeight: 800,
                color: theme.textPrimary,
                letterSpacing: '-0.01em',
              }}
            >
              {modelName}
            </div>
            {sublabel && (
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 11,
                  fontWeight: 600,
                  color: theme.textMuted,
                  letterSpacing: '0.06em',
                  marginTop: 2,
                }}
              >
                {sublabel}
              </div>
            )}
          </div>

          {showLiveIndicator && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 10px',
                borderRadius: 9999,
                backgroundColor: theme.pillBg,
                border: theme.pillBorder,
              }}
            >
              <div
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: theme.accent,
                  boxShadow: `0 0 8px ${theme.accentGlow}`,
                  opacity: 0.4 + livePulse * 0.6,
                }}
              />
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  color: theme.accent,
                }}
              >
                LIVE HUD
              </span>
            </div>
          )}
        </div>

        {/* PRIMARY METRICS GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12,
          }}
        >
          {/* FPS READOUT + MINI SPARKLINE */}
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              backgroundColor: theme.isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 11,
                fontWeight: 600,
                color: theme.textMuted,
                letterSpacing: '0.08em',
              }}
            >
              FRAME RATE
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 26,
                  fontWeight: 900,
                  color: theme.textPrimary,
                  lineHeight: 1.0,
                }}
              >
                {liveFps}
              </span>
              <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.textMuted }}>FPS</span>
            </div>

            {/* Sparkline Visualizer */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 2,
                height: 16,
                marginTop: 8,
              }}
            >
              {sparklineBars.map((barHeight, idx) => (
                <div
                  key={idx}
                  style={{
                    flex: 1,
                    height: `${barHeight}%`,
                    backgroundColor: idx === sparklineBars.length - 1 ? theme.accent : theme.textMuted,
                    opacity: 0.3 + (idx / sparklineBars.length) * 0.7,
                    borderRadius: 1,
                  }}
                />
              ))}
            </div>
          </div>

          {/* LATENCY READOUT */}
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              backgroundColor: theme.isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 11,
                fontWeight: 600,
                color: theme.textMuted,
                letterSpacing: '0.08em',
              }}
            >
              TOKEN LATENCY
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 4 }}>
              <span
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: 26,
                  fontWeight: 900,
                  color: theme.accent,
                  lineHeight: 1.0,
                }}
              >
                {liveLatency}
              </span>
              <span style={{ fontFamily: theme.fontMono, fontSize: 11, color: theme.textMuted }}>MS</span>
            </div>

            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: 11,
                color: theme.textSecondary,
                marginTop: 8,
              }}
            >
              {metrics.tokensPerSec ? `${metrics.tokensPerSec} tok/s` : '1 frame / 41ms'}
            </div>
          </div>
        </div>

        {/* SECONDARY SPECS FOOTER */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 8,
            borderTop: `1px solid ${theme.isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            fontFamily: theme.fontMono,
            fontSize: 11,
            color: theme.textSecondary,
          }}
        >
          <div>
            THERMAL:{' '}
            <span style={{ color: theme.textPrimary, fontWeight: 700 }}>
              {liveTemp}°C · {metrics.wattage ?? 78}W
            </span>
          </div>
          <div>
            VRAM:{' '}
            <span style={{ color: theme.textPrimary, fontWeight: 700 }}>
              {metrics.memoryUsedGb ?? 14.8}G / {metrics.memoryTotalGb ?? 32}G
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
