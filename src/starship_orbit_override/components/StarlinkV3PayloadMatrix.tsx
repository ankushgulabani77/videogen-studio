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

const METRICS = [
  {
    label: "THROUGHPUT PER SAT",
    v2: "160 Gbps",
    v3: "1,600 Gbps",
    ratio: 0.12,
    badge: "10× CAPACITY",
    accent: "#00E5FF",
  },
  {
    label: "SATELLITE MASS",
    v2: "800 kg",
    v3: "2,000 kg",
    ratio: 0.4,
    badge: "2.5× MASS",
    accent: "#38BDF8",
  },
  {
    label: "SOLAR ARRAY SPAN",
    v2: "30 Meters",
    v3: "75 Meters",
    ratio: 0.4,
    badge: "2.5× POWER",
    accent: "#10B981",
  },
  {
    label: "COST PER GIGABIT",
    v2: "$1,000 / Gbps",
    v3: "$100 / Gbps",
    ratio: 0.1,
    badge: "90% CHEAPER",
    accent: "#F59E0B",
  },
];

export const StarlinkV3PayloadMatrix: React.FC = () => {
  useStarshipFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090C12",
        color: "#F8FAFC",
        fontFamily: FONT_BODY,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 80px",
        backgroundImage:
          "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px), radial-gradient(circle at 100% 0%, rgba(0, 229, 255, 0.12) 0%, transparent 55%)",
        backgroundSize: "32px 32px, 100% 100%",
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* GIANT HEADER + HERO STAT PILL */}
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
              padding: "8px 18px",
              background: "rgba(0, 229, 255, 0.12)",
              border: "1px solid rgba(0, 229, 255, 0.35)",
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
            STARLINK V3 · ORBITAL ECONOMICS
          </div>
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: "48px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            V2 MINI vs. V3 STARSHIP SATELLITE
          </div>
        </div>

        {/* Hero Top Right Pill */}
        <div
          style={{
            padding: "16px 28px",
            background: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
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
              textTransform: "uppercase",
              marginBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            FLIGHT 14 PAYLOAD
          </div>
          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: "36px",
              fontWeight: 800,
              color: "#00E5FF",
              lineHeight: 1.0,
              whiteSpace: "nowrap",
            }}
          >
            26 UNITS · 52 TONS
          </div>
        </div>
      </div>

      {/* 4 GIANT ANIMATED HORIZONTAL BARS */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          margin: "12px 0",
        }}
      >
        {METRICS.map((metric, i) => {
          // Bar entrance spring
          const barSpring = spring({
            frame: frame - i * 8,
            fps,
            config: { damping: 20, stiffness: 80, mass: 0.9 },
          });

          // Live glowing shimmer offset
          const shimmerX = ((frame * 6 + i * 40) % 900) - 200;

          return (
            <div
              key={metric.label}
              style={{
                background: "rgba(15, 23, 42, 0.75)",
                border: "1.5px solid rgba(255, 255, 255, 0.10)",
                borderRadius: "18px",
                padding: "24px 32px",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "32px",
                }}
              >
                {/* Metric Label (Left Side - Fixed 320px) */}
                <div style={{ width: "320px", flexShrink: 0 }}>
                  <div
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: "22px",
                      fontWeight: 700,
                      color: "#94A3B8",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {metric.label}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: "20px",
                      fontWeight: 600,
                      color: "#64748B",
                      marginTop: "4px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Falcon 9 V2: {metric.v2}
                  </div>
                </div>

                {/* Bars Area (Middle) */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {/* V2 Baseline Bar (Small & Dim) */}
                  <div style={{ position: "relative", height: "14px" }}>
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        height: "100%",
                        width: `${metric.ratio * 100}%`,
                        background: "rgba(255, 255, 255, 0.22)",
                        borderRadius: "999px",
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        left: `${metric.ratio * 100 + 2}%`,
                        top: "-2px",
                        fontFamily: FONT_MONO,
                        fontSize: "16px",
                        color: "#64748B",
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                      }}
                    >
                      V2: {metric.v2}
                    </span>
                  </div>

                  {/* V3 Starship Giant Glowing Bar */}
                  <div
                    style={{
                      position: "relative",
                      height: "36px",
                      background: "rgba(255, 255, 255, 0.04)",
                      borderRadius: "999px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${barSpring * 100}%`,
                        background: `linear-gradient(90deg, ${metric.accent} 0%, #FFFFFF 100%)`,
                        borderRadius: "999px",
                        boxShadow: `0 0 28px ${metric.accent}`,
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      {/* Live Shimmer Streak */}
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: shimmerX,
                          width: "140px",
                          height: "100%",
                          background:
                            "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)",
                          transform: "skewX(-25deg)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* V3 Value Callout (Right Side - Fixed 240px, NEVER WRAPS) */}
                <div
                  style={{
                    width: "240px",
                    flexShrink: 0,
                    textAlign: "right",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: "38px",
                      fontWeight: 800,
                      color: "#FFFFFF",
                      lineHeight: 1.0,
                      whiteSpace: "nowrap",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {metric.v3}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: "18px",
                      fontWeight: 700,
                      color: metric.accent,
                      marginTop: "4px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    STARSHIP V3
                  </div>
                </div>

                {/* Badge Callout (Fixed 180px) */}
                <div
                  style={{
                    width: "180px",
                    flexShrink: 0,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      display: "inline-block",
                      padding: "10px 20px",
                      background: `${metric.accent}18`,
                      border: `1.5px solid ${metric.accent}`,
                      borderRadius: "12px",
                      fontFamily: FONT_MONO,
                      fontSize: "20px",
                      fontWeight: 800,
                      color: metric.accent,
                      letterSpacing: "0.04em",
                      boxShadow: `0 0 16px ${metric.accent}33`,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {metric.badge}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* BOTTOM SUMMARY CALLOUT STRIP */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 36px",
          background: "rgba(15, 23, 42, 0.90)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "16px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "14px",
              height: "14px",
              borderRadius: "50%",
              background: "#10B981",
              boxShadow: "0 0 12px #10B981",
            }}
          />
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: "22px",
              fontWeight: 700,
              color: "#F8FAFC",
              letterSpacing: "0.04em",
              whiteSpace: "nowrap",
            }}
          >
            ORBITAL REVENUE FLYWHEEL: 1 STARSHIP LAUNCH = 16 FALCON 9 EQUIVALENTS
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_MONO,
            fontSize: "22px",
            fontWeight: 700,
            color: "#00E5FF",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          COMMERCIAL OPERATIONAL TARGET: 2026
        </div>
      </div>
    </AbsoluteFill>
  );
};
