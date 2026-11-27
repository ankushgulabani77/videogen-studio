import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface DualBrainNeuralFlowProps {
  theme?: MotionTheme;
  frame?: number;
  fps?: number;
  title?: string;
  subtitle?: string;
  leftBrainTitle?: string;
  leftBrainRole?: string;
  rightBrainTitle?: string;
  rightBrainRole?: string;
  controllerTitle?: string;
  controllerRole?: string;
  latencyMs?: number;
  fpsThroughput?: number;
  tokenRate?: number;
}

export const DualBrainNeuralFlow: React.FC<DualBrainNeuralFlowProps> = ({
  theme = THEMES.nvidiaFoundry,
  frame: propFrame,
  fps: propFps,
  title = 'AUTONOMOUS DUAL-BRAIN ARCHITECTURE',
  subtitle = 'WORLD MODEL LATENT ENGINE × REAL-TIME DIFFUSION GENERATOR',
  leftBrainTitle = 'WORLD MODEL LATENT MEMORY',
  leftBrainRole = 'AUTOREGRESSIVE TEMPORAL DYNAMICS & PHYSICS PREDICTOR',
  rightBrainTitle = 'REAL-TIME DIFFUSION SYNTHESIZER',
  rightBrainRole = 'FLOW-MATCHING MULTIMODAL FRAME DECODER (60 FPS)',
  controllerTitle = 'SENSORIMOTOR & ACTION TOKENIZER',
  controllerRole = '60Hz CONTINUOUS ACTION INGESTION & LATENT PROJECTION',
  latencyMs = 16.4,
  fpsThroughput = 60,
  tokenRate = 3450,
}) => {
  const videoConfig = useVideoConfig();
  const currentFrame = propFrame ?? useCurrentFrame();
  const currentFps = propFps ?? videoConfig.fps;

  // ── 1. Dynamic Spring Physics & Continuous 3D Drift ────────────────────────
  const entrance = spring({
    frame: currentFrame,
    fps: currentFps,
    config: { damping: 14, stiffness: 95, mass: 1.0 },
  });

  // Continuous floating camera orbit
  const rotateX = interpolate(currentFrame, [0, 180], [8, 4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotateY = interpolate(currentFrame, [0, 180], [-8, 2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateZ = interpolate(currentFrame, [0, 180], [-20, 35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(currentFrame, [0, 180], [15, -8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── 2. Glowing Bidirectional Data Packet Coordinates ───────────────────────
  // Cycle forward packets: World Model -> Diffusion Generator (t: 0 to 1)
  const forwardPacket1T = ((currentFrame * 1.5) % 100) / 100;
  const forwardPacket2T = (((currentFrame * 1.5) + 50) % 100) / 100;

  // Cycle backward packets: Feedback / Residual error (Diffusion -> World Model)
  const backwardPacket1T = ((currentFrame * 1.2) % 100) / 100;

  // Cycle controller packets: Bottom Tokenizer -> Upper brains
  const actionPacket1T = ((currentFrame * 1.6) % 100) / 100;

  const accentColor = theme.accent || '#76B900';
  const accentSecondary = theme.accentSecondary || '#9FE018';
  const isLight = theme.isLight;

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme.bgGradient || theme.bg,
        overflow: 'hidden',
        perspective: '1300px',
        fontFamily: theme.fontSans,
      }}
    >
      {/* ── Background Neural Lattice Circuit Pattern ────────────────────── */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: isLight ? 0.07 : 0.12,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="neural-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="24" cy="24" r="1.5" fill={accentColor} />
            <path d="M 0 24 H 48 M 24 0 V 48" stroke={accentColor} strokeWidth="0.5" strokeOpacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#neural-grid)" />
      </svg>

      {/* ── Ambient Radial Halo Glow ─────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          width: '950px',
          height: '620px',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${theme.accentGlow || 'rgba(118, 185, 0, 0.25)'} 0%, transparent 75%)`,
          filter: 'blur(90px)',
          pointerEvents: 'none',
        }}
      />

      {/* ── 3D Neural Flow Canvas Container ──────────────────────────────── */}
      <div
        style={{
          width: '1320px',
          height: '760px',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          transformStyle: 'preserve-3d',
          transform: `
            scale(${interpolate(entrance, [0, 1], [0.88, 1])})
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(${translateZ}px)
            translateY(${translateY}px)
          `,
          willChange: 'transform',
        }}
      >
        {/* ── Title & Architecture Header ─────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '20px',
            borderBottom: isLight ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.12)',
            paddingBottom: '16px',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '2px',
                color: accentColor,
                textTransform: 'uppercase',
                marginBottom: '4px',
              }}
            >
              DUAL-ENGINE NEURAL COOPERATION • GEN-AI STANDARD
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: theme.fontSans,
                fontSize: '30px',
                fontWeight: 900,
                letterSpacing: '-0.5px',
                color: isLight ? '#0F172A' : '#FFFFFF',
              }}
            >
              {title}
            </h2>
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: '13px',
                color: isLight ? '#64748B' : '#94A3B8',
                letterSpacing: '0.8px',
                marginTop: '4px',
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Telemetry Summary Pill */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
            }}
          >
            <div
              style={{
                backgroundColor: theme.cardBg,
                border: theme.cardBorder,
                borderRadius: '8px',
                padding: '8px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span style={{ fontFamily: theme.fontMono, fontSize: '10px', color: isLight ? '#64748B' : '#94A3B8' }}>
                LATENCY
              </span>
              <span style={{ fontFamily: theme.fontMono, fontSize: '16px', fontWeight: 800, color: accentColor }}>
                {latencyMs}ms
              </span>
            </div>
            <div
              style={{
                backgroundColor: theme.cardBg,
                border: theme.cardBorder,
                borderRadius: '8px',
                padding: '8px 16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <span style={{ fontFamily: theme.fontMono, fontSize: '10px', color: isLight ? '#64748B' : '#94A3B8' }}>
                FRAME RATE
              </span>
              <span style={{ fontFamily: theme.fontMono, fontSize: '16px', fontWeight: 800, color: accentSecondary }}>
                {fpsThroughput} FPS
              </span>
            </div>
          </div>
        </div>

        {/* ── Main Neural Flow Workspace ──────────────────────────────────── */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* ── SVG CONNECTIONS & ANIMATED DATA PACKETS ──────────────────── */}
          <svg
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          >
            <defs>
              <linearGradient id="gradient-forward" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={accentColor} />
                <stop offset="100%" stopColor={accentSecondary} />
              </linearGradient>
              <linearGradient id="gradient-backward" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor={accentColor} />
              </linearGradient>
            </defs>

            {/* Upper Highway 1: Forward Latent Vector Flow (Left Brain -> Right Brain) */}
            <path
              d="M 520 120 C 640 90, 680 90, 800 120"
              fill="none"
              stroke="url(#gradient-forward)"
              strokeWidth="3.5"
              strokeDasharray="8 6"
              strokeDashoffset={-currentFrame * 4}
            />

            {/* Glowing Traveling Data Packet 1 */}
            {(() => {
              const x = 520 + (800 - 520) * forwardPacket1T;
              const y = 120 - Math.sin(forwardPacket1T * Math.PI) * 28;
              return (
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  fill="#FFFFFF"
                  style={{
                    filter: `drop-shadow(0 0 10px ${accentSecondary})`,
                  }}
                />
              );
            })()}

            {/* Glowing Traveling Data Packet 2 */}
            {(() => {
              const x = 520 + (800 - 520) * forwardPacket2T;
              const y = 120 - Math.sin(forwardPacket2T * Math.PI) * 28;
              return (
                <circle
                  cx={x}
                  cy={y}
                  r="6"
                  fill="#FFFFFF"
                  style={{
                    filter: `drop-shadow(0 0 10px ${accentColor})`,
                  }}
                />
              );
            })()}

            {/* Upper Highway 2: Feedback & Residual Error Loop (Right Brain -> Left Brain) */}
            <path
              d="M 800 180 C 680 210, 640 210, 520 180"
              fill="none"
              stroke="url(#gradient-backward)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeDashoffset={currentFrame * 3}
            />

            {/* Glowing Traveling Feedback Packet */}
            {(() => {
              const x = 800 - (800 - 520) * backwardPacket1T;
              const y = 180 + Math.sin(backwardPacket1T * Math.PI) * 28;
              return (
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#38BDF8"
                  style={{
                    filter: 'drop-shadow(0 0 8px #38BDF8)',
                  }}
                />
              );
            })()}

            {/* Vertical Channel A: Action Tokenizer -> Left Brain */}
            <path
              d="M 460 380 C 420 310, 400 270, 360 220"
              fill="none"
              stroke={accentColor}
              strokeWidth="2.5"
              strokeDasharray="6 4"
              strokeDashoffset={-currentFrame * 3}
            />

            {/* Vertical Channel B: Action Tokenizer -> Right Brain */}
            <path
              d="M 860 380 C 900 310, 920 270, 960 220"
              fill="none"
              stroke={accentSecondary}
              strokeWidth="2.5"
              strokeDasharray="6 4"
              strokeDashoffset={-currentFrame * 3}
            />

            {/* Action Stream Data Packet */}
            {(() => {
              const x = 460 + (360 - 460) * actionPacket1T;
              const y = 380 + (220 - 380) * actionPacket1T;
              return (
                <circle
                  cx={x}
                  cy={y}
                  r="5"
                  fill="#FFFFFF"
                  style={{ filter: `drop-shadow(0 0 8px ${accentColor})` }}
                />
              );
            })()}
          </svg>

          {/* ── TOP ROW: LEFT BRAIN & RIGHT BRAIN MODULES ─────────────────── */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'stretch',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* ── LEFT BRAIN: World Model Latent Memory ──────────────────── */}
            <div
              style={{
                width: '510px',
                backgroundColor: theme.cardBg,
                border: theme.cardBorder,
                borderRadius: '16px',
                padding: '24px 28px',
                boxShadow: theme.cardShadow,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '1.5px',
                    color: accentColor,
                    backgroundColor: theme.pillBg || 'rgba(118, 185, 0, 0.15)',
                    border: theme.pillBorder || '1px solid rgba(118, 185, 0, 0.4)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                  }}
                >
                  BRAIN 01 // LATENT ENGINE
                </span>
                <span style={{ fontFamily: theme.fontMono, fontSize: '11px', color: isLight ? '#64748B' : '#94A3B8' }}>
                  {'$z_t \\in \\mathbb{R}^{4096}$'}
                </span>
              </div>

              <div>
                <h3
                  style={{
                    margin: '0 0 4px 0',
                    fontFamily: theme.fontSans,
                    fontSize: '22px',
                    fontWeight: 800,
                    color: isLight ? '#0F172A' : '#FFFFFF',
                  }}
                >
                  {leftBrainTitle}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontFamily: theme.fontMono,
                    fontSize: '12px',
                    color: isLight ? '#64748B' : '#94A3B8',
                  }}
                >
                  {leftBrainRole}
                </p>
              </div>

              {/* Internal Neural Lattice Node Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(8, 1fr)',
                  gap: '8px',
                  padding: '12px',
                  backgroundColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                  borderRadius: '8px',
                  border: isLight ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {Array.from({ length: 24 }).map((_, i) => {
                  const nodeActive = (Math.sin((currentFrame * 0.2) + i * 0.6) * 0.5) + 0.5;
                  return (
                    <div
                      key={`left-node-${i}`}
                      style={{
                        height: '14px',
                        borderRadius: '3px',
                        backgroundColor: nodeActive > 0.65 ? accentColor : isLight ? '#CBD5E1' : '#334155',
                        boxShadow: nodeActive > 0.65 ? `0 0 8px ${accentColor}` : 'none',
                      }}
                    />
                  );
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: theme.fontMono,
                  fontSize: '11px',
                  color: isLight ? '#475569' : '#CBD5E1',
                  borderTop: isLight ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.06)',
                  paddingTop: '8px',
                }}
              >
                <span>SPATIAL KV CACHE: 99.4%</span>
                <span>HORIZON: 300 SECONDS</span>
              </div>
            </div>

            {/* Central Bridge Data Indicator */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
                padding: '0 20px',
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '11px',
                  fontWeight: 900,
                  color: accentColor,
                  letterSpacing: '1px',
                  textAlign: 'center',
                }}
              >
                LATENT EMBEDDINGS ➔
              </div>
              <div
                style={{
                  backgroundColor: theme.cardBg,
                  border: theme.cardBorder,
                  borderRadius: '999px',
                  padding: '6px 14px',
                  fontFamily: theme.fontMono,
                  fontSize: '11px',
                  fontWeight: 800,
                  color: isLight ? '#0F172A' : '#FFFFFF',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                }}
              >
                {tokenRate} TOKENS/S
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '10px',
                  fontWeight: 700,
                  color: '#38BDF8',
                  letterSpacing: '1px',
                  textAlign: 'center',
                }}
              >
                ◀ RECONSTRUCTION RESIDUAL
              </div>
            </div>

            {/* ── RIGHT BRAIN: Real-Time Diffusion Synthesizer ───────────── */}
            <div
              style={{
                width: '510px',
                backgroundColor: theme.cardBg,
                border: theme.cardBorder,
                borderRadius: '16px',
                padding: '24px 28px',
                boxShadow: theme.cardShadow,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '1.5px',
                    color: accentSecondary,
                    backgroundColor: theme.pillBg || 'rgba(118, 185, 0, 0.15)',
                    border: theme.pillBorder || '1px solid rgba(118, 185, 0, 0.4)',
                    padding: '4px 10px',
                    borderRadius: '4px',
                  }}
                >
                  BRAIN 02 // DIFFUSION GENERATOR
                </span>
                <span style={{ fontFamily: theme.fontMono, fontSize: '11px', color: isLight ? '#64748B' : '#94A3B8' }}>
                  FLOW MATCHING
                </span>
              </div>

              <div>
                <h3
                  style={{
                    margin: '0 0 4px 0',
                    fontFamily: theme.fontSans,
                    fontSize: '22px',
                    fontWeight: 800,
                    color: isLight ? '#0F172A' : '#FFFFFF',
                  }}
                >
                  {rightBrainTitle}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontFamily: theme.fontMono,
                    fontSize: '12px',
                    color: isLight ? '#64748B' : '#94A3B8',
                  }}
                >
                  {rightBrainRole}
                </p>
              </div>

              {/* Internal Neural Lattice Node Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(8, 1fr)',
                  gap: '8px',
                  padding: '12px',
                  backgroundColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                  borderRadius: '8px',
                  border: isLight ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {Array.from({ length: 24 }).map((_, i) => {
                  const nodeActive = (Math.sin((currentFrame * 0.25) + (i + 12) * 0.6) * 0.5) + 0.5;
                  return (
                    <div
                      key={`right-node-${i}`}
                      style={{
                        height: '14px',
                        borderRadius: '3px',
                        backgroundColor: nodeActive > 0.6 ? accentSecondary : isLight ? '#CBD5E1' : '#334155',
                        boxShadow: nodeActive > 0.6 ? `0 0 8px ${accentSecondary}` : 'none',
                      }}
                    />
                  );
                })}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: theme.fontMono,
                  fontSize: '11px',
                  color: isLight ? '#475569' : '#CBD5E1',
                  borderTop: isLight ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.06)',
                  paddingTop: '8px',
                }}
              >
                <span>DENOISING STEPS: 2 STEPS</span>
                <span>RESOLUTION: 1080p 60Hz</span>
              </div>
            </div>
          </div>

          {/* ── BOTTOM MODULE: SENSORIMOTOR ACTION TOKENIZER ─────────────── */}
          <div
            style={{
              alignSelf: 'center',
              width: '840px',
              backgroundColor: theme.cardBg,
              border: theme.cardBorder,
              borderRadius: '16px',
              padding: '18px 28px',
              boxShadow: theme.cardShadow,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '11px',
                  fontWeight: 800,
                  color: accentColor,
                  letterSpacing: '1px',
                  marginBottom: '2px',
                }}
              >
                {controllerTitle}
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '12px',
                  color: isLight ? '#64748B' : '#94A3B8',
                }}
              >
                {controllerRole}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: accentColor,
                    boxShadow: `0 0 8px ${accentColor}`,
                  }}
                />
                <span style={{ fontFamily: theme.fontMono, fontSize: '11px', color: isLight ? '#1E293B' : '#FFFFFF', fontWeight: 700 }}>
                  WASD / CONTROLLER INGESTION
                </span>
              </div>

              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '12px',
                  fontWeight: 900,
                  color: accentSecondary,
                  backgroundColor: theme.pillBg || 'rgba(118, 185, 0, 0.12)',
                  border: theme.pillBorder || '1px solid rgba(118, 185, 0, 0.4)',
                  padding: '4px 12px',
                  borderRadius: '6px',
                }}
              >
                SAMPLING: 60Hz
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
