import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Native03MobileRemoteControl: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera drift
  const scale = interpolate(frame, [0, 900], [1.0, 1.03], { extrapolateRight: 'clamp' });
  const cameraRotY = interpolate(frame, [0, 900], [-0.5, 0.5]);

  // Terminal command typing: frames 10 to 80
  const cmd = 'claude /remote-control';
  const typedCount = Math.floor(
    interpolate(frame, [15, 80], [0, cmd.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedCmd = cmd.slice(0, typedCount);

  // Tunnel handshake frames 90 to 200
  const isTunnelActive = frame >= 120;
  const isMobileConnected = frame >= 210;

  // Mobile prompt injection animation:
  // Starts typing at frame 380, completes at frame 500, sends at frame 540
  const mobilePrompt = 'hotfix: add Redis cache fallback to /api/auth';
  const mobileTypedCount = Math.floor(
    interpolate(frame, [380, 510], [0, mobilePrompt.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const mobileTypedText = mobilePrompt.slice(0, mobileTypedCount);
  const isMobileSent = frame >= 540;
  const isDesktopPatched = frame >= 600;

  // Braille spinner
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinner = brailleChars[Math.floor(frame / 4) % brailleChars.length];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090A0D',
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
      {/* Background radial highlight */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '30%',
          width: 1100,
          height: 700,
          background: 'radial-gradient(circle, rgba(217, 119, 87, 0.12) 0%, rgba(9, 10, 13, 0) 70%)',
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
          {/* Left Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: isMobileConnected ? '#10B981' : '#F59E0B',
                boxShadow: `0 0 12px ${isMobileConnected ? '#10B981' : '#F59E0B'}`,
              }}
            />
            <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
              CLAUDE CODE // MOBILE REMOTE CONTROL &amp; PROMPT INJECTION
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
              TLS 1.3 ENCRYPTED BRIDGE
            </div>
          </div>

          {/* Right Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 12 }}>
            <div style={{ color: '#94A3B8' }}>
              DESKTOP NODE: <span style={{ color: '#FFFFFF', fontWeight: 600 }}>MacBook Pro (M3 Max)</span>
            </div>
            <div style={{ color: '#94A3B8' }}>
              REMOTE CLIENT: <span style={{ color: '#10B981', fontWeight: 600 }}>iPhone 16 Pro (Paired)</span>
            </div>
            <div
              style={{
                backgroundColor: isDesktopPatched ? 'rgba(16, 185, 129, 0.2)' : 'rgba(217, 119, 87, 0.2)',
                color: isDesktopPatched ? '#10B981' : '#D97757',
                padding: '4px 12px',
                borderRadius: 6,
                fontWeight: 700,
              }}
            >
              {isDesktopPatched ? '✓ HOTFIX INJECTED & COMPILED' : 'BIDIRECTIONAL SYNC ACTIVE'}
            </div>
          </div>
        </div>

        {/* Core Side-by-Side View */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '62% 38%', gap: 16, minHeight: 0 }}>
          {/* Left: Desktop Terminal */}
          <div
            style={{
              backgroundColor: 'rgba(15, 17, 23, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
            }}
          >
            {/* Window Bar */}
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
                  desktop-terminal — zsh — ~/projects/enterprise-app
                </span>
              </div>
              <div style={{ fontSize: 11, color: '#64748B' }}>PORT: 5173 · LIVE</div>
            </div>

            {/* Terminal Body */}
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
              {/* Command line */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: '#D97757', fontWeight: 700 }}>dev@macbook-pro</span>
                <span style={{ color: '#64748B' }}>:~$</span>
                <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{typedCmd}</span>
              </div>

              {/* Tunnel logs */}
              {isTunnelActive && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ color: '#38BDF8' }}>
                    🔐 Initializing End-to-End Encrypted Tunnel...
                  </div>
                  <div style={{ color: '#94A3B8', fontSize: 11, marginLeft: 16 }}>
                    Session ID: <code style={{ color: '#F1F5F9' }}>ssn_ctl_9941_alpha</code> · Curve25519 Key Exchange
                  </div>
                  <div style={{ color: '#94A3B8', fontSize: 11, marginLeft: 16 }}>
                    Public Relay: <code style={{ color: '#38BDF8' }}>https://claude.ai/mobile-remote/9941</code>
                  </div>
                  <div style={{ color: '#10B981', fontWeight: 600, marginLeft: 16 }}>
                    ✓ Remote pairing complete. iPhone 16 Pro authenticated with full terminal write permissions.
                  </div>
                </div>
              )}

              {/* Running Dev Server */}
              {isTunnelActive && (
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ color: '#94A3B8', fontSize: 11 }}>
                    [vite v5.4.1] dev server running at:
                  </div>
                  <div style={{ color: '#10B981', fontSize: 12, fontWeight: 700 }}>
                    ➜ Local: http://localhost:5173/
                  </div>
                  <div style={{ color: '#64748B', fontSize: 11 }}>
                    [17:23:04] watching for file changes...
                  </div>
                </div>
              )}

              {/* Mobile Prompt Injected Event on Desktop */}
              {isMobileSent && (
                <div
                  style={{
                    backgroundColor: 'rgba(217, 119, 87, 0.1)',
                    border: '1px solid rgba(217, 119, 87, 0.4)',
                    borderRadius: 8,
                    padding: '10px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ color: '#D97757', fontWeight: 700, fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span>📲</span>
                    <span>[Remote Event] Prompt Injected via iPhone 16 Pro:</span>
                  </div>
                  <div style={{ color: '#FFFFFF', fontWeight: 600, fontSize: 13, marginLeft: 24 }}>
                    &quot;{mobilePrompt}&quot;
                  </div>
                  {isDesktopPatched && (
                    <div style={{ color: '#10B981', fontSize: 11, marginLeft: 24, marginTop: 4 }}>
                      ➜ Claude Code applied patch to <code style={{ color: '#38BDF8' }}>src/api/auth.ts</code> (2 files modified)
                      <br />
                      ➜ [vite] hmr update /src/api/auth.ts in 28ms · 0 errors
                    </div>
                  )}
                </div>
              )}

              {/* Bottom status */}
              <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10, fontSize: 11, color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#10B981' }}>● Tunnel Heartbeat: 12ms ping</span>
                <span>Payload encrypted</span>
              </div>
            </div>
          </div>

          {/* Right: Realistic Mobile Phone Mockup */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: 320,
                height: 600,
                backgroundColor: '#000000',
                borderRadius: 44,
                border: '4px solid #27272A',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), inset 0 0 4px rgba(255, 255, 255, 0.2)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {/* Dynamic Island / Notch */}
              <div
                style={{
                  position: 'absolute',
                  top: 10,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 90,
                  height: 22,
                  backgroundColor: '#000000',
                  borderRadius: 20,
                  zIndex: 20,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 8px',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#1C1917' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#0284C7', opacity: 0.8 }} />
              </div>

              {/* Mobile Status Bar */}
              <div
                style={{
                  height: 38,
                  padding: '10px 18px 0 18px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  zIndex: 10,
                }}
              >
                <span>9:41</span>
                <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Mobile App Header */}
              <div
                style={{
                  padding: '10px 16px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 6,
                      backgroundColor: '#D97757',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    ✶
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#FFFFFF' }}>Claude Code Remote</div>
                    <div style={{ fontSize: 9, color: '#10B981' }}>● MacBook Pro M3 Max</div>
                  </div>
                </div>
                <div style={{ fontSize: 9, color: '#64748B' }}>AES-256</div>
              </div>

              {/* Mobile Mirrored Terminal Feed */}
              <div
                style={{
                  flex: 1,
                  padding: '12px',
                  fontSize: 10,
                  fontFamily: 'monospace',
                  color: '#CBD5E1',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ color: '#64748B', fontSize: 9 }}>[STREAMING MIRROR]</div>
                {isTunnelActive && (
                  <div style={{ color: '#38BDF8', fontSize: 9.5 }}>
                    ➜ dev server active on port 5173
                  </div>
                )}
                {isTunnelActive && (
                  <div style={{ color: '#94A3B8', fontSize: 9.5 }}>
                    watching 42 workspace files
                  </div>
                )}

                {/* Sent message bubble from mobile */}
                {isMobileSent && (
                  <div
                    style={{
                      alignSelf: 'flex-end',
                      backgroundColor: '#D97757',
                      color: '#FFFFFF',
                      padding: '8px 12px',
                      borderRadius: '12px 12px 2px 12px',
                      fontSize: 10,
                      fontWeight: 600,
                      maxWidth: '90%',
                      marginTop: 'auto',
                    }}
                  >
                    {mobilePrompt}
                  </div>
                )}

                {/* Response bubble from Claude on mobile */}
                {isDesktopPatched && (
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#F1F5F9',
                      padding: '8px 12px',
                      borderRadius: '12px 12px 12px 2px',
                      fontSize: 9.5,
                      maxWidth: '90%',
                    }}
                  >
                    <span style={{ color: '#10B981', fontWeight: 700 }}>✓ Hotfix Applied!</span>
                    <br />
                    Redis fallback added to /api/auth. HMR updated in 28ms.
                  </div>
                )}
              </div>

              {/* Mobile Chat Prompt Input Bar */}
              <div
                style={{
                  padding: '10px 12px 18px 12px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  backgroundColor: 'rgba(20, 20, 24, 0.95)',
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: 20,
                    padding: '8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ fontSize: 10, color: mobileTypedText ? '#FFFFFF' : '#64748B', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {isMobileSent ? 'Message Claude Code...' : mobileTypedText || 'Message Claude Code...'}
                  </span>
                  <div
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: '50%',
                      backgroundColor: mobileTypedText && !isMobileSent ? '#D97757' : 'rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontSize: 11,
                    }}
                  >
                    ↑
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
