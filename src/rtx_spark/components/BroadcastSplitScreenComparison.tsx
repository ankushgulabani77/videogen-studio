import React from 'react';
import {
  Easing,
  interpolate,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { AppleLogo, NvidiaLogo } from './BrandLogos';

export type SplitScreenMode = 'cinebench' | 'cyberpunk' | 'local_ai' | 'custom';

export interface SplitMetricData {
  categoryTitle: string;
  categoryTag: string;
  leftScore: string;
  leftScoreUnit: string;
  leftAdvantageTag?: string;
  leftSubnote: string;
  leftIsWinner?: boolean;
  rightScore: string;
  rightScoreUnit: string;
  rightAdvantageTag?: string;
  rightSubnote: string;
  rightIsWinner?: boolean;
  verdictBanner?: string;
}

const PRESET_DATA: Record<Exclude<SplitScreenMode, 'custom'>, SplitMetricData> = {
  cinebench: {
    categoryTitle: 'CINEBENCH R24 CPU MULTI-CORE',
    categoryTag: 'MAXON REDSHIFT MULTI-THREAD BENCHMARK',
    leftScore: '2,610',
    leftScoreUnit: 'PTS',
    leftAdvantageTag: '45W SUSTAINED',
    leftSubnote: '12-Core ARM N1X · 4.1 GHz Peak',
    leftIsWinner: false,
    rightScore: '3,240',
    rightScoreUnit: 'PTS',
    rightAdvantageTag: '+24% FASTER',
    rightSubnote: '16-Core CPU · Full M4 Max Silicon',
    rightIsWinner: true,
    verdictBanner: 'APPLE CPU ADVANTAGE · 24% HIGHER MULTI-CORE',
  },
  cyberpunk: {
    categoryTitle: 'CYBERPUNK 2077 1600P ULTRA',
    categoryTag: 'RAY TRACING ULTRA · NATIVE 1600P',
    leftScore: '91.4',
    leftScoreUnit: 'FPS',
    leftAdvantageTag: '+68% FASTER',
    leftSubnote: 'Blackwell RT Cores + DLSS 3.7',
    leftIsWinner: true,
    rightScore: '54.2',
    rightScoreUnit: 'FPS',
    rightAdvantageTag: 'METAL 3',
    rightSubnote: 'Rosetta 2 JIT · Thermal Throttling',
    rightIsWinner: false,
    verdictBanner: 'NVIDIA GPU ADVANTAGE · 68% FASTER WITH HARDWARE RT',
  },
  local_ai: {
    categoryTitle: 'LOCAL 70B AI INFERENCE',
    categoryTag: 'DEEPSEEK-R1-70B Q4 · LOCAL WORKLOAD',
    leftScore: '38.4',
    leftScoreUnit: 'TOK/S',
    leftAdvantageTag: 'NATIVE CUDA',
    leftSubnote: '128GB Unified Interposer · Zero Swap',
    leftIsWinner: true,
    rightScore: 'OOM',
    rightScoreUnit: 'METAL',
    rightAdvantageTag: 'OUT OF MEMORY',
    rightSubnote: '36GB/48GB Base Tier Swap Stall',
    rightIsWinner: false,
    verdictBanner: 'NVIDIA AI ADVANTAGE · 128GB BASE RUNS 70B LOCALLY',
  },
};

const DEFAULT_VIDEOS: Record<Exclude<SplitScreenMode, 'custom'>, { left: string; right: string }> = {
  cinebench: {
    left: 'rtx_spark/assets/footage/bench_cinebench_mid_threads_02.mp4',
    right: 'rtx_spark/assets/footage/fresh_laptop_macbook_unibody_macro_06.mp4',
  },
  cyberpunk: {
    left: 'rtx_spark/assets/footage/fresh_bench_cyberpunk_rtx_02.mp4',
    right: 'rtx_spark/assets/footage/laptop_02_macbook_space_black_unibody.mp4',
  },
  local_ai: {
    left: 'rtx_spark/assets/footage/workflow_01_vscode_deepseek_r1_local.mp4',
    right: 'rtx_spark/assets/footage/screen_12_apple_ram_tax_cart.mp4',
  },
};

export interface BroadcastSplitScreenComparisonProps {
  mode?: SplitScreenMode;
  customData?: SplitMetricData;
  leftVideoSrc?: string;
  rightVideoSrc?: string;
  leftLabel?: string;
  rightLabel?: string;
  durationInFrames?: number;
  showVideos?: boolean;
  style?: React.CSSProperties;
}

/**
 * BroadcastSplitScreenComparison
 * Broadcast-quality side-by-side comparison component for tech documentaries.
 * 
 * Design Standards:
 * - Left pane (50% width): Live video of NVIDIA RTX Spark / Surface Laptop Ultra / MSI Prestige running workloads
 * - Right pane (50% width): Live video of Apple MacBook Pro 16 M4 Max
 * - Subtle top badges with authentic vector logos
 * - Center hairline divider (1px/2px crisp line with centered VS badge)
 * - Bottom docked comparison telemetry pill:
 *   * Docked at bottom: 180px (clearing CC zone)
 *   * Width: 1080px, Height: <= 160px (< 15% screen area)
 *   * Backing: rgba(10, 15, 25, 0.85) with 1px border rgba(255, 255, 255, 0.15)
 *   * ZERO CSS backdrop blur shaders (prevents compositor stutter)
 *   * Staggered spring animations, bold mobile-first numbers (40px)
 */
export const BroadcastSplitScreenComparison: React.FC<BroadcastSplitScreenComparisonProps> = ({
  mode = 'cinebench',
  customData,
  leftVideoSrc,
  rightVideoSrc,
  leftLabel = 'NVIDIA RTX SPARK · SURFACE ULTRA',
  rightLabel = 'APPLE MACBOOK PRO 16 · M4 MAX',
  durationInFrames = 125,
  showVideos = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const data: SplitMetricData =
    mode === 'custom'
      ? customData ?? PRESET_DATA.cinebench
      : PRESET_DATA[mode];

  const defaultClips = mode !== 'custom' ? DEFAULT_VIDEOS[mode] : DEFAULT_VIDEOS.cinebench;
  const rawLeftVideo = leftVideoSrc ?? defaultClips.left;
  const rawRightVideo = rightVideoSrc ?? defaultClips.right;

  const resolveVideoSrc = (src: string) => {
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('/')) {
      return src;
    }
    return staticFile(src);
  };

  // 1. Master Entrance Spring for telemetry pill
  const masterEntrance = spring({
    frame,
    fps,
    config: { stiffness: 210, damping: 20 },
  });

  // 2. Badges and divider spring
  const headerEntrance = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { stiffness: 200, damping: 20 },
  });

  // 3. Staggered row reveals
  const rowLeftSpring = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { stiffness: 220, damping: 22 },
  });

  const rowRightSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { stiffness: 220, damping: 22 },
  });

  // 4. Graceful Exit in final 14 frames
  const exitStart = Math.max(0, durationInFrames - 14);
  const exitProgress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.quad),
  });

  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitTranslateY = interpolate(exitProgress, [0, 1], [0, 20]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      {/* =========================================================================
          LIVE VIDEO SPLIT PANES (50% / 50%)
         ========================================================================= */}
      {showVideos && (
        <>
          {/* Left Pane (0% to 50%): RTX Spark / Surface Ultra / Workload */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: '50%',
              height: '100%',
              overflow: 'hidden',
            }}
          >
            {rawLeftVideo && (
              <OffthreadVideo
                src={resolveVideoSrc(rawLeftVideo)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            )}
            {/* Subtle top/bottom gradient scrim for text contrast */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(2, 6, 23, 0.50) 0%, rgba(2, 6, 23, 0) 24%, rgba(2, 6, 23, 0) 65%, rgba(2, 6, 23, 0.60) 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Right Pane (50% to 100%): Apple MacBook Pro 16 */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              width: '50%',
              height: '100%',
              overflow: 'hidden',
            }}
          >
            {rawRightVideo && (
              <OffthreadVideo
                src={resolveVideoSrc(rawRightVideo)}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            )}
            {/* Subtle top/bottom gradient scrim for text contrast */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(2, 6, 23, 0.50) 0%, rgba(2, 6, 23, 0) 24%, rgba(2, 6, 23, 0) 65%, rgba(2, 6, 23, 0.60) 100%)',
                pointerEvents: 'none',
              }}
            />
          </div>
        </>
      )}

      {/* =========================================================================
          CENTER HAIRLINE DIVIDER & CENTER VS BADGE
         ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: 2,
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          zIndex: 60,
          opacity: headerEntrance * exitOpacity,
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '38%',
          transform: `translate(-50%, -50%) scale(${headerEntrance})`,
          width: 46,
          height: 46,
          borderRadius: 23,
          backgroundColor: 'rgba(10, 15, 25, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 65,
          opacity: headerEntrance * exitOpacity,
        }}
      >
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 14,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '0.06em',
          }}
        >
          VS
        </span>
      </div>

      {/* =========================================================================
          TOP BADGES (LEFT & RIGHT)
         ========================================================================= */}
      {/* Left Pane Badge */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 48,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(10, 15, 25, 0.88)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 8,
          padding: '8px 18px',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          opacity: headerEntrance * exitOpacity,
          transform: `translateY(${(1 - headerEntrance) * -14}px)`,
          zIndex: 65,
        }}
      >
        <NvidiaLogo size={22} />
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          {leftLabel}
        </span>
      </div>

      {/* Right Pane Badge */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          right: 48,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(10, 15, 25, 0.88)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: 8,
          padding: '8px 18px',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
          opacity: headerEntrance * exitOpacity,
          transform: `translateY(${(1 - headerEntrance) * -14}px)`,
          zIndex: 65,
        }}
      >
        <AppleLogo size={18} color="#FFFFFF" />
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontSize: 15,
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          {rightLabel}
        </span>
      </div>

      {/* =========================================================================
          BOTTOM DOCKED COMPARISON TELEMETRY PILL (CLEARING 160PX CC ZONE)
         ========================================================================= */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          opacity: masterEntrance * exitOpacity,
          transform: `translateY(${(1 - masterEntrance) * 26 + exitTranslateY}px)`,
          zIndex: 70,
        }}
      >
        <div
          style={{
            width: 1080,
            backgroundColor: 'rgba(10, 15, 25, 0.85)',
            borderRadius: 14,
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow:
              '0 24px 60px rgba(0, 0, 0, 0.85), 0 1px 1px rgba(255, 255, 255, 0.08) inset',
            padding: '14px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          {/* Header Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              paddingBottom: 6,
            }}
          >
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 13,
                fontWeight: 900,
                letterSpacing: '0.12em',
                color: 'rgba(255, 255, 255, 0.65)',
                textTransform: 'uppercase',
              }}
            >
              {data.categoryTitle}
            </span>

            <span
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 800,
                color: '#38BDF8',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {data.categoryTag}
            </span>
          </div>

          {/* 3-Zone Metrics Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 50px 1fr',
              alignItems: 'center',
              gap: 12,
            }}
          >
            {/* Left Zone: RTX Spark / Surface Ultra */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                opacity: rowLeftSpring,
                transform: `translateX(${(1 - rowLeftSpring) * -12}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: 40,
                      fontWeight: 900,
                      color: data.leftIsWinner ? '#76B900' : '#FFFFFF',
                      letterSpacing: '-0.02em',
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                    }}
                  >
                    {data.leftScore}
                  </span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 14,
                      fontWeight: 800,
                      color: data.leftIsWinner
                        ? '#A3E635'
                        : 'rgba(255, 255, 255, 0.6)',
                    }}
                  >
                    {data.leftScoreUnit}
                  </span>
                </div>

                {data.leftAdvantageTag && (
                  <span
                    style={{
                      backgroundColor: data.leftIsWinner
                        ? 'rgba(16, 185, 129, 0.16)'
                        : 'rgba(255, 255, 255, 0.08)',
                      border: `1px solid ${
                        data.leftIsWinner
                          ? 'rgba(16, 185, 129, 0.4)'
                          : 'rgba(255, 255, 255, 0.15)'
                      }`,
                      color: data.leftIsWinner ? '#34D399' : 'rgba(255, 255, 255, 0.75)',
                      fontFamily: 'monospace',
                      fontSize: 12,
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: 4,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {data.leftAdvantageTag}
                  </span>
                )}
              </div>

              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.55)',
                }}
              >
                {data.leftSubnote}
              </span>
            </div>

            {/* Center Hairline Divider */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div
                style={{
                  width: 1,
                  height: 42,
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                }}
              />
            </div>

            {/* Right Zone: Apple MacBook Pro 16 */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                opacity: rowRightSpring,
                transform: `translateX(${(1 - rowRightSpring) * 12}px)`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <span
                    style={{
                      fontFamily: 'system-ui, -apple-system, sans-serif',
                      fontSize: 40,
                      fontWeight: 900,
                      color: data.rightIsWinner
                        ? '#34D399'
                        : data.rightScore === 'OOM'
                        ? '#F87171'
                        : '#FFFFFF',
                      letterSpacing: '-0.02em',
                      textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
                    }}
                  >
                    {data.rightScore}
                  </span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 14,
                      fontWeight: 800,
                      color: data.rightIsWinner
                        ? '#34D399'
                        : data.rightScore === 'OOM'
                        ? '#F87171'
                        : 'rgba(255, 255, 255, 0.6)',
                    }}
                  >
                    {data.rightScoreUnit}
                  </span>
                </div>

                {data.rightAdvantageTag && (
                  <span
                    style={{
                      backgroundColor: data.rightIsWinner
                        ? 'rgba(16, 185, 129, 0.16)'
                        : data.rightAdvantageTag.includes('OOM') ||
                          data.rightAdvantageTag.includes('MEMORY')
                        ? 'rgba(239, 68, 68, 0.16)'
                        : 'rgba(255, 255, 255, 0.08)',
                      border: `1px solid ${
                        data.rightIsWinner
                          ? 'rgba(16, 185, 129, 0.4)'
                          : data.rightAdvantageTag.includes('OOM') ||
                            data.rightAdvantageTag.includes('MEMORY')
                          ? 'rgba(239, 68, 68, 0.4)'
                          : 'rgba(255, 255, 255, 0.15)'
                      }`,
                      color: data.rightIsWinner
                        ? '#34D399'
                        : data.rightAdvantageTag.includes('OOM') ||
                          data.rightAdvantageTag.includes('MEMORY')
                        ? '#F87171'
                        : 'rgba(255, 255, 255, 0.75)',
                      fontFamily: 'monospace',
                      fontSize: 12,
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: 4,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {data.rightAdvantageTag}
                  </span>
                )}
              </div>

              <span
                style={{
                  fontFamily: 'monospace',
                  fontSize: 13,
                  fontWeight: 700,
                  color: 'rgba(255, 255, 255, 0.55)',
                }}
              >
                {data.rightSubnote}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
