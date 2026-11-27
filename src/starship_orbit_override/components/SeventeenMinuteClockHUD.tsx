import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  FONT_BODY,
  FONT_MONO,
  FONT_SANS,
  useStarshipFonts,
} from "../loadFonts";

export const SeventeenMinuteClockHUD: React.FC = () => {
  useStarshipFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Live Millisecond Countdown (Tabular-Nums Locked)
  const totalCentiseconds = Math.max(0, 97957 - frame * 3);
  const mins = String(Math.floor(totalCentiseconds / 6000)).padStart(2, "0");
  const secs = String(
    Math.floor((totalCentiseconds % 6000) / 100)
  ).padStart(2, "0");
  const cs = String(totalCentiseconds % 100).padStart(2, "0");

  // Constant live motion parameters
  const pulse = Math.sin(frame * 0.15);
  const radarSweep = (frame * 5) % 1000;
  const shipPosT = Math.min(1.0, 0.15 + (frame / 727) * 0.85);

  // Ship position along orbital bezier curve
  // P0 = (120, 360), P1 = (380, 160), P2 = (620, 220), P3 = (940, 260)
  const shipX =
    Math.pow(1 - shipPosT, 3) * 120 +
    3 * Math.pow(1 - shipPosT, 2) * shipPosT * 380 +
    3 * (1 - shipPosT) * Math.pow(shipPosT, 2) * 620 +
    Math.pow(shipPosT, 3) * 940;

  const shipY =
    Math.pow(1 - shipPosT, 3) * 360 +
    3 * Math.pow(1 - shipPosT, 2) * shipPosT * 160 +
    3 * (1 - shipPosT) * Math.pow(shipPosT, 2) * 220 +
    Math.pow(shipPosT, 3) * 260;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080B11",
        color: "#F8FAFC",
        fontFamily: FONT_BODY,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 72px",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px), radial-gradient(circle at 0% 100%, rgba(0, 229, 255, 0.08) 0%, transparent 50%)",
        backgroundSize: "32px 32px, 100% 100%",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* GIANT TOP HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "40px",
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "inline-block",
              padding: "8px 20px",
              background: "rgba(0, 229, 255, 0.12)",
              border: "1.5px solid rgba(0, 229, 255, 0.35)",
              borderRadius: "999px",
              fontFamily: FONT_MONO,
              fontSize: "20px",
              fontWeight: 700,
              color: "#00E5FF",
              marginBottom: "12px",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            STARBASE MISSION CONTROL · COMMITMENT GATE T+ 17:00
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: "46px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            17-MINUTE ABORT DECISION HORIZON
          </div>
        </div>

        {/* Hero Top Right Warning Pill */}
        <div
          style={{
            padding: "16px 28px",
            background: "rgba(239, 68, 68, 0.12)",
            border: "1.5px solid rgba(239, 68, 68, 0.4)",
            borderRadius: "16px",
            textAlign: "right",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "18px",
              fontWeight: 700,
              color: "#94A3B8",
              letterSpacing: "0.08em",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            FLIGHT RULE OVERRIDE COMMIT
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "28px",
              fontWeight: 800,
              color: "#EF4444",
              lineHeight: 1.0,
              whiteSpace: "nowrap",
            }}
          >
            PRE-FLIGHT RULE REJECTED
          </div>
        </div>
      </div>

      {/* MAIN 2-COLUMN DISPLAY (LEFT: TIMER & VERDICTS, RIGHT: MASSIVE DIVERGENCE MAP) */}
      <div
        style={{
          display: "flex",
          gap: "36px",
          alignItems: "stretch",
          flex: 1,
          margin: "24px 0",
        }}
      >
        {/* LEFT COLUMN: TIMER + TRAJECTORY A/B (WIDTH: 680px) */}
        <div
          style={{
            width: "680px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            flexShrink: 0,
          }}
        >
          {/* GIANT DIGITAL COUNTDOWN CLOCK */}
          <div
            style={{
              padding: "24px 32px",
              background: "rgba(12, 17, 28, 0.85)",
              border: "1.5px solid rgba(0, 229, 255, 0.35)",
              borderRadius: "18px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: "20px",
                fontWeight: 700,
                color: "#94A3B8",
                letterSpacing: "0.08em",
                whiteSpace: "nowrap",
              }}
            >
              TIME REMAINING UNTIL DISPOSAL COMMIT
            </div>

            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: "92px",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                lineHeight: 0.95,
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {mins}:{secs}
              <span style={{ fontSize: "56px", color: "#00E5FF" }}>.{cs}</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginTop: "4px",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#EF4444",
                  boxShadow: `0 0 ${8 + pulse * 4}px #EF4444`,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#94A3B8",
                  whiteSpace: "nowrap",
                }}
              >
                AUTOMATIC DISPOSAL TARGET: SOUTHERN INDIAN OCEAN
              </span>
            </div>
          </div>

          {/* CARD A: DEFAULT FLIGHT RULE (REJECTED) */}
          <div
            style={{
              padding: "20px 28px",
              background: "rgba(239, 68, 68, 0.08)",
              border: "1.5px solid rgba(239, 68, 68, 0.35)",
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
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
                  fontFamily: FONT_SANS,
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#EF4444",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                TRAJECTORY A: DEFAULT FLIGHT RULE
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  background: "rgba(239, 68, 68, 0.25)",
                  border: "1px solid #EF4444",
                  borderRadius: "6px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#EF4444",
                  whiteSpace: "nowrap",
                }}
              >
                REJECTED
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "170px 1fr",
                rowGap: "6px",
                fontFamily: FONT_MONO,
                fontSize: "18px",
              }}
            >
              <span style={{ color: "#94A3B8" }}>IMPACT SITE:</span>
              <span style={{ color: "#F8FAFC", fontWeight: 700 }}>
                Southern Indian Ocean (28°S, 82°E)
              </span>
              <span style={{ color: "#94A3B8" }}>HARDWARE:</span>
              <span style={{ color: "#EF4444", fontWeight: 700 }}>
                100% Ship 31 Destruction
              </span>
              <span style={{ color: "#94A3B8" }}>ORBITAL DATA:</span>
              <span style={{ color: "#F8FAFC", fontWeight: 700 }}>
                Zero Relight Telemetry Gathered
              </span>
            </div>
          </div>

          {/* CARD B: MUSK OVERRIDE (EXECUTED) */}
          <div
            style={{
              padding: "20px 28px",
              background: "rgba(0, 229, 255, 0.08)",
              border: "1.5px solid rgba(0, 229, 255, 0.35)",
              borderRadius: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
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
                  fontFamily: FONT_SANS,
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#00E5FF",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                TRAJECTORY B: FIRST-PRINCIPLES OVERRIDE
              </span>
              <span
                style={{
                  padding: "4px 12px",
                  background: "rgba(0, 229, 255, 0.25)",
                  border: "1px solid #00E5FF",
                  borderRadius: "6px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#00E5FF",
                  whiteSpace: "nowrap",
                }}
              >
                EXECUTED
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "170px 1fr",
                rowGap: "6px",
                fontFamily: FONT_MONO,
                fontSize: "18px",
              }}
            >
              <span style={{ color: "#94A3B8" }}>BURN PROFILE:</span>
              <span style={{ color: "#00E5FF", fontWeight: 700 }}>
                Vacuum Raptor In-Space Relight
              </span>
              <span style={{ color: "#94A3B8" }}>ORBIT VELOCITY:</span>
              <span style={{ color: "#F8FAFC", fontWeight: 700 }}>
                Mach 27 (28,000 km/h)
              </span>
              <span style={{ color: "#94A3B8" }}>PERIGEE TARGET:</span>
              <span style={{ color: "#10B981", fontWeight: 700 }}>
                +155.0 km Orbital Insertion
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MASSIVE FULL-BLEED AEROSPACE DIVERGENCE MAP */}
        <div
          style={{
            flex: 1,
            position: "relative",
            background: "rgba(10, 14, 24, 0.90)",
            border: "1.5px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "20px",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "24px 32px",
          }}
        >
          {/* MAP HEADER */}
          <div
            style={{
              width: "100%",
              boxSizing: "border-box",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: "18px",
                fontWeight: 700,
                color: "#94A3B8",
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              ORBITAL PROJECTION & DISPERSION TRACK
            </div>

            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  color: "#EF4444",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: "16px",
                    height: "3px",
                    background: "#EF4444",
                  }}
                />
                TRAJECTORY A (ABORT)
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  color: "#00E5FF",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: "16px",
                    height: "3px",
                    background: "#00E5FF",
                  }}
                />
                TRAJECTORY B (LEO INSERTION)
              </div>
            </div>
          </div>

          {/* SVG TACTICAL ORBITAL DIVERGENCE CANVAS */}
          <svg
            width="100%"
            height="460"
            viewBox="0 0 1000 460"
            style={{ overflow: "visible" }}
          >
            <defs>
              {/* Earth Curvature Gradient */}
              <linearGradient id="earthGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.25" />
                <stop offset="30%" stopColor="#0284C7" stopOpacity="0.10" />
                <stop offset="100%" stopColor="#0B132B" stopOpacity="0.0" />
              </linearGradient>

              {/* Trajectory B Cyan Glow */}
              <linearGradient id="cyanArc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#00E5FF" stopOpacity="1.0" />
              </linearGradient>
            </defs>

            {/* CURVED EARTH HORIZON AT BOTTOM */}
            <path
              d="M -100 500 Q 500 340, 1100 500 L 1100 600 L -100 600 Z"
              fill="url(#earthGlow)"
              stroke="#00E5FF"
              strokeWidth="2"
              strokeOpacity="0.4"
            />
            <text
              x="500"
              y="420"
              textAnchor="middle"
              fill="#00E5FF"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="700"
              letterSpacing="0.1em"
              opacity="0.6"
            >
              EARTH SURFACE HORIZON · ALTITUDE 0 KM
            </text>

            {/* RADAR SWEEP LINE */}
            <line
              x1={radarSweep}
              y1="40"
              x2={radarSweep}
              y2="420"
              stroke="#00E5FF"
              strokeWidth="1.5"
              strokeOpacity="0.2"
            />

            {/* TRAJECTORY A: BALLISTIC REENTRY (RED DASHED) */}
            <path
              d="M 640 220 Q 720 280, 840 370"
              fill="none"
              stroke="#EF4444"
              strokeWidth="4"
              strokeDasharray="10 8"
            />
            {/* Impact Ripple Rings */}
            <circle
              cx="840"
              cy="370"
              r={16 + pulse * 6}
              fill="none"
              stroke="#EF4444"
              strokeWidth="2"
              strokeOpacity="0.6"
            />
            <circle cx="840" cy="370" r="6" fill="#EF4444" />
            <text
              x="840"
              y="405"
              textAnchor="middle"
              fill="#EF4444"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="800"
            >
              INDIAN OCEAN DISPOSAL (28°S, 82°E)
            </text>

            {/* TRAJECTORY B: ORBITAL ASCENT & INSERTION (CYAN GLOWING SOLID) */}
            <path
              d="M 120 360 Q 380 160, 620 220 T 940 260"
              fill="none"
              stroke="url(#cyanArc)"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* KEY WAYPOINTS */}
            {/* 1. Starbase Launch Pad */}
            <circle cx="120" cy="360" r="7" fill="#00E5FF" />
            <text
              x="120"
              y="390"
              textAnchor="middle"
              fill="#00E5FF"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="700"
            >
              STARBASE (26°N, 97°W)
            </text>

            {/* 2. Hot-Staging / Staging Ring */}
            <circle cx="360" cy="220" r="6" fill="#F59E0B" />
            <text
              x="360"
              y="190"
              textAnchor="middle"
              fill="#F59E0B"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="700"
            >
              STAGE SEP (T+ 2:42)
            </text>

            {/* 3. Abort Commit Gate T+ 17:00 */}
            <circle cx="640" cy="220" r="10" fill="#EF4444" />
            <circle
              cx="640"
              cy="220"
              r={18 + pulse * 4}
              fill="none"
              stroke="#EF4444"
              strokeWidth="2"
            />
            <text
              x="640"
              y="175"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_MONO}
              fontSize="18"
              fontWeight="800"
            >
              COMMIT GATE (T+ 17:00)
            </text>

            {/* 4. LEO Insertion Point */}
            <circle cx="940" cy="260" r="8" fill="#10B981" />
            <text
              x="940"
              y="235"
              textAnchor="middle"
              fill="#10B981"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="800"
            >
              SHIP 31 LEO INSERTION
            </text>

            {/* LIVE STARSHIP SPACECRAFT MARKER FLYING ALONG TRAJECTORY */}
            <g transform={`translate(${shipX}, ${shipY})`}>
              <circle
                cx="0"
                cy="0"
                r="14"
                fill="none"
                stroke="#00E5FF"
                strokeWidth="2.5"
              />
              <circle cx="0" cy="0" r="6" fill="#FFFFFF" />
              {/* Rocket Exhaust Flame */}
              <polygon
                points="-6,-3 -18,0 -6,3"
                fill="#00E5FF"
                opacity="0.9"
              />
              <text
                x="0"
                y="-20"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={FONT_MONO}
                fontSize="16"
                fontWeight="800"
              >
                SHIP 31 (ACTIVE)
              </text>
            </g>
          </svg>

          {/* BOTTOM TELEMETRY BAR (NO WRAPPING) */}
          <div
            style={{
              width: "100%",
              boxSizing: "border-box",
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px",
              background: "rgba(15, 23, 42, 0.95)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "12px",
              padding: "14px 20px",
              fontFamily: FONT_MONO,
              fontSize: "18px",
              fontWeight: 700,
              textAlign: "center",
              zIndex: 10,
            }}
          >
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>VELOCITY: </span>
              <span style={{ color: "#00E5FF" }}>MACH 26.8 (27,450 KM/H)</span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>ALTITUDE: </span>
              <span style={{ color: "#FFFFFF" }}>162.4 KM</span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>PERIGEE: </span>
              <span style={{ color: "#10B981" }}>+155.0 KM (SAFE)</span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>DELTA-V: </span>
              <span style={{ color: "#00E5FF" }}>+142 M/S</span>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER STRIP */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 32px",
          background: "rgba(10, 15, 25, 0.95)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          borderRadius: "14px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#00E5FF",
              boxShadow: "0 0 10px #00E5FF",
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: "20px",
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            EXECUTIVE FLIGHT COMMITTAL: VACUUM RELIGHT APPROVED BY ELON MUSK
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: "20px",
            fontWeight: 700,
            color: "#10B981",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          RESULT: ORBIT INSERTION CONFIRMED
        </div>
      </div>
    </AbsoluteFill>
  );
};
