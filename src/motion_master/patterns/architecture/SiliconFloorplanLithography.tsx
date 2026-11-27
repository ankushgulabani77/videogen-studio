import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface SiliconFloorplanLithographyProps {
  theme?: MotionTheme;
  frame?: number;
  fps?: number;
  chipName?: string;
  architectureName?: string;
  processNode?: string;
  transistorCount?: string;
  dieSize?: string;
  interconnectSpeed?: string;
  totalCores?: string;
  memoryBandwidth?: string;
}

export const SiliconFloorplanLithography: React.FC<SiliconFloorplanLithographyProps> = ({
  theme = THEMES.tsmcLithography,
  frame: propFrame,
  fps: propFps,
  chipName = 'B200 ULTRA-CHIP',
  architectureName = 'TSMC 2.0nm FINFLEX DUAL-DIE LITHOGRAPHY',
  processNode = 'TSMC N2P EUV',
  transistorCount = '208 BILLION',
  dieSize = '814 mm² × 2',
  interconnectSpeed = '10.0 TB/s NVLINK 5',
  totalCores = '192 STREAMING MULTIPROCESSORS',
  memoryBandwidth = '8.0 TB/s HBM3e',
}) => {
  const videoConfig = useVideoConfig();
  const currentFrame = propFrame ?? useCurrentFrame();
  const currentFps = propFps ?? videoConfig.fps;

  // ── 1. Dynamic Camera & Spring Animations ─────────────────────────────────
  const dieEntrance = spring({
    frame: currentFrame,
    fps: currentFps,
    config: { damping: 15, stiffness: 85, mass: 1.0 },
  });

  // Continuous cinematic 3D tilt & drift
  const rotateX = interpolate(currentFrame, [0, 180], [14, 8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rotateY = interpolate(currentFrame, [0, 180], [-10, -3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateZ = interpolate(currentFrame, [0, 180], [-30, 45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(currentFrame, [0, 180], [25, -10], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Interconnect electrical pulse offsets
  const pulseOffset1 = (currentFrame * 14) % 400;
  const pulseOffset2 = ((currentFrame * 18) + 120) % 400;

  // Telemetry HUD Entrance
  const hudSpring = spring({
    frame: Math.max(0, currentFrame - 20),
    fps: currentFps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  const accentColor = theme.accent || '#D97706';
  const accentSecondary = theme.accentSecondary || '#F59E0B';
  const isLight = theme.isLight;

  // Substrate styling
  const siliconBg = isLight ? '#E5E9F0' : '#0B0E14';
  const siliconBorder = isLight ? 'rgba(0,0,0,0.15)' : 'rgba(217, 119, 6, 0.35)';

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
        perspective: '1400px',
        fontFamily: theme.fontSans,
      }}
    >
      {/* ── Lithography Stepper Reticle Grid Lines (Background) ──────────── */}
      <svg
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: isLight ? 0.08 : 0.12,
          pointerEvents: 'none',
        }}
      >
        <defs>
          <pattern id="silicon-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={accentColor} strokeWidth="0.8" />
            <circle cx="0" cy="0" r="1.5" fill={accentColor} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#silicon-grid)" />
      </svg>

      {/* ── Ambient Wafer Glow ───────────────────────────────────────────── */}
      <div
        style={{
          position: 'absolute',
          width: '900px',
          height: '600px',
          borderRadius: '50%',
          background: `radial-gradient(circle at center, ${theme.accentGlow || 'rgba(217, 119, 6, 0.22)'} 0%, transparent 75%)`,
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      {/* ── 3D Silicon Wafer Die Carrier ─────────────────────────────────── */}
      <div
        style={{
          width: '1280px',
          height: '760px',
          backgroundColor: siliconBg,
          borderRadius: '20px',
          border: `1.5px solid ${siliconBorder}`,
          boxShadow: isLight
            ? '0 30px 80px rgba(0, 0, 0, 0.18), 0 0 40px rgba(217, 119, 6, 0.12)'
            : '0 36px 95px rgba(0, 0, 0, 0.95), 0 0 45px rgba(217, 119, 6, 0.20)',
          position: 'relative',
          padding: '28px 36px',
          display: 'flex',
          flexDirection: 'column',
          transformStyle: 'preserve-3d',
          transform: `
            scale(${interpolate(dieEntrance, [0, 1], [0.86, 1])})
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateZ(${translateZ}px)
            translateY(${translateY}px)
          `,
          willChange: 'transform',
        }}
      >
        {/* Microscopic Gold Bonding Wire Micro-Pads (Top Edge) */}
        <div
          style={{
            position: 'absolute',
            top: '6px',
            left: '60px',
            right: '60px',
            display: 'flex',
            justifyContent: 'space-between',
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={`pad-top-${i}`}
              style={{
                width: '14px',
                height: '8px',
                backgroundColor: accentColor,
                opacity: 0.65,
                borderRadius: '1px',
              }}
            />
          ))}
        </div>

        {/* Microscopic Gold Bonding Wire Micro-Pads (Bottom Edge) */}
        <div
          style={{
            position: 'absolute',
            bottom: '6px',
            left: '60px',
            right: '60px',
            display: 'flex',
            justifyContent: 'space-between',
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 32 }).map((_, i) => (
            <div
              key={`pad-bot-${i}`}
              style={{
                width: '14px',
                height: '8px',
                backgroundColor: accentColor,
                opacity: 0.65,
                borderRadius: '1px',
              }}
            />
          ))}
        </div>

        {/* ── Die Header & Lithography Inscription ───────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
            paddingBottom: '14px',
            marginBottom: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '2px',
                color: accentColor,
                backgroundColor: theme.pillBg || 'rgba(217, 119, 6, 0.15)',
                border: theme.pillBorder || '1px solid rgba(217, 119, 6, 0.45)',
                padding: '4px 12px',
                borderRadius: '4px',
                textTransform: 'uppercase',
              }}
            >
              {processNode}
            </div>
            <div>
              <div
                style={{
                  fontFamily: theme.fontSans,
                  fontSize: '24px',
                  fontWeight: 900,
                  letterSpacing: '1px',
                  color: isLight ? '#0F172A' : '#FFFFFF',
                  textTransform: 'uppercase',
                }}
              >
                {chipName}
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '11px',
                  color: isLight ? '#64748B' : '#94A3B8',
                  letterSpacing: '1.2px',
                }}
              >
                {architectureName}
              </div>
            </div>
          </div>

          {/* Stepper Reticle Crosshairs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '20px',
              fontFamily: theme.fontMono,
              fontSize: '11px',
              color: isLight ? '#64748B' : '#94A3B8',
            }}
          >
            <span>RETICLE: 858-B</span>
            <span>MASK: EUV-13.5nm</span>
            <span style={{ color: accentColor, fontWeight: 700 }}>VERIFIED SILICON</span>
          </div>
        </div>

        {/* ── The Dual-Die Floorplan Core Matrix ─────────────────────────── */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            gap: '16px',
            position: 'relative',
          }}
        >
          {/* ── LEFT FLANK: HBM3e Memory Stacks (Die A) ──────────────────── */}
          <div
            style={{
              width: '130px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: '11px',
                fontWeight: 800,
                color: accentColor,
                letterSpacing: '1px',
                textAlign: 'center',
              }}
            >
              HBM3e STACK A
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={`hbm-a-${i}`}
                style={{
                  flex: 1,
                  backgroundColor: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '6px',
                  padding: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: '12px',
                    fontWeight: 800,
                    color: isLight ? '#1E293B' : '#FFFFFF',
                  }}
                >
                  24GB
                </div>
                <div
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: '9px',
                    color: isLight ? '#64748B' : '#94A3B8',
                  }}
                >
                  1024-BIT BUS
                </div>
                {/* Active Memory Bus Pulse */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: accentColor,
                    opacity: (Math.sin((currentFrame * 0.2) + i) * 0.4) + 0.6,
                  }}
                />
              </div>
            ))}
          </div>

          {/* ── DIE 01: PRIMARY COMPUTE COMPLEX ──────────────────────────── */}
          <div
            style={{
              flex: 1,
              backgroundColor: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(20, 24, 34, 0.75)',
              border: `1px solid ${isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)'}`,
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: theme.fontMono,
                fontSize: '11px',
                fontWeight: 800,
                color: isLight ? '#1E293B' : '#F1F5F9',
                borderBottom: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
                paddingBottom: '6px',
              }}
            >
              <span>DIE 01 // COMPUTE MATRIX</span>
              <span style={{ color: accentColor }}>104B TRANSISTORS</span>
            </div>

            {/* Upper: Tensor Matrix Processor Array */}
            <div
              style={{
                height: '110px',
                backgroundColor: isLight ? 'rgba(217,119,6,0.06)' : 'rgba(217, 119, 6, 0.08)',
                border: `1px dashed ${accentColor}60`,
                borderRadius: '8px',
                padding: '8px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: theme.fontMono,
                  fontSize: '10px',
                  fontWeight: 800,
                  color: accentColor,
                }}
              >
                <span>5th GEN TENSOR CORES (SYSTOLIC FP8/FP4)</span>
                <span>ACTIVE: 99.4%</span>
              </div>
              {/* Matrix of Systolic Pulse Dots */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(16, 1fr)',
                  gap: '6px',
                  margin: '4px 0',
                }}
              >
                {Array.from({ length: 32 }).map((_, i) => {
                  const nodeActive = (Math.sin((currentFrame * 0.25) + i * 0.4) * 0.5) + 0.5;
                  return (
                    <div
                      key={`tensor-node-${i}`}
                      style={{
                        height: '10px',
                        borderRadius: '2px',
                        backgroundColor: nodeActive > 0.6 ? accentSecondary : isLight ? '#CBD5E1' : '#334155',
                        boxShadow: nodeActive > 0.6 ? `0 0 6px ${accentSecondary}` : 'none',
                      }}
                    />
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '9px',
                  color: isLight ? '#64748B' : '#94A3B8',
                }}
              >
                PEAK COMPUTE: 20 PFLOPS FP4 DENSE
              </div>
            </div>

            {/* Lower: Streaming Multiprocessors (SMs) & L2 Cache */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {Array.from({ length: 12 }).map((_, i) => {
                const smPulse = (Math.sin((currentFrame * 0.15) + i * 0.8) * 0.4) + 0.6;
                return (
                  <div
                    key={`sm-block-${i}`}
                    style={{
                      backgroundColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
                      borderRadius: '6px',
                      padding: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: theme.fontMono,
                        fontSize: '9px',
                        fontWeight: 700,
                        color: isLight ? '#475569' : '#CBD5E1',
                      }}
                    >
                      SM {i + 1}
                    </div>
                    {/* Activity Level Meter */}
                    <div
                      style={{
                        width: '100%',
                        height: '3px',
                        backgroundColor: isLight ? '#E2E8F0' : '#1E293B',
                        borderRadius: '2px',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${smPulse * 100}%`,
                          height: '100%',
                          backgroundColor: accentColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── CENTER: ULTRA-FUSION DIE-TO-DIE INTERCONNECT SPINE ────────── */}
          <div
            style={{
              width: '90px',
              backgroundColor: isLight ? 'rgba(217,119,6,0.08)' : 'rgba(217, 119, 6, 0.12)',
              border: `1.5px solid ${accentColor}`,
              borderRadius: '8px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: `0 0 20px ${accentColor}30`,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '12px',
                fontFamily: theme.fontMono,
                fontSize: '9px',
                fontWeight: 900,
                color: accentColor,
                letterSpacing: '1px',
                writingMode: 'vertical-rl',
                textTransform: 'uppercase',
              }}
            >
              NVLINK 10 TB/s
            </div>

            {/* Animated High-Speed Electrical Traces */}
            <svg
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
              }}
            >
              {/* Channel 1 Pulse */}
              <line
                x1="25"
                y1="0"
                x2="25"
                y2="100%"
                stroke={accentColor}
                strokeWidth="2"
                strokeDasharray="16 12"
                strokeDashoffset={-pulseOffset1}
              />
              {/* Channel 2 Pulse */}
              <line
                x1="45"
                y1="0"
                x2="45"
                y2="100%"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeDasharray="20 16"
                strokeDashoffset={-pulseOffset2}
              />
              {/* Channel 3 Pulse */}
              <line
                x1="65"
                y1="0"
                x2="65"
                y2="100%"
                stroke={accentSecondary}
                strokeWidth="2"
                strokeDasharray="14 10"
                strokeDashoffset={-pulseOffset1 * 1.2}
              />
            </svg>

            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                fontFamily: theme.fontMono,
                fontSize: '9px',
                fontWeight: 900,
                color: accentColor,
                letterSpacing: '1px',
                writingMode: 'vertical-rl',
                textTransform: 'uppercase',
              }}
            >
              LOW LATENCY
            </div>
          </div>

          {/* ── DIE 02: SECONDARY COMPUTE COMPLEX ─────────────────────────── */}
          <div
            style={{
              flex: 1,
              backgroundColor: isLight ? 'rgba(0,0,0,0.02)' : 'rgba(20, 24, 34, 0.75)',
              border: `1px solid ${isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.12)'}`,
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              position: 'relative',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: theme.fontMono,
                fontSize: '11px',
                fontWeight: 800,
                color: isLight ? '#1E293B' : '#F1F5F9',
                borderBottom: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
                paddingBottom: '6px',
              }}
            >
              <span>DIE 02 // COMPUTE MATRIX</span>
              <span style={{ color: accentColor }}>104B TRANSISTORS</span>
            </div>

            {/* Upper: Tensor Matrix Processor Array */}
            <div
              style={{
                height: '110px',
                backgroundColor: isLight ? 'rgba(217,119,6,0.06)' : 'rgba(217, 119, 6, 0.08)',
                border: `1px dashed ${accentColor}60`,
                borderRadius: '8px',
                padding: '8px 12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontFamily: theme.fontMono,
                  fontSize: '10px',
                  fontWeight: 800,
                  color: accentColor,
                }}
              >
                <span>5th GEN TENSOR CORES (SYSTOLIC FP8/FP4)</span>
                <span>ACTIVE: 99.1%</span>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(16, 1fr)',
                  gap: '6px',
                  margin: '4px 0',
                }}
              >
                {Array.from({ length: 32 }).map((_, i) => {
                  const nodeActive = (Math.sin((currentFrame * 0.25) + (i + 16) * 0.4) * 0.5) + 0.5;
                  return (
                    <div
                      key={`tensor-node2-${i}`}
                      style={{
                        height: '10px',
                        borderRadius: '2px',
                        backgroundColor: nodeActive > 0.6 ? accentSecondary : isLight ? '#CBD5E1' : '#334155',
                        boxShadow: nodeActive > 0.6 ? `0 0 6px ${accentSecondary}` : 'none',
                      }}
                    />
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: theme.fontMono,
                  fontSize: '9px',
                  color: isLight ? '#64748B' : '#94A3B8',
                }}
              >
                TOTAL ARCHITECTURE: 208B TRANSISTORS
              </div>
            </div>

            {/* Lower: Streaming Multiprocessors (SMs) */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {Array.from({ length: 12 }).map((_, i) => {
                const smPulse = (Math.sin((currentFrame * 0.15) + (i + 12) * 0.8) * 0.4) + 0.6;
                return (
                  <div
                    key={`sm-block2-${i}`}
                    style={{
                      backgroundColor: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
                      borderRadius: '6px',
                      padding: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: theme.fontMono,
                        fontSize: '9px',
                        fontWeight: 700,
                        color: isLight ? '#475569' : '#CBD5E1',
                      }}
                    >
                      SM {i + 13}
                    </div>
                    <div
                      style={{
                        width: '100%',
                        height: '3px',
                        backgroundColor: isLight ? '#E2E8F0' : '#1E293B',
                        borderRadius: '2px',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${smPulse * 100}%`,
                          height: '100%',
                          backgroundColor: accentColor,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT FLANK: HBM3e Memory Stacks (Die B) ─────────────────── */}
          <div
            style={{
              width: '130px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div
              style={{
                fontFamily: theme.fontMono,
                fontSize: '11px',
                fontWeight: 800,
                color: accentColor,
                letterSpacing: '1px',
                textAlign: 'center',
              }}
            >
              HBM3e STACK B
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={`hbm-b-${i}`}
                style={{
                  flex: 1,
                  backgroundColor: isLight ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)'}`,
                  borderRadius: '6px',
                  padding: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: '12px',
                    fontWeight: 800,
                    color: isLight ? '#1E293B' : '#FFFFFF',
                  }}
                >
                  24GB
                </div>
                <div
                  style={{
                    fontFamily: theme.fontMono,
                    fontSize: '9px',
                    color: isLight ? '#64748B' : '#94A3B8',
                  }}
                >
                  1024-BIT BUS
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: accentColor,
                    opacity: (Math.sin((currentFrame * 0.2) + i + 4) * 0.4) + 0.6,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── Bottom Silicon Telemetry Bar ──────────────────────────────── */}
        <div
          style={{
            marginTop: '16px',
            paddingTop: '12px',
            borderTop: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: theme.fontMono,
            fontSize: '12px',
            color: isLight ? '#475569' : '#CBD5E1',
            opacity: hudSpring,
            transform: `translateY(${interpolate(hudSpring, [0, 1], [15, 0])}px)`,
          }}
        >
          <div style={{ display: 'flex', gap: '24px' }}>
            <span><strong>TRANSISTORS:</strong> {transistorCount}</span>
            <span><strong>DIE AREA:</strong> {dieSize}</span>
            <span><strong>CORES:</strong> {totalCores}</span>
          </div>
          <div style={{ display: 'flex', gap: '20px', color: accentColor, fontWeight: 700 }}>
            <span>INTERCONNECT: {interconnectSpeed}</span>
            <span>BANDWIDTH: {memoryBandwidth}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
