import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';

export interface ModelSpec {
  label: string;
  valueA: string;
  valueB: string;
  winner: 'left' | 'right' | 'tie';
  delta?: string;
}

export interface ModelProfile {
  name: string;
  org: string;
  tag: string;
  accentColor: string;
  badge?: string;
}

export interface RivalrySplitScreenFaceoffProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  categoryBadge?: string;
  modelA?: ModelProfile;
  modelB?: ModelProfile;
  specs?: ModelSpec[];
  overallWinner?: 'left' | 'right' | 'tie';
  verdictText?: string;
}

export const RivalrySplitScreenFaceoff: React.FC<RivalrySplitScreenFaceoffProps> = ({
  theme = THEMES.bloombergNavy,
  title = 'HEAD-TO-HEAD REASONING DUEL',
  subtitle = 'SWE-BENCH VERIFIED & MULTI-TURN CODE BENCHMARKS',
  categoryBadge = 'FRONTIER MODEL AUDIT · 2026',
  modelA = {
    name: 'Claude 3.7 Sonnet',
    org: 'ANTHROPIC RESEARCH',
    tag: 'HYBRID THINKING ENGINE',
    accentColor: '#D97757', // Anthropic Terracotta
    badge: 'LEADER #1',
  },
  modelB = {
    name: 'GPT-4.5 Orion',
    org: 'OPENAI RESEARCH',
    tag: 'DEEP RESEARCH SPECIALIST',
    accentColor: '#10A37F', // OpenAI Emerald
    badge: 'CHALLENGER',
  },
  specs = [
    { label: 'SWE-bench Verified', valueA: '70.3%', valueB: '65.2%', winner: 'left', delta: '+5.1%' },
    { label: 'MMLU-Pro Accuracy', valueA: '84.8%', valueB: '82.6%', winner: 'left', delta: '+2.2%' },
    { label: 'MATH-500 Score', valueA: '96.2%', valueB: '95.8%', winner: 'left', delta: '+0.4%' },
    { label: 'Time-to-First-Token', valueA: '420ms', valueB: '850ms', winner: 'left', delta: '2.0x faster' },
    { label: 'Input Cost / 1M', valueA: '$3.00', valueB: '$5.00', winner: 'left', delta: '40% cheaper' },
  ],
  overallWinner = 'left',
  verdictText = 'VERDICT: CLAUDE 3.7 SONNET HOLDS DOMINANT SOTA IN AGENTIC CODING (+5.1% DELTA)',
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Master entrance spring
  const masterEntrance = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 90 },
  });

  // Continuous subtle cinematic drift (prevents any static freeze)
  const cameraZoom = 1 + frame * 0.00025;
  const cameraDriftX = Math.sin(frame * 0.015) * 4;
  const cameraDriftY = Math.cos(frame * 0.015) * 3;

  // Header animation
  const headerOpacity = interpolate(masterEntrance, [0, 0.8], [0, 1], { extrapolateRight: 'clamp' });
  const headerSlide = interpolate(masterEntrance, [0, 1], [-30, 0], { extrapolateRight: 'clamp' });

  // Divider beam animation (travels continuously down the center hairline)
  const beamProgress = (frame * 3.5) % (height + 200);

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
      {/* Background cinematic vignette & camera container */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: `scale(${cameraZoom}) translate(${cameraDriftX}px, ${cameraDriftY}px)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Subtle radial ambient glows for both contenders */}
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: '15%',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${modelA.accentColor}18 0%, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 120,
            right: '15%',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${modelB.accentColor}18 0%, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />

        {/* TOP HEADER DOCK */}
        <div
          style={{
            padding: '36px 60px 20px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: headerOpacity,
            transform: `translateY(${headerSlide}px)`,
            zIndex: 10,
          }}
        >
          {/* Category Tag */}
          <div
            style={{
              padding: '6px 20px',
              borderRadius: 999,
              backgroundColor: theme.pillBg,
              border: theme.pillBorder,
              fontSize: 22,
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

          {/* Main Title */}
          <h1
            style={{
              fontSize: 52,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              margin: '0 0 6px 0',
              textAlign: 'center',
              textTransform: 'uppercase',
              background: `linear-gradient(180deg, ${theme.textPrimary} 0%, ${theme.textSecondary} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          <div
            style={{
              fontSize: 24,
              fontWeight: 500,
              color: theme.textMuted,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              fontFamily: theme.fontMono,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* MAIN DUEL ARENA: 50/50 SPLIT */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            display: 'flex',
            margin: '0 50px',
            borderRadius: 24,
            overflow: 'hidden',
            backgroundColor: theme.cardBg,
            border: theme.cardBorder,
            boxShadow: theme.cardShadow,
          }}
        >
          {/* LEFT HALF — MODEL A */}
          <div
            style={{
              flex: 1,
              position: 'relative',
              padding: '40px 50px',
              display: 'flex',
              flexDirection: 'column',
              background: `linear-gradient(135deg, ${modelA.accentColor}10 0%, transparent 60%)`,
            }}
          >
            {/* Header info for Model A */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
              <div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    color: modelA.accentColor,
                    fontFamily: theme.fontMono,
                    marginBottom: 6,
                  }}
                >
                  {modelA.org}
                </div>
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    color: theme.textPrimary,
                    lineHeight: 1.1,
                  }}
                >
                  {modelA.name}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: theme.textSecondary,
                    marginTop: 6,
                  }}
                >
                  {modelA.tag}
                </div>
              </div>

              {modelA.badge && (
                <div
                  style={{
                    padding: '8px 18px',
                    borderRadius: 8,
                    backgroundColor: `${modelA.accentColor}25`,
                    border: `1px solid ${modelA.accentColor}60`,
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    fontFamily: theme.fontMono,
                  }}
                >
                  {modelA.badge}
                </div>
              )}
            </div>

            {/* Spec rows for Model A */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {specs.map((spec, idx) => {
                const rowSpring = spring({
                  frame: frame - 15 - idx * 5,
                  fps,
                  config: { damping: 14, stiffness: 110 },
                });
                const isWinner = spec.winner === 'left';
                const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1], { extrapolateRight: 'clamp' });
                const rowSlide = interpolate(rowSpring, [0, 1], [-25, 0], { extrapolateRight: 'clamp' });

                return (
                  <div
                    key={`spec-a-${idx}`}
                    style={{
                      opacity: rowOpacity,
                      transform: `translateX(${rowSlide}px)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 22px',
                      borderRadius: 14,
                      backgroundColor: isWinner ? `${modelA.accentColor}16` : 'rgba(255, 255, 255, 0.03)',
                      border: isWinner ? `1px solid ${modelA.accentColor}55` : '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: 22, fontWeight: 600, color: theme.textSecondary }}>
                        {spec.label}
                      </span>
                      {isWinner && spec.delta && (
                        <span
                          style={{
                            fontSize: 16,
                            fontWeight: 700,
                            color: modelA.accentColor,
                            fontFamily: theme.fontMono,
                            marginTop: 2,
                          }}
                        >
                          ADVANTAGE: {spec.delta}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span
                        style={{
                          fontSize: 38,
                          fontWeight: 900,
                          fontFamily: theme.fontMono,
                          color: isWinner ? '#FFFFFF' : theme.textSecondary,
                        }}
                      >
                        {spec.valueA}
                      </span>
                      {isWinner && (
                        <div
                          style={{
                            padding: '4px 10px',
                            borderRadius: 6,
                            backgroundColor: modelA.accentColor,
                            color: '#FFFFFF',
                            fontSize: 14,
                            fontWeight: 900,
                            letterSpacing: '0.06em',
                            fontFamily: theme.fontMono,
                          }}
                        >
                          WIN
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CENTER DIVIDER LINE WITH GLOWING TRAVELING BEAM & VS BADGE */}
          <div
            style={{
              position: 'relative',
              width: 2,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Traveling hairline laser energy beam */}
            <div
              style={{
                position: 'absolute',
                top: beamProgress - 120,
                width: 2,
                height: 120,
                background: `linear-gradient(180deg, transparent 0%, ${theme.accent} 50%, transparent 100%)`,
                boxShadow: `0 0 12px ${theme.accent}`,
              }}
            />

            {/* Central "VS" Emblem Badge */}
            <div
              style={{
                position: 'absolute',
                top: '50%',
                transform: `translateY(-50%) scale(${1 + Math.sin(frame * 0.08) * 0.03})`,
                width: 68,
                height: 68,
                borderRadius: '50%',
                backgroundColor: theme.cardBg,
                border: '2px solid rgba(255, 255, 255, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.75)',
                zIndex: 20,
              }}
            >
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  fontFamily: theme.fontMono,
                  letterSpacing: '0.04em',
                  color: theme.textPrimary,
                }}
              >
                VS
              </span>
            </div>
          </div>

          {/* RIGHT HALF — MODEL B */}
          <div
            style={{
              flex: 1,
              position: 'relative',
              padding: '40px 50px',
              display: 'flex',
              flexDirection: 'column',
              background: `linear-gradient(225deg, ${modelB.accentColor}10 0%, transparent 60%)`,
            }}
          >
            {/* Header info for Model B */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 32 }}>
              <div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    color: modelB.accentColor,
                    fontFamily: theme.fontMono,
                    marginBottom: 6,
                  }}
                >
                  {modelB.org}
                </div>
                <div
                  style={{
                    fontSize: 48,
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    color: theme.textPrimary,
                    lineHeight: 1.1,
                  }}
                >
                  {modelB.name}
                </div>
                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: theme.textSecondary,
                    marginTop: 6,
                  }}
                >
                  {modelB.tag}
                </div>
              </div>

              {modelB.badge && (
                <div
                  style={{
                    padding: '8px 18px',
                    borderRadius: 8,
                    backgroundColor: `${modelB.accentColor}25`,
                    border: `1px solid ${modelB.accentColor}60`,
                    color: '#FFFFFF',
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    fontFamily: theme.fontMono,
                  }}
                >
                  {modelB.badge}
                </div>
              )}
            </div>

            {/* Spec rows for Model B */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {specs.map((spec, idx) => {
                const rowSpring = spring({
                  frame: frame - 18 - idx * 5,
                  fps,
                  config: { damping: 14, stiffness: 110 },
                });
                const isWinner = spec.winner === 'right';
                const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1], { extrapolateRight: 'clamp' });
                const rowSlide = interpolate(rowSpring, [0, 1], [25, 0], { extrapolateRight: 'clamp' });

                return (
                  <div
                    key={`spec-b-${idx}`}
                    style={{
                      opacity: rowOpacity,
                      transform: `translateX(${rowSlide}px)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 22px',
                      borderRadius: 14,
                      backgroundColor: isWinner ? `${modelB.accentColor}16` : 'rgba(255, 255, 255, 0.03)',
                      border: isWinner ? `1px solid ${modelB.accentColor}55` : '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: 22, fontWeight: 600, color: theme.textSecondary }}>
                        {spec.label}
                      </span>
                      {isWinner && spec.delta && (
                        <span
                          style={{
                            fontSize: 16,
                            fontWeight: 700,
                            color: modelB.accentColor,
                            fontFamily: theme.fontMono,
                            marginTop: 2,
                          }}
                        >
                          ADVANTAGE: {spec.delta}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span
                        style={{
                          fontSize: 38,
                          fontWeight: 900,
                          fontFamily: theme.fontMono,
                          color: isWinner ? '#FFFFFF' : theme.textSecondary,
                        }}
                      >
                        {spec.valueB}
                      </span>
                      {isWinner && (
                        <div
                          style={{
                            padding: '4px 10px',
                            borderRadius: 6,
                            backgroundColor: modelB.accentColor,
                            color: '#FFFFFF',
                            fontSize: 14,
                            fontWeight: 900,
                            letterSpacing: '0.06em',
                            fontFamily: theme.fontMono,
                          }}
                        >
                          WIN
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOTTOM VERDICT DOCK */}
        <div
          style={{
            margin: '22px 50px 36px',
            padding: '18px 36px',
            borderRadius: 16,
            backgroundColor: 'rgba(10, 15, 28, 0.90)',
            border: `1px solid ${overallWinner === 'left' ? modelA.accentColor : modelB.accentColor}44`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.60)',
            opacity: interpolate(
              spring({ frame: frame - 40, fps, config: { damping: 14, stiffness: 100 } }),
              [0, 1],
              [0, 1]
            ),
            transform: `translateY(${interpolate(
              spring({ frame: frame - 40, fps, config: { damping: 14, stiffness: 100 } }),
              [0, 1],
              [20, 0]
            )}px)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                backgroundColor: overallWinner === 'left' ? modelA.accentColor : modelB.accentColor,
                boxShadow: `0 0 10px ${overallWinner === 'left' ? modelA.accentColor : modelB.accentColor}`,
              }}
            />
            <span
              style={{
                fontSize: 26,
                fontWeight: 800,
                letterSpacing: '0.04em',
                fontFamily: theme.fontMono,
                color: '#FFFFFF',
              }}
            >
              {verdictText}
            </span>
          </div>

          <div
            style={{
              padding: '8px 22px',
              borderRadius: 8,
              backgroundColor: overallWinner === 'left' ? modelA.accentColor : modelB.accentColor,
              color: '#FFFFFF',
              fontSize: 18,
              fontWeight: 900,
              letterSpacing: '0.10em',
              fontFamily: theme.fontMono,
            }}
          >
            WINNER: {overallWinner === 'left' ? modelA.name.toUpperCase() : modelB.name.toUpperCase()}
          </div>
        </div>
      </div>
    </div>
  );
};
