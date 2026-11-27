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

export const StarshipLaunchTelemetryHUD: React.FC = () => {
  useStarshipFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const durationInFrames = 711;
  const anomalyFrame = 45;

  // Dynamic Telemetry Values
  const altitude = interpolate(
    frame,
    [0, durationInFrames],
    [46.2, 72.8],
    { extrapolateRight: "clamp" }
  ).toFixed(1);

  const velocity = interpolate(
    frame,
    [0, durationInFrames],
    [4150, 5920],
    { extrapolateRight: "clamp" }
  );

  const mach = (velocity / 1225).toFixed(1);

  // E6 Failure State
  const isShutdown = frame >= anomalyFrame + 20;
  const pulse = Math.sin(frame * 0.25);
  const shockwave = (frame * 4) % 120;

  // Center of 680x680 ring box
  const cx = 340;
  const cy = 310;

  // Center 3 engines (gimbaling)
  const centerEngines = [0, 120, 240].map((deg, i) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      id: `C${i + 1}`,
      x: cx + 42 * Math.cos(rad),
      y: cy + 42 * Math.sin(rad),
      r: 18,
    };
  });

  // Middle 10 engines
  const midEngines = Array.from({ length: 10 }, (_, i) => {
    const deg = i * 36;
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      id: `M${i + 1}`,
      x: cx + 115 * Math.cos(rad),
      y: cy + 115 * Math.sin(rad),
      r: 17,
    };
  });

  // Outer 20 engines
  const outerEngines = Array.from({ length: 20 }, (_, i) => {
    const deg = i * 18;
    const rad = ((deg - 90) * Math.PI) / 180;
    const engineNum = i + 1;
    return {
      id: `E${engineNum}`,
      num: engineNum,
      x: cx + 200 * Math.cos(rad),
      y: cy + 200 * Math.sin(rad),
      r: 16,
      isE6: engineNum === 6,
    };
  });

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
          "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px), radial-gradient(circle at 100% 50%, rgba(0, 229, 255, 0.08) 0%, transparent 55%)",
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
            PROPULSION TELEMETRY · BOOSTER 13 & SHIP 31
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
            33-RAPTOR CLUSTER PROPULSION TELEMETRY
          </div>
        </div>

        {/* Hero Top Right Telemetry Pill */}
        <div
          style={{
            padding: "16px 28px",
            background: "rgba(0, 229, 255, 0.12)",
            border: "1.5px solid rgba(0, 229, 255, 0.4)",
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
            ASCENT VELOCITY
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "32px",
              fontWeight: 800,
              color: "#00E5FF",
              lineHeight: 1.0,
              whiteSpace: "nowrap",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            MACH {mach} · {velocity.toFixed(0)} KM/H
          </div>
        </div>
      </div>

      {/* MAIN 2-COLUMN DISPLAY (LEFT TELEMETRY CARDS + RIGHT GIANT 33-ENGINE PUCK) */}
      <div
        style={{
          display: "flex",
          gap: "36px",
          alignItems: "stretch",
          flex: 1,
          margin: "24px 0",
        }}
      >
        {/* LEFT COLUMN: 2 GIANT TELEMETRY CARDS (WIDTH: 680px) */}
        <div
          style={{
            width: "680px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            flexShrink: 0,
          }}
        >
          {/* CARD 1: VEHICLE ALTITUDE & ASCENT */}
          <div
            style={{
              padding: "24px 32px",
              background: "rgba(12, 17, 28, 0.85)",
              border: "1.5px solid rgba(0, 229, 255, 0.35)",
              borderRadius: "18px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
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
              VEHICLE ASCENT TELEMETRY
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "18px",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "92px",
                  fontWeight: 800,
                  color: "#FFFFFF",
                  lineHeight: 0.95,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {altitude}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "36px",
                  fontWeight: 700,
                  color: "#00E5FF",
                }}
              >
                KM (STRATOSPHERE)
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                rowGap: "8px",
                fontFamily: FONT_MONO,
                fontSize: "18px",
                marginTop: "6px",
              }}
            >
              <span style={{ color: "#94A3B8" }}>CLUSTER THRUST:</span>
              <span style={{ color: "#10B981", fontWeight: 700 }}>
                7,590 tf ({isShutdown ? "32/33 ACTIVE" : "33/33 ACTIVE"})
              </span>
              <span style={{ color: "#94A3B8" }}>HOT-STAGING:</span>
              <span style={{ color: "#00E5FF", fontWeight: 700 }}>
                T+ 02:42 (COMPLETED)
              </span>
              <span style={{ color: "#94A3B8" }}>ATTITUDE HOLD:</span>
              <span style={{ color: "#F8FAFC", fontWeight: 700 }}>
                TVC GIMBAL ACTIVE (±8°)
              </span>
            </div>
          </div>

          {/* CARD 2: ENGINE 6 (E6) ANOMALY CALLOUT */}
          <div
            style={{
              padding: "24px 32px",
              background: isShutdown
                ? "rgba(239, 68, 68, 0.12)"
                : "rgba(12, 17, 28, 0.85)",
              border: `1.5px solid ${
                isShutdown ? "rgba(239, 68, 68, 0.55)" : "rgba(255, 255, 255, 0.12)"
              }`,
              borderRadius: "18px",
              boxShadow: isShutdown
                ? `0 0 30px rgba(239, 68, 68, 0.25)`
                : "0 20px 40px rgba(0,0,0,0.6)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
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
                  color: isShutdown ? "#EF4444" : "#00E5FF",
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                OUTER RING: ENGINE 6 (E6)
              </span>
              <span
                style={{
                  padding: "4px 14px",
                  background: isShutdown
                    ? "rgba(239, 68, 68, 0.25)"
                    : "rgba(16, 185, 129, 0.2)",
                  border: `1px solid ${
                    isShutdown ? "#EF4444" : "#10B981"
                  }`,
                  borderRadius: "8px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  fontWeight: 800,
                  color: isShutdown ? "#EF4444" : "#10B981",
                  whiteSpace: "nowrap",
                }}
              >
                {isShutdown ? "PREMATURE SHUTDOWN" : "NOMINAL COMBUSTION"}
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
              <span style={{ color: "#94A3B8" }}>CHAMBER PRESS:</span>
              <span
                style={{
                  color: isShutdown ? "#EF4444" : "#F8FAFC",
                  fontWeight: 700,
                }}
              >
                {isShutdown ? "0.0 BAR (DEPRESSURIZED)" : "300.4 BAR (NOMINAL)"}
              </span>
              <span style={{ color: "#94A3B8" }}>CONTROLLER:</span>
              <span
                style={{
                  color: isShutdown ? "#EF4444" : "#00E5FF",
                  fontWeight: 700,
                }}
              >
                {isShutdown ? "RSC RESET (TRIPPED)" : "28.2 VDC LOCKED"}
              </span>
              <span style={{ color: "#94A3B8" }}>ISOLATION VALVES:</span>
              <span
                style={{
                  color: isShutdown ? "#EF4444" : "#10B981",
                  fontWeight: 700,
                }}
              >
                {isShutdown ? "100% EMERGENCY CLOSED" : "100% FULL FLOW"}
              </span>
              <span style={{ color: "#94A3B8" }}>ABORT CRITERIA:</span>
              <span
                style={{
                  color: isShutdown ? "#F59E0B" : "#F8FAFC",
                  fontWeight: 700,
                }}
              >
                {isShutdown
                  ? "FLIGHT RULE: NO GO FOR ORBIT"
                  : "FLIGHT COMMITTED"}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MASSIVE 33-RAPTOR THRUST PUCK SCHEMATIC (WIDTH: 1040px) */}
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
          {/* HEADER IN BOX */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              zIndex: 10,
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: "20px",
                fontWeight: 700,
                color: "#94A3B8",
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              BOOSTER 13 AFT THRUST PUCK (33 RAPTOR ENGINES)
            </div>

            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: FONT_MONO,
                  fontSize: "18px",
                  color: "#10B981",
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                }}
              >
                <span
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: "#10B981",
                    boxShadow: "0 0 8px #10B981",
                  }}
                />
                {isShutdown ? "32 FIRING" : "33 FIRING"}
              </div>

              {isShutdown && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: FONT_MONO,
                    fontSize: "18px",
                    color: "#EF4444",
                    fontWeight: 700,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: "#EF4444",
                      boxShadow: "0 0 8px #EF4444",
                    }}
                  />
                  1 SHUTDOWN (E6)
                </div>
              )}
            </div>
          </div>

          {/* SVG 33-RAPTOR GEOMETRY */}
          <svg
            width="100%"
            height="460"
            viewBox="0 0 680 460"
            style={{ overflow: "visible" }}
          >
            <defs>
              {/* Active Engine Glow */}
              <radialGradient id="firingEngine" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="35%" stopColor="#00E5FF" />
                <stop offset="85%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>

              {/* Shutdown E6 Glow */}
              <radialGradient id="shutdownEngine" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="60%" stopColor="#7F1D1D" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* AFT THRUST STRUCTURE CIRCULAR RING OUTLINE */}
            <circle
              cx={cx}
              cy={cy}
              r="240"
              fill="rgba(255, 255, 255, 0.02)"
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="2"
            />
            {/* Outer Ring Circle */}
            <circle
              cx={cx}
              cy={cy}
              r="200"
              fill="none"
              stroke="rgba(0, 229, 255, 0.15)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            {/* Mid Ring Circle */}
            <circle
              cx={cx}
              cy={cy}
              r="115"
              fill="none"
              stroke="rgba(0, 229, 255, 0.15)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            {/* Inner Ring Circle */}
            <circle
              cx={cx}
              cy={cy}
              r="42"
              fill="none"
              stroke="rgba(0, 229, 255, 0.2)"
              strokeWidth="1.5"
            />

            {/* OUTER 20 ENGINES */}
            {outerEngines.map((eng) => {
              const isE6Offline = eng.isE6 && isShutdown;
              return (
                <g key={eng.id}>
                  {/* Outer Engine Plume Halo */}
                  <circle
                    cx={eng.x}
                    cy={eng.y}
                    r={eng.r + (isE6Offline ? 4 : 8 + pulse * 2)}
                    fill={isE6Offline ? "url(#shutdownEngine)" : "url(#firingEngine)"}
                    opacity={isE6Offline ? 0.4 : 0.85}
                  />
                  {/* Engine Hardware Nozzle Bell */}
                  <circle
                    cx={eng.x}
                    cy={eng.y}
                    r={eng.r}
                    fill={isE6Offline ? "#1F1515" : "#091E2A"}
                    stroke={isE6Offline ? "#EF4444" : "#00E5FF"}
                    strokeWidth="2.5"
                  />
                  {/* Central Injector Core */}
                  <circle
                    cx={eng.x}
                    cy={eng.y}
                    r="4"
                    fill={isE6Offline ? "#EF4444" : "#FFFFFF"}
                  />

                  {/* E6 Shockwave Indicator if Shutdown */}
                  {isE6Offline && (
                    <circle
                      cx={eng.x}
                      cy={eng.y}
                      r={eng.r + shockwave * 0.4}
                      fill="none"
                      stroke="#EF4444"
                      strokeWidth="2"
                      opacity={Math.max(0, 1 - shockwave / 80)}
                    />
                  )}
                </g>
              );
            })}

            {/* MID 10 ENGINES */}
            {midEngines.map((eng) => (
              <g key={eng.id}>
                <circle
                  cx={eng.x}
                  cy={eng.y}
                  r={eng.r + 8 + pulse * 2}
                  fill="url(#firingEngine)"
                  opacity="0.85"
                />
                <circle
                  cx={eng.x}
                  cy={eng.y}
                  r={eng.r}
                  fill="#091E2A"
                  stroke="#00E5FF"
                  strokeWidth="2.5"
                />
                <circle cx={eng.x} cy={eng.y} r="4" fill="#FFFFFF" />
              </g>
            ))}

            {/* CENTER 3 ENGINES */}
            {centerEngines.map((eng) => (
              <g key={eng.id}>
                <circle
                  cx={eng.x}
                  cy={eng.y}
                  r={eng.r + 9 + pulse * 2}
                  fill="url(#firingEngine)"
                  opacity="0.9"
                />
                <circle
                  cx={eng.x}
                  cy={eng.y}
                  r={eng.r}
                  fill="#091E2A"
                  stroke="#00E5FF"
                  strokeWidth="3"
                />
                <circle cx={eng.x} cy={eng.y} r="4" fill="#FFFFFF" />
              </g>
            ))}

            {/* E6 CALLOUT LEADER LINE IF SHUTDOWN */}
            {isShutdown && (
              <g>
                <line
                  x1={cx + 200 * Math.cos(((6 * 18 - 90) * Math.PI) / 180)}
                  y1={cy + 200 * Math.sin(((6 * 18 - 90) * Math.PI) / 180)}
                  x2={cx + 260}
                  y2={cy + 140}
                  stroke="#EF4444"
                  strokeWidth="2.5"
                />
                <circle cx={cx + 260} cy={cy + 140} r="4" fill="#EF4444" />
                <rect
                  x={cx + 270}
                  y={cy + 115}
                  width="180"
                  height="45"
                  rx="8"
                  fill="rgba(239, 68, 68, 0.2)"
                  stroke="#EF4444"
                  strokeWidth="1.5"
                />
                <text
                  x={cx + 360}
                  y={cy + 143}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily={FONT_MONO}
                  fontSize="16"
                  fontWeight="800"
                >
                  E6 RSC TRIP (0 BAR)
                </text>
              </g>
            )}
          </svg>

          {/* BOTTOM TELEMETRY STRIP */}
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
              <span style={{ color: "#94A3B8" }}>CYCLE: </span>
              <span style={{ color: "#00E5FF" }}>FULL-FLOW STAGED</span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>CHAMBER: </span>
              <span style={{ color: "#FFFFFF" }}>300.2 BAR AVG</span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>GIMBAL: </span>
              <span style={{ color: "#10B981" }}>±8.0° ACTIVE</span>
            </div>
            <div style={{ whiteSpace: "nowrap" }}>
              <span style={{ color: "#94A3B8" }}>THROTTLE: </span>
              <span style={{ color: "#00E5FF" }}>+3.1% TRIM</span>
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
              background: isShutdown ? "#EF4444" : "#10B981",
              boxShadow: `0 0 10px ${isShutdown ? "#EF4444" : "#10B981"}`,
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
            {isShutdown
              ? "ANOMALY 2 CONFIRMED: E6 PREMATURE SHUTDOWN DETECTED AT T+ 2:42"
              : "33 RAPTOR ENGINES FIRING AT MAXIMUM RATED SEA-LEVEL THRUST"}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: "20px",
            fontWeight: 700,
            color: isShutdown ? "#EF4444" : "#00E5FF",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          {isShutdown ? "STAGE COMMIT: DISPOSAL FLIGHT RULE TRIGGERED" : "SYSTEM HEALTH: NOMINAL"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
