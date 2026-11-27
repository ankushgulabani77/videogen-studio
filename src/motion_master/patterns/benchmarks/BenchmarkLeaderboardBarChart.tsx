import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface LeaderboardItem {
  name: string;
  org: string;
  score: number;
  color?: string;
  isHighlight?: boolean;
  note?: string;
}

export interface BenchmarkLeaderboardBarChartProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  categoryBadge?: string;
  metricUnit?: string;
  maxScore?: number;
  baseline?: { label: string; value: number };
  items?: LeaderboardItem[];
}

export const BenchmarkLeaderboardBarChart: React.FC<BenchmarkLeaderboardBarChartProps> = ({
  theme = THEMES.bloombergNavy,
  title = 'SWE-BENCH VERIFIED LEADERBOARD',
  subtitle = 'RESOLVE RATE ON 500 REAL-WORLD GITHUB OPEN-SOURCE ISSUES',
  categoryBadge = 'FRONTIER REASONING & AGENTIC CODING',
  metricUnit = '%',
  maxScore = 80,
  baseline = { label: 'HUMAN SENIOR ENGINEER BASELINE', value: 65.0 },
  items = [
    { name: 'Claude 3.7 Sonnet (Thinking)', org: 'ANTHROPIC', score: 70.3, color: '#D97757', isHighlight: true, note: 'NEW SOTA · #1' },
    { name: 'o3-mini (High Reasoning)', org: 'OPENAI', score: 65.8, color: '#10A37F', isHighlight: false },
    { name: 'DeepSeek R1 (Reinforced)', org: 'DEEPSEEK', score: 64.2, color: '#3B82F6', isHighlight: false },
    { name: 'GPT-4.5 Orion (Thinking)', org: 'OPENAI', score: 62.1, color: '#2DD4BF', isHighlight: false },
    { name: 'Gemini 2.0 Flash Thinking', org: 'GOOGLE', score: 58.4, color: '#4285F4', isHighlight: false },
  ],
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Master entrance spring
  const masterSpring = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  // Continuous camera drift to prevent static freeze
  const cameraZoom = 1 + frame * 0.00028;
  const cameraDriftX = Math.sin(frame * 0.016) * 4;
  const cameraDriftY = Math.cos(frame * 0.016) * 3;

  const headerOpacity = interpolate(masterSpring, [0, 0.7], [0, 1], { extrapolateRight: 'clamp' });
  const headerSlide = interpolate(masterSpring, [0, 1], [-25, 0], { extrapolateRight: 'clamp' });

  // Baseline position percentage
  const baselinePct = Math.min(100, Math.max(0, (baseline.value / maxScore) * 100));

  return (
    <div
      style={{
        width,
        height,
        position: 'relative',
        backgroundColor: theme.bg,
        backgroundImage: theme.bgGradient,
        fontFamily: theme.fontSans,
        color: theme.textPrimary,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraZoom}) translate(${cameraDriftX}px, ${cameraDriftY}px)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          padding: '40px 70px',
        }}
      >
        {/* HEADER SECTION */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 34,
            opacity: headerOpacity,
            transform: `translateY(${headerSlide}px)`,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-block',
                padding: '6px 18px',
                borderRadius: 999,
                backgroundColor: theme.pillBg,
                border: theme.pillBorder,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.accent,
                marginBottom: 10,
                fontFamily: theme.fontMono,
              }}
            >
              {categoryBadge}
            </div>

            <h1
              style={{
                fontSize: 54,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                margin: '0 0 6px 0',
                textTransform: 'uppercase',
                background: `linear-gradient(180deg, ${theme.textPrimary} 0%, ${theme.textSecondary} 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {title}
            </h1>

            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: theme.textMuted,
                letterSpacing: '0.04em',
                fontFamily: theme.fontMono,
              }}
            >
              {subtitle}
            </div>
          </div>

          {/* Unit Indicator Card */}
          <div
            style={{
              padding: '12px 24px',
              borderRadius: 14,
              backgroundColor: theme.cardBg,
              border: theme.cardBorder,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              boxShadow: theme.cardShadow,
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 700, color: theme.textMuted, fontFamily: theme.fontMono }}>
              METRIC SCALE
            </span>
            <span style={{ fontSize: 32, fontWeight: 900, color: theme.accent, fontFamily: theme.fontMono }}>
              0 — {maxScore}{metricUnit}
            </span>
          </div>
        </div>

        {/* MAIN LEADERBOARD CARD */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            backgroundColor: theme.cardBg,
            border: theme.cardBorder,
            borderRadius: 24,
            boxShadow: theme.cardShadow,
            padding: '36px 45px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Baseline Vertical Threshold Line */}
          <div
            style={{
              position: 'absolute',
              top: 30,
              bottom: 40,
              left: `calc(340px + (100% - 500px) * ${baselinePct / 100})`,
              width: 2,
              borderLeft: '2px dashed rgba(255, 255, 255, 0.28)',
              zIndex: 5,
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -24,
                left: -90,
                width: 180,
                textAlign: 'center',
                padding: '4px 8px',
                borderRadius: 6,
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                border: '1px solid rgba(255, 255, 255, 0.20)',
                color: theme.textSecondary,
                fontSize: 13,
                fontWeight: 700,
                fontFamily: theme.fontMono,
                letterSpacing: '0.04em',
              }}
            >
              {baseline.label} ({baseline.value}{metricUnit})
            </div>
          </div>

          {/* Leaderboard Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, zIndex: 6 }}>
            {items.map((item, idx) => {
              // Staggered race spring
              const barSpring = spring({
                frame: frame - 12 - idx * 6,
                fps,
                config: { damping: 16, stiffness: 85 },
              });

              const barProgress = interpolate(barSpring, [0, 1], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

              // Counting ticker
              const currentScore = interpolate(barProgress, [0, 1], [0, item.score]);
              const fillWidthPct = Math.min(100, (item.score / maxScore) * 100) * barProgress;

              const rowOpacity = interpolate(barSpring, [0, 0.5], [0, 1], { extrapolateRight: 'clamp' });
              const rowSlide = interpolate(barSpring, [0, 1], [-20, 0], { extrapolateRight: 'clamp' });

              const barColor = item.color || (item.isHighlight ? theme.accent : theme.accentSecondary);

              // Shimmer wave across highlight bar
              const shimmerPos = ((frame - idx * 4) * 5) % 1200;

              return (
                <div
                  key={`leaderboard-row-${idx}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                    opacity: rowOpacity,
                    transform: `translateX(${rowSlide}px)`,
                  }}
                >
                  {/* Rank Badge */}
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: item.isHighlight ? barColor : 'rgba(255, 255, 255, 0.05)',
                      border: item.isHighlight ? `1px solid ${barColor}` : '1px solid rgba(255, 255, 255, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.isHighlight ? '#FFFFFF' : theme.textSecondary,
                      fontSize: 22,
                      fontWeight: 900,
                      fontFamily: theme.fontMono,
                      boxShadow: item.isHighlight ? `0 4px 20px ${barColor}50` : 'none',
                    }}
                  >
                    #{idx + 1}
                  </div>

                  {/* Model Name & Org info */}
                  <div style={{ width: 280, display: 'flex', flexDirection: 'column' }}>
                    <div
                      style={{
                        fontSize: 28,
                        fontWeight: item.isHighlight ? 900 : 700,
                        color: item.isHighlight ? '#FFFFFF' : theme.textPrimary,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        lineHeight: 1.15,
                      }}
                    >
                      {item.name}
                    </div>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 700,
                        letterSpacing: '0.10em',
                        color: item.isHighlight ? barColor : theme.textMuted,
                        fontFamily: theme.fontMono,
                        marginTop: 3,
                      }}
                    >
                      {item.org} {item.note && `· ${item.note}`}
                    </div>
                  </div>

                  {/* Race Bar Track */}
                  <div
                    style={{
                      flex: 1,
                      height: 52,
                      position: 'relative',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      borderRadius: 14,
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    {/* Animated Fill Bar */}
                    <div
                      style={{
                        width: `${fillWidthPct}%`,
                        height: '100%',
                        position: 'relative',
                        borderRadius: 12,
                        background: item.isHighlight
                          ? `linear-gradient(90deg, ${barColor}90 0%, ${barColor} 100%)`
                          : `linear-gradient(90deg, ${barColor}60 0%, ${barColor}BB 100%)`,
                        boxShadow: item.isHighlight ? `0 0 24px ${barColor}60` : 'none',
                        transition: 'none',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Traveling Shimmer on Lead Bar */}
                      {item.isHighlight && (
                        <div
                          style={{
                            position: 'absolute',
                            top: 0,
                            bottom: 0,
                            left: shimmerPos - 150,
                            width: 150,
                            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.40) 50%, transparent 100%)',
                            transform: 'skewX(-20deg)',
                          }}
                        />
                      )}
                    </div>

                    {/* Leading edge hairline marker */}
                    {fillWidthPct > 1 && (
                      <div
                        style={{
                          position: 'absolute',
                          left: `calc(${fillWidthPct}% - 2px)`,
                          top: 0,
                          bottom: 0,
                          width: 3,
                          backgroundColor: '#FFFFFF',
                          boxShadow: '0 0 8px #FFFFFF',
                        }}
                      />
                    )}
                  </div>

                  {/* Live Counting Score Ticker */}
                  <div
                    style={{
                      width: 150,
                      textAlign: 'right',
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'flex-end',
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 42,
                        fontWeight: 900,
                        fontFamily: theme.fontMono,
                        color: item.isHighlight ? '#FFFFFF' : theme.textPrimary,
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {currentScore.toFixed(1)}
                    </span>
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 800,
                        fontFamily: theme.fontMono,
                        color: item.isHighlight ? barColor : theme.textSecondary,
                      }}
                    >
                      {metricUnit}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* FOOTER CALLOUT / DELTA BADGE */}
          <div
            style={{
              marginTop: 20,
              paddingTop: 18,
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: theme.accent,
                  boxShadow: `0 0 8px ${theme.accent}`,
                }}
              />
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: theme.textSecondary,
                  fontFamily: theme.fontMono,
                }}
              >
                TEST SET: 500 FULL END-TO-END ISSUE PULL REQUESTS EVALUATED WITH DOCKER TESTBENCHES
              </span>
            </div>

            <div
              style={{
                padding: '6px 18px',
                borderRadius: 8,
                backgroundColor: `${theme.accent}20`,
                border: `1px solid ${theme.accent}50`,
                color: theme.accent,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: '0.06em',
                fontFamily: theme.fontMono,
              }}
            >
              +4.5% ADVANTAGE OVER RUNNER-UP
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
