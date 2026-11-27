import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  AnthropicLogo,
  MetaInfinityLogo,
  OpenAILogo,
} from './BrandLogos';

export interface BenchmarkMatrixRow {
  benchmark: string;
  categoryTag: string;
  museValue: string;
  museBarPct: number;
  claudeValue: string;
  claudeBarPct: number;
  openaiValue: string;
  openaiBarPct: number;
  winner: 'muse' | 'claude' | 'openai';
}

export interface FrontierAgentBenchmarkMatrixProps {
  rows?: BenchmarkMatrixRow[];
  durationInFrames?: number;
  totalDuration?: number;
  frame?: number;
}

const DEFAULT_BENCHMARK_ROWS: BenchmarkMatrixRow[] = [
  {
    benchmark: 'SWE-MARATHON',
    categoryTag: 'MULTI-HOUR SWE',
    museValue: '57.5%',
    museBarPct: 92,
    claudeValue: '46.3%',
    claudeBarPct: 74,
    openaiValue: '42.5%',
    openaiBarPct: 68,
    winner: 'muse',
  },
  {
    benchmark: 'DEEPSWE 1.1',
    categoryTag: 'AGENTIC CODING',
    museValue: '79.0%',
    museBarPct: 96,
    claudeValue: '74.2%',
    claudeBarPct: 86,
    openaiValue: '74.1%',
    openaiBarPct: 86,
    winner: 'muse',
  },
  {
    benchmark: 'FOCUSBENCH',
    categoryTag: 'PERSEVERANCE',
    museValue: '54.2%',
    museBarPct: 90,
    claudeValue: '45.8%',
    claudeBarPct: 76,
    openaiValue: '47.7%',
    openaiBarPct: 79,
    winner: 'muse',
  },
  {
    benchmark: 'PSI COMPOSITE',
    categoryTag: 'PERSONAL AGENT',
    museValue: '59.1',
    museBarPct: 93,
    claudeValue: '55.2',
    claudeBarPct: 84,
    openaiValue: '54.5',
    openaiBarPct: 82,
    winner: 'muse',
  },
  {
    benchmark: 'HARVEY LEGAL',
    categoryTag: 'ZERO-HALLUCINATION',
    museValue: '13.1',
    museBarPct: 95,
    claudeValue: '4.2',
    claudeBarPct: 32,
    openaiValue: '8.6',
    openaiBarPct: 64,
    winner: 'muse',
  },
  {
    benchmark: 'AA INDEX v4.3',
    categoryTag: 'STATIC COMPOSITE',
    museValue: '56',
    museBarPct: 91,
    claudeValue: '58',
    claudeBarPct: 96,
    openaiValue: '53',
    openaiBarPct: 84,
    winner: 'claude',
  },
];

/**
 * FrontierAgentBenchmarkMatrix — Bespoke Act 5 Head-to-Head Comparison Matrix
 * - Authentic vector logos at the top of each column:
 *   Meta ∞ Muse Wonder Full | Anthropic Claude Opus 5.5 | OpenAI GPT-6 Astra
 * - Animated horizontal progress bars + bold 34px+ numbers for instant mobile legibility
 * - Lifespan: strictly 125 frames (4.17s @ 30fps), staggered row springs, animated exit in final 14 frames
 */
export const FrontierAgentBenchmarkMatrix: React.FC<FrontierAgentBenchmarkMatrixProps> = ({
  rows = DEFAULT_BENCHMARK_ROWS,
  durationInFrames,
  totalDuration,
  frame: propFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = propFrame !== undefined ? propFrame : currentFrame;
  const duration = durationInFrames ?? totalDuration ?? 125;
  const { fps } = useVideoConfig();

  // Header spring entrance
  const headerSpring = spring({
    frame,
    fps,
    config: { stiffness: 210, damping: 18 },
  });
  const headerY = interpolate(headerSpring, [0, 1], [18, 0]);
  const headerOpacity = interpolate(frame, [0, 7], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Final 14 frames exit animation
  const exitStart = Math.max(0, duration - 14);
  const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = 1 - exitProgress;
  const exitY = interpolate(exitProgress, [0, 1], [0, -18]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.96]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 45,
        opacity: exitOpacity,
      }}
    >
      {/* Subtle Radial Vignette (Zero CSS blur bottleneck; keeps edge B-roll visible) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(6, 11, 24, 0.72) 0%, rgba(6, 11, 24, 0.92) 88%)',
        }}
      />

      {/* Transparent Horizontal Matrix Container */}
      <div
        style={{
          position: 'relative',
          width: 1460,
          padding: '26px 40px',
          borderRadius: 26,
          background:
            'linear-gradient(180deg, rgba(10, 16, 32, 0.88) 0%, rgba(7, 12, 24, 0.90) 100%)',
          border: '1.5px solid rgba(56, 189, 248, 0.38)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.80)',
          transform: `translateY(${exitY}px) scale(${exitScale})`,
        }}
      >
        {/* MATRIX COLUMN HEADERS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '340px 1fr 1fr 1fr',
            alignItems: 'center',
            paddingBottom: 20,
            borderBottom: '1.5px solid rgba(255, 255, 255, 0.24)',
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          {/* Col 1: Benchmark Header */}
          <div
            style={{
              fontFamily: '"JetBrains Mono", "SF Mono", monospace',
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '0.10em',
              color: '#94A3B8',
              textTransform: 'uppercase',
            }}
          >
            FRONTIER EVAL (OCT 2026)
          </div>

          {/* Col 2: Meta Muse Wonder Full */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <MetaInfinityLogo size={38} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                fontSize: 32,
                fontWeight: 900,
                color: '#38BDF8',
                letterSpacing: '-0.015em',
                textShadow: '0 0 24px rgba(56, 189, 248, 0.45)',
              }}
            >
              Muse Wonder Full
            </span>
          </div>

          {/* Col 3: Anthropic Claude Opus 5.5 */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <AnthropicLogo size={32} color="#D97757" />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                fontSize: 30,
                fontWeight: 800,
                color: '#F1F5F9',
                letterSpacing: '-0.01em',
              }}
            >
              Claude Opus 5.5
            </span>
          </div>

          {/* Col 4: OpenAI GPT-6 Astra */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}
          >
            <OpenAILogo size={32} color="#10A37F" />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                fontSize: 30,
                fontWeight: 800,
                color: '#CBD5E1',
                letterSpacing: '-0.01em',
              }}
            >
              GPT-6 Astra
            </span>
          </div>
        </div>

        {/* STAGGERED BENCHMARK ROWS */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {rows.map((row, idx) => {
            const rowDelay = 5 + idx * 5;
            const rowFrame = Math.max(0, frame - rowDelay);
            const rowSpring = spring({
              frame: rowFrame,
              fps,
              config: { stiffness: 215, damping: 18 },
            });
            const rowOpacity = interpolate(rowFrame, [0, 6], [0, 1], {
              extrapolateRight: 'clamp',
            });
            const rowY = interpolate(rowSpring, [0, 1], [16, 0]);

            const isMuseWin = row.winner === 'muse';
            const isClaudeWin = row.winner === 'claude';

            return (
              <div
                key={row.benchmark}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '340px 1fr 1fr 1fr',
                  alignItems: 'center',
                  padding: '15px 0',
                  borderBottom:
                    idx === rows.length - 1
                      ? 'none'
                      : '1px solid rgba(255, 255, 255, 0.14)',
                  opacity: rowOpacity,
                  transform: `translateY(${rowY}px)`,
                }}
              >
                {/* Col 1: Benchmark Title + Category Tag */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span
                    style={{
                      fontFamily:
                        'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                      fontSize: 28,
                      fontWeight: 900,
                      color: '#FFFFFF',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {row.benchmark}
                  </span>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                      fontSize: 18,
                      fontWeight: 700,
                      color: '#38BDF8',
                      letterSpacing: '0.06em',
                      marginTop: 2,
                    }}
                  >
                    {row.categoryTag}
                  </span>
                </div>

                {/* Col 2: Muse Wonder Full Score + Animated Progress Bar */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0 24px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                        fontSize: 36,
                        fontWeight: 900,
                        color: isMuseWin ? '#38BDF8' : '#E2E8F0',
                        textShadow: isMuseWin
                          ? '0 0 22px rgba(56, 189, 248, 0.55)'
                          : 'none',
                      }}
                    >
                      {row.museValue}
                    </span>
                    {isMuseWin && (
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: 9999,
                          backgroundColor: 'rgba(16, 185, 129, 0.22)',
                          border: '1px solid rgba(16, 185, 129, 0.65)',
                          fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                          fontSize: 17,
                          fontWeight: 800,
                          color: '#10B981',
                        }}
                      >
                        #1 SOTA
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 10,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(30, 41, 59, 0.85)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${row.museBarPct * rowSpring}%`,
                        height: '100%',
                        borderRadius: 9999,
                        background: isMuseWin
                          ? 'linear-gradient(90deg, #0064E0 0%, #38BDF8 100%)'
                          : '#64748B',
                      }}
                    />
                  </div>
                </div>

                {/* Col 3: Claude Opus 5.5 Score + Animated Progress Bar */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0 24px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                        fontSize: 34,
                        fontWeight: isClaudeWin ? 900 : 700,
                        color: isClaudeWin ? '#F59E0B' : '#CBD5E1',
                      }}
                    >
                      {row.claudeValue}
                    </span>
                    {isClaudeWin && (
                      <span
                        style={{
                          padding: '3px 10px',
                          borderRadius: 9999,
                          backgroundColor: 'rgba(245, 158, 11, 0.22)',
                          border: '1px solid rgba(245, 158, 11, 0.65)',
                          fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                          fontSize: 17,
                          fontWeight: 800,
                          color: '#F59E0B',
                        }}
                      >
                        #1 STATIC
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 10,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(30, 41, 59, 0.85)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${row.claudeBarPct * rowSpring}%`,
                        height: '100%',
                        borderRadius: 9999,
                        background: isClaudeWin ? '#D97757' : '#64748B',
                      }}
                    />
                  </div>
                </div>

                {/* Col 4: OpenAI GPT-6 Astra Score + Animated Progress Bar */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0 24px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily:
                          'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                        fontSize: 34,
                        fontWeight: 700,
                        color: '#94A3B8',
                      }}
                    >
                      {row.openaiValue}
                    </span>
                  </div>
                  <div
                    style={{
                      width: '100%',
                      height: 10,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(30, 41, 59, 0.85)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${row.openaiBarPct * rowSpring}%`,
                        height: '100%',
                        borderRadius: 9999,
                        background: '#475569',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
