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

export const CryogenicBoilOffThermalDiagram: React.FC = () => {
  useStarshipFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const durationInFrames = 1260; // 42.0s

  // Dynamic Tank Pressures
  const ch4PressureNum = interpolate(
    frame,
    [0, 600, durationInFrames],
    [2.45, 3.82, 4.48],
    { extrapolateRight: "clamp" }
  );
  const ch4Pressure = ch4PressureNum.toFixed(2);

  const loxPressureNum = interpolate(
    frame,
    [0, 600, durationInFrames],
    [2.6, 3.45, 4.18],
    { extrapolateRight: "clamp" }
  );
  const loxPressure = loxPressureNum.toFixed(2);

  const boilOffRate = interpolate(
    frame,
    [0, durationInFrames],
    [0.85, 1.62],
    { extrapolateRight: "clamp" }
  ).toFixed(2);

  const deltaVMargin = interpolate(
    frame,
    [0, 300, 700, durationInFrames],
    [+142, +45, -60, -185],
    { extrapolateRight: "clamp" }
  ).toFixed(0);

  // Live motion parameters
  const pulse = Math.sin(frame * 0.2);
  const ventOffset = (frame * 6) % 80;
  const sunPulse = 1 + Math.sin(frame * 0.1) * 0.06;

  // Wave dynamics for liquid surfaces
  const ch4Wave = Math.sin(frame * 0.08) * 4;
  const loxWave = Math.sin(frame * 0.08 + 1.5) * 4;

  const isCh4VentActive = ch4PressureNum >= 4.2;
  const isLoxVentActive = loxPressureNum >= 4.0;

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
          "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px), radial-gradient(circle at 100% 0%, rgba(239, 68, 68, 0.12) 0%, transparent 55%)",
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
              background: "rgba(239, 68, 68, 0.14)",
              border: "1.5px solid rgba(239, 68, 68, 0.45)",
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
            ACT IV · MISSION TRADE STUDY · 9-HOUR SOLAR HEATING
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
            THE 9-HOUR CHILEAN TRAP: CRYOGENIC BOIL-OFF
          </div>
        </div>

        {/* Live Warning Status Pill */}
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
              color: "#EF4444",
              letterSpacing: "0.06em",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            ULLAGE LIMIT: 4.50 BAR
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "26px",
              fontWeight: 800,
              color: "#F8FAFC",
              lineHeight: 1.0,
              whiteSpace: "nowrap",
            }}
          >
            VENTING DEPLETES DEORBIT
          </div>
        </div>
      </div>

      {/* MAIN 2-COLUMN DISPLAY (MASSIVE METRICS ON LEFT, 3D TANK CUTAWAY ON RIGHT) */}
      <div
        style={{
          display: "flex",
          gap: "36px",
          alignItems: "stretch",
          flex: 1,
          margin: "24px 0",
        }}
      >
        {/* LEFT COLUMN: 2 GIANT PRESSURE GAUGES + DEORBIT DELTA-V STATUS (WIDTH: 680px) */}
        <div
          style={{
            width: "680px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            flexShrink: 0,
          }}
        >
          {/* GAUGE 1: LIQUID METHANE (CH4) */}
          <div
            style={{
              padding: "22px 28px",
              background: "rgba(12, 17, 28, 0.85)",
              border: "1.5px solid rgba(245, 158, 11, 0.35)",
              borderRadius: "18px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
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
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#F59E0B",
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                LIQUID METHANE (CH4) ULLAGE
              </div>
              <span
                style={{
                  padding: "4px 12px",
                  background: isCh4VentActive
                    ? "rgba(239, 68, 68, 0.25)"
                    : "rgba(245, 158, 11, 0.2)",
                  border: `1px solid ${
                    isCh4VentActive ? "#EF4444" : "#F59E0B"
                  }`,
                  borderRadius: "6px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  fontWeight: 800,
                  color: isCh4VentActive ? "#EF4444" : "#F59E0B",
                  whiteSpace: "nowrap",
                }}
              >
                {isCh4VentActive ? "ACTIVE VENTING" : "PRESSURE CLIMBING"}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "16px",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "84px",
                  fontWeight: 800,
                  color: ch4PressureNum >= 4.0 ? "#EF4444" : "#F59E0B",
                  lineHeight: 0.95,
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {ch4Pressure}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#94A3B8",
                  whiteSpace: "nowrap",
                }}
              >
                BAR (LIMIT: 4.50)
              </span>
            </div>

            {/* Horizontal Progress Bar */}
            <div
              style={{
                width: "100%",
                height: "14px",
                background: "rgba(255, 255, 255, 0.08)",
                borderRadius: "999px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, (ch4PressureNum / 4.5) * 100)}%`,
                  height: "100%",
                  background:
                    ch4PressureNum >= 4.0
                      ? "linear-gradient(90deg, #F59E0B 0%, #EF4444 100%)"
                      : "linear-gradient(90deg, #10B981 0%, #F59E0B 100%)",
                  borderRadius: "999px",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_MONO,
                fontSize: "18px",
                color: "#94A3B8",
              }}
            >
              <span>BULK TEMP: 112.4 K (-160.7°C)</span>
              <span style={{ color: "#EF4444", fontWeight: 700 }}>
                HEATING: +4.8 K / HR
              </span>
            </div>
          </div>

          {/* GAUGE 2: LIQUID OXYGEN (LOX) */}
          <div
            style={{
              padding: "22px 28px",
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
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "22px",
                  fontWeight: 700,
                  color: "#00E5FF",
                  letterSpacing: "0.06em",
                  whiteSpace: "nowrap",
                }}
              >
                LIQUID OXYGEN (LOX) ULLAGE
              </div>
              <span
                style={{
                  padding: "4px 12px",
                  background: isLoxVentActive
                    ? "rgba(239, 68, 68, 0.25)"
                    : "rgba(0, 229, 255, 0.2)",
                  border: `1px solid ${
                    isLoxVentActive ? "#EF4444" : "#00E5FF"
                  }`,
                  borderRadius: "6px",
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  fontWeight: 800,
                  color: isLoxVentActive ? "#EF4444" : "#00E5FF",
                  whiteSpace: "nowrap",
                }}
              >
                {isLoxVentActive ? "ACTIVE VENTING" : "SUB-CRITICAL"}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "16px",
              }}
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "84px",
                  fontWeight: 800,
                  color: loxPressureNum >= 3.8 ? "#F59E0B" : "#00E5FF",
                  lineHeight: 0.95,
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {loxPressure}
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "28px",
                  fontWeight: 700,
                  color: "#94A3B8",
                  whiteSpace: "nowrap",
                }}
              >
                BAR (LIMIT: 4.20)
              </span>
            </div>

            {/* Horizontal Progress Bar */}
            <div
              style={{
                width: "100%",
                height: "14px",
                background: "rgba(255, 255, 255, 0.08)",
                borderRadius: "999px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, (loxPressureNum / 4.2) * 100)}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #00E5FF 0%, #38BDF8 100%)",
                  borderRadius: "999px",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_MONO,
                fontSize: "18px",
                color: "#94A3B8",
              }}
            >
              <span>BULK TEMP: 90.1 K (-183.1°C)</span>
              <span style={{ color: "#38BDF8", fontWeight: 700 }}>
                HEATING: +3.2 K / HR
              </span>
            </div>
          </div>

          {/* DUAL SUMMARY BANNER: BOIL-OFF RATE & DEORBIT MARGIN */}
          <div
            style={{
              padding: "16px 24px",
              background:
                Number(deltaVMargin) < 0
                  ? "rgba(239, 68, 68, 0.16)"
                  : "rgba(245, 158, 11, 0.14)",
              border: `1.5px solid ${
                Number(deltaVMargin) < 0
                  ? "rgba(239, 68, 68, 0.45)"
                  : "rgba(245, 158, 11, 0.35)"
              }`,
              borderRadius: "16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  color: "#94A3B8",
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                CUMULATIVE BOIL-OFF
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#F59E0B",
                  whiteSpace: "nowrap",
                }}
              >
                {boilOffRate}% / HR
              </div>
            </div>

            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "16px",
                  color: "#94A3B8",
                  letterSpacing: "0.08em",
                  whiteSpace: "nowrap",
                }}
              >
                DEORBIT MARGIN
              </div>
              <div
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: "32px",
                  fontWeight: 800,
                  color: Number(deltaVMargin) < 0 ? "#EF4444" : "#10B981",
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {deltaVMargin} M/S (DEPLETED)
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: MASSIVE FULL-BLEED 3D CRYOGENIC TANK SCHEMATIC CUTAWAY */}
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
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Subtle Sun Direction Heat Indicator at Top Right */}
          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "24px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 18px",
              background: "rgba(245, 158, 11, 0.14)",
              border: "1px solid rgba(245, 158, 11, 0.4)",
              borderRadius: "12px",
              transform: `scale(${sunPulse})`,
              zIndex: 10,
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: "#F59E0B",
                boxShadow: "0 0 14px #F59E0B",
              }}
            />
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: "16px",
                fontWeight: 700,
                color: "#F59E0B",
                whiteSpace: "nowrap",
              }}
            >
              SOLAR FLUX: 1,361 W/m² (SUNWARD HEATING)
            </span>
          </div>

          {/* SVG CUTAWAY OF STARSHIP TANKS & VENTING */}
          <svg
            width="900"
            height="500"
            viewBox="0 0 900 500"
            style={{ overflow: "visible" }}
          >
            <defs>
              {/* CH4 Gradient */}
              <linearGradient id="ch4Grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#B45309" stopOpacity="0.95" />
              </linearGradient>

              {/* LOX Gradient */}
              <linearGradient id="loxGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#0284C7" stopOpacity="0.95" />
              </linearGradient>

              {/* Sunbeam Gradient */}
              <linearGradient id="sunBeam" x1="100%" y1="0%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#EF4444" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* SOLAR HEAT INCOMING ARROWS ON RIGHT FLANK */}
            {[70, 140, 210, 280, 350, 420].map((y, idx) => (
              <g key={idx}>
                <line
                  x1={760 + Math.sin(frame * 0.15 + idx) * 10}
                  y1={y}
                  x2={570}
                  y2={y}
                  stroke="url(#sunBeam)"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                />
                <polygon
                  points={`570,${y} 585,${y - 5} 585,${y + 5}`}
                  fill="#F59E0B"
                />
              </g>
            ))}

            {/* STARSHIP HULL SILHOUETTE (CENTER AT X=410) */}
            <path
              d="M 290 480 L 290 160 Q 290 50, 410 25 Q 530 50, 530 160 L 530 480 Z"
              fill="rgba(255, 255, 255, 0.03)"
              stroke="rgba(255, 255, 255, 0.25)"
              strokeWidth="3"
            />

            {/* SUNWARD HULL HEAT SHIELD HIGHLIGHT (+85°C on Sunward side) */}
            <path
              d="M 410 25 Q 530 50, 530 160 L 530 480"
              fill="none"
              stroke="#F59E0B"
              strokeWidth="5"
              strokeOpacity="0.75"
            />
            <text
              x="545"
              y="200"
              fill="#F59E0B"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="700"
            >
              HULL SUNWARD: +85°C
            </text>

            <text
              x="130"
              y="200"
              fill="#38BDF8"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="700"
            >
              SHADOW FLANK: -120°C
            </text>

            {/* TANK 1: METHANE (CH4) UPPER TANK */}
            <path
              d="M 310 140 Q 410 110, 510 140 L 510 270 Q 410 300, 310 270 Z"
              fill="none"
              stroke="rgba(245, 158, 11, 0.4)"
              strokeWidth="2"
            />
            {/* Liquid Methane Pool */}
            <path
              d={`M 310 ${190 + ch4Wave} Q 410 ${180 - ch4Wave}, 510 ${
                190 + ch4Wave
              } L 510 270 Q 410 300, 310 270 Z`}
              fill="url(#ch4Grad)"
            />
            {/* Boiling Bubbles inside CH4 */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const bY = 250 - ((frame * 2 + i * 25) % 70);
              const bX = 340 + ((i * 38) % 130);
              return (
                <circle
                  key={i}
                  cx={bX}
                  cy={bY}
                  r={4 + (i % 3)}
                  fill="rgba(255, 255, 255, 0.7)"
                />
              );
            })}
            <text
              x="410"
              y="240"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_SANS}
              fontSize="22"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              LIQUID METHANE (CH4)
            </text>

            {/* CH4 EMERGENCY VENT OUTFLOW (TOP LEFT NOZZLE) */}
            <line
              x1="300"
              y1="140"
              x2="210"
              y2="120"
              stroke="#F59E0B"
              strokeWidth="3"
            />
            {/* Animated Vent Gas Puffs */}
            {[0, 1, 2].map((i) => {
              const puffX = 200 - ((ventOffset + i * 25) % 80);
              const puffY = 118 - ((ventOffset + i * 25) % 80) * 0.25;
              const puffR = 8 + i * 4;
              return (
                <circle
                  key={i}
                  cx={puffX}
                  cy={puffY}
                  r={puffR}
                  fill="rgba(245, 158, 11, 0.3)"
                />
              );
            })}
            <text
              x="150"
              y="95"
              fill="#EF4444"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="800"
            >
              GAS VENT: 4.5 BAR LIMIT
            </text>

            {/* CENTER DOWNCOMER PIPE */}
            <rect
              x="402"
              y="270"
              width="16"
              height="190"
              fill="rgba(245, 158, 11, 0.45)"
              stroke="#F59E0B"
              strokeWidth="1.5"
            />

            {/* TANK 2: LIQUID OXYGEN (LOX) LOWER TANK */}
            <path
              d="M 310 295 Q 410 265, 510 295 L 510 460 Q 410 490, 310 460 Z"
              fill="none"
              stroke="rgba(0, 229, 255, 0.4)"
              strokeWidth="2"
            />
            {/* Liquid Oxygen Pool */}
            <path
              d={`M 310 ${360 + loxWave} Q 410 ${350 - loxWave}, 510 ${
                360 + loxWave
              } L 510 460 Q 410 490, 310 460 Z`}
              fill="url(#loxGrad)"
            />
            {/* Boiling Bubbles inside LOX */}
            {[0, 1, 2, 3, 4].map((i) => {
              const bY = 440 - ((frame * 2 + i * 30) % 90);
              const bX = 330 + ((i * 42) % 140);
              return (
                <circle
                  key={i}
                  cx={bX}
                  cy={bY}
                  r={4 + (i % 3)}
                  fill="rgba(255, 255, 255, 0.7)"
                />
              );
            })}
            <text
              x="410"
              y="415"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={FONT_SANS}
              fontSize="22"
              fontWeight="800"
              letterSpacing="0.04em"
            >
              LIQUID OXYGEN (LOX)
            </text>

            {/* LOX EMERGENCY VENT OUTFLOW (BOTTOM LEFT NOZZLE) */}
            <line
              x1="300"
              y1="310"
              x2="210"
              y2="300"
              stroke="#00E5FF"
              strokeWidth="3"
            />
            <text
              x="150"
              y="285"
              fill="#00E5FF"
              fontFamily={FONT_MONO}
              fontSize="16"
              fontWeight="800"
            >
              LOX VENTING PORT
            </text>
          </svg>
        </div>
      </div>

      {/* GIANT BOTTOM VERDICT STRIP */}
      <div
        style={{
          width: "100%",
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "16px",
          background: "rgba(10, 15, 25, 0.95)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          borderRadius: "14px",
          padding: "16px 28px",
          textAlign: "center",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "16px",
              color: "#94A3B8",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            DEORBIT ENGINE COMMIT
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "22px",
              fontWeight: 800,
              color: "#EF4444",
              whiteSpace: "nowrap",
            }}
          >
            NO-GO AFTER ORBIT 2
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "16px",
              color: "#94A3B8",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            REMAINING DELTA-V
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "22px",
              fontWeight: 800,
              color: "#F59E0B",
              whiteSpace: "nowrap",
            }}
          >
            120 M/S (REQ: 280)
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "16px",
              color: "#94A3B8",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            FAILURE CONSEQUENCE
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "22px",
              fontWeight: 800,
              color: "#EF4444",
              whiteSpace: "nowrap",
            }}
          >
            PERMANENT SPACE DEBRIS
          </div>
        </div>

        <div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "16px",
              color: "#94A3B8",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            ENGINEERING DECISION VERDICT
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "22px",
              fontWeight: 800,
              color: "#00E5FF",
              whiteSpace: "nowrap",
            }}
          >
            DISPOSAL MANDATORY
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
