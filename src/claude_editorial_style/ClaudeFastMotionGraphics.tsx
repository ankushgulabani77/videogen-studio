import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Audio,
  staticFile,
} from "remotion";

// --- Color Palettes ---
const PALETTE = {
  terracotta: "#C35A44",
  terracottaLight: "#D97757",
  terracottaDark: "#9E3C27",
  deepPine: "#0B3B32",
  pineAccent: "#1B5E50",
  obsidian: "#14171A",
  parchment: "#EFECE6",
  porcelain: "#F5F5F7",
  pureWhite: "#FFFFFF",
  charcoal: "#1A1B22",
  softGray: "#E5E7EB",
  subtleBorder: "rgba(0, 0, 0, 0.08)",
  lightBorder: "rgba(255, 255, 255, 0.15)",
  accentBlue: "#2563EB",
  accentGreen: "#10B981",
};

// ==========================================
// SCENE 1: KINETIC EDITORIAL TITLE (0 - 4s)
// ==========================================
export const Scene1KineticTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for main title
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Badge spring
  const badgeSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  // 3D Card 1 spring
  const card1Spring = spring({
    frame: frame - 25,
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  // 3D Card 2 spring
  const card2Spring = spring({
    frame: frame - 38,
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  // Continuous subtle drift
  const driftY = interpolate(frame, [0, 120], [0, -15]);
  const sceneZoom = interpolate(frame, [80, 120], [1.0, 1.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(frame, [105, 120], [1, 0], {
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.terracotta,
        opacity: fadeOut,
        transform: `scale(${sceneZoom})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        fontFamily: "'Instrument Serif', Georgia, serif",
      }}
    >
      {/* Background radial ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 1400,
          height: 1400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.15) 80%)",
        }}
      />

      {/* Main Content Container */}
      <div
        style={{
          display: "flex",
          width: 1600,
          justifyContent: "space-between",
          alignItems: "center",
          transform: `translateY(${driftY}px)`,
          zIndex: 10,
        }}
      >
        {/* Left Typography Column */}
        <div style={{ maxWidth: 880 }}>
          {/* Eyebrow Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 20px",
              borderRadius: 30,
              backgroundColor: "rgba(255, 255, 255, 0.16)",
              backdropFilter: "blur(12px)",
              border: `1px solid ${PALETTE.lightBorder}`,
              transform: `scale(${Math.max(0, badgeSpring)})`,
              opacity: badgeSpring,
              marginBottom: 28,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "#FFFFFF",
              }}
            />
            <span
              style={{
                fontFamily:
                  "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 2.2,
                color: "#FFFFFF",
                textTransform: "uppercase",
              }}
            >
              Anthropic Masterclass
            </span>
          </div>

          {/* Title Mask Reveal */}
          <div style={{ overflow: "hidden", paddingBottom: 12 }}>
            <h1
              style={{
                fontSize: 94,
                lineHeight: 1.05,
                color: "#FFFFFF",
                margin: 0,
                fontWeight: 400,
                transform: `translateY(${(1 - titleSpring) * 90}px)`,
                letterSpacing: "-0.02em",
              }}
            >
              Working smarter <br />
              with Claude.
            </h1>
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontFamily:
                "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
              fontSize: 24,
              color: "rgba(255, 255, 255, 0.88)",
              marginTop: 20,
              lineHeight: 1.5,
              maxWidth: 620,
              opacity: interpolate(frame, [20, 45], [0, 1]),
              transform: `translateY(${interpolate(frame, [20, 45], [20, 0])}px)`,
            }}
          >
            Building full decks from scratch and editing them with microscopic
            precision.
          </div>
        </div>

        {/* Right 3D Fanning Deck Preview */}
        <div
          style={{
            position: "relative",
            width: 580,
            height: 480,
            perspective: 1200,
          }}
        >
          {/* Card 2 (Back) */}
          <div
            style={{
              position: "absolute",
              top: 50,
              right: 10,
              width: 480,
              height: 310,
              borderRadius: 18,
              backgroundColor: "#FAF9F6",
              boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
              transform: `rotateZ(${interpolate(card2Spring, [0, 1], [-18, 6])}deg) rotateX(12deg) translateY(${(1 - card2Spring) * 200}px)`,
              opacity: card2Spring,
              padding: 30,
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: PALETTE.terracotta,
                letterSpacing: 1.5,
              }}
            >
              SLIDE 02 // ARCHITECTURE
            </div>
            <div
              style={{
                fontSize: 28,
                marginTop: 12,
                color: PALETTE.charcoal,
                fontWeight: 600,
              }}
            >
              Multi-Agent Orchestration
            </div>
            <div
              style={{
                marginTop: 20,
                height: 100,
                backgroundColor: PALETTE.softGray,
                borderRadius: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#6B7280",
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
              }}
            >
              [Diagram: Live Orchestration Engine]
            </div>
          </div>

          {/* Card 1 (Front) */}
          <div
            style={{
              position: "absolute",
              top: 100,
              right: 60,
              width: 500,
              height: 320,
              borderRadius: 18,
              backgroundColor: "#FFFFFF",
              boxShadow: "0 35px 70px rgba(0,0,0,0.4)",
              transform: `rotateZ(${interpolate(card1Spring, [0, 1], [15, -4])}deg) rotateX(8deg) translateY(${(1 - card1Spring) * 240}px)`,
              opacity: card1Spring,
              padding: 32,
              boxSizing: "border-box",
              border: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  color: PALETTE.terracotta,
                  letterSpacing: 1.5,
                }}
              >
                SLIDE 01 // OVERVIEW
              </span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  backgroundColor: "#ECFDF5",
                  color: "#059669",
                  fontSize: 12,
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                }}
              >
                Generated by Claude
              </span>
            </div>
            <div
              style={{
                fontSize: 32,
                marginTop: 14,
                color: PALETTE.charcoal,
                fontWeight: 600,
              }}
            >
              Growth Strategy 2026
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 14,
                marginTop: 24,
              }}
            >
              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #F3F4F6",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 26,
                    fontWeight: 700,
                    color: PALETTE.terracotta,
                  }}
                >
                  3.4x
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#6B7280",
                    fontFamily: "'Inter', sans-serif",
                    marginTop: 4,
                  }}
                >
                  Workflow Speedup
                </div>
              </div>
              <div
                style={{
                  padding: 16,
                  borderRadius: 10,
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #F3F4F6",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#059669",
                  }}
                >
                  99.4%
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "#6B7280",
                    fontFamily: "'Inter', sans-serif",
                    marginTop: 4,
                  }}
                >
                  Template Precision
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 2: INTERACTIVE 3D WORKSPACE (4 - 8s)
// ==========================================
export const Scene2WorkspaceSprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  // Staggered metric cards
  const card1 = spring({
    frame: frame - 15,
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const card2 = spring({
    frame: frame - 28,
    fps,
    config: { damping: 12, stiffness: 130 },
  });
  const card3 = spring({
    frame: frame - 40,
    fps,
    config: { damping: 12, stiffness: 130 },
  });

  // Cursor motion
  const cursorX = interpolate(frame, [30, 85], [1400, 1680], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [30, 85], [820, 460], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickScale =
    frame > 85 && frame < 100
      ? interpolate(frame, [85, 92, 100], [1.0, 0.85, 1.0])
      : 1.0;

  // Camera continuous glide
  const camScale = interpolate(frame, [0, 120], [1.0, 1.06]);
  const camX = interpolate(frame, [40, 120], [0, -60]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.porcelain,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${camScale}) translateX(${camX}px)`,
        overflow: "hidden",
      }}
    >
      {/* Workspace App Window */}
      <div
        style={{
          width: 1720,
          height: 940,
          borderRadius: 20,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 25px 70px rgba(0,0,0,0.12)",
          border: `1px solid ${PALETTE.subtleBorder}`,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          transform: `scale(${interpolate(enterSpring, [0, 1], [0.92, 1.0])}) translateY(${(1 - enterSpring) * 60}px)`,
          opacity: enterSpring,
        }}
      >
        {/* App Top Toolbar */}
        <div
          style={{
            height: 64,
            borderBottom: `1px solid ${PALETTE.subtleBorder}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            backgroundColor: "#FCFCFD",
          }}
        >
          {/* Window dots & title */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#FF5F56",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#FFBD2E",
                }}
              />
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#27C93F",
                }}
              />
            </div>
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: "#4B5563",
              }}
            >
              PowerPoint // Executive_Briefing_Deck.pptx
            </div>
          </div>

          {/* Right Status */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 20,
                backgroundColor: "#F3F4F6",
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                color: "#4B5563",
              }}
            >
              Auto-saved
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 20,
                backgroundColor: "rgba(195, 90, 68, 0.1)",
                color: PALETTE.terracotta,
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: PALETTE.terracotta,
                }}
              />
              Claude Connected
            </div>
          </div>
        </div>

        {/* Workspace Body Split: 65% Presentation / 35% Claude Panel */}
        <div style={{ flex: 1, display: "flex" }}>
          {/* Left 65% Slide Canvas */}
          <div
            style={{
              flex: "0 0 65%",
              backgroundColor: "#F9FAFB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 40,
              borderRight: `1px solid ${PALETTE.subtleBorder}`,
            }}
          >
            {/* The Active Slide */}
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: "#FFFFFF",
                borderRadius: 14,
                boxShadow: "0 10px 30px rgba(0,0,0,0.06)",
                border: "1px solid #E5E7EB",
                padding: 50,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: PALETTE.terracotta,
                  }}
                >
                  EXECUTIVE SUMMARY
                </div>
                <div
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: 48,
                    color: PALETTE.charcoal,
                    marginTop: 8,
                  }}
                >
                  Unlocking High-Velocity AI Workflows
                </div>
              </div>

              {/* 3 Kinetic Metric Cards */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 20,
                }}
              >
                {/* Card 1 */}
                <div
                  style={{
                    padding: 24,
                    borderRadius: 12,
                    backgroundColor: "#F9FAFB",
                    border: "1px solid #E5E7EB",
                    transform: `translateY(${(1 - card1) * 40}px)`,
                    opacity: card1,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 38,
                      fontWeight: 800,
                      color: PALETTE.terracotta,
                    }}
                  >
                    84%
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: "#4B5563",
                      marginTop: 8,
                    }}
                  >
                    Reduction in Manual Deck Assembly
                  </div>
                </div>

                {/* Card 2 */}
                <div
                  style={{
                    padding: 24,
                    borderRadius: 12,
                    backgroundColor: "#F9FAFB",
                    border: "1px solid #E5E7EB",
                    transform: `translateY(${(1 - card2) * 40}px)`,
                    opacity: card2,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 38,
                      fontWeight: 800,
                      color: "#059669",
                    }}
                  >
                    100%
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: "#4B5563",
                      marginTop: 8,
                    }}
                  >
                    Brand Color & Font Compliance
                  </div>
                </div>

                {/* Card 3 */}
                <div
                  style={{
                    padding: 24,
                    borderRadius: 12,
                    backgroundColor: "#F9FAFB",
                    border: "1px solid #E5E7EB",
                    transform: `translateY(${(1 - card3) * 40}px)`,
                    opacity: card3,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 38,
                      fontWeight: 800,
                      color: PALETTE.accentBlue,
                    }}
                  >
                    4.2x
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      color: "#4B5563",
                      marginTop: 8,
                    }}
                  >
                    Faster Stakeholder Turnaround
                  </div>
                </div>
              </div>

              {/* Footer slide note */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "#9CA3AF",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  borderTop: "1px solid #F3F4F6",
                  paddingTop: 16,
                }}
              >
                <span>Confidential // Board Deck November 2026</span>
                <span>Slide 3 of 18</span>
              </div>
            </div>
          </div>

          {/* Right 35% Claude Panel */}
          <div
            style={{
              flex: "0 0 35%",
              backgroundColor: "#FFFFFF",
              padding: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    backgroundColor: PALETTE.terracotta,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FFFFFF",
                    fontWeight: 700,
                  }}
                >
                  ✦
                </div>
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: PALETTE.charcoal,
                  }}
                >
                  Claude Assistant
                </span>
              </div>

              {/* Chat bubble */}
              <div
                style={{
                  padding: 18,
                  borderRadius: 14,
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #E5E7EB",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 15,
                  lineHeight: 1.5,
                  color: "#374151",
                }}
              >
                I've formatted this summary slide using your corporate master
                template. Would you like me to connect external data files?
              </div>
            </div>

            {/* Target Button that gets clicked */}
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 12,
                backgroundColor: PALETTE.terracotta,
                color: "#FFFFFF",
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                cursor: "pointer",
                transform: `scale(${clickScale})`,
                boxShadow: "0 8px 20px rgba(195, 90, 68, 0.3)",
              }}
            >
              <span>+ Connect External Data</span>
            </div>
          </div>
        </div>
      </div>

      {/* Human Cursor */}
      <div
        style={{
          position: "absolute",
          top: cursorY,
          left: cursorX,
          zIndex: 999,
          pointerEvents: "none",
          transform: `scale(${clickScale})`,
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.3))" }}
        >
          <path
            d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36z"
            fill="#111827"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 3: DEEP PINE MACRO TYPING (8 - 12s)
// ==========================================
export const Scene3PineConsole: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  // Typewriter effect
  const fullText = "Upload research report and extract Q3 key metrics...";
  const charsShown = Math.min(
    fullText.length,
    Math.floor(interpolate(frame, [15, 80], [0, fullText.length]))
  );
  const currentText = fullText.slice(0, charsShown);
  const cursorBlink = Math.floor(frame / 8) % 2 === 0;

  // 3 feature pills
  const pill1 = spring({
    frame: frame - 45,
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const pill2 = spring({
    frame: frame - 55,
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const pill3 = spring({
    frame: frame - 65,
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.deepPine,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background architectural grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating Macro Console Card */}
      <div
        style={{
          width: 1100,
          borderRadius: 24,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
          padding: 44,
          boxSizing: "border-box",
          transform: `scale(${enterSpring}) translateY(${(1 - enterSpring) * 50}px)`,
          opacity: enterSpring,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                backgroundColor: PALETTE.terracotta,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: 20,
              }}
            >
              ✦
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: PALETTE.charcoal,
                }}
              >
                Claude Context Console
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  color: "#6B7280",
                }}
              >
                Multimodal Context Window // 200k tokens
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "6px 14px",
              borderRadius: 20,
              backgroundColor: "#ECFDF5",
              color: "#059669",
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            ● Ready for Input
          </div>
        </div>

        {/* Input Text Area with Live Typing */}
        <div
          style={{
            minHeight: 120,
            borderRadius: 16,
            backgroundColor: "#F9FAFB",
            border: `2px solid ${PALETTE.terracotta}`,
            padding: 24,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 24,
              color: PALETTE.charcoal,
              fontWeight: 500,
            }}
          >
            {currentText}
          </span>
          {cursorBlink && (
            <span
              style={{
                display: "inline-block",
                width: 3,
                height: 28,
                backgroundColor: PALETTE.terracotta,
                marginLeft: 4,
              }}
            />
          )}
        </div>

        {/* 3 Capabilities Pills Underneath */}
        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 28,
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              color: "#6B7280",
              letterSpacing: 1,
            }}
          >
            SUPPORTED WORKFLOWS:
          </span>

          <div
            style={{
              padding: "10px 18px",
              borderRadius: 30,
              backgroundColor: "#F3F4F6",
              border: "1px solid #E5E7EB",
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: PALETTE.charcoal,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transform: `scale(${pill1})`,
              opacity: pill1,
            }}
          >
            <span>📄</span> Reference Files
          </div>

          <div
            style={{
              padding: "10px 18px",
              borderRadius: 30,
              backgroundColor: "#F3F4F6",
              border: "1px solid #E5E7EB",
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: PALETTE.charcoal,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transform: `scale(${pill2})`,
              opacity: pill2,
            }}
          >
            <span>⚡</span> Live Data Feeds
          </div>

          <div
            style={{
              padding: "10px 18px",
              borderRadius: 30,
              backgroundColor: "#F3F4F6",
              border: "1px solid #E5E7EB",
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: PALETTE.charcoal,
              display: "flex",
              alignItems: "center",
              gap: 8,
              transform: `scale(${pill3})`,
              opacity: pill3,
            }}
          >
            <span>📊</span> Slide Master Sync
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 4: BUTTON CLICK & DROPDOWN (12 - 16s)
// ==========================================
export const Scene4ButtonClick: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Button hover & press
  const isHovered = frame > 15;
  const isPressed = frame >= 30 && frame <= 42;
  const btnScale = isPressed ? 0.92 : isHovered ? 1.05 : 1.0;

  // Expanding ripple wave on click
  const rippleProgress = interpolate(frame, [30, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleOpacity = interpolate(frame, [30, 60], [0.8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dropdown reveal spring
  const dropdownSpring = spring({
    frame: frame - 35,
    fps,
    config: { damping: 13, stiffness: 150 },
  });

  // Cursor glide
  const curX = interpolate(frame, [0, 30], [700, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curY = interpolate(frame, [0, 30], [750, 480], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.obsidian,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "relative", width: 600, height: 500 }}>
        {/* The Action Plus Button */}
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 230,
            width: 140,
            height: 64,
            borderRadius: 32,
            backgroundColor: PALETTE.terracotta,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            color: "#FFFFFF",
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 700,
            boxShadow: "0 15px 40px rgba(195, 90, 68, 0.45)",
            transform: `scale(${btnScale})`,
            zIndex: 20,
          }}
        >
          <span style={{ fontSize: 26, lineHeight: 1 }}>+</span>
          <span>Upload</span>

          {/* Click Ripple Halo */}
          {frame >= 30 && (
            <div
              style={{
                position: "absolute",
                width: 140,
                height: 64,
                borderRadius: 32,
                border: "3px solid #FFFFFF",
                transform: `scale(${1 + rippleProgress * 1.5})`,
                opacity: rippleOpacity,
                pointerEvents: "none",
              }}
            />
          )}
        </div>

        {/* Elastic Dropdown Popover */}
        {frame >= 35 && (
          <div
            style={{
              position: "absolute",
              top: 280,
              left: 140,
              width: 320,
              backgroundColor: "#FFFFFF",
              borderRadius: 18,
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
              padding: 12,
              zIndex: 30,
              transform: `scale(${dropdownSpring}) translateY(${(1 - dropdownSpring) * -20}px)`,
              opacity: dropdownSpring,
              transformOrigin: "top center",
            }}
          >
            {/* Item 1 (Selected) */}
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 12,
                backgroundColor: "rgba(195, 90, 68, 0.12)",
                color: PALETTE.terracotta,
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span style={{ fontSize: 18 }}>📄</span>
              <span>Upload PDF / Data</span>
            </div>

            {/* Item 2 */}
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 12,
                color: PALETTE.charcoal,
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 4,
              }}
            >
              <span style={{ fontSize: 18 }}>☁️</span>
              <span>Google Drive</span>
            </div>

            {/* Item 3 */}
            <div
              style={{
                padding: "14px 18px",
                borderRadius: 12,
                color: PALETTE.charcoal,
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 500,
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginTop: 4,
              }}
            >
              <span style={{ fontSize: 18 }}>🔌</span>
              <span>Model Context Protocol</span>
            </div>
          </div>
        )}
      </div>

      {/* Human Cursor */}
      <div
        style={{
          position: "absolute",
          top: curY,
          left: curX,
          zIndex: 999,
          pointerEvents: "none",
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          style={{ filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }}
        >
          <path
            d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.36z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 5: 3D DOCUMENT PARALLAX FLY-IN (16 - 20s)
// ==========================================
export const Scene5DocumentFlyIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Document 1 spring
  const doc1 = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const doc2 = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const doc3 = spring({
    frame: frame - 30,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Docking animation at the end
  const dockProgress = interpolate(frame, [70, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.parchment,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        perspective: 1400,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          textAlign: "center",
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 54,
          color: PALETTE.charcoal,
        }}
      >
        Ingesting Raw Primary Data
      </div>

      {/* 3 Stacking / Fanning 3D Document Cards */}
      <div
        style={{
          position: "relative",
          width: 700,
          height: 440,
          marginTop: 40,
        }}
      >
        {/* Doc 3: Internal Analysis */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 50,
            width: 480,
            height: 280,
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 20px 50px rgba(0,0,0,0.12)",
            padding: 28,
            boxSizing: "border-box",
            border: "1px solid #E5E7EB",
            transform: `rotateZ(-8deg) translateY(${(1 - doc3) * 300}px)`,
            opacity: doc3,
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: "#D97706",
            }}
          >
            📊 INTERNAL_ANALYSIS_2026.PPTX
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 22,
              fontWeight: 600,
              marginTop: 10,
              color: PALETTE.charcoal,
            }}
          >
            Q3 Board Meeting Transcripts
          </div>
        </div>

        {/* Doc 2: Data Export CSV */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 110,
            width: 480,
            height: 280,
            borderRadius: 16,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
            padding: 28,
            boxSizing: "border-box",
            border: "1px solid #E5E7EB",
            transform: `rotateZ(6deg) translateY(${(1 - doc2) * 300}px)`,
            opacity: doc2,
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              color: "#059669",
            }}
          >
            📈 REVENUE_EXPORT_METRICS.CSV
          </div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 22,
              fontWeight: 600,
              marginTop: 10,
              color: PALETTE.charcoal,
            }}
          >
            Telemetry & Retention Matrix
          </div>
        </div>

        {/* Doc 1: Research Report PDF (Front Hero) */}
        <div
          style={{
            position: "absolute",
            top: 100,
            left: 80,
            width: 520,
            height: 300,
            borderRadius: 18,
            backgroundColor: "#FFFFFF",
            boxShadow: "0 35px 80px rgba(0,0,0,0.22)",
            padding: 32,
            boxSizing: "border-box",
            border: `2px solid ${PALETTE.terracotta}`,
            transform: `translateY(${interpolate(doc1, [0, 1], [300, 0]) + dockProgress * 60}px) scale(${1 - dockProgress * 0.15})`,
            opacity: doc1,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                color: PALETTE.terracotta,
              }}
            >
              📄 RESEARCH_REPORT.PDF
            </span>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 12,
                backgroundColor: "rgba(195, 90, 68, 0.1)",
                color: PALETTE.terracotta,
                fontSize: 12,
                fontWeight: 700,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              4.8 MB // Ready
            </span>
          </div>

          <div
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 32,
              marginTop: 14,
              color: PALETTE.charcoal,
            }}
          >
            Global Enterprise AI Adoption Index
          </div>

          {/* Mini preview lines */}
          <div
            style={{
              marginTop: 20,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div
              style={{
                height: 8,
                backgroundColor: "#F3F4F6",
                borderRadius: 4,
                width: "90%",
              }}
            />
            <div
              style={{
                height: 8,
                backgroundColor: "#F3F4F6",
                borderRadius: 4,
                width: "75%",
              }}
            />
            <div
              style={{
                height: 8,
                backgroundColor: "#F3F4F6",
                borderRadius: 4,
                width: "60%",
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 6: DYNAMIC SLIDE GENERATION (20 - 24s)
// ==========================================
export const Scene6SlideGeneration: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Growth animation for dynamic bar charts
  const bar1 = spring({
    frame: frame - 10,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const bar2 = spring({
    frame: frame - 20,
    fps,
    config: { damping: 12, stiffness: 100 },
  });
  const bar3 = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#FAF9F6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Generated Master Slide Result */}
      <div
        style={{
          width: 1440,
          height: 810,
          borderRadius: 20,
          backgroundColor: "#FFFFFF",
          boxShadow: "0 30px 90px rgba(0,0,0,0.1)",
          border: "1px solid #E5E7EB",
          padding: 60,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Header */}
        <div>
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 2,
              color: PALETTE.terracotta,
            }}
          >
            SYNTHESIZED INSIGHTS
          </div>
          <div
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 56,
              color: PALETTE.charcoal,
              marginTop: 10,
            }}
          >
            Direct ROI of Claude Integrated Workflows
          </div>
        </div>

        {/* Dynamic Animated Bar Chart */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-around",
            height: 320,
            padding: "0 40px",
            borderBottom: "2px solid #E5E7EB",
          }}
        >
          {/* Bar 1 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#6B7280",
              }}
            >
              {Math.round(bar1 * 42)}m
            </span>
            <div
              style={{
                width: 120,
                height: interpolate(bar1, [0, 1], [0, 140]),
                backgroundColor: "#E5E7EB",
                borderRadius: "10px 10px 0 0",
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "#6B7280",
                fontWeight: 600,
              }}
            >
              Manual Slides
            </span>
          </div>

          {/* Bar 2 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 20,
                fontWeight: 800,
                color: "#9CA3AF",
              }}
            >
              {Math.round(bar2 * 18)}m
            </span>
            <div
              style={{
                width: 120,
                height: interpolate(bar2, [0, 1], [0, 90]),
                backgroundColor: "#CBD5E1",
                borderRadius: "10px 10px 0 0",
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                color: "#6B7280",
                fontWeight: 600,
              }}
            >
              Generic AI
            </span>
          </div>

          {/* Bar 3 (Hero Claude) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 22,
                fontWeight: 800,
                color: PALETTE.terracotta,
              }}
            >
              {Math.round(bar3 * 4)}m
            </span>
            <div
              style={{
                width: 120,
                height: interpolate(bar3, [0, 1], [0, 240]),
                backgroundColor: PALETTE.terracotta,
                borderRadius: "10px 10px 0 0",
                boxShadow: "0 10px 30px rgba(195, 90, 68, 0.4)",
              }}
            />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                color: PALETTE.terracotta,
                fontWeight: 700,
              }}
            >
              Claude Studio
            </span>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            color: "#6B7280",
          }}
        >
          <span>Source: Anthropic Engineering Benchmarks (November 2026)</span>
          <span
            style={{
              padding: "6px 16px",
              borderRadius: 20,
              backgroundColor: "#ECFDF5",
              color: "#059669",
              fontWeight: 700,
            }}
          >
            ✓ Verified Template Fidelity
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// MASTER TIMELINE: FAST MOTION GRAPHICS (720 FRAMES)
// ==========================================
export const ClaudeFastMotionMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {/* Scene 1: Kinetic Title (0 - 4s) */}
      <Sequence from={0} durationInFrames={120}>
        <Scene1KineticTitle />
      </Sequence>

      {/* Scene 2: Interactive 3D Workspace (4 - 8s) */}
      <Sequence from={120} durationInFrames={120}>
        <Scene2WorkspaceSprint />
      </Sequence>

      {/* Scene 3: Deep Pine Macro Typing (8 - 12s) */}
      <Sequence from={240} durationInFrames={120}>
        <Scene3PineConsole />
      </Sequence>

      {/* Scene 4: Action Plus Button & Ripple Dropdown (12 - 16s) */}
      <Sequence from={360} durationInFrames={120}>
        <Scene4ButtonClick />
      </Sequence>

      {/* Scene 5: 3D Document Parallax Fly-In (16 - 20s) */}
      <Sequence from={480} durationInFrames={120}>
        <Scene5DocumentFlyIn />
      </Sequence>

      {/* Scene 6: Dynamic Slide Generation & Bar Charts (20 - 24s) */}
      <Sequence from={600} durationInFrames={120}>
        <Scene6SlideGeneration />
      </Sequence>

      {/* Synchronized Voiceover (-14 LUFS) */}
      <Audio
        src={staticFile("claude_editorial_style/assets/audio/vo_norm.wav")}
        volume={1.0}
      />

      {/* Subtle Ambient Acoustic Background Ducked to 0.08 */}
      <Audio
        src={staticFile("claude_editorial_style/assets/audio/soundtrack.mp3")}
        volume={0.08}
      />
    </AbsoluteFill>
  );
};
