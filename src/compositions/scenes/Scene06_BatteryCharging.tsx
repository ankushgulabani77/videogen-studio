// src/compositions/scenes/Scene06_BatteryCharging.tsx
// DESIGN IDENTITY: Animated battery fill + charging bolt, watt comparison as hero number
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene06 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Animated battery fill shape
const BatteryFill: React.FC<{ pct: number; startFrame: number }> = ({ pct, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame, 0), fps, config: { stiffness: 140, damping: 28 } });
  const fillPct = interpolate(spr, [0, 1], [0, pct]) as number;
  const fillH = (fillPct / 100) * 200;
  const col = fillPct > 80 ? colors.accent.green : fillPct > 50 ? colors.accent.blue : colors.accent.orange;

  return (
    <div style={{ position: "relative", width: 110, height: 230 }}>
      {/* Battery shell */}
      <svg width={110} height={230} style={{ position: "absolute" }}>
        <defs>
          <filter id="battGlow"><feGaussianBlur stdDeviation="6" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <linearGradient id="battFill" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor={col} stopOpacity="1" />
            <stop offset="100%" stopColor={col} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {/* Nub */}
        <rect x={35} y={0} width={40} height={12} rx={4} fill="rgba(255,255,255,0.2)" />
        {/* Outer shell */}
        <rect x={2} y={10} width={106} height={218} rx={14} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={2.5} />
        {/* Fill */}
        <clipPath id="battClip">
          <rect x={5} y={13} width={100} height={212} rx={11} />
        </clipPath>
        {/* Background */}
        <rect x={5} y={13} width={100} height={212} rx={11} fill="rgba(255,255,255,0.04)" />
        {/* Animated fill from bottom */}
        <rect x={5} y={13 + 212 - fillH} width={100} height={fillH} rx={11} fill="url(#battFill)" clipPath="url(#battClip)" filter="url(#battGlow)" />
        {/* Pct text */}
        <text x={55} y={118} textAnchor="middle" fill="white" fontSize={28} fontWeight={800} fontFamily="SF Pro Rounded, system-ui">{Math.round(fillPct)}%</text>
        {/* Bolt icon */}
        <text x={55} y={150} textAnchor="middle" fontSize={24}>⚡</text>
      </svg>
    </div>
  );
};

// Circular charging speed indicator
const ChargingRing: React.FC<{ watts: number; maxWatts: number; label: string; color: string; startFrame: number; size?: number }> = ({ watts, maxWatts, label, color, startFrame, size = 100 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame, 0), fps, config: { stiffness: 180, damping: 28 } });
  const r = (size / 2) - 8;
  const circ = 2 * Math.PI * r;
  const arc = interpolate(spr, [0, 1], [0, (watts / maxWatts) * circ]);
  const opacity = interpolate(spr, [0, 0.1, 1], [0, 1, 1]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={8} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8}
            strokeDasharray={`${arc} ${circ - arc}`} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: size === 100 ? 20 : 16, fontWeight: 800, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", lineHeight: 1 }}>{watts}</div>
          <div style={{ fontSize: 9, color: colors.text.tertiary, fontFamily: "SF Pro Rounded, system-ui" }}>W</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", textAlign: "center", maxWidth: size }}>{label}</div>
    </div>
  );
};

export const Scene06_BatteryCharging: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 220, damping: 30 } });

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* Noise texture */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, pointerEvents: "none" }} />
      {/* Orange glow bottom left */}
      <div style={{ position: "absolute", bottom: -100, left: -100, width: 700, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,159,10,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Content: 3-column */}
      <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 48, padding: "52px 72px", alignItems: "center" }}>

        {/* LEFT: Tag + Headline + image */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ opacity: interpolate(Math.max(localFrame - 2, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }) }}>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.orange, fontFamily: "SF Pro Rounded, system-ui" }}>{scene06.title}</span>
          </div>
          <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>
            <KineticText text={scene06.headline} splitBy="words" delay={5} />
          </div>
          <div style={{ fontSize: 16, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui" }}>
            <KineticText text={scene06.subhead} splitBy="words" delay={14} />
          </div>

          {/* mAh hero stat */}
          <div style={{ background: colors.glass.medium, backdropFilter: "blur(40px)", border: `1px solid ${colors.glass.border}`, borderRadius: 20, padding: "20px 24px", opacity: interpolate(Math.max(localFrame - 18, 0), [0, 20], [0, 1], { extrapolateRight: "clamp" }) }}>
            <div style={{ fontSize: 10, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 4 }}>Battery Capacity</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontSize: 64, fontWeight: 800, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", letterSpacing: -2, lineHeight: 1 }}>
                <DataCounter value={4800} startFrame={sceneStartFrame + 20} />
              </span>
              <span style={{ fontSize: 20, fontWeight: 600, color: colors.accent.orange, fontFamily: "SF Pro Rounded, system-ui" }}>mAh</span>
            </div>
            <LeakConfidenceBadge confidence="MEDIUM" sourceTag="DigiTimes" startFrame={sceneStartFrame + 35} />
          </div>

          {/* Capacity comparison */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, opacity: interpolate(Math.max(localFrame - 32, 0), [0, 20], [0, 1], { extrapolateRight: "clamp" }) }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui" }}>CAPACITY COMPARISON</div>
            {scene06.chart!.data.map((d, i) => {
              const lf = Math.max(localFrame - 35 - i * 6, 0);
              const s = spring({ frame: lf, fps, config: { stiffness: 200, damping: 28 } });
              const barW = interpolate(s, [0, 1], [0, (d.value / d.maxValue) * 300]);
              return (
                <div key={d.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 11, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", width: 140, flexShrink: 0 }}>{d.label}</div>
                  <div style={{ height: 12, background: "rgba(255,255,255,0.05)", borderRadius: 6, width: 300, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: barW, background: d.color, borderRadius: 6, boxShadow: `0 0 8px ${d.color}80` }} />
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>{d.value.toLocaleString()}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CENTER: Animated battery */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <BatteryFill pct={88} startFrame={sceneStartFrame + 8} />
          <div style={{ opacity: interpolate(Math.max(localFrame - 12, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }), borderRadius: 14, overflow: "hidden", border: `1px solid ${colors.glass.border}` }}>
            <Img src={staticFile("assets/iphone18/img_6.jpg")} style={{ width: 180, height: 120, objectFit: "cover", filter: "brightness(0.7) saturate(1.1)" }} />
          </div>
        </div>

        {/* RIGHT: Charging rings */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "center" }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui" }}>CHARGING SPEEDS</div>
          <ChargingRing watts={40} maxWatts={45} label="Wired USB-C" color={colors.accent.blue} startFrame={sceneStartFrame + 22} size={120} />
          <div style={{ display: "flex", gap: 20 }}>
            <ChargingRing watts={30} maxWatts={45} label="MagSafe" color={colors.accent.orange} startFrame={sceneStartFrame + 30} size={100} />
            <ChargingRing watts={15} maxWatts={45} label="Reverse" color={colors.accent.purple} startFrame={sceneStartFrame + 38} size={100} />
          </div>
        </div>

      </div>
    </AbsoluteFill>
  );
};
