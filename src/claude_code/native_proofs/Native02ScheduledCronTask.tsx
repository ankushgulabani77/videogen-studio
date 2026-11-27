import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Native02ScheduledCronTask: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle continuous camera push
  const scale = interpolate(frame, [0, 900], [1.0, 1.03], { extrapolateRight: 'clamp' });
  const cameraRotY = interpolate(frame, [0, 900], [0.6, -0.4]);

  // Clock progression:
  // Frames 0 to 240: 07:59:56 -> 07:59:59
  // Frame 240 (4.0s mark): 08:00:00 AM!
  // Frames 240 to 900: 08:00:01 -> 08:00:11 AM
  const secondsElapsed = Math.floor(frame / 60);
  let timeString = '07:59:56 AM';
  let isTriggered = false;

  if (frame < 60) {
    timeString = '07:59:57 AM';
  } else if (frame < 120) {
    timeString = '07:59:58 AM';
  } else if (frame < 240) {
    timeString = '07:59:59 AM';
  } else {
    isTriggered = true;
    const s = Math.floor((frame - 240) / 60);
    const secStr = s < 10 ? `0${s}` : `${s}`;
    timeString = `08:00:${secStr} AM`;
  }

  // Braille spinner character
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinner = brailleChars[Math.floor(frame / 4) % brailleChars.length];

  // Execution phases
  const step1Calendar = frame >= 270;
  const step2Inbox = frame >= 380;
  const step3Github = frame >= 480;
  const step4Artifact = frame >= 560;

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
      {/* Background Glow */}
      <div
        style={{
          position: 'absolute',
          top: -150,
          right: '15%',
          width: 900,
          height: 600,
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.12) 0%, rgba(9, 10, 14, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Moving Container */}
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
        {/* Top Header Bar */}
        <div
          style={{
            height: 68,
            backgroundColor: 'rgba(17, 20, 28, 0.95)',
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
          {/* Left Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: isTriggered ? '#10B981' : '#F59E0B',
                boxShadow: `0 0 14px ${isTriggered ? '#10B981' : '#F59E0B'}`,
              }}
            />
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
                AUTONOMOUS SCHEDULER // BACKGROUND CRON ENGINE
              </div>
              <div style={{ fontSize: 11, color: '#94A3B8' }}>
                Cron Spec: <code style={{ color: '#38BDF8' }}>0 8 * * *</code> · Standalone Agent Daemon
              </div>
            </div>
          </div>

          {/* Precision Clock Display */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                backgroundColor: isTriggered ? 'rgba(16, 185, 129, 0.12)' : 'rgba(255, 255, 255, 0.05)',
                border: `1px solid ${isTriggered ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.12)'}`,
                padding: '8px 18px',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <span style={{ fontSize: 12, color: isTriggered ? '#10B981' : '#94A3B8' }}>SYSTEM CLOCK</span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: isTriggered ? '#10B981' : '#FFFFFF',
                  fontFamily: 'monospace',
                }}
              >
                {timeString}
              </span>
            </div>

            <div
              style={{
                fontSize: 12,
                backgroundColor: isTriggered ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.15)',
                color: isTriggered ? '#10B981' : '#F59E0B',
                border: `1px solid ${isTriggered ? '#10B981' : '#F59E0B'}`,
                padding: '6px 14px',
                borderRadius: 20,
                fontWeight: 700,
              }}
            >
              {isTriggered ? '⚡ TRIGGERED AT 08:00:00' : 'STANDBY · AWAITING 08:00:00'}
            </div>
          </div>
        </div>

        {/* Core Dual Split View */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '50% 50%', gap: 16, minHeight: 0 }}>
          {/* Left: Scheduler & Execution Log */}
          <div
            style={{
              backgroundColor: 'rgba(15, 17, 24, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                height: 42,
                backgroundColor: 'rgba(21, 24, 34, 0.95)',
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
                  scheduler_daemon.log — claude cron worker
                </span>
              </div>
              <div style={{ fontSize: 11, color: '#64748B' }}>ZERO HUMAN INPUT REQUIRED</div>
            </div>

            {/* Content */}
            <div
              style={{
                flex: 1,
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                fontSize: 12,
                lineHeight: 1.5,
              }}
            >
              {/* Task Configuration Card */}
              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 10,
                  padding: '12px 16px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: '#FFFFFF', fontSize: 13 }}>Daily 8:00 AM Executive Briefing</div>
                  <div style={{ color: '#94A3B8', fontSize: 11, marginTop: 2 }}>
                    Recurring schedule · Next: Today 08:00:00 AM · Exact timing enabled
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: isTriggered ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                    color: isTriggered ? '#10B981' : '#CBD5E1',
                    padding: '4px 10px',
                    borderRadius: 6,
                    fontWeight: 700,
                    fontSize: 11,
                  }}
                >
                  {isTriggered ? 'ACTIVE RUNNING' : 'SCHEDULED'}
                </div>
              </div>

              {/* Execution Steps */}
              {isTriggered ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                  <div style={{ color: '#38BDF8', fontWeight: 600, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span>⚡ [08:00:00.042] Cron trigger hit exact wall-clock deadline. Spawning background agent...</span>
                  </div>

                  {step1Calendar && (
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
                      <div style={{ color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span>✓</span>
                        <span>Google Calendar API: Synced 4 Scheduled Meetings</span>
                      </div>
                      <div style={{ color: '#94A3B8', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                        09:30 Exec Sync · 11:00 Model Architecture · 14:00 Customer Demo · 16:30 Infra Review
                      </div>
                    </div>
                  )}

                  {step2Inbox && (
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
                      <div style={{ color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span>✓</span>
                        <span>Gmail Priority API: Triaged 14 Unread Inbound Threads</span>
                      </div>
                      <div style={{ color: '#94A3B8', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                        3 flagged as URGENT (Anthropic API invoice tier, SecOps certificate, VP signoff)
                      </div>
                    </div>
                  )}

                  {step3Github && (
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '10px 14px' }}>
                      <div style={{ color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span>✓</span>
                        <span>GitHub Enterprise: Codebase Health & PR Audit</span>
                      </div>
                      <div style={{ color: '#94A3B8', fontSize: 11, marginLeft: 20, marginTop: 2 }}>
                        3 PRs merged overnight · 0 breaking build failures on main
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: 10, color: '#64748B' }}>
                  <div style={{ fontSize: 28 }}>⏱️</div>
                  <div>Awaiting trigger at 08:00:00 AM</div>
                  <div style={{ fontSize: 11 }}>Autonomous cron daemon running in sleep state (0% CPU usage)</div>
                </div>
              )}

              {/* Status footer */}
              {isTriggered && (
                <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10, fontSize: 11, color: '#10B981' }}>
                  ● Autonomous workflow executed in 1.24s · Synthesizing morning digest...
                </div>
              )}
            </div>
          </div>

          {/* Right: Compiled Markdown Artifact */}
          <div
            style={{
              backgroundColor: 'rgba(16, 18, 26, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
            }}
          >
            {/* Artifact Tab Bar */}
            <div
              style={{
                height: 42,
                backgroundColor: 'rgba(22, 25, 36, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span>🌅</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF' }}>
                  daily_executive_briefing.md
                </span>
                <span
                  style={{
                    fontSize: 10,
                    backgroundColor: 'rgba(56, 189, 248, 0.15)',
                    color: '#38BDF8',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    padding: '2px 8px',
                    borderRadius: 12,
                    fontWeight: 600,
                  }}
                >
                  AUTONOMOUS ARTIFACT
                </span>
              </div>
              <div style={{ fontSize: 11, color: '#64748B' }}>CREATED: 08:00:01 AM</div>
            </div>

            {/* Artifact Document Body */}
            <div
              style={{
                flex: 1,
                padding: '22px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                overflow: 'hidden',
                fontSize: 12,
                color: '#CBD5E1',
              }}
            >
              {step4Artifact ? (
                <>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>
                      # Executive Morning Briefing
                    </div>
                    <div style={{ fontSize: 11, color: '#94A3B8', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
                      Triggered autonomously by cron schedule at 08:00:00 AM · All integrations passed
                    </div>
                  </div>

                  {/* Section 1: Agenda */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ fontWeight: 700, color: '#38BDF8', fontSize: 13 }}>
                      📅 1. Today&apos;s Focus Schedule (4 Key Meetings)
                    </div>
                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: 10, borderRadius: 6, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                        <span style={{ color: '#F8FAFC', fontWeight: 600 }}>09:30 AM — Executive Product Sync</span>
                        <span style={{ color: '#10B981' }}>Confirmed (4 attendees)</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
                        <span style={{ color: '#F8FAFC', fontWeight: 600 }}>02:00 PM — Enterprise Customer Demo</span>
                        <span style={{ color: '#38BDF8' }}>Slide deck pre-loaded</span>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Priority Emails */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ fontWeight: 700, color: '#F59E0B', fontSize: 13 }}>
                      🚨 2. High Priority Inbound Action Items
                    </div>
                    <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.08)', borderLeft: '3px solid #F59E0B', padding: '8px 12px', borderRadius: 4, fontSize: 11 }}>
                      <div style={{ fontWeight: 700, color: '#FDE68A' }}>Anthropic Enterprise API Tier Upgrade Notice</div>
                      <div style={{ color: '#D1D5DB', marginTop: 2 }}>
                        Provisioning approved for 10M TPM Claude 3.5 Sonnet batch API allocation.
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Engineering Health */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ fontWeight: 700, color: '#10B981', fontSize: 13 }}>
                      💻 3. Engineering & Deployment Status
                    </div>
                    <div style={{ fontSize: 11, color: '#CBD5E1' }}>
                      Main branch: <span style={{ color: '#10B981', fontWeight: 700 }}>100% HEALTHY (All 68 tests passing)</span>. 0 production alerts in last 24h.
                    </div>
                  </div>

                  {/* Bottom Verification Badge */}
                  <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11, color: '#10B981', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span>✓</span>
                      <span>Morning briefing artifact compiled in 1.4s</span>
                    </div>
                    <div style={{ color: '#94A3B8' }}>Next Trigger: Tomorrow 08:00 AM</div>
                  </div>
                </>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, gap: 10, color: '#64748B' }}>
                  <div style={{ fontSize: 24 }}>{isTriggered ? spinner : '📄'}</div>
                  <div>{isTriggered ? 'Compiling morning briefing artifact...' : 'Artifact standby'}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
