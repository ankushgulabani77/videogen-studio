// src/compositions/scenes/Scene03_ChipPower.tsx
// DESIGN IDENTITY: Dark-chip aesthetic — generation timeline as hero, transistor count, centered wafer image
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene03 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Chip generation dots connected by line
const GenerationTimeline: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { label: "A17 Pro", sub: "3nm", perf: 100, year: "2023" },
    { label: "A18 Pro", sub: "N3E", perf: 115, year: "2024" },
    { label: "A20", sub: "2nm N2P", perf: 135, year: "2026", highlight: true },
  ];
  const lineW = 860;
  const nodeX = [100, 430, 760];

  return (
    <svg width={lineW} height={180} style={{ overflow: "visible" }}>
      <defs>
        <filter id="nodeGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Connecting line */}
      {items.map((_, i) => {
        if (i === items.length - 1) return null;
        const lineSpr = spring({ frame: Math.max(frame - startFrame - i * 8, 0), fps, config: { stiffness: 180, damping: 28 } });
        const lineEnd = interpolate(lineSpr, [0, 1], [nodeX[i] + 16, nodeX[i + 1] - 16]);
        return (
          <line key={i} x1={nodeX[i] + 16} y1={50} x2={lineEnd} y2={50}
            stroke={colors.accent.blue} strokeWidth={2} strokeDasharray="6 4" opacity={0.5} />
        );
      })}

      {/* Nodes */}
      {items.map((item, i) => {
        const nodeSpr = spring({ frame: Math.max(frame - startFrame - i * 10, 0), fps, config: { stiffness: 300, damping: 30 } });
        const nodeOpacity = interpolate(nodeSpr, [0, 1], [0, 1]);
        const nodeScale = interpolate(nodeSpr, [0, 1], [0.6, 1]);
        const barH = interpolate(nodeSpr, [0, 1], [0, (item.perf / 150) * 80]);
        const col = item.highlight ? colors.accent.blue : "#8E8E93";

        return (
          <g key={item.label} opacity={nodeOpacity} transform={`translate(${nodeX[i]}, 0) scale(${nodeScale})`} style={{ transformOrigin: `${nodeX[i]}px 50px` }}>
            {/* Performance bar below line */}
            <rect x={-24} y={70} width={48} height={barH} rx={4} fill={col} opacity={0.7} />
            <rect x={-24} y={70 + barH - 6} width={48} height={6} rx={3} fill={col} filter="url(#nodeGlow)" />
            {/* Node circle */}
            <circle cx={0} cy={50} r={14} fill={item.highlight ? colors.accent.blue : "#2C2C2E"} stroke={col} strokeWidth={2} filter={item.highlight ? "url(#nodeGlow)" : undefined} />
            {/* Labels */}
            <text x={0} y={30} textAnchor="middle" fill={colors.text.primary} fontSize={13} fontWeight={700} fontFamily="SF Pro Rounded, system-ui">{item.label}</text>
            <text x={0} y={16} textAnchor="middle" fill={col} fontSize={10} fontWeight={600} fontFamily="SF Pro Rounded, system-ui">{item.sub}</text>
            <text x={0} y={170} textAnchor="middle" fill={colors.text.tertiary} fontSize={11} fontFamily="SF Pro Rounded, system-ui">{item.year}</text>
            <text x={0} y={185} textAnchor="middle" fill={col} fontSize={11} fontWeight={600} fontFamily="SF Pro Rounded, system-ui">{item.perf} pts</text>
          </g>
        );
      })}
    </svg>
  );
};

// Hexagonal chip cell pattern (SVG)
const HexPattern: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: opacity * 0.06 }} preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="hex03" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
        <polygon points="30,2 58,16 58,36 30,50 2,36 2,16" fill="none" stroke="#007AFF" strokeWidth="0.8" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#hex03)" />
  </svg>
);

export const Scene03_ChipPower: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 240, damping: 30 } });

  return (
    <AbsoluteFill style={{ opacity: globalOpacity, background: "#020208" }}>
      <HexPattern opacity={spr} />
      {/* Blue ambient glow bottom */}
      <div style={{ position: "absolute", bottom: -200, left: "50%", transform: "translateX(-50%)", width: 1000, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,122,255,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* TOP: Tag + Headline centered */}
      <div style={{ position: "absolute", top: 52, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 1 }}>
        <div style={{ opacity: interpolate(Math.max(localFrame - 2, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }) }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>{scene03.title}</span>
        </div>
        <div style={{ fontSize: 60, fontWeight: 800, lineHeight: 1, letterSpacing: -2.5, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", textAlign: "center" }}>
          <KineticText text={scene03.headline} splitBy="words" delay={5} />
        </div>
      </div>

      {/* CENTER ROW: chip image flanked by big stats */}
      <div style={{ position: "absolute", top: "50%", transform: "translateY(-54%)", left: 0, right: 0, display: "flex", alignItems: "center", gap: 0, zIndex: 1 }}>
        {/* LEFT stat: transistors */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: interpolate(Math.max(localFrame - 12, 0), [0, 20], [0, 1], { extrapolateRight: "clamp" }) }}>
          <div style={{ fontSize: 9, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui" }}>Transistors</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 72, fontWeight: 800, color: colors.text.primary, letterSpacing: -3, fontFamily: "SF Pro Rounded, system-ui", lineHeight: 1 }}>
              <DataCounter value={28} startFrame={sceneStartFrame + 15} />
            </span>
            <span style={{ fontSize: 28, fontWeight: 600, color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>B</span>
          </div>
          <LeakConfidenceBadge confidence="MEDIUM" sourceTag="Extrapolation" startFrame={sceneStartFrame + 28} />
        </div>

        {/* CENTER: wafer image */}
        <div style={{
          width: 320, height: 320, borderRadius: "50%", overflow: "hidden",
          border: `2px solid ${colors.accent.blue}40`,
          boxShadow: `0 0 60px ${colors.accent.blue}30, 0 0 120px ${colors.accent.blue}15`,
          flexShrink: 0,
          opacity: interpolate(Math.max(localFrame - 8, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }),
          transform: `scale(${interpolate(spr, [0,1],[0.85,1])})`,
        }}>
          <Img src={staticFile("assets/iphone18/img_3.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.8) saturate(1.3) hue-rotate(200deg)" }} />
        </div>

        {/* RIGHT stat: NPU + perf */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, opacity: interpolate(Math.max(localFrame - 12, 0), [0, 20], [0, 1], { extrapolateRight: "clamp" }) }}>
          <div style={{ fontSize: 9, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui" }}>NPU Cores</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontSize: 72, fontWeight: 800, color: colors.text.primary, letterSpacing: -3, fontFamily: "SF Pro Rounded, system-ui", lineHeight: 1 }}>
              <DataCounter value={32} startFrame={sceneStartFrame + 15} />
            </span>
          </div>
          <LeakConfidenceBadge confidence="MEDIUM" sourceTag="Gurman" startFrame={sceneStartFrame + 28} />
        </div>
      </div>

      {/* BOTTOM: Generation timeline */}
      <div style={{ position: "absolute", bottom: 44, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, zIndex: 1 }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 2, fontFamily: "SF Pro Rounded, system-ui" }}>APPLE SILICON GENERATION LEAP</div>
        <GenerationTimeline startFrame={sceneStartFrame + 22} />
      </div>
    </AbsoluteFill>
  );
};
