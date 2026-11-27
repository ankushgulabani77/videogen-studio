// src/compositions/scenes/SceneTemplate.tsx
// Universal scene component — renders data from data.ts into an "Apple Keynote" 16:9 layout
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneData } from "../lib/data";
import { AppleCard } from "../ui/AppleCard";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { ComparisonBar } from "../ui/ComparisonBar";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// ── Background Patterns ─────────────────────────────────────────

const GridBackground: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg
    width="100%"
    height="100%"
    style={{ position: "absolute", inset: 0, opacity: opacity * 0.04 }}
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      <pattern id="g8" width="64" height="64" patternUnits="userSpaceOnUse">
        <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#g8)" />
  </svg>
);

const NoiseOverlay: React.FC = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      opacity: 0.025,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      pointerEvents: "none",
    }}
  />
);

const LightSweep: React.FC<{ progress: number }> = ({ progress }) => {
  const x = interpolate(progress, [0, 1], [-400, 2400]);
  return (
    <div
      style={{
        position: "absolute",
        top: -200,
        left: x,
        width: 300,
        height: "150%",
        background:
          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)",
        transform: "rotate(-15deg)",
        pointerEvents: "none",
      }}
    />
  );
};

// ── Spec Card Item ──────────────────────────────────────────────

interface SpecItemProps {
  label: string;
  value: string | number;
  unit?: string;
  confidence: "HIGH" | "MEDIUM" | "LOW";
  sourceTag: string;
  startFrame: number;
  staggerIndex: number;
}

const SpecItem: React.FC<SpecItemProps> = ({
  label,
  value,
  unit,
  confidence,
  sourceTag,
  startFrame,
  staggerIndex,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const itemStart = startFrame + staggerIndex * 5;
  const localFrame = Math.max(frame - itemStart, 0);
  const spr = spring({ frame: localFrame, fps, config: { stiffness: 300, damping: 30 } });
  const opacity = interpolate(spr, [0, 1], [0, 1]);
  const x = interpolate(spr, [0, 1], [-20, 0]);

  const isNumeric = typeof value === "number";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        opacity,
        transform: `translateX(${x}px)`,
      }}
    >
      <div
        style={{
          fontSize: 10,
          fontWeight: 600,
          color: colors.text.tertiary,
          textTransform: "uppercase",
          letterSpacing: 1.2,
          fontFamily: "SF Pro Rounded, -apple-system, system-ui",
        }}
      >
        {label}
      </div>

      <div
        style={{
          fontSize: 30,
          fontWeight: 700,
          color: colors.text.primary,
          fontFamily: "SF Pro Rounded, -apple-system, system-ui",
          lineHeight: 1,
          letterSpacing: -0.5,
        }}
      >
        {isNumeric ? (
          <DataCounter
            value={value as number}
            unit={unit}
            startFrame={itemStart}
            decimals={value < 10 && value % 1 !== 0 ? 1 : 0}
          />
        ) : (
          <span>
            {value}
            {unit && (
              <span
                style={{
                  fontSize: "0.55em",
                  opacity: 0.6,
                  marginLeft: 4,
                  fontWeight: 500,
                }}
              >
                {unit}
              </span>
            )}
          </span>
        )}
      </div>

      <LeakConfidenceBadge
        confidence={confidence}
        sourceTag={sourceTag}
        startFrame={itemStart + 8}
      />
    </div>
  );
};

// ── Main Scene Template ─────────────────────────────────────────

interface SceneTemplateProps {
  sceneData: SceneData;
  sceneStartFrame: number;
  sceneDuration: number;
  userImageSrc: string;
}

export const SceneTemplate: React.FC<SceneTemplateProps> = ({
  sceneData,
  sceneStartFrame,
  sceneDuration,
  userImageSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - sceneStartFrame;

  // Only render during active window
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const spr = spring({
    frame: Math.max(localFrame, 0),
    fps,
    config: { stiffness: 260, damping: 32 },
  });

  // Scene entrance
  const entranceY = interpolate(spr, [0, 1], [60, 0]);
  const entranceOpacity = interpolate(localFrame, [0, 12, sceneDuration - 10, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Image entrance (slightly later)
  const imgLocalFrame = Math.max(localFrame - 8, 0);
  const imgSpr = spring({ frame: imgLocalFrame, fps, config: { stiffness: 220, damping: 30 } });
  const imgScale = interpolate(imgSpr, [0, 1], [0.93, 1]);
  const imgOpacity = interpolate(imgSpr, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        opacity: entranceOpacity,
        transform: `translateY(${entranceY}px)`,
        willChange: "transform, opacity",
      }}
    >
      {/* Background Pattern */}
      <AbsoluteFill style={{ zIndex: 0 }}>
        {sceneData.pattern === "grid" && <GridBackground opacity={spr} />}
        {sceneData.pattern === "noise" && <NoiseOverlay />}
        {sceneData.pattern === "lightSweep" && <LightSweep progress={spr} />}
        {/* Radial gradient vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.6) 100%)",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>

      {/* Main 2-column grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "grid",
          gridTemplateColumns: "1.15fr 1fr",
          gap: 56,
          padding: "60px 80px",
          zIndex: 1,
          alignItems: "center",
        }}
      >
        {/* ── LEFT: Image + Headline ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            alignItems: "flex-start",
          }}
        >
          {/* Category tag */}
          <div
            style={{
              opacity: interpolate(Math.max(localFrame - 2, 0), [0, 20], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: colors.accent.blue,
                fontFamily: "SF Pro Rounded, -apple-system, system-ui",
              }}
            >
              {sceneData.title}
            </span>
          </div>

          {/* Headline — kinetic word reveal */}
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              lineHeight: 1.08,
              color: colors.text.primary,
              fontFamily: "SF Pro Rounded, -apple-system, system-ui",
              letterSpacing: -1.5,
              maxWidth: 680,
            }}
          >
            <KineticText
              text={sceneData.headline}
              splitBy="words"
              delay={4}
            />
          </div>

          {/* Subhead */}
          <div
            style={{
              fontSize: 18,
              fontWeight: 400,
              lineHeight: 1.45,
              color: colors.text.secondary,
              fontFamily: "SF Pro Rounded, -apple-system, system-ui",
              maxWidth: 560,
            }}
          >
            <KineticText
              text={sceneData.subhead}
              splitBy="words"
              delay={14}
            />
          </div>

          {/* User Image */}
          <div
            style={{
              width: "100%",
              maxWidth: 700,
              aspectRatio: "16/9",
              borderRadius: 18,
              overflow: "hidden",
              background: colors.canvas.elevated,
              border: `1px solid ${colors.glass.border}`,
              boxShadow: "0 24px 64px rgba(0,0,0,0.6)",
              opacity: imgOpacity,
              transform: `scale(${imgScale})`,
              willChange: "transform, opacity",
              marginTop: 8,
            }}
          >
            <Img
              src={userImageSrc}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </div>

        {/* ── RIGHT: Specs + Chart ── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Specs Grid */}
          <AppleCard>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "24px 28px",
              }}
            >
              {sceneData.specs.map((spec, i) => (
                <SpecItem
                  key={spec.label}
                  label={spec.label}
                  value={spec.value}
                  unit={spec.unit}
                  confidence={spec.confidence}
                  sourceTag={spec.sourceTag}
                  startFrame={sceneStartFrame + 10}
                  staggerIndex={i}
                />
              ))}
            </div>
          </AppleCard>

          {/* Chart */}
          {sceneData.chart && (
            <AppleCard
              style={{
                opacity: interpolate(
                  Math.max(localFrame - 30, 0),
                  [0, 25],
                  [0, 1],
                  { extrapolateRight: "clamp" }
                ),
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: colors.text.tertiary,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  marginBottom: 16,
                  fontFamily: "SF Pro Rounded, -apple-system, system-ui",
                }}
              >
                {sceneData.chart.type === "comparison" ? "Performance Comparison" :
                 sceneData.chart.type === "timeline" ? "Generation Timeline" : "Data Breakdown"}
              </div>
              <ComparisonBar
                data={sceneData.chart.data}
                startFrame={sceneStartFrame + 35}
                width={420}
              />
            </AppleCard>
          )}

          {/* Scene number indicator */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              opacity: interpolate(Math.max(localFrame - 5, 0), [0, 15], [0, 0.4], { extrapolateRight: "clamp" }),
            }}
          >
            {[...Array(7)].map((_, i) => {
              const isActive = ["design","display","chip","camera","ai","battery","release"].indexOf(sceneData.id) === i;
              return (
                <div
                  key={i}
                  style={{
                    width: isActive ? 24 : 6,
                    height: 4,
                    borderRadius: 2,
                    background: isActive ? colors.accent.blue : "rgba(255,255,255,0.3)",
                    transition: "all 0.3s ease",
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
