// src/compositions/scenes/Scene07_ReleasePrice.tsx
// DESIGN IDENTITY: Cinematic full-bleed hero image, price reveal cards, countdown vibe
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene07 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Pricing card with reveal animation
const PriceCard: React.FC<{ label: string; price: number; isHighlight?: boolean; startFrame: number; index: number }> = ({ label, price, isHighlight, startFrame, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(frame - startFrame - index * 10, 0);
  const spr = spring({ frame: lf, fps, config: { stiffness: 260, damping: 28 } });
  const opacity = interpolate(spr, [0, 1], [0, 1]);
  const y = interpolate(spr, [0, 1], [30, 0]);

  return (
    <div style={{
      background: isHighlight ? `linear-gradient(135deg, ${colors.accent.blue}25, ${colors.accent.purple}15)` : colors.glass.light,
      backdropFilter: "blur(40px)",
      border: `1px solid ${isHighlight ? colors.accent.blue + "60" : colors.glass.border}`,
      borderRadius: 24, padding: "28px 32px",
      boxShadow: isHighlight ? `0 0 40px ${colors.accent.blue}25, 0 20px 60px rgba(0,0,0,0.5)` : "0 8px 32px rgba(0,0,0,0.3)",
      opacity, transform: `translateY(${y}px)`,
      minWidth: 220,
    }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: isHighlight ? colors.accent.blue : colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 8 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 700, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", marginTop: 8 }}>$</span>
        <span style={{ fontSize: 64, fontWeight: 800, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", lineHeight: 1, letterSpacing: -2 }}>
          <DataCounter value={price} startFrame={startFrame + index * 10 + 10} />
        </span>
      </div>
      <LeakConfidenceBadge confidence="MEDIUM" sourceTag="Inflation Adj." startFrame={startFrame + index * 10 + 20} />
    </div>
  );
};

// Animated date ticker
const DateReveal: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame, 0), fps, config: { stiffness: 180, damping: 26 } });
  const opacity = interpolate(spr, [0, 1], [0, 1]);
  const scale = interpolate(spr, [0, 1], [0.8, 1]);

  return (
    <div style={{ display: "flex", gap: 0, opacity, transform: `scale(${scale})` }}>
      {["SEP", "2026"].map((seg, i) => (
        <div key={i} style={{
          padding: i === 0 ? "12px 20px 12px 0" : "12px 0 12px 20px",
          borderRight: i === 0 ? `2px solid ${colors.glass.border}` : "none",
          display: "flex", flexDirection: "column", alignItems: i === 0 ? "flex-end" : "flex-start", gap: 2,
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 2, fontFamily: "SF Pro Rounded, system-ui" }}>{i === 0 ? "Month" : "Year"}</div>
          <div style={{ fontSize: 52, fontWeight: 800, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", letterSpacing: -2, lineHeight: 1 }}>{seg}</div>
        </div>
      ))}
    </div>
  );
};

export const Scene07_ReleasePrice: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 220, damping: 30 } });

  // Ken Burns on hero image
  const imgScale = interpolate(spr, [0, 1], [1.12, 1.04]);
  const imgX = interpolate(spr, [0, 1], [0, -20]);

  // Diagonal light sweep
  const sweepX = interpolate(spr, [0, 1], [-800, 2800]);

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* Full bleed hero image */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Img src={staticFile("assets/iphone18/img_7.jpg")} style={{
          width: "100%", height: "100%", objectFit: "cover",
          filter: "brightness(0.35) saturate(1.3)",
          transform: `scale(${imgScale}) translateX(${imgX}px)`,
        }} />
      </div>

      {/* Gradient overlay — strong bottom-up */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.95) 100%)" }} />
      {/* Left-to-right fade for text readability */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)" }} />

      {/* Diagonal light sweep */}
      <div style={{ position: "absolute", top: -300, left: sweepX, width: 400, height: "160%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)", transform: "rotate(-20deg)", pointerEvents: "none" }} />

      {/* TOP LEFT: Tag + Mega headline */}
      <div style={{ position: "absolute", top: 60, left: 80, maxWidth: 700, zIndex: 2 }}>
        <div style={{ opacity: interpolate(Math.max(localFrame - 2, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }), marginBottom: 14 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>{scene07.title}</span>
        </div>
        <div style={{ fontSize: 72, fontWeight: 900, lineHeight: 0.95, letterSpacing: -3, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>
          <KineticText text={scene07.headline} splitBy="words" delay={5} />
        </div>
        <div style={{ fontSize: 18, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", marginTop: 16, maxWidth: 560 }}>
          <KineticText text={scene07.subhead} splitBy="words" delay={16} />
        </div>
      </div>

      {/* BOTTOM ROW: Date + Price cards */}
      <div style={{ position: "absolute", bottom: 56, left: 80, right: 80, display: "flex", alignItems: "flex-end", gap: 32, zIndex: 2 }}>
        {/* Release date */}
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 2, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 10 }}>RELEASE DATE</div>
          <DateReveal startFrame={sceneStartFrame + 18} />
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 120, background: colors.glass.border, flexShrink: 0, opacity: interpolate(Math.max(localFrame - 20, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }) }} />

        {/* Price cards */}
        <div style={{ display: "flex", gap: 20, flex: 1 }}>
          <PriceCard label="iPhone 18 Pro" price={1199} isHighlight startFrame={sceneStartFrame + 28} index={0} />
          <PriceCard label="iPhone 18 Pro Max" price={1299} startFrame={sceneStartFrame + 28} index={1} />
        </div>

        {/* Right: source notes */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end", opacity: interpolate(Math.max(localFrame - 45, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }) }}>
          <LeakConfidenceBadge confidence="HIGH" sourceTag="Annual Cycle" startFrame={sceneStartFrame + 48} />
          <div style={{ fontSize: 11, color: colors.text.disabled, fontFamily: "SF Pro Rounded, system-ui", textAlign: "right", maxWidth: 200, lineHeight: 1.4 }}>
            Based on historical<br />Apple release patterns
          </div>
        </div>
      </div>

      {/* "Are you ready?" pulse */}
      <div style={{
        position: "absolute", top: "50%", right: 80, transform: "translateY(-50%)",
        opacity: interpolate(Math.max(localFrame - 35, 0), [0, 20], [0, 0.6], { extrapolateRight: "clamp" }),
        fontSize: 15, fontWeight: 600, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui",
        letterSpacing: 2, textTransform: "uppercase",
        writingMode: "vertical-rl", textOrientation: "mixed",
      }}>
        Are you ready?
      </div>
    </AbsoluteFill>
  );
};
