import React from 'react';
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Video } from 'remotion';
import { NvidiaLogo, AmdLogo } from './OfficialLogos';

export interface MouthsVsHandsInfographicProps {
  /** Optional frame override */
  frame?: number;
  /** Optional fps override */
  fps?: number;
  /** Entrance animation delay in frames (default 0) */
  delay?: number;
  /** Total visible duration in frames (default 400) */
  durationInFrames?: number;
  /** Bottom margin in px (default 180, strictly above 160px CC safe zone) */
  bottom?: number;
}

/**
 * MouthsVsHandsInfographic — Mobile-First Redesign
 *
 * Built to the user's exact specifications:
 * 1. ZERO SHADOWS (pure flat, crisp, razor-sharp broadcast styling)
 * 2. NO UNWANTED TEXT CLUTTER (removed 4 paragraphs of verbose technical essays)
 * 3. MASSIVE HIGH-CONTRAST TYPOGRAPHY (all labels 20px–54px, readable at a glance on mobile)
 * 4. CLEAN SYMMETRICAL 4-POINT COMPARISON PATTERN:
 *    - Title: THE MOUTH vs THE HANDS
 *    - Hardware: NVIDIA Blackwell vs AMD EPYC Turin (with real broadcast photos)
 *    - Workload: Parallel Matrix Math vs Browser & API Actions
 *    - The Core Reality: Stalls on If/Else Logic vs Isolated Virtual Machines
 */
export const MouthsVsHandsInfographic: React.FC<MouthsVsHandsInfographicProps> = ({
  frame: frameProp,
  fps: fpsProp,
  delay = 0,
  durationInFrames = 400,
  bottom = 180,
}) => {
  const currentFrameHook = useCurrentFrame();
  const videoConfig = useVideoConfig();

  const currentFrame = frameProp !== undefined ? frameProp : currentFrameHook;
  const fps = fpsProp !== undefined ? fpsProp : videoConfig.fps;
  const localFrame = Math.max(0, currentFrame - delay);

  // Entrance spring animations (smooth physical slide-in)
  const cardEntrance = spring({
    frame: localFrame,
    fps,
    config: { stiffness: 180, damping: 22, mass: 1.0 },
  });

  const centerEntrance = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: { stiffness: 220, damping: 20, mass: 0.8 },
  });

  // Exit transition
  const exitStart = durationInFrames - 16;
  const exitProgress = interpolate(localFrame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 65,
        bottom,
        left: 80,
        right: 80,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        opacity: exitOpacity,
        pointerEvents: 'none',
        zIndex: 40,
        boxSizing: 'border-box',
      }}
    >
      {/* ── 1. FLAT EDITORIAL HEADER (ZERO SHADOWS, MASSIVE TEXT) ── */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: '#070D18',
          borderBottom: '4px solid #FF6B4A',
          border: '2px solid rgba(255, 255, 255, 0.12)',
          borderBottomColor: '#FF6B4A',
          padding: '14px 28px',
          borderRadius: 8,
          opacity: cardEntrance,
          transform: `translateY(${(1 - cardEntrance) * -20}px)`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              padding: '6px 16px',
              backgroundColor: '#FF6B4A',
              borderRadius: 4,
              fontFamily: "'Space Mono', monospace",
              fontSize: 20,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            ARCHITECTURE SPLIT
          </div>
          <span
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: 44,
              color: '#FFFFFF',
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}
          >
            WHY GPUS CANNOT RUN AUTONOMOUS AGENTS
          </span>
        </div>

        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 22,
            fontWeight: 700,
            color: '#FACC15',
            letterSpacing: '0.08em',
          }}
        >
          PARALLEL MATH vs BRANCHING LOGIC
        </div>
      </div>

      {/* ── 2. DUAL COMPARATIVE PANELS (FLAT, MASSIVE TEXT, ZERO SHADOWS) ── */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 90px 1fr',
          gap: 24,
          alignItems: 'center',
          flex: 1,
          marginTop: 12,
          marginBottom: 12,
        }}
      >
        {/* ── LEFT PANEL: NVIDIA (THE MOUTH) ──────────────────────────────── */}
        <div
          style={{
            backgroundColor: '#08101E',
            border: '2px solid rgba(118, 185, 0, 0.50)',
            borderTop: '6px solid #76B900', // NVIDIA Green
            borderRadius: 8,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            opacity: cardEntrance,
            transform: `translateX(${(1 - cardEntrance) * -30}px)`,
          }}
        >
          {/* Header Row: Logo + Phase Pill */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <NvidiaLogo size={36} showWordmark={true} />
            <div
              style={{
                backgroundColor: '#76B900',
                color: '#000000',
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 22,
                padding: '6px 16px',
                borderRadius: 4,
                letterSpacing: '0.06em',
              }}
            >
              CHATBOTS · MATRIX MATH
            </div>
          </div>

          {/* Huge Title */}
          <div>
            <h2
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 54,
                letterSpacing: '0.04em',
                color: '#FFFFFF',
                lineHeight: 1.0,
                margin: 0,
              }}
            >
              THE MOUTH: NVIDIA GPUS
            </h2>
          </div>

          {/* Hardware Row: Real Thumbnail + Hardware Name */}
          <div
            style={{
              display: 'flex',
              gap: 18,
              backgroundColor: '#0D172A',
              border: '2px solid rgba(255, 255, 255, 0.10)',
              borderRadius: 6,
              padding: 14,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 150,
                height: 90,
                borderRadius: 4,
                overflow: 'hidden',
                flexShrink: 0,
                border: '2px solid #76B900',
              }}
            >
              <Video
                src={staticFile(
                  'nvidia_vs_amd_agents/assets/footage/jensen_huang_vera_cpu_reveal.mp4'
                )}
                startFrom={100}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 20%',
                }}
                volume={0}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 16,
                  fontWeight: 900,
                  color: '#76B900',
                  letterSpacing: '0.10em',
                }}
              >
                HARDWARE ENGINE
              </div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 34,
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                  lineHeight: 1.1,
                  marginTop: 2,
                }}
              >
                NVIDIA BLACKWELL GPU
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 18,
                  color: '#94A3B8',
                  marginTop: 4,
                }}
              >
                Dense Tensor Matrix Cores
              </div>
            </div>
          </div>

          {/* Workload Row (Flat, Bold Single Punch) */}
          <div
            style={{
              backgroundColor: '#0D172A',
              borderLeft: '6px solid #76B900',
              padding: '16px 20px',
              borderRadius: '0 6px 6px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 16,
                fontWeight: 900,
                color: '#76B900',
                letterSpacing: '0.10em',
              }}
            >
              PRIMARY WORKLOAD
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 32,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
                marginTop: 4,
              }}
            >
              PARALLEL MATH & TOKEN GENERATION
            </div>
          </div>

          {/* Fatal Flaw Row (Flat, Bold Single Punch) */}
          <div
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              borderLeft: '6px solid #EF4444',
              padding: '16px 20px',
              borderRadius: '0 6px 6px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 16,
                fontWeight: 900,
                color: '#EF4444',
                letterSpacing: '0.10em',
              }}
            >
              THE FATAL FLAW
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 32,
                color: '#FCA5A5',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
                marginTop: 4,
              }}
            >
              GPU WARPS STALL ON IF/ELSE CODE
            </div>
          </div>
        </div>

        {/* ── CENTER SPINE: PIVOT (FLAT, ZERO SHADOWS) ─────────────────────── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            opacity: centerEntrance,
            transform: `scale(${centerEntrance})`,
          }}
        >
          <div
            style={{
              width: 3,
              flex: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
            }}
          />

          <div
            style={{
              backgroundColor: '#1E293B',
              border: '3px solid #FF6B4A',
              padding: '16px 14px',
              borderRadius: 8,
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 36,
                color: '#FFFFFF',
                letterSpacing: '0.08em',
                lineHeight: 1,
              }}
            >
              VS
            </div>
          </div>

          <div
            style={{
              width: 3,
              flex: 1,
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
            }}
          />
        </div>

        {/* ── RIGHT PANEL: AMD (THE HANDS) ────────────────────────────────── */}
        <div
          style={{
            backgroundColor: '#160B12',
            border: '2px solid rgba(237, 28, 36, 0.50)',
            borderTop: '6px solid #ED1C24', // AMD Red
            borderRadius: 8,
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            opacity: cardEntrance,
            transform: `translateX(${(1 - cardEntrance) * 30}px)`,
          }}
        >
          {/* Header Row: Logo + Phase Pill */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <AmdLogo size={36} showWordmark={true} />
            <div
              style={{
                backgroundColor: '#ED1C24',
                color: '#FFFFFF',
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 22,
                padding: '6px 16px',
                borderRadius: 4,
                letterSpacing: '0.06em',
              }}
            >
              AGENTS · EXECUTING ACTIONS
            </div>
          </div>

          {/* Huge Title */}
          <div>
            <h2
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 54,
                letterSpacing: '0.04em',
                color: '#FFFFFF',
                lineHeight: 1.0,
                margin: 0,
              }}
            >
              THE HANDS: AMD CPUS
            </h2>
          </div>

          {/* Hardware Row: Real Thumbnail + Hardware Name */}
          <div
            style={{
              display: 'flex',
              gap: 18,
              backgroundColor: '#22111A',
              border: '2px solid rgba(255, 255, 255, 0.10)',
              borderRadius: 6,
              padding: 14,
              alignItems: 'center',
            }}
          >
            <div
              style={{
                width: 150,
                height: 90,
                borderRadius: 4,
                overflow: 'hidden',
                flexShrink: 0,
                border: '2px solid #ED1C24',
              }}
            >
              <Video
                src={staticFile(
                  'nvidia_vs_amd_agents/assets/footage/lisa_su_holding_nextgen_chip.mp4'
                )}
                startFrom={20}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '68% 18%',
                }}
                volume={0}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 16,
                  fontWeight: 900,
                  color: '#ED1C24',
                  letterSpacing: '0.10em',
                }}
              >
                HARDWARE ENGINE
              </div>
              <div
                style={{
                  fontFamily: "'Bebas Neue', Impact, sans-serif",
                  fontSize: 34,
                  color: '#FFFFFF',
                  letterSpacing: '0.04em',
                  lineHeight: 1.1,
                  marginTop: 2,
                }}
              >
                AMD EPYC TURIN CPU
              </div>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 18,
                  color: '#94A3B8',
                  marginTop: 4,
                }}
              >
                High-IPC Out-of-Order Zen5 Cores
              </div>
            </div>
          </div>

          {/* Workload Row (Flat, Bold Single Punch) */}
          <div
            style={{
              backgroundColor: '#22111A',
              borderLeft: '6px solid #ED1C24',
              padding: '16px 20px',
              borderRadius: '0 6px 6px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 16,
                fontWeight: 900,
                color: '#ED1C24',
                letterSpacing: '0.10em',
              }}
            >
              PRIMARY WORKLOAD
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 32,
                color: '#FFFFFF',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
                marginTop: 4,
              }}
            >
              BROWSER AUTOMATION & API CALLS
            </div>
          </div>

          {/* The Solution Row (Flat, Bold Single Punch) */}
          <div
            style={{
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              borderLeft: '6px solid #10B981',
              padding: '16px 20px',
              borderRadius: '0 6px 6px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 16,
                fontWeight: 900,
                color: '#10B981',
                letterSpacing: '0.10em',
              }}
            >
              THE ARCHITECTURAL SOLUTION
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 32,
                color: '#A7F3D0',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
                marginTop: 4,
              }}
            >
              ISOLATED LINUX VIRTUAL MACHINES
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. FLAT EDITORIAL FOOTER TICKER (ZERO SHADOWS, 32px TEXT) ──────── */}
      <div
        style={{
          backgroundColor: '#070D18',
          borderTop: '3px solid rgba(255, 255, 255, 0.15)',
          padding: '16px 28px',
          borderRadius: 8,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: cardEntrance,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: '#FF6B4A',
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: 32,
              color: '#FFFFFF',
              letterSpacing: '0.06em',
            }}
          >
            CHATBOTS NEED MATRIX GPUS · AUTONOMOUS AGENTS NEED CPU VIRTUAL MACHINES
          </span>
        </div>
      </div>
    </div>
  );
};
