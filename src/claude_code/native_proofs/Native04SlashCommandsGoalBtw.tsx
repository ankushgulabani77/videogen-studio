import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Native04SlashCommandsGoalBtw: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera drift
  const scale = interpolate(frame, [0, 1200], [1.0, 1.03], { extrapolateRight: 'clamp' });
  const cameraRotY = interpolate(frame, [0, 1200], [0.5, -0.5]);

  // Phase 1: /btw command (frames 0 to 500)
  const isPhase1 = frame < 510;
  const btwCmd = '/btw what files were changed in the last commit?';
  const btwTypedCount = Math.floor(
    interpolate(frame, [20, 140], [0, btwCmd.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const btwTypedText = btwCmd.slice(0, btwTypedCount);
  const showBtwPopup = frame >= 150 && frame < 490;

  // Background indexing task progress (continuous through phase 1)
  const bgProgress = Math.floor(
    interpolate(frame, [0, 500], [28, 64], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const bgFilesIndexed = Math.floor(
    interpolate(frame, [0, 500], [70000, 160000], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Phase 2: /goal command (frames 510 to 1200)
  const goalCmd = '/goal pass all integration tests';
  const goalTypedCount = Math.floor(
    interpolate(frame, [520, 600], [0, goalCmd.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const goalTypedText = goalCmd.slice(0, goalTypedCount);
  const isGoalStarted = frame >= 610;

  // Goal stages
  const isStage1Edit = frame >= 630;
  const isStage2Fail = frame >= 730;
  const isStage3Patch = frame >= 840;
  const isStage4Pass = frame >= 960;
  const isStage5Exit0 = frame >= 1080;

  // Braille spinner
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinner = brailleChars[Math.floor(frame / 4) % brailleChars.length];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090A0E',
        color: '#ECEBE4',
        fontFamily: '"JetBrains Mono", "SF Mono", Consolas, monospace',
        perspective: 1400,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        padding: 28,
        boxSizing: 'border-box',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: -150,
          left: '20%',
          width: 1100,
          height: 600,
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(9, 10, 14, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Container */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) rotateY(${cameraRotY}deg)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Top Master HUD Bar */}
        <div
          style={{
            height: 64,
            backgroundColor: 'rgba(18, 20, 27, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 14,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6)',
            flexShrink: 0,
          }}
        >
          {/* Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: isStage5Exit0 ? '#10B981' : '#38BDF8',
                boxShadow: `0 0 12px ${isStage5Exit0 ? '#10B981' : '#38BDF8'}`,
              }}
            />
            <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
              CLAUDE CODE // SLASH COMMANDS: /btw &amp; /goal
            </div>
            <div
              style={{
                fontSize: 11,
                backgroundColor: 'rgba(56, 189, 248, 0.15)',
                color: '#38BDF8',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                padding: '3px 10px',
                borderRadius: 20,
                fontWeight: 600,
              }}
            >
              {isPhase1 ? 'NON-BLOCKING SIDE-QUERY (/btw)' : 'AUTONOMOUS SELF-HEALING LOOP (/goal)'}
            </div>
          </div>

          {/* Mode Pill */}
          <div
            style={{
              backgroundColor: isStage5Exit0 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.06)',
              border: `1px solid ${isStage5Exit0 ? '#10B981' : 'rgba(255, 255, 255, 0.12)'}`,
              color: isStage5Exit0 ? '#10B981' : '#CBD5E1',
              padding: '6px 14px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {isStage5Exit0 ? '✓ ALL GOAL CONSTRAINTS SATISFIED' : isPhase1 ? 'BACKGROUND TASK RUNNING' : 'AUTONOMOUS LOOP ACTIVE'}
          </div>
        </div>

        {/* Main Terminal Window */}
        <div
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 17, 23, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 16,
            display: 'flex',
            flexDirection: 'column',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Window Header */}
          <div
            style={{
              height: 42,
              backgroundColor: 'rgba(22, 25, 34, 0.95)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '0 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#10B981' }} />
              <span style={{ marginLeft: 12, fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>
                terminal — claude-code — ~/projects/api-gateway (main*)
              </span>
            </div>
            <div style={{ fontSize: 11, color: '#64748B' }}>
              {isPhase1 ? 'BACKGROUND WORKER: ACTIVE' : 'AUTONOMOUS SUBAGENT: ENGAGED'}
            </div>
          </div>

          {/* Window Body */}
          <div
            style={{
              flex: 1,
              padding: '20px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              fontSize: 12,
              lineHeight: 1.5,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {isPhase1 ? (
              <>
                {/* Background active process */}
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: 10,
                    padding: '12px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#F59E0B', fontWeight: 700 }}>
                      <span>{spinner}</span>
                      <span>[Background Job #41] Heavy Rust AST Compilation &amp; Codebase Indexing</span>
                    </div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{bgProgress}% Complete</div>
                  </div>
                  {/* Progress bar */}
                  <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
                    <div style={{ width: `${bgProgress}%`, height: '100%', backgroundColor: '#F59E0B' }} />
                  </div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>
                    Indexed {bgFilesIndexed.toLocaleString()} / 250,000 AST nodes · Worker running without blocking terminal IO
                  </div>
                </div>

                {/* Prompt Line for /btw */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                  <span style={{ color: '#38BDF8', fontWeight: 700 }}>workspace@gateway</span>
                  <span style={{ color: '#64748B' }}>:~$</span>
                  <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{btwTypedText}</span>
                  {frame < 150 && <span style={{ display: 'inline-block', width: 8, height: 16, backgroundColor: '#38BDF8' }} />}
                </div>

                {/* Floating Non-Blocking /btw Side-Chat Popover Card */}
                {showBtwPopup && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 130,
                      right: 28,
                      width: 580,
                      backgroundColor: 'rgba(20, 24, 34, 0.98)',
                      border: '1px solid rgba(56, 189, 248, 0.4)',
                      borderRadius: 12,
                      padding: '16px 20px',
                      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 20px rgba(56, 189, 248, 0.15)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                      zIndex: 10,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#38BDF8', fontWeight: 700, fontSize: 13 }}>
                        <span>⚡</span>
                        <span>/btw Instant Side-Query (Isolated Thread · 24ms)</span>
                      </div>
                      <div style={{ fontSize: 10, color: '#10B981', backgroundColor: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: 4 }}>
                        0 CONTEXT POLLUTION
                      </div>
                    </div>

                    <div style={{ color: '#E2E8F0', fontSize: 12, fontWeight: 600 }}>
                      commit 4f981ca: &quot;feat(auth): add OAuth2 refresh token rotation&quot;
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11, color: '#94A3B8' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#F1F5F9' }}>src/auth/jwt.ts</span>
                        <span style={{ color: '#10B981' }}>+48 lines, -12 lines</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#F1F5F9' }}>src/db/migrations/20261106_auth.sql</span>
                        <span style={{ color: '#10B981' }}>+18 lines, -0 lines</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#F1F5F9' }}>tests/auth.test.ts</span>
                        <span style={{ color: '#10B981' }}>+84 lines, -4 lines</span>
                      </div>
                    </div>

                    <div style={{ fontSize: 10, color: '#64748B', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 6 }}>
                      Main background indexing task continued uninterrupted · Press ESC or continue typing
                    </div>
                  </div>
                )}
              </>
            ) : (
              /* Phase 2: /goal autonomous loop */
              <>
                {/* Command Line */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#D97757', fontWeight: 700 }}>workspace@gateway</span>
                  <span style={{ color: '#64748B' }}>:~$</span>
                  <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{goalTypedText}</span>
                  {frame < 610 && <span style={{ display: 'inline-block', width: 8, height: 16, backgroundColor: '#D97757' }} />}
                </div>

                {isGoalStarted && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                    {/* Stage 1: Edit */}
                    {isStage1Edit && (
                      <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ color: '#38BDF8', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span>[1/4 EDIT]</span>
                          <span>Claude Code inspecting integration test requirements in tests/auth.spec.ts</span>
                        </div>
                        <div style={{ color: '#94A3B8', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                          Modifying src/auth/jwt.ts: updating verifyToken() expiration threshold logic
                        </div>
                      </div>
                    )}

                    {/* Stage 2: Test Fail */}
                    {isStage2Fail && (
                      <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.35)', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ color: '#EF4444', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span>[2/4 TEST FAIL]</span>
                          <span>vitest run tests/integration — 1 suite failed</span>
                        </div>
                        <div style={{ color: '#FCA5A5', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                          FAIL tests/auth.spec.ts &gt; rejects expired token with 401 Unauthorized
                          <br />
                          AssertionError: expected 500 (Unhandled TokenExpiredError) to be 401
                        </div>
                      </div>
                    )}

                    {/* Stage 3: Diagnose & Auto-Patch */}
                    {isStage3Patch && (
                      <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.35)', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ color: '#F59E0B', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span>[3/4 DIAGNOSE &amp; AUTO-PATCH]</span>
                          <span>Autonomous Loop: Caught unhandled exception in middleware pipeline</span>
                        </div>
                        <div style={{ color: '#CBD5E1', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                          ➜ Wrapping jwt.verify in try/catch block with explicit HTTP 401 response header
                          <br />
                          ➜ AST patch applied automatically to src/auth/jwt.ts
                        </div>
                      </div>
                    )}

                    {/* Stage 4: Test Pass */}
                    {isStage4Pass && (
                      <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.35)', borderRadius: 8, padding: '10px 14px' }}>
                        <div style={{ color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span>[4/4 TEST PASS]</span>
                          <span>Re-running: vitest run tests/integration — 100% GREEN</span>
                        </div>
                        <div style={{ color: '#6EE7B7', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                          ✓ tests/auth.spec.ts (14 tests passed) · ✓ tests/api.spec.ts (28 tests passed)
                          <br />
                          All 42 integration test suites passed in 1.18s
                        </div>
                      </div>
                    )}

                    {/* Stage 5: Exit Code 0 */}
                    {isStage5Exit0 && (
                      <div
                        style={{
                          backgroundColor: 'rgba(16, 185, 129, 0.15)',
                          border: '1px solid #10B981',
                          borderRadius: 8,
                          padding: '12px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#FFFFFF', fontWeight: 700 }}>
                          <span style={{ fontSize: 18 }}>✨</span>
                          <span>Goal Achieved: &quot;pass all integration tests&quot; · Exit Code: 0</span>
                        </div>
                        <div style={{ color: '#10B981', fontWeight: 800, fontSize: 12 }}>
                          0 HUMAN INTERVENTIONS REQUIRED
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {/* Bottom Terminal Status */}
            <div
              style={{
                marginTop: 'auto',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                paddingTop: 10,
                fontSize: 11,
                color: '#64748B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <span style={{ color: isStage5Exit0 ? '#10B981' : '#38BDF8' }}>
                {isPhase1
                  ? '● Non-blocking background worker active · Terminal responsive'
                  : isStage5Exit0
                  ? '● Autonomous loop terminated with exit code 0 (Success)'
                  : '● Autonomous self-healing loop iterating...'}
              </span>
              <span>Claude Code Engine v2.4</span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
