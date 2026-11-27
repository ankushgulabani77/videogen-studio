import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ClaudeLogo } from './Icons';

export const CinematicTerminal3D: React.FC<{
  command?: string;
  cwd?: string;
}> = ({
  command = 'claude "build an executive financial dashboard from these CSVs"',
  cwd = '~/projects/enterprise-ai-os (main*)',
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

  // 3. Human typing cadence calculation with slight character jitter
  // Starts at frame 12, finishes around frame 55
  const typeStart = 12;
  const typedCharsCount = Math.min(
    command.length,
    Math.max(0, Math.floor((frame - typeStart) * 1.35))
  );
  const isTypingDone = typedCharsCount >= command.length;
  const currentTypedText = command.slice(0, typedCharsCount);

  // Blinking block cursor (faster blink during typing, standard 8f half-cycle after)
  const cursorBlink = Math.floor(frame / 6) % 2 === 0;

  // 4. Output cascades after "Enter" is pressed (at frame 60)
  const enterFrame = 60;
  const isExecuting = frame >= enterFrame;

  // Braille spinner frames
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinnerChar = brailleChars[Math.floor(frame / 2.5) % brailleChars.length];

  // Output line reveals
  const line1Visible = frame >= enterFrame + 8;
  const line2Visible = frame >= enterFrame + 22;
  const line3Visible = frame >= enterFrame + 38;
  const line4Visible = frame >= enterFrame + 54;
  const line5Visible = frame >= enterFrame + 72; // The READY line

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#070B12',
        perspective: 1800,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        fontFamily: '"JetBrains Mono", "Fira Code", monospace',
      }}
    >
      {/* Studio Ambient Floor Lighting */}
      <div
        style={{
          position: 'absolute',
          width: 1500,
          height: 1000,
          background: 'radial-gradient(circle at 50% 60%, rgba(34, 197, 94, 0.12) 0%, rgba(7, 11, 18, 0) 70%)',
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
            translateZ(${interpolate(frame, [0, 240], [0, 70])}px)
          `,
          transformStyle: 'preserve-3d',
          borderRadius: 20,
          background: 'rgba(10, 15, 26, 0.94)',
          backdropFilter: 'blur(36px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: `
            0 36px 90px rgba(0, 0, 0, 0.9),
            0 1px 1px rgba(255, 255, 255, 0.14) inset,
            0 0 50px rgba(34, 197, 94, 0.10)
          `,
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
            background: 'rgba(20, 27, 45, 0.55)',
          }}
        >
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: 9 }}>
            <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 13, height: 13, borderRadius: '50%', backgroundColor: '#10B981' }} />
          </div>

          {/* Current Path */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 13,
              color: '#94A3B8',
              fontWeight: 600,
            }}
          >
            <ClaudeLogo size={15} />
            <span>{cwd}</span>
          </div>

          {/* Engine Status Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: '#34D399',
              background: 'rgba(52, 211, 153, 0.12)',
              padding: '3px 10px',
              borderRadius: 12,
              border: '1px solid rgba(52, 211, 153, 0.25)',
              fontWeight: 700,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#34D399' }} />
            AUTONOMOUS
          </div>
        </div>

        {/* Terminal Screen Body */}
        <div style={{ padding: '36px 42px', minHeight: 460, color: '#E2E8F0', fontSize: 21, lineHeight: 1.65 }}>
          {/* Prompt Line */}
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span style={{ color: '#F43F5E', fontWeight: 800 }}>➜</span>
            <span style={{ color: '#38BDF8', fontWeight: 700 }}>workspace</span>
            <span style={{ color: '#A855F7', fontWeight: 700 }}>git:(main)</span>
            <span style={{ color: '#FCD34D', fontWeight: 700 }}>$</span>
            <span style={{ color: '#F8FAFC', fontWeight: 600 }}>{currentTypedText}</span>
            {(!isExecuting || !cursorBlink) && (
              <span
                style={{
                  display: 'inline-block',
                  width: 12,
                  height: 24,
                  backgroundColor: isTypingDone ? '#34D399' : '#FFFFFF',
                  verticalAlign: 'middle',
                  opacity: cursorBlink ? 1 : 0.2,
                  boxShadow: '0 0 8px rgba(52, 211, 153, 0.8)',
                }}
              />
            )}
          </div>

          {/* Execution Output Cascades */}
          {isExecuting && (
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Line 1: Scanning */}
              {line1Visible && (
                <div style={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#38BDF8' }}>{line2Visible ? '✓' : spinnerChar}</span>
                  <span>Scanning local repo... <span style={{ color: '#E2E8F0', fontWeight: 600 }}>42 project files indexed (18ms)</span></span>
                </div>
              )}

              {/* Line 2: Reading CSVs */}
              {line2Visible && (
                <div style={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#38BDF8' }}>{line3Visible ? '✓' : spinnerChar}</span>
                  <span>Parsing 14 financial spreadsheets... <span style={{ color: '#34D399', fontWeight: 600 }}>38,400 transaction rows loaded</span></span>
                </div>
              )}

              {/* Line 3: Synthesizing Components */}
              {line3Visible && (
                <div style={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#38BDF8' }}>{line4Visible ? '✓' : spinnerChar}</span>
                  <span>Synthesizing React + Vite architecture... <span style={{ color: '#E2E8F0', fontWeight: 600 }}>11 modular TSX components created</span></span>
                </div>
              )}

              {/* Line 4: Testing & Building */}
              {line4Visible && (
                <div style={{ color: '#94A3B8', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ color: '#38BDF8' }}>{line5Visible ? '✓' : spinnerChar}</span>
                  <span>Running unit test suite... <span style={{ color: '#34D399', fontWeight: 700 }}>4/4 tests passed (0 errors)</span></span>
                </div>
              )}

              {/* Line 5: READY FINAL PAYOFF */}
              {line5Visible && (
                <div
                  style={{
                    marginTop: 12,
                    padding: '16px 24px',
                    borderRadius: 14,
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1.5px solid rgba(52, 211, 153, 0.5)',
                    boxShadow: '0 0 30px rgba(16, 185, 129, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span style={{ color: '#34D399', fontSize: 24, textShadow: '0 0 12px #34D399' }}>●</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: 20 }}>
                      READY: <span style={{ color: '#6EE7B7' }}>http://localhost:5173</span>
                    </span>
                  </div>
                  <div style={{ color: '#34D399', fontSize: 14, fontWeight: 700, letterSpacing: '0.05em' }}>
                    EXECUTION: 0.42s · 0 TOKENS WASTED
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
