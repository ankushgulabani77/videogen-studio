import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MotionTheme, THEMES } from '../../themes';
import { ClaudeLogo, TerminalIcon } from './Icons';

export interface TerminalStep {
  label: string;
  result: string;
  startFrame: number;
}

export interface CinematicTerminal3DProps {
  theme?: MotionTheme;
  command?: string;
  cwd?: string;
  promptUser?: string;
  steps?: TerminalStep[];
  readyUrl?: string;
  readyMetrics?: string;
}

export const CinematicTerminal3D: React.FC<CinematicTerminal3DProps> = ({
  theme = THEMES.devTerminal,
  command = 'claude "build an executive financial dashboard from these CSVs"',
  cwd = '~/projects/enterprise-ai-os (main*)',
  promptUser = 'workspace',
  steps,
  readyUrl = 'http://localhost:5173',
  readyMetrics = 'EXECUTION: 0.38s · 0 TOKENS WASTED · 100% DETERMINISTIC',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Spring camera entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.8 },
  });

  // 2. Continuous cinematic camera movement (Z-axis push & subtle rotation)
  const cameraScale = interpolate(frame, [0, 240], [1.0, 1.06], { extrapolateRight: 'clamp' });
  const cameraRotY = interpolate(frame, [0, 240], [8.0, 5.5]);
  const cameraRotX = interpolate(frame, [0, 240], [-3.5, -4.5]);
  const translateZ = interpolate(frame, [0, 240], [0, 70]);

  // 3. Human typing cadence calculation with realistic burst jitter
  const typeStart = 12;
  const enterFrame = 58;

  // Realistic human typing curve: fast bursts followed by micro-pauses
  const typedCharsCount = useMemo(() => {
    if (frame < typeStart) return 0;
    if (frame >= enterFrame) return command.length;

    const elapsed = frame - typeStart;
    // Non-linear jitter progression: rapid bursts around word boundaries
    let chars = 0;
    for (let f = 0; f < elapsed; f++) {
      // Small pseudo-jitter based on frame hash
      const jitterFactor = ((f * 17 + 3) % 5 === 0) ? 0 : ((f * 13) % 7 === 0) ? 2 : 1.4;
      chars += jitterFactor;
    }
    return Math.min(command.length, Math.floor(chars * 0.72));
  }, [frame, command]);

  const isTypingDone = typedCharsCount >= command.length;
  const currentTypedText = command.slice(0, typedCharsCount);

  // Blinking block cursor
  const cursorBlink = Math.floor(frame / 6) % 2 === 0;

  // 4. Execution output timeline
  const isExecuting = frame >= enterFrame;

  // Live braille spinners
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinnerChar = brailleChars[Math.floor(frame / 2.5) % brailleChars.length];

  // Default cascading execution steps
  const defaultSteps: TerminalStep[] = useMemo(
    () => [
      {
        label: 'Scanning local repository...',
        result: '42 project files indexed (18ms)',
        startFrame: enterFrame + 8,
      },
      {
        label: 'Parsing 14 financial spreadsheets...',
        result: '38,400 transaction rows loaded',
        startFrame: enterFrame + 22,
      },
      {
        label: 'Synthesizing React + Vite architecture...',
        result: '11 modular TSX components created',
        startFrame: enterFrame + 38,
      },
      {
        label: 'Running verification test suite...',
        result: '4/4 tests passed (0 errors)',
        startFrame: enterFrame + 54,
      },
    ],
    [enterFrame]
  );

  const activeSteps = steps || defaultSteps;
  const readyFrame = enterFrame + 72;
  const isReady = frame >= readyFrame;

  // Ready payoff spring
  const readySpring = spring({
    frame: frame - readyFrame,
    fps,
    config: { damping: 13, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        perspective: 1800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: theme.fontMono,
      }}
    >
      {/* Studio Ambient Scrim */}
      <div
        style={{
          position: 'absolute',
          width: 1500,
          height: 1000,
          background: theme.bgGradient,
          pointerEvents: 'none',
        }}
      />

      {/* 3D Angled Terminal Window */}
      <div
        style={{
          width: 1240,
          transform: `
            scale(${enterSpring * cameraScale})
            rotateX(${cameraRotX}deg)
            rotateY(${cameraRotY}deg)
            translateZ(${translateZ}px)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 20,
          background: theme.cardBg,
          backdropFilter: 'blur(36px)',
          border: theme.cardBorder,
          boxShadow: `${theme.cardShadow}, 0 0 50px ${theme.accentGlow}`,
          overflow: 'hidden',
        }}
      >
        {/* Terminal Header Bar */}
        <div
          style={{
            height: 52,
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px',
            background: 'rgba(255, 255, 255, 0.03)',
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: 9 }}>
            <div
              style={{
                width: 13,
                height: 13,
                borderRadius: '50%',
                backgroundColor: theme.trafficLights.close,
                boxShadow: `0 0 8px ${theme.trafficLights.close}80`,
              }}
            />
            <div
              style={{
                width: 13,
                height: 13,
                borderRadius: '50%',
                backgroundColor: theme.trafficLights.minimize,
                boxShadow: `0 0 8px ${theme.trafficLights.minimize}80`,
              }}
            />
            <div
              style={{
                width: 13,
                height: 13,
                borderRadius: '50%',
                backgroundColor: theme.trafficLights.maximize,
                boxShadow: `0 0 8px ${theme.trafficLights.maximize}80`,
              }}
            />
          </div>

          {/* Current Working Directory */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              color: theme.textSecondary,
              fontWeight: 600,
            }}
          >
            <TerminalIcon size={16} color={theme.accent} />
            <span>{cwd}</span>
          </div>

          {/* Engine Status Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: theme.accent,
              background: theme.pillBg,
              padding: '3px 10px',
              borderRadius: 12,
              border: theme.pillBorder,
              fontWeight: 700,
              letterSpacing: '0.04em',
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
            AUTONOMOUS
          </div>
        </div>

        {/* Terminal Screen Body */}
        <div style={{ padding: '36px 42px', minHeight: 460, color: theme.textPrimary, fontSize: 20, lineHeight: 1.65 }}>
          {/* Prompt Line */}
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ color: theme.trafficLights.close, fontWeight: 800 }}>➜</span>
            <span style={{ color: theme.accentSecondary, fontWeight: 700 }}>{promptUser}</span>
            <span style={{ color: theme.textMuted, fontWeight: 700 }}>git:(main)</span>
            <span style={{ color: theme.trafficLights.minimize, fontWeight: 700 }}>$</span>
            <span style={{ color: theme.textPrimary, fontWeight: 600 }}>{currentTypedText}</span>
            {(!isExecuting || !cursorBlink) && (
              <span
                style={{
                  display: 'inline-block',
                  width: 12,
                  height: 24,
                  backgroundColor: isTypingDone ? theme.accent : theme.textPrimary,
                  verticalAlign: 'middle',
                  opacity: cursorBlink ? 1 : 0.2,
                  boxShadow: `0 0 8px ${theme.accent}`,
                }}
              />
            )}
          </div>

          {/* Execution Output Cascades */}
          {isExecuting && (
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {activeSteps.map((step, idx) => {
                const isVisible = frame >= step.startFrame;
                if (!isVisible) return null;

                const nextStep = activeSteps[idx + 1];
                const isCompleted = nextStep ? frame >= nextStep.startFrame : isReady;

                return (
                  <div
                    key={idx}
                    style={{
                      color: theme.textSecondary,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      fontSize: 19,
                    }}
                  >
                    <span
                      style={{
                        color: isCompleted ? theme.accent : theme.accentSecondary,
                        fontWeight: 800,
                        width: 20,
                        display: 'inline-block',
                      }}
                    >
                      {isCompleted ? '✓' : spinnerChar}
                    </span>
                    <span>
                      {step.label}{' '}
                      <span style={{ color: isCompleted ? theme.accent : theme.textPrimary, fontWeight: 600 }}>
                        {step.result}
                      </span>
                    </span>
                  </div>
                );
              })}

              {/* Final READY Payoff Pill */}
              {isReady && (
                <div
                  style={{
                    marginTop: 14,
                    padding: '16px 24px',
                    borderRadius: 14,
                    background: theme.pillBg,
                    border: `1.5px solid ${theme.accent}`,
                    boxShadow: `0 0 30px ${theme.accentGlow}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transform: `scale(${readySpring})`,
                    opacity: readySpring,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ color: theme.accent, fontSize: 24, textShadow: `0 0 12px ${theme.accent}` }}>
                      ●
                    </span>
                    <span style={{ color: theme.textPrimary, fontWeight: 800, fontSize: 20 }}>
                      READY:{' '}
                      <span style={{ color: theme.accent, textDecoration: 'underline' }}>
                        {readyUrl}
                      </span>
                    </span>
                  </div>
                  <div
                    style={{
                      color: theme.accent,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {readyMetrics}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
