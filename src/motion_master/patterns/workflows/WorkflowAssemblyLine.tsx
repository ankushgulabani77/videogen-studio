import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { TerminalIcon, CodeIcon, BrainIcon, SparklesIcon, RocketIcon } from './Icons';

export interface WorkflowStage {
  id: string;
  stepNum: string;
  title: string;
  subtext: string;
  metric: string;
  icon: React.ReactNode;
  activeFromFrame: number;
  completeFromFrame: number;
  logText: string;
}

export interface WorkflowAssemblyLineProps {
  theme?: MotionTheme;
  title?: string;
  subtitle?: string;
  pipelineStatus?: string;
  customStages?: WorkflowStage[];
}

export const WorkflowAssemblyLine: React.FC<WorkflowAssemblyLineProps> = ({
  theme = THEMES.anthropicObsidian,
  title = 'AUTONOMOUS AGENT ASSEMBLY LINE',
  subtitle = 'Sequential Codebase Parsing, Reasoning Loop & Zero-Touch Deployment',
  pipelineStatus = 'PIPELINE ACTIVE · ZERO HUMAN INTERVENTION',
  customStages,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring camera entrance
  const cardEntrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 95, mass: 0.9 },
  });

  // 2. Continuous camera drift
  const cameraScale = interpolate(frame, [0, 240], [1.0, 1.05], { extrapolateRight: 'clamp' });
  const cameraTiltX = interpolate(frame, [0, 240], [-2.0, -3.2]);
  const cameraTiltY = interpolate(frame, [0, 240], [3.0, 1.5]);
  const translateZ = interpolate(frame, [0, 240], [0, 50]);

  // Ambient lighting breathing
  const ambientPulse = Math.sin((frame / fps) * 2.5) * 0.15 + 0.85;

  // 5 Pipeline Stages
  const stages: WorkflowStage[] = customStages || [
    {
      id: 'input',
      stepNum: '01',
      title: 'Input & Intent',
      subtext: 'Intent Extraction',
      metric: '48 tokens',
      icon: <TerminalIcon size={24} color={theme.accent} />,
      activeFromFrame: 10,
      completeFromFrame: 45,
      logText: "➜ Ingesting prompt: 'Migrate auth service to webauthn passkey zero-trust architecture'",
    },
    {
      id: 'ast',
      stepNum: '02',
      title: 'AST Parsing',
      subtext: 'Symbol Graph Index',
      metric: '42 files (18ms)',
      icon: <CodeIcon size={24} color={theme.accentSecondary} />,
      activeFromFrame: 45,
      completeFromFrame: 90,
      logText: '✓ 42 TypeScript AST trees parsed. Cross-file symbol dependency graph constructed.',
    },
    {
      id: 'reasoning',
      stepNum: '03',
      title: 'Reasoning Loop',
      subtext: 'Decision Matrix',
      metric: '3 cycles',
      icon: <BrainIcon size={24} color={theme.trafficLights.minimize} />,
      activeFromFrame: 90,
      completeFromFrame: 135,
      logText: '⠋ Reasoning loop: Verifying token encryption boundaries & SQLite schema constraints...',
    },
    {
      id: 'synthesis',
      stepNum: '04',
      title: 'Synthesis',
      subtext: 'Code & Unit Tests',
      metric: '11 TSX files',
      icon: <SparklesIcon size={24} color={theme.accent} />,
      activeFromFrame: 135,
      completeFromFrame: 180,
      logText: '✓ 11 modular components generated. Running Vitest suite: 18/18 tests passed (0 errors).',
    },
    {
      id: 'deploy',
      stepNum: '05',
      title: 'Deploy',
      subtext: 'Edge Fleet Release',
      metric: 'READY 0.42s',
      icon: <RocketIcon size={24} color={theme.trafficLights.maximize} />,
      activeFromFrame: 180,
      completeFromFrame: 220,
      logText: '● READY: Edge fleet healthy. Production endpoint live at https://app.enterprise-ai.io',
    },
  ];

  // Determine current active log to display in console drawer
  const currentStageIndex = stages.findIndex(
    (s, idx) => frame >= s.activeFromFrame && (idx === stages.length - 1 || frame < stages[idx + 1].activeFromFrame)
  );
  const activeLogStage = currentStageIndex >= 0 ? stages[currentStageIndex] : stages[0];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        perspective: 1600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: theme.fontSans,
      }}
    >
      {/* Background Ambient Gradient Scrim */}
      <div
        style={{
          position: 'absolute',
          width: 1500,
          height: 1000,
          background: theme.bgGradient,
          pointerEvents: 'none',
        }}
      />

      {/* Main 3D Card Container */}
      <div
        style={{
          width: 1240,
          transform: `
            scale(${cardEntrance * cameraScale})
            rotateX(${cameraTiltX}deg)
            rotateY(${cameraTiltY}deg)
            translateZ(${translateZ}px)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 28,
          background: theme.cardBg,
          backdropFilter: 'blur(36px)',
          border: theme.cardBorder,
          boxShadow: `${theme.cardShadow}, 0 0 50px ${theme.accentGlow}`,
          padding: '40px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {/* Header Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 14px',
                borderRadius: 16,
                background: theme.pillBg,
                border: theme.pillBorder,
                fontSize: 12,
                fontWeight: 800,
                color: theme.accent,
                letterSpacing: '0.06em',
                marginBottom: 8,
              }}
            >
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: theme.accent,
                  boxShadow: `0 0 6px ${theme.accent}`,
                }}
              />
              {pipelineStatus}
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: theme.textPrimary,
                letterSpacing: '-0.03em',
              }}
            >
              {title}
            </div>

            <div style={{ fontSize: 14, color: theme.textMuted, marginTop: 4, fontWeight: 500 }}>
              {subtitle}
            </div>
          </div>

          {/* Right Live Clock Readout */}
          <div
            style={{
              padding: '12px 20px',
              borderRadius: 14,
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.07)',
              fontFamily: theme.fontMono,
              fontSize: 13,
              color: theme.textSecondary,
              textAlign: 'right',
            }}
          >
            <div style={{ color: theme.textMuted, fontSize: 11, fontWeight: 700 }}>EXECUTION CLOCK</div>
            <div style={{ color: theme.accent, fontSize: 18, fontWeight: 800, marginTop: 2 }}>
              {(Math.min(frame, 220) * 0.002).toFixed(3)}s
            </div>
          </div>
        </div>

        {/* Assembly Line Horizontal Track Container */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '24px 12px',
            marginTop: 8,
          }}
        >
          {/* Connector Track Lines & Glowing Data Pulse */}
          {stages.slice(0, stages.length - 1).map((stage, idx) => {
            // Pulse travel frames: from stage.completeFromFrame - 7 to stage.completeFromFrame + 3
            const travelStart = stage.completeFromFrame - 7;
            const travelEnd = stage.completeFromFrame + 3;
            const isPulseActive = frame >= travelStart && frame <= travelEnd + 10;
            const pulseProgress = interpolate(frame, [travelStart, travelEnd], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });

            // Each connector segment sits between node idx and node idx + 1
            const leftPct = (idx / 4) * 100 + 10;
            const widthPct = 20 - 5;

            return (
              <div
                key={`line-${idx}`}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: `${leftPct}%`,
                  width: `${widthPct}%`,
                  height: 3,
                  backgroundColor: 'rgba(255, 255, 255, 0.10)',
                  transform: 'translateY(-14px)',
                  zIndex: 1,
                  overflow: 'visible',
                }}
              >
                {/* Completed Solid Glow Line */}
                {frame >= stage.completeFromFrame && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: `linear-gradient(90deg, ${theme.accent} 0%, ${theme.accentSecondary} 100%)`,
                      boxShadow: `0 0 10px ${theme.accentGlow}`,
                    }}
                  />
                )}

                {/* Glowing Data Pulse Beam */}
                {isPulseActive && (
                  <div
                    style={{
                      position: 'absolute',
                      top: -3,
                      left: `${pulseProgress * 100}%`,
                      width: 24,
                      height: 9,
                      borderRadius: 5,
                      background: '#FFFFFF',
                      boxShadow: `0 0 16px ${theme.accent}, 0 0 6px #FFFFFF`,
                      transform: 'translateX(-50%)',
                      opacity: pulseProgress > 0 && pulseProgress < 1 ? 1 : 0.4,
                    }}
                  />
                )}
              </div>
            );
          })}

          {/* 5 Sequential Stage Cards */}
          {stages.map((st, idx) => {
            const isReached = frame >= st.activeFromFrame;
            const isCompleted = frame >= st.completeFromFrame;
            const isActive = isReached && !isCompleted;

            // Spring pop when reached
            const nodeSpring = spring({
              frame: frame - st.activeFromFrame,
              fps,
              config: { damping: 12, stiffness: 120 },
            });

            return (
              <div
                key={st.id}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: 210,
                  padding: '20px 16px',
                  borderRadius: 20,
                  background: isCompleted
                    ? `linear-gradient(180deg, ${theme.pillBg} 0%, rgba(255, 255, 255, 0.02) 100%)`
                    : isActive
                    ? 'rgba(255, 255, 255, 0.06)'
                    : 'rgba(255, 255, 255, 0.02)',
                  border: isCompleted
                    ? `1.5px solid ${theme.accent}`
                    : isActive
                    ? `1.5px solid ${theme.accentSecondary}`
                    : '1px solid rgba(255, 255, 255, 0.06)',
                  boxShadow: isActive
                    ? `0 12px 30px ${theme.accentGlow}, 0 0 20px ${theme.accentGlow}`
                    : isCompleted
                    ? `0 8px 24px ${theme.accentGlow}`
                    : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  transform: `scale(${isReached ? nodeSpring : 0.94})`,
                  opacity: isReached ? 1 : 0.35,
                  transition: 'border 0.25s ease, background 0.25s ease',
                }}
              >
                {/* Step Numeral Pill */}
                <div
                  style={{
                    position: 'absolute',
                    top: -12,
                    padding: '2px 10px',
                    borderRadius: 10,
                    background: isCompleted ? theme.accent : isActive ? theme.accentSecondary : 'rgba(255,255,255,0.08)',
                    color: '#FFFFFF',
                    fontSize: 11,
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                  }}
                >
                  {st.stepNum}
                </div>

                {/* Stage Icon */}
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: isCompleted ? theme.pillBg : 'rgba(255, 255, 255, 0.04)',
                    border: isCompleted ? `1px solid ${theme.accent}` : '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 6,
                    marginBottom: 10,
                    boxShadow: isActive ? `0 0 16px ${theme.accentGlow}` : 'none',
                  }}
                >
                  {st.icon}
                </div>

                {/* Stage Title */}
                <div
                  style={{
                    fontSize: 17,
                    fontWeight: 800,
                    color: isReached ? theme.textPrimary : theme.textMuted,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {st.title}
                </div>

                <div
                  style={{
                    fontSize: 12,
                    color: isCompleted ? theme.accent : theme.textMuted,
                    fontWeight: 600,
                    marginTop: 4,
                  }}
                >
                  {st.subtext}
                </div>

                {/* Status Badge */}
                <div
                  style={{
                    marginTop: 12,
                    padding: '4px 10px',
                    borderRadius: 12,
                    background: isCompleted
                      ? theme.pillBg
                      : isActive
                      ? 'rgba(255, 255, 255, 0.08)'
                      : 'rgba(255, 255, 255, 0.02)',
                    fontSize: 11,
                    fontWeight: 800,
                    color: isCompleted ? theme.accent : isActive ? theme.accentSecondary : theme.textMuted,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                  }}
                >
                  {isCompleted ? (
                    <>
                      <span>✓</span> {st.metric}
                    </>
                  ) : isActive ? (
                    <>
                      <div
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: theme.accentSecondary,
                          boxShadow: `0 0 6px ${theme.accentSecondary}`,
                        }}
                      />
                      ACTIVE...
                    </>
                  ) : (
                    <span>QUEUED</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Inspector Drawer / Live Telemetry Stream */}
        <div
          style={{
            padding: '20px 24px',
            borderRadius: 18,
            background: 'rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: theme.fontMono,
            fontSize: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, overflow: 'hidden' }}>
            <span style={{ color: theme.accent, fontWeight: 800 }}>LIVE LOG:</span>
            <span style={{ color: theme.textPrimary, fontWeight: 500 }}>
              {activeLogStage.logText}
            </span>
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 16,
                backgroundColor: theme.accent,
                opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0.2,
              }}
            />
          </div>

          <div
            style={{
              color: theme.textMuted,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.04em',
              whiteSpace: 'nowrap',
              marginLeft: 16,
            }}
          >
            STAGE {currentStageIndex >= 0 ? currentStageIndex + 1 : 1}/5 COMPLETE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
