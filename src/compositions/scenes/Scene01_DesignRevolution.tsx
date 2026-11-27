// src/compositions/scenes/Scene01_DesignRevolution.tsx
// DESIGN IDENTITY: Giant thickness comparison — number hero, titanium bar animation
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene01 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Animated thickness comparison ruler
const ThicknessBar: React.FC<{ label: string; value: number; maxValue: number; color: string; startFrame: number; index: number }> = ({
  label, value, maxValue, color, startFrame, index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(frame - startFrame - index * 8, 0);
  const spr = spring({ frame: localFrame, fps, config: { stiffness: 220, damping: 28 } });
  const barW = interpolate(spr, [0, 1], [0, (value / maxValue) * 480]);
  const opacity = interpolate(spr, [0, 0.2, 1], [0, 1, 1]);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, opacity }}>
      <div style={{ width: 160, fontSize: 12, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", textAlign: "right", flexShrink: 0 }}>{label}</div>
      <div style={{ position: "relative", height: 36, width: 480, background: "rgba(255,255,255,0.05)", borderRadius: 18 }}>
        <div style={{
          position: "absolute", left: 0, top: 0, height: "100%", width: barW,
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          borderRadius: 18,
          boxShadow: `0 0 20px ${color}60`,
        }} />
        <span style={{
          position: "absolute", right: -72, top: "50%", transform: "translateY(-50%)",
          fontSize: 14, fontWeight: 700, color: colors.text.primary,
          fontFamily: "SF Pro Rounded, system-ui",
        }}>{value}mm</span>
      </div>
    </div>
  );
};

export const Scene01_DesignRevolution: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 240, damping: 30 } });

  // Light sweep
  const sweepX = interpolate(spr, [0, 1], [-600, 2400]);

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* Full bleed image left 40% */}
      <div style={{ position: "absolute", left: 0, top: 0, width: "44%", height: "100%", overflow: "hidden" }}>
        <Img src={staticFile("assets/iphone18/img_1.jpg")} style={{
          width: "100%", height: "100%", objectFit: "cover",
          filter: "brightness(0.55) saturate(1.2)",
          transform: `scale(${interpolate(spr, [0,1],[1.08,1])})`,
        }} />
        {/* Gradient fade right */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, transparent 60%, #000 100%)" }} />
      </div>

      {/* Light sweep */}
      <div style={{ position: "absolute", top: -200, left: sweepX, width: 350, height: "150%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)", transform: "rotate(-15deg)", pointerEvents: "none" }} />

      {/* RIGHT: Content */}
      <div style={{ position: "absolute", right: 0, top: 0, width: "60%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 80px 60px 60px" }}>
        {/* Tag */}
        <div style={{ opacity: interpolate(Math.max(localFrame - 3, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }), marginBottom: 16 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>
            {scene01.title}
          </span>
        </div>

        {/* HERO: Giant animated thickness number */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 2, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 4 }}>Thickness</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, letterSpacing: -6, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>
              <DataCounter value={5.8} decimals={1} startFrame={sceneStartFrame + 5} />
            </span>
            <span style={{ fontSize: 36, fontWeight: 600, color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>mm</span>
          </div>
          <LeakConfidenceBadge confidence="HIGH" sourceTag="Kuo" startFrame={sceneStartFrame + 20} />
        </div>

        {/* Headline */}
        <div style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.1, letterSpacing: -1, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 8, marginTop: 12 }}>
          <KineticText text={scene01.headline} splitBy="words" delay={8} />
        </div>
        <div style={{ fontSize: 16, fontWeight: 400, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 32 }}>
          <KineticText text={scene01.subhead} splitBy="words" delay={16} />
        </div>

        {/* Thickness ruler comparison */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 4 }}>THICKNESS COMPARISON</div>
          {scene01.chart!.data.map((d, i) => (
            <ThicknessBar key={d.label} label={d.label} value={d.value} maxValue={d.maxValue} color={d.color} startFrame={sceneStartFrame + 28} index={i} />
          ))}
        </div>

        {/* Bottom specs row */}
        <div style={{ display: "flex", gap: 24, marginTop: 28 }}>
          {scene01.specs.slice(1).map((spec, i) => {
            const lf = Math.max(localFrame - 45 - i * 6, 0);
            const s = spring({ frame: lf, fps, config: { stiffness: 280, damping: 30 } });
            return (
              <div key={spec.label} style={{ opacity: interpolate(s, [0,1],[0,1]), transform: `translateY(${interpolate(s,[0,1],[16,0])}px)` }}>
                <div style={{ fontSize: 9, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.label}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.value}{spec.unit ? <span style={{ fontSize: 11, opacity: 0.6, marginLeft: 3 }}>{spec.unit}</span> : null}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
