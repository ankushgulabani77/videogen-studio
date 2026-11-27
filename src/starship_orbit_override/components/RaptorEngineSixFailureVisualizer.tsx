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

export const RaptorEngineSixFailureVisualizer: React.FC = () => {
  useStarshipFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const glitchStart = 50;
  const valveActuation = 75;

  const isValveActuated = frame >= valveActuation;

  // Controller B voltage drop
  const controllerBVoltage = interpolate(
    frame,
    [glitchStart, glitchStart + 8, valveActuation],
    [3.3, 2.42, 0.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  ).toFixed(2);

  // Chamber pressure drop
  const chamberPressure = interpolate(
    frame,
    [valveActuation, valveActuation + 25],
    [300.2, 0.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  ).toFixed(1);

  // Live motion parameters
  const flowOffset = frame * -6;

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
          "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px), radial-gradient(circle at 0% 0%, rgba(239, 68, 68, 0.08) 0%, transparent 50%)",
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
              background: "rgba(239, 68, 68, 0.15)",
              border: "1.5px solid rgba(239, 68, 68, 0.4)",
              borderRadius: "999px",
              fontFamily: FONT_MONO,
              fontSize: "20px",
              fontWeight: 700,
              color: "#EF4444",
              marginBottom: "12px",
              letterSpacing: "0.08em",
              whiteSpace: "nowrap",
            }}
          >
            RAPTOR FORENSICS · FLIGHT CONTROLLER BUS ANALYSIS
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
            ENGINE 6: RSC CONTROLLER RESET & SHUTDOWN
          </div>
        </div>

        {/* Live Active Status Box */}
        <div
          style={{
            padding: "16px 28px",
            background: isValveActuated
              ? "rgba(239, 68, 68, 0.15)"
              : "rgba(16, 185, 129, 0.15)",
            border: `1.5px solid ${
              isValveActuated
                ? "rgba(239, 68, 68, 0.55)"
                : "rgba(16, 185, 129, 0.45)"
            }`,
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
            SHUTDOWN TRIGGER
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "28px",
              fontWeight: 800,
              color: isValveActuated ? "#EF4444" : "#10B981",
              lineHeight: 1.0,
              whiteSpace: "nowrap",
            }}
          >
            {isValveActuated ? "FAIL-SAFE VALVE ACTUATION" : "RSC BUS NOMINAL"}
          </div>
        </div>
      </div>

      {/* GIANT SPLIT-SCREEN WORKSPACE */}
      <div
        style={{
          display: "flex",
          gap: "36px",
          alignItems: "stretch",
          flex: 1,
          margin: "24px 0",
        }}
      >
        {/* LEFT COLUMN: Oscilloscope Waveform Display + Fault Diagnosis */}
        <div
          style={{
            width: "680px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            flexShrink: 0,
          }}
        >
          {/* Oscilloscope Waveform Box */}
          <div
            style={{
              padding: "24px 32px",
              background: "rgba(12, 17, 28, 0.85)",
              border: "1.5px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "18px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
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
                  fontFamily: FONT_MONO,
                  fontSize: "20px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "#94A3B8",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                DUAL RSC VOLTAGE OSCILLOSCOPE
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "18px",
                  fontWeight: 700,
                  color: isValveActuated ? "#EF4444" : "#00E5FF",
                  whiteSpace: "nowrap",
                }}
              >
                5.2 ms TRIP WINDOW
              </span>
            </div>

            {/* SVG Oscilloscope Display */}
            <div
              style={{
                height: "150px",
                background: "rgba(8, 12, 20, 0.95)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                padding: "16px",
                display: "flex",
                alignItems: "center",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Scope Grid */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />

              <svg viewBox="0 0 600 120" style={{ width: "100%", height: "100%", zIndex: 2 }}>
                {/* Channel A: Steady 3.3V Green Line */}
                <line x1="20" y1="40" x2="580" y2="40" stroke="#10B981" strokeWidth="3" />
                <text x="30" y="32" fill="#10B981" fontFamily={FONT_MONO} fontSize="16" fontWeight="700">
                  CHANNEL A: 3.30V (NOMINAL)
                </text>

                {/* Channel B: Drops sharply to 0V at T+2:42 */}
                {isValveActuated ? (
                  <path
                    d="M 20 80 L 260 80 L 290 115 L 580 115"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="3.5"
                  />
                ) : (
                  <line x1="20" y1="80" x2="580" y2="80" stroke="#00E5FF" strokeWidth="3" />
                )}
                <text
                  x="30"
                  y="105"
                  fill={isValveActuated ? "#EF4444" : "#00E5FF"}
                  fontFamily={FONT_MONO}
                  fontSize="16"
                  fontWeight="700"
                >
                  CHANNEL B: {controllerBVoltage}V ({isValveActuated ? "OFFLINE" : "NOMINAL"})
                </text>
              </svg>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                rowGap: "8px",
                fontFamily: FONT_MONO,
                fontSize: "18px",
                paddingTop: "10px",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <span style={{ color: "#94A3B8" }}>BUS VOLTAGE:</span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#10B981", fontWeight: 700 }}>
                {isValveActuated ? "-2.42V TRANSIENT RESET" : "28.2 VDC LOCKED"}
              </span>
              <span style={{ color: "#94A3B8" }}>WATCHDOG:</span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#F59E0B", fontWeight: 700 }}>
                {isValveActuated ? "5.2 ms TRIP TIMEOUT" : "ARMED (0.0 ms)"}
              </span>
              <span style={{ color: "#94A3B8" }}>HEARTBEAT:</span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#F8FAFC", fontWeight: 700 }}>
                {isValveActuated ? "DESYNCHRONIZED" : "100.00 MHz LOCKED"}
              </span>
            </div>
          </div>

          {/* Fault Isolation Card */}
          <div
            style={{
              padding: "24px 32px",
              background: "rgba(239, 68, 68, 0.10)",
              border: "1.5px solid rgba(239, 68, 68, 0.45)",
              borderRadius: "18px",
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
                  whiteSpace: "nowrap",
                }}
              >
                AUTOMATIC SAFETY INTERLOCK
              </span>
              <span
                style={{
                  fontSize: "16px",
                  fontFamily: FONT_MONO,
                  fontWeight: 800,
                  padding: "4px 12px",
                  background: "rgba(239, 68, 68, 0.25)",
                  color: "#EF4444",
                  borderRadius: "6px",
                  whiteSpace: "nowrap",
                }}
              >
                NON-REVERSIBLE
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                rowGap: "8px",
                fontFamily: FONT_MONO,
                fontSize: "18px",
              }}
            >
              <span style={{ color: "#94A3B8" }}>SAFETY LOGIC:</span>
              <span style={{ color: "#F8FAFC", fontWeight: 700 }}>
                Rebooting RSC Triggers Instant Cutoff
              </span>
              <span style={{ color: "#94A3B8" }}>PUCK IMPACT:</span>
              <span style={{ color: "#10B981", fontWeight: 700 }}>
                ZERO DAMAGE (Clean Valve Cutoff)
              </span>
              <span style={{ color: "#94A3B8" }}>REMAINING:</span>
              <span style={{ color: "#00E5FF", fontWeight: 700 }}>
                5 Upper Stage Raptors 100% Intact
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Full-Bleed Mechanical Flow & Valve Actuation Diagram */}
        <div
          style={{
            flex: 1,
            position: "relative",
            background: "rgba(10, 14, 24, 0.90)",
            border: "1.5px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "20px",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.7)",
            padding: "24px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            overflow: "hidden",
          }}
        >
          {/* Top Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 2,
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: "#94A3B8",
                whiteSpace: "nowrap",
              }}
            >
              FULL-FLOW STAGED COMBUSTION VALVE STATUS
            </span>
            <div
              style={{
                display: "flex",
                gap: "20px",
                fontFamily: FONT_MONO,
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              <span style={{ color: isValveActuated ? "#EF4444" : "#10B981", whiteSpace: "nowrap" }}>
                {isValveActuated ? "● VALVES CLOSED" : "● 100% FLOW"}
              </span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#00E5FF", whiteSpace: "nowrap" }}>
                CHAMBER: {chamberPressure} BAR
              </span>
            </div>
          </div>

          {/* SVG Propellant Manifold & Valve Cutaway */}
          <svg
            width="100%"
            height="460"
            viewBox="0 0 740 440"
            style={{ overflow: "visible" }}
          >
            {/* FUEL INFLOW LINE (METHANE - ORANGE) */}
            <g>
              <path
                d="M 60 120 L 280 120 L 280 260 L 370 260"
                fill="none"
                stroke={isValveActuated ? "#78350F" : "#F59E0B"}
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Live Flow Particles */}
              {!isValveActuated && (
                <path
                  d="M 60 120 L 280 120 L 280 260 L 370 260"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="8"
                  strokeDasharray="16 24"
                  strokeDashoffset={flowOffset}
                />
              )}
              <text x="80" y="90" fill="#F59E0B" fontFamily={FONT_MONO} fontSize="18" fontWeight="800">
                LIQUID METHANE INLET (CH4)
              </text>
            </g>

            {/* OXIDIZER INFLOW LINE (LOX - CYAN) */}
            <g>
              <path
                d="M 60 360 L 280 360 L 280 260 L 370 260"
                fill="none"
                stroke={isValveActuated ? "#082F49" : "#00E5FF"}
                strokeWidth="16"
                strokeLinecap="round"
              />
              {/* Live Flow Particles */}
              {!isValveActuated && (
                <path
                  d="M 60 360 L 280 360 L 280 260 L 370 260"
                  fill="none"
                  stroke="#BAE6FD"
                  strokeWidth="8"
                  strokeDasharray="16 24"
                  strokeDashoffset={flowOffset}
                />
              )}
              <text x="80" y="395" fill="#00E5FF" fontFamily={FONT_MONO} fontSize="18" fontWeight="800">
                LIQUID OXYGEN INLET (LOX)
              </text>
            </g>

            {/* MAIN PROPELLANT ISOLATION VALVES */}
            <g transform="translate(230, 210)">
              <rect
                x="0"
                y="0"
                width="100"
                height="100"
                rx="14"
                fill="#1E293B"
                stroke={isValveActuated ? "#EF4444" : "#10B981"}
                strokeWidth="3.5"
              />
              {/* Valve Gate Gate Mechanism */}
              {isValveActuated ? (
                <g>
                  {/* Closed Solid Gate Barrier */}
                  <rect x="42" y="10" width="16" height="80" fill="#EF4444" rx="4" />
                  <line x1="20" y1="20" x2="80" y2="80" stroke="#EF4444" strokeWidth="4" />
                  <line x1="80" y1="20" x2="20" y2="80" stroke="#EF4444" strokeWidth="4" />
                  <text
                    x="50"
                    y="-15"
                    textAnchor="middle"
                    fill="#EF4444"
                    fontFamily={FONT_MONO}
                    fontSize="16"
                    fontWeight="800"
                  >
                    CLOSED (TRIPPED)
                  </text>
                </g>
              ) : (
                <g>
                  {/* Open Valve Slot */}
                  <rect x="25" y="44" width="50" height="12" fill="#10B981" rx="4" />
                  <text
                    x="50"
                    y="-15"
                    textAnchor="middle"
                    fill="#10B981"
                    fontFamily={FONT_MONO}
                    fontSize="16"
                    fontWeight="800"
                  >
                    VALVE OPEN (FULL)
                  </text>
                </g>
              )}
            </g>

            {/* COMBUSTION CHAMBER & NOZZLE */}
            <g transform="translate(420, 160)">
              {/* Chamber Injector Head */}
              <path
                d="M 0 60 L 60 40 L 120 40 L 140 70 L 140 130 L 120 160 L 60 160 L 0 140 Z"
                fill="#1E293B"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="2.5"
              />
              {/* Nozzle Bell */}
              <path
                d="M 140 85 L 280 30 L 280 170 L 140 115 Z"
                fill="rgba(255,255,255,0.05)"
                stroke={isValveActuated ? "rgba(255,255,255,0.2)" : "#00E5FF"}
                strokeWidth="3"
              />
              {/* Active Exhaust Fire if not actuated */}
              {!isValveActuated && (
                <path
                  d="M 180 90 Q 280 50, 310 100 Q 280 150, 180 110 Z"
                  fill="url(#exhaustFire)"
                  opacity="0.9"
                />
              )}
              <defs>
                <linearGradient id="exhaustFire" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="40%" stopColor="#00E5FF" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>

              <text
                x="80"
                y="108"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily={FONT_MONO}
                fontSize="18"
                fontWeight="800"
              >
                CHAMBER
              </text>
            </g>
          </svg>

          {/* Bottom Telemetry Bar */}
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
              <span style={{ color: "#94A3B8" }}>INJECTOR: </span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#10B981" }}>
                {isValveActuated ? "PURGED" : "NOMINAL"}
              </span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>TURBOPUMP: </span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#00E5FF" }}>
                {isValveActuated ? "SPOOL-DOWN" : "92,000 RPM"}
              </span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>PRE-BURNER: </span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#10B981" }}>
                {isValveActuated ? "EXTINGUISHED" : "ACTIVE"}
              </span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>STATUS: </span>
              <span style={{ color: isValveActuated ? "#EF4444" : "#00E5FF" }}>
                {isValveActuated ? "SAFE CUTOFF" : "THRUST LOCK"}
              </span>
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
              background: isValveActuated ? "#EF4444" : "#10B981",
              boxShadow: `0 0 10px ${isValveActuated ? "#EF4444" : "#10B981"}`,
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
            {isValveActuated
              ? "ANOMALY RESOLUTION: RAPTOR 3 E6 ISOLATED SAFELY WITHOUT SHRAPNEL OR VEHICLE RISK"
              : "MONITORING BUS INTEGRITY ACROSS ALL 33 DUAL CONTROLLER CHANNELS"}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: "20px",
            fontWeight: 700,
            color: isValveActuated ? "#EF4444" : "#00E5FF",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          {isValveActuated ? "COMMITTAL STATUS: ABORT GATE ACTIVE" : "PROPULSION BUS: GREEN"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
