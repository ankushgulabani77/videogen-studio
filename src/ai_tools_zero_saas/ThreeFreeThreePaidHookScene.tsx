import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
} from 'remotion';

import {
  ClaudeLogo,
  OpenRouterLogo,
  LinuxLogo,
  WisprLogo,
  TriggerDevLogo,
  OpenAILogo,
  GeminiLogo,
  DeepSeekLogo,
  CursorLogo,
  MidjourneyLogo,
  ZapierLogo,
  TerminalIcon,
  OllamaLogo,
  CopilotLogo,
  VercelLogo,
  PhotosAppIcon,
  NotionAppIcon,
  AppStoreAppIcon,
  SettingsAppIcon,
  FinalCutAppIcon,
} from '../motion_master/shared/BrandLogos';

export const ThreeFreeThreePaidHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;

  // ---------------------------------------------------------------------------
  // TIMELINE STAGES (Second-to-Second matching hook_vo.mp3 @ 40.87s = 1226 frames)
  // Stage 1: Frames 0 - 135   (0.0s - 4.5s)   "After testing dozens of AI tools... let's be honest"
  // Stage 2: Frames 135 - 285 (4.5s - 9.5s)   "Most are complete junk... [📢 Noise] Honeycomb Matrix"
  // Stage 3: Frames 285 - 450 (9.5s - 15.0s)  "Half break on real projects... Dual Diagnostic Screens"
  // Stage 4: Frames 440 - 1000 (14.7s - 33.3s) "The 6 that matter: Hero Mac Studio / iPad Tablet Dossier"
  // Stage 5: Frames 825 - 1000 (27.5s - 33.3s) "Paid is Paid tension focus vs Free Catch"
  // Stage 6: Frames 990 - 1226 (33.0s - 40.9s) "Zoom into Tool #1: Real Terminal Claude Code"
  // ---------------------------------------------------------------------------

  // Continuous subtle Z-axis camera drift for cinematic weight
  const cameraZoom = interpolate(frame, [0, 1226], [1.0, 1.05], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#07090E',
        color: '#FFFFFF',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif',
        overflow: 'hidden',
        transform: `scale(${cameraZoom})`,
      }}
    >
      {/* Authentic Generated Voiceover */}
      <Audio src={staticFile('ai_tools_zero_saas/assets/audio/hook_vo.mp3')} />

      {/* Living background lighting, subtle vignette, and dark grid */}
      <LivingAtmosphere frame={frame} />

      {/* =====================================================================
          STAGE 1: 3D FLOATING BRAND ORBIT (Frames 0 - 145)
          ===================================================================== */}
      {frame < 145 && <StageOneBrandOrbit frame={frame} fps={fps} />}

      {/* =====================================================================
          STAGE 2: ISOMETRIC HONEYCOMB HEXAGON NOISE MATRIX (Frames 135 - 295)
          (Nate Herk 0:05 Exact Architecture: Honeycomb + Glowing Cyan/Red Rims)
          ===================================================================== */}
      {frame >= 135 && frame < 295 && <StageTwoHoneycombMatrix frame={frame} fps={fps} />}

      {/* =====================================================================
          STAGE 3: DUAL DIAGNOSTIC CARDS - BILLING VS CODE RUNTIME (Frames 285 - 450)
          ===================================================================== */}
      {frame >= 285 && frame < 450 && <StageThreeDiagnosticStress frame={frame} fps={fps} />}

      {/* =====================================================================
          STAGE 4 & 5: HERO APPLE MAC STUDIO / IPAD TABLET DOSSIER (Frames 440 - 1005)
          (Nate Herk 0:08-0:11 Exact Architecture: Safari Toolbar + Floating Dock)
          ===================================================================== */}
      {frame >= 440 && frame < 1005 && <StageFourHeroMacStudioWindow frame={frame} fps={fps} />}

      {/* =====================================================================
          STAGE 6: CINEMATIC ZOOM INTO TOOL #1 (CLAUDE CODE) (Frames 990 - 1226)
          ===================================================================== */}
      {frame >= 990 && <StageSixClaudeCodeZoom frame={frame} fps={fps} />}
    </AbsoluteFill>
  );
};

// =============================================================================
// SUB-COMPONENTS
// =============================================================================

/**
 * Living background with dark gradient, subtle moving light sweeps, and 1px grid lines
 */
const LivingAtmosphere: React.FC<{ frame: number }> = ({ frame }) => {
  const lightX = interpolate(frame, [0, 1226], [-10, 110]);
  const lightY = Math.sin(frame / 60) * 15;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 25%, #101522 0%, #07090E 75%, #030406 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: `${-10 + lightY}%`,
          left: `${lightX}%`,
          width: '55%',
          height: '140%',
          background:
            'radial-gradient(ellipse at center, rgba(0, 242, 254, 0.08) 0%, transparent 60%)',
          transform: 'rotate(-20deg)',
          filter: 'blur(70px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 160px rgba(0,0,0,0.88)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * STAGE 1: 3D Floating Brand Orbit (Nate Herk Style Opening)
 * 8 authentic brand capsules floating with clean non-overlapping positioning.
 */
const StageOneBrandOrbit: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const s = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const opacity = interpolate(frame, [0, 12, 132, 144], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const brands = [
    { name: 'OpenAI', icon: <OpenAILogo size={44} />, x: 280, y: 380, delay: 0 },
    { name: 'DeepSeek', icon: <DeepSeekLogo size={44} />, x: 720, y: 350, delay: 3 },
    { name: 'Anthropic', icon: <ClaudeLogo size={44} />, x: 1200, y: 350, delay: 6 },
    { name: 'Google Gemini', icon: <GeminiLogo size={44} />, x: 1640, y: 380, delay: 9 },
    { name: 'Cursor AI', icon: <CursorLogo size={44} />, x: 340, y: 720, delay: 12 },
    { name: 'Midjourney', icon: <MidjourneyLogo size={42} />, x: 780, y: 750, delay: 15 },
    { name: 'Wispr Flow', icon: <WisprLogo size={42} />, x: 1220, y: 720, delay: 18 },
    { name: 'Zapier AI', icon: <ZapierLogo size={42} />, x: 1620, y: 750, delay: 21 },
  ];

  return (
    <AbsoluteFill style={{ opacity }}>
      {/* Main Kinetic Headline */}
      <div
        style={{
          position: 'absolute',
          top: 55,
          left: 0,
          right: 0,
          textAlign: 'center',
          transform: `translateY(${interpolate(s, [0, 1], [-35, 0])}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '7px 22px',
            borderRadius: 999,
            backgroundColor: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            fontSize: 18,
            letterSpacing: 2.5,
            fontWeight: 700,
            color: '#94A3B8',
            marginBottom: 12,
            textTransform: 'uppercase',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#00F2FE' }} />
          FORENSIC MARKET AUDIT · 100+ AI ENGINES
        </div>
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            letterSpacing: -2,
            color: '#FFFFFF',
            textShadow: '0 8px 30px rgba(0,0,0,0.9)',
          }}
        >
          AFTER TESTING DOZENS OF AI TOOLS...
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            color: '#38BDF8',
            marginTop: 6,
            letterSpacing: 0.5,
          }}
        >
          Let's Be Completely Honest About What Actually Works
        </div>
      </div>

      {/* Floating 3D Brand Holographic Capsules */}
      {brands.map((b, i) => {
        const itemSpring = spring({
          frame: Math.max(0, frame - b.delay),
          fps,
          config: { damping: 13, stiffness: 100 },
        });
        const floatY = Math.sin((frame + i * 18) / 16) * 8;
        const floatX = Math.cos((frame + i * 22) / 20) * 5;

        return (
          <div
            key={b.name}
            style={{
              position: 'absolute',
              left: b.x + floatX,
              top: b.y + floatY,
              transform: `translate(-50%, -50%) scale(${interpolate(itemSpring, [0, 1], [0.4, 1])})`,
              opacity: itemSpring,
              padding: '16px 28px',
              borderRadius: 24,
              backgroundColor: 'rgba(16, 22, 36, 0.85)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 24px 50px rgba(0,0,0,0.7), inset 0 1px 1px rgba(255,255,255,0.1)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              backdropFilter: 'blur(20px)',
            }}
          >
            <div style={{ flexShrink: 0 }}>{b.icon}</div>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#F1F5F9',
                letterSpacing: 0.5,
              }}
            >
              {b.name}
            </span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * STAGE 2: ISOMETRIC HONEYCOMB HEXAGON NOISE MATRIX
 * Replicates Nate Herk's exact 0:05 frame (Image 1):
 * - Isometric 3D tilted plane
 * - Interlocking SVG hexagons with glowing Cyan and Red rims
 * - Authentic brand logos on rounded squircles
 * - Floating top [📢 Noise] dark glass pill badge
 */
const StageTwoHoneycombMatrix: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = frame - 135;
  const enterSpring = spring({ frame: localFrame, fps, config: { damping: 14 } });
  const isStrike = localFrame >= 25;
  const strikeSpring = spring({
    frame: Math.max(0, localFrame - 25),
    fps,
    config: { damping: 12, stiffness: 120 },
  });

  const opacity = interpolate(localFrame, [0, 10, 145, 158], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hexagon grid definitions (staggered columns matching Image 1)
  const hexTiles = [
    // Row 1 (Top)
    { x: 340, y: 220, isRed: false, icon: <CopilotLogo size={42} /> },
    { x: 580, y: 220, isRed: true, icon: <ZapierLogo size={40} /> },
    { x: 820, y: 220, isRed: true, icon: <ClaudeLogo size={42} /> },
    { x: 1060, y: 220, isRed: false, icon: <OpenAILogo size={42} /> },
    { x: 1300, y: 220, isRed: true, icon: <span style={{ fontSize: 13, fontWeight: 900, color: '#F87171', letterSpacing: 1 }}>HERMES AGENT</span> },

    // Row 2 (Middle - horizontally offset by 120px and down by 140px)
    { x: 220, y: 360, isRed: false, icon: <TerminalIcon size={40} /> },
    { x: 460, y: 360, isRed: false, icon: <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><VercelLogo size={22} /><span style={{ fontSize: 16, fontWeight: 800 }}>Vercel</span></div> },
    { x: 700, y: 360, isRed: false, icon: <CursorLogo size={40} /> },
    { x: 940, y: 360, isRed: true, icon: <span style={{ fontSize: 26 }}>🟠</span> },
    { x: 1180, y: 360, isRed: false, icon: <MidjourneyLogo size={40} /> },
    { x: 1420, y: 360, isRed: false, icon: <DeepSeekLogo size={40} /> },

    // Row 3 (Bottom)
    { x: 340, y: 500, isRed: true, icon: <div style={{ width: 34, height: 34, borderRadius: 8, backgroundColor: '#EF4444' }} /> },
    { x: 580, y: 500, isRed: true, icon: <span style={{ fontSize: 22 }}>📊</span> },
    { x: 820, y: 500, isRed: true, icon: <span style={{ fontSize: 22 }}>⚡</span> },
    { x: 1060, y: 500, isRed: false, isYellow: true, icon: <OllamaLogo size={52} /> },
    { x: 1300, y: 500, isRed: true, icon: <span style={{ fontSize: 22 }}>🧱</span> },
  ];

  return (
    <AbsoluteFill style={{ opacity, overflow: 'hidden' }}>
      {/* Top Floating [📢 Noise] Badge (Exact Image 1 Style) */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 120,
          zIndex: 50,
          transform: `scale(${interpolate(strikeSpring, [0, 1], [0.85, 1.0])})`,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 20,
            padding: '16px 44px',
            borderRadius: 999,
            backgroundColor: 'rgba(26, 12, 16, 0.92)',
            border: '2.5px solid #EF4444',
            boxShadow: '0 0 35px rgba(239, 68, 68, 0.55), 0 20px 40px rgba(0,0,0,0.8)',
            backdropFilter: 'blur(24px)',
          }}
        >
          <span style={{ fontSize: 32 }}>📢</span>
          <span
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: 1,
            }}
          >
            Noise
          </span>
        </div>
      </div>

      {/* ISOMETRIC 3D HEXAGON HONEYCOMB CONTAINER */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          perspective: 1100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 1700,
            height: 900,
            position: 'relative',
            transform: `perspective(1100px) rotateX(${interpolate(
              enterSpring,
              [0, 1],
              [35, 24]
            )}deg) rotateZ(-9deg) scale(${interpolate(enterSpring, [0, 1], [0.95, 1.05])})`,
          }}
        >
          {hexTiles.map((t, idx) => {
            const glowColor = t.isYellow
              ? '#FACC15'
              : t.isRed && isStrike
              ? '#EF4444'
              : '#00F2FE';

            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: t.x,
                  top: t.y,
                  width: 200,
                  height: 226,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* SVG Hexagon with Glowing Neon Rim */}
                <svg
                  width="200"
                  height="226"
                  viewBox="0 0 200 226"
                  style={{
                    filter: `drop-shadow(0 0 14px ${glowColor}66)`,
                  }}
                >
                  <polygon
                    points="100,6 192,58 192,168 100,220 8,168 8,58"
                    fill="#0D1117"
                    stroke={glowColor}
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Centered Squircle Badge with Authentic Logo */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: 110,
                    height: 110,
                    borderRadius: 28,
                    backgroundColor: t.isYellow ? '#FACC15' : '#000000',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.6)',
                  }}
                >
                  {t.icon}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * STAGE 3: Dual Diagnostic Screen Proof
 * Left: Real SaaS Billing Breakdown ($2,214.00/yr drain)
 * Right: Real Python pytest / execution failure & rate-limit breakage
 */
const StageThreeDiagnosticStress: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = frame - 285;
  const enterSpring = spring({ frame: localFrame, fps, config: { damping: 14 } });
  const opacity = interpolate(localFrame, [0, 12, 155, 168], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        padding: '50px 80px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Header */}
      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <div
          style={{
            fontSize: 20,
            letterSpacing: 3,
            fontWeight: 700,
            color: '#EF4444',
            marginBottom: 8,
            textTransform: 'uppercase',
          }}
        >
          CRITICAL BREAKDOWN POINT
        </div>
        <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: -1.5, color: '#FFFFFF' }}>
          Overpriced SaaS Wrappers · Fragile Demos
        </div>
      </div>

      {/* Side-by-side authentic proof windows */}
      <div
        style={{
          display: 'flex',
          gap: 40,
          flex: 1,
          transform: `translateY(${interpolate(enterSpring, [0, 1], [50, 0])}px)`,
        }}
      >
        {/* Left: Real SaaS Billing Markup */}
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            overflow: 'hidden',
            backgroundColor: '#0F1420',
            border: '2px solid rgba(239, 68, 68, 0.45)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
            position: 'relative',
          }}
        >
          <OffthreadVideo
            src={staticFile('ai_tools_zero_saas/assets/footage/00_live_saas_billing_breakdown.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '24px 30px',
              background: 'linear-gradient(transparent, rgba(7, 9, 14, 0.95) 70%)',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: 8,
                backgroundColor: 'rgba(239, 68, 68, 0.25)',
                border: '1px solid #EF4444',
                color: '#F87171',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 1,
                marginBottom: 8,
              }}
            >
              FATAL FLAW #1: $49/MO FOR $0.05 IN TOKENS
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#FFFFFF' }}>
              Overpriced wrappers charging 1,000% SaaS markups
            </div>
          </div>
        </div>

        {/* Right: Real Python Code & Project Breakage */}
        <div
          style={{
            flex: 1,
            borderRadius: 28,
            overflow: 'hidden',
            backgroundColor: '#0F1420',
            border: '2px solid rgba(245, 158, 11, 0.45)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
            position: 'relative',
          }}
        >
          <OffthreadVideo
            src={staticFile('ai_tools_zero_saas/assets/footage/02_real_pytest_pass.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '24px 30px',
              background: 'linear-gradient(transparent, rgba(7, 9, 14, 0.95) 70%)',
            }}
          >
            <div
              style={{
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: 8,
                backgroundColor: 'rgba(245, 158, 11, 0.25)',
                border: '1px solid #F59E0B',
                color: '#FBBF24',
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 1,
                marginBottom: 8,
              }}
            >
              FATAL FLAW #2: THE RATE-LIMIT CLIFF
            </div>
            <div style={{ fontSize: 26, fontWeight: 700, color: '#FFFFFF' }}>
              Browser chat caps your tokens right mid-project
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * STAGE 4 & 5: HERO APPLE MAC STUDIO / IPAD TABLET DOSSIER
 * Replicates Nate Herk's exact 0:08–0:11 frame (Image 2):
 * - Brilliant cyan specular top edge
 * - Authentic Safari toolbar (< > nav pill, view grid, share, tag, search)
 * - Glowing cyan capsule slots with squircle brand logos and italicized numbers (1, 2, 3 on left; 4, 5, 6 on right)
 * - Floating acrylic glass macOS dock with authentic native app icons (Photos, Notion, App Store, Settings, Final Cut Pro)
 */
const StageFourHeroMacStudioWindow: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = frame - 440;
  const enterSpring = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 85 } });

  // Progressive reveal triggers
  const showFree1 = localFrame >= 10;
  const showFree2 = localFrame >= 22;
  const showFree3 = localFrame >= 34;
  const showPaid1 = localFrame >= 46; // Claude Code CLI (Hero Engine)
  const showPaid2 = localFrame >= 58; // Linux VPS
  const showPaid3 = localFrame >= 70; // Frontier APIs

  // Stage 5 tension shift (frames 825+ = localFrame 385+)
  const isPaidFocus = frame >= 825;
  const paidFocusSpring = spring({
    frame: Math.max(0, frame - 825),
    fps,
    config: { damping: 13, stiffness: 100 },
  });

  const opacity = interpolate(localFrame, [0, 15, 550, 565], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity,
        padding: '24px 60px 48px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        perspective: 1200,
      }}
    >
      {/* Top Punch Headline */}
      <div style={{ textAlign: 'center', marginBottom: 14 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '5px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(0, 242, 254, 0.1)',
            border: '1px solid rgba(0, 242, 254, 0.3)',
            fontSize: 16,
            letterSpacing: 2,
            fontWeight: 800,
            color: '#00F2FE',
            marginBottom: 6,
            textTransform: 'uppercase',
          }}
        >
          THE 2026 PRODUCTION STACK
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, letterSpacing: -1.5, color: '#FFFFFF' }}>
          3 Free Tools · 3 Pro Paid Tools
        </div>
      </div>

      {/* =====================================================================
          HERO MAC STUDIO / IPAD TABLET WINDOW FRAME (EXACT IMAGE 2 REPLICA)
          ===================================================================== */}
      <div
        style={{
          width: '100%',
          maxWidth: 1620,
          flex: 1,
          borderRadius: 28,
          backgroundColor: '#12151B',
          // Intense Cyan Specular Top Rim (Exact Image 2 Effect)
          borderTop: '2px solid #00F2FE',
          borderLeft: '1px solid rgba(0, 242, 254, 0.3)',
          borderRight: '1px solid rgba(0, 242, 254, 0.3)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow:
            '0 0 40px rgba(0, 242, 254, 0.35), inset 0 2px 8px rgba(0, 242, 254, 0.4), 0 30px 90px rgba(0,0,0,0.95)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          transform: `translateY(${interpolate(enterSpring, [0, 1], [60, 0])}px) rotateX(${interpolate(
            enterSpring,
            [0, 1],
            [5, 2]
          )}deg)`,
        }}
      >
        {/* Safari / macOS Toolbar Header (Exact Image 2 Toolbar) */}
        <div
          style={{
            height: 56,
            padding: '0 24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          {/* Left: Traffic Lights + < > Navigation Pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* Traffic Lights */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <div style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: '#FF5F56' }} />
              <div style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: '#FFBD2E' }} />
              <div style={{ width: 13, height: 13, borderRadius: 7, backgroundColor: '#27C93F' }} />
            </div>

            {/* < > Navigation Pill Capsule */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '4px 14px',
                borderRadius: 8,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#94A3B8',
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              <span>‹</span>
              <span>›</span>
            </div>
          </div>

          {/* Center: Subtle Title */}
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: '#94A3B8',
              letterSpacing: 1.5,
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span style={{ color: '#00F2FE' }}>●</span> AI_TOOLS_DOSSIER_2026.app
          </div>

          {/* Right: Authentic macOS Safari Toolbar Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: '#94A3B8' }}>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>⊞</span>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>☰</span>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>◫</span>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>↑</span>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>🏷</span>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>···</span>
            <span style={{ fontSize: 16, cursor: 'pointer' }}>🔍</span>
          </div>
        </div>

        {/* Dashboard Content: 2 Columns */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            padding: '28px 40px 16px 40px',
            gap: 40,
          }}
        >
          {/* ================= LEFT COLUMN: 3 FREE TOOLS ================= */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              opacity: isPaidFocus ? interpolate(paidFocusSpring, [0, 1], [1, 0.65]) : 1,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#00F2FE', boxShadow: '0 0 10px #00F2FE' }} />
                <span style={{ fontSize: 22, fontWeight: 800, color: '#00F2FE', letterSpacing: 1, textTransform: 'uppercase' }}>
                  3 That Are 100% Free
                </span>
              </div>

              {/* Free Tool 1: Wispr Flow */}
              {showFree1 && (
                <CyanGlowToolSlot
                  slotNum={1}
                  icon={<WisprLogo size={40} />}
                  name="Wispr Flow"
                  detail="Voice Dictation · 180 WPM Free"
                  frame={localFrame - 10}
                  fps={fps}
                />
              )}

              {/* Free Tool 2: OpenRouter */}
              {showFree2 && (
                <CyanGlowToolSlot
                  slotNum={2}
                  icon={<OpenRouterLogo size={40} />}
                  name="Open router"
                  detail="Model Gateway · DeepSeek V3 for $0"
                  frame={localFrame - 22}
                  fps={fps}
                />
              )}

              {/* Free Tool 3: Trigger.dev */}
              {showFree3 && (
                <CyanGlowToolSlot
                  slotNum={3}
                  icon={<TriggerDevLogo size={40} />}
                  name="Trigger.dev v3"
                  detail="Background Jobs · 100K Runs for $0"
                  frame={localFrame - 34}
                  fps={fps}
                />
              )}
            </div>

            {/* Free Catch Tag */}
            {isPaidFocus && (
              <div
                style={{
                  padding: '14px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(239, 68, 68, 0.16)',
                  border: '1.5px solid rgba(239, 68, 68, 0.5)',
                  color: '#FCA5A5',
                  fontSize: 16,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <span>⚠️</span>
                <span>THE FREE CATCH: Local RAM Needed · Peak Queues · Setup Friction</span>
              </div>
            )}
          </div>

          {/* ================= RIGHT COLUMN: 3 PRO TOOLS (PAID) ================= */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#F59E0B', boxShadow: '0 0 10px #F59E0B' }} />
                <span style={{ fontSize: 22, fontWeight: 800, color: '#FBBF24', letterSpacing: 1, textTransform: 'uppercase' }}>
                  3 Pro Tools (Paid)
                </span>
              </div>

              {/* Paid Tool 4: Claude Code CLI (HERO ENGINE) */}
              {showPaid1 && (
                <CyanGlowToolSlot
                  slotNum={4}
                  icon={<div style={{ display: 'flex', gap: 4 }}><ClaudeLogo size={26} /><CopilotLogo size={26} /></div>}
                  name="Claude, Codex"
                  detail="Autonomous Terminal Agent · Repo Indexing"
                  isHeroGold={true}
                  frame={localFrame - 46}
                  fps={fps}
                />
              )}

              {/* Paid Tool 5: Headless Linux VPS (TEASER BLURRED) */}
              {showPaid2 && (
                <CyanGlowToolSlot
                  slotNum={5}
                  icon={<LinuxLogo size={40} />}
                  name="Hostinger VPS"
                  detail="$5/mo 24/7 Agent Host"
                  teaserLock={true}
                  frame={localFrame - 58}
                  fps={fps}
                />
              )}

              {/* Paid Tool 6: Pay-As-You-Go API Tokens (TEASER BLURRED) */}
              {showPaid3 && (
                <CyanGlowToolSlot
                  slotNum={6}
                  icon={<TerminalIcon size={40} />}
                  name="Frontier API Tokens"
                  detail="Pay-per-token Engine"
                  teaserLock={true}
                  frame={localFrame - 70}
                  fps={fps}
                />
              )}
            </div>

            {/* Paid is Paid Verdict Tag */}
            {isPaidFocus && (
              <div
                style={{
                  padding: '14px 20px',
                  borderRadius: 14,
                  backgroundColor: 'rgba(245, 158, 11, 0.22)',
                  border: '1.5px solid #F59E0B',
                  color: '#FDE68A',
                  fontSize: 17,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <span>✅</span>
                <span>PAID IS PAID: 99.9% Reliability · Instant Zero-Friction Delivery</span>
              </div>
            )}
          </div>
        </div>

        {/* =====================================================================
            FLOATING ACRYLIC GLASS MACOS DOCK (EXACT IMAGE 2 REPLICA)
            ===================================================================== */}
        <div
          style={{
            position: 'absolute',
            bottom: -28,
            left: '50%',
            transform: 'translateX(-50%)',
            height: 68,
            padding: '0 20px',
            borderRadius: 22,
            backgroundColor: 'rgba(26, 32, 44, 0.88)',
            borderTop: '1.5px solid rgba(255, 255, 255, 0.45)',
            borderLeft: '1px solid rgba(255, 255, 255, 0.15)',
            borderRight: '1px solid rgba(255, 255, 255, 0.15)',
            borderBottom: '1px solid rgba(0, 0, 0, 0.4)',
            boxShadow:
              '0 20px 50px rgba(0,0,0,0.85), inset 0 2px 4px rgba(255,255,255,0.2), 0 0 20px rgba(0, 242, 254, 0.15)',
            backdropFilter: 'blur(30px)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            zIndex: 60,
          }}
        >
          <PhotosAppIcon size={46} />
          <NotionAppIcon size={46} />
          <AppStoreAppIcon size={46} />
          <SettingsAppIcon size={46} />
          <FinalCutAppIcon size={46} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * REUSABLE CYAN GLOW CAPSULE SLOT (EXACT IMAGE 2 REPLICA)
 * - Intense glowing cyan border
 * - Rounded squircle icon on left
 * - Blurred / teaser text
 * - Big bold italicized number (1, 2, 3...) on right
 */
const CyanGlowToolSlot: React.FC<{
  slotNum: number;
  icon: React.ReactNode;
  name: string;
  detail: string;
  isHeroGold?: boolean;
  teaserLock?: boolean;
  frame: number;
  fps: number;
}> = ({ slotNum, icon, name, detail, isHeroGold, teaserLock, frame, fps }) => {
  const s = spring({ frame: Math.max(0, frame), fps, config: { damping: 14, stiffness: 110 } });
  const borderColor = isHeroGold ? '#F59E0B' : '#00F2FE';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '16px 24px',
        borderRadius: 22,
        backgroundColor: isHeroGold
          ? 'rgba(35, 25, 12, 0.75)'
          : 'rgba(8, 20, 28, 0.65)',
        border: `1.8px solid ${borderColor}`,
        boxShadow: `0 0 16px ${borderColor}55, inset 0 0 12px ${borderColor}22`,
        marginBottom: 20,
        transform: `translateX(${interpolate(s, [0, 1], [-25, 0])}px)`,
        opacity: s,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left: Rounded Squircle Icon Badge */}
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          backgroundColor: '#000000',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
        }}
      >
        {icon}
      </div>

      {/* Middle: Name & Detail with optional Teaser Blur */}
      <div
        style={{
          flex: 1,
          filter: teaserLock ? 'blur(3.5px)' : 'none',
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 700, color: '#FFFFFF' }}>{name}</div>
        <div style={{ fontSize: 15, color: '#94A3B8', marginTop: 3 }}>{detail}</div>
      </div>

      {/* Right: Big Bold Italicized Numeral (Exact Image 2 Style: 1, 2, 3...) */}
      <div
        style={{
          fontSize: 42,
          fontWeight: 900,
          fontStyle: 'italic',
          color: borderColor,
          textShadow: `0 0 12px ${borderColor}88`,
          flexShrink: 0,
          paddingRight: 6,
        }}
      >
        {slotNum}
      </div>
    </div>
  );
};

/**
 * STAGE 6: Cinematic Zoom into Tool #1 (Real Claude Code Terminal Screen Capture)
 * Pure 100% authentic terminal footage — zero talking heads, zero YouTuber faces!
 */
const StageSixClaudeCodeZoom: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const localFrame = frame - 990;
  const zoomSpring = spring({ frame: localFrame, fps, config: { damping: 13, stiffness: 85 } });
  const opacity = interpolate(localFrame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity, padding: 36 }}>
      {/* Full-screen authentic terminal window */}
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 32,
          overflow: 'hidden',
          border: '2px solid rgba(245, 158, 11, 0.65)',
          boxShadow: '0 30px 90px rgba(0,0,0,0.95), 0 0 60px rgba(245, 158, 11, 0.25)',
          position: 'relative',
          transform: `scale(${interpolate(zoomSpring, [0, 1], [0.94, 1.0])})`,
        }}
      >
        {/* Real Terminal Video */}
        <OffthreadVideo
          src={staticFile('ai_tools_zero_saas/assets/footage/01_real_claude_code_terminal.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />

        {/* Dave2D Floating Broadcast Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            left: 40,
            padding: '24px 36px',
            borderRadius: 24,
            backgroundColor: 'rgba(8, 11, 18, 0.94)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            backdropFilter: 'blur(24px)',
            boxShadow: '0 24px 50px rgba(0,0,0,0.85)',
            transform: `translateY(${interpolate(zoomSpring, [0, 1], [40, 0])}px)`,
            maxWidth: 820,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
            <ClaudeLogo size={36} />
            <div
              style={{
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: 2,
                color: '#F59E0B',
                textTransform: 'uppercase',
              }}
            >
              PAID PRO TOOL #1 · THE ENGINE
            </div>
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, color: '#FFFFFF', letterSpacing: -1 }}>
            Anthropic Claude Code CLI
          </div>
          <div style={{ fontSize: 20, color: '#94A3B8', marginTop: 6, lineHeight: 1.4 }}>
            Direct terminal execution · Autonomous codebase indexing · 90% prompt cache discount
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
