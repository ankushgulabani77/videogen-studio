// src/compositions/scenes/Scene05_AIPrivacy.tsx
// DESIGN IDENTITY: Shield + radial "on-device vs cloud" donut with data flow lines
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene05 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Donut chart showing local vs cloud split
const AIDonutChart: React.FC<{ localPct: number; startFrame: number }> = ({ localPct, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame, 0), fps, config: { stiffness: 160, damping: 30 } });
  const progress = interpolate(spr, [0, 1], [0, 1]);
  const size = 260;
  const r = 100;
  const strokeW = 28;
  const circumference = 2 * Math.PI * r;
  const localArc = circumference * (localPct / 100) * progress;
  const cloudArc = circumference * ((100 - localPct) / 100) * progress;

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <defs>
          <filter id="donutGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        {/* Background track */}
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={strokeW} />
        {/* Cloud arc (red/small) */}
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={colors.accent.red} strokeWidth={strokeW}
          strokeDasharray={`${cloudArc} ${circumference - cloudArc}`}
          strokeDashoffset={-localArc} strokeLinecap="round" opacity={0.7} />
        {/* Local arc (green/large) */}
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={colors.accent.green} strokeWidth={strokeW}
          strokeDasharray={`${localArc} ${circumference - localArc}`}
          strokeLinecap="round" filter="url(#donutGlow)" />
      </svg>
      {/* Center label */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 52, fontWeight: 800, color: colors.accent.green, fontFamily: "SF Pro Rounded, system-ui", lineHeight: 1, letterSpacing: -2 }}>
          <DataCounter value={localPct} startFrame={startFrame + 5} />
          <span style={{ fontSize: 24 }}>%</span>
        </div>
        <div style={{ fontSize: 11, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui" }}>On-Device</div>
      </div>
    </div>
  );
};

// Animated data flow node
const FlowNode: React.FC<{ label: string; icon: string; color: string; x: number; y: number; startFrame: number }> = ({ label, icon, color, x, y, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame, 0), fps, config: { stiffness: 280, damping: 28 } });
  const opacity = interpolate(spr, [0, 1], [0, 1]);
  const scale = interpolate(spr, [0, 1], [0.7, 1]);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${scale})`, opacity, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ width: 52, height: 52, borderRadius: 14, background: `${color}20`, border: `1px solid ${color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, boxShadow: `0 0 20px ${color}30` }}>{icon}</div>
      <div style={{ fontSize: 10, fontWeight: 600, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", textAlign: "center", maxWidth: 70 }}>{label}</div>
    </div>
  );
};

export const Scene05_AIPrivacy: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 240, damping: 30 } });

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* Green ambient glow */}
      <div style={{ position: "absolute", bottom: -100, left: "30%", width: 600, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(48,209,88,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      {/* Grid bg */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: interpolate(spr, [0,1],[0,0.035]) }}>
        <defs><pattern id="g05" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M 64 0 L 0 0 0 64" fill="none" stroke="#FFFFFF" strokeWidth="0.5" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#g05)" />
      </svg>

      {/* LEFT: headline column */}
      <div style={{ position: "absolute", left: 64, top: 0, bottom: 0, width: 420, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16, zIndex: 2 }}>
        <div style={{ opacity: interpolate(Math.max(localFrame - 2, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }) }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.green, fontFamily: "SF Pro Rounded, system-ui" }}>{scene05.title}</span>
        </div>
        <div style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>
          <KineticText text={scene05.headline} splitBy="words" delay={5} />
        </div>
        <div style={{ fontSize: 16, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui" }}>
          <KineticText text={scene05.subhead} splitBy="words" delay={14} />
        </div>

        {/* Spec cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 8 }}>
          {scene05.specs.map((spec, i) => {
            const lf = Math.max(localFrame - 22 - i * 6, 0);
            const s = spring({ frame: lf, fps, config: { stiffness: 260, damping: 28 } });
            return (
              <div key={spec.label} style={{ background: colors.glass.light, border: `1px solid ${colors.glass.border}`, borderRadius: 14, padding: "12px 14px", opacity: interpolate(s, [0,1],[0,1]), transform: `translateY(${interpolate(s,[0,1],[16,0])}px)` }}>
                <div style={{ fontSize: 9, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 4 }}>{spec.label}</div>
                <div style={{ fontSize: typeof spec.value === "number" ? 24 : 18, fontWeight: 700, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>
                  {typeof spec.value === "number" ? <DataCounter value={spec.value as number} unit={spec.unit} startFrame={sceneStartFrame + 22 + i * 6} /> : <>{spec.value}{spec.unit ? <span style={{ fontSize: 11, opacity: 0.6, marginLeft: 3 }}>{spec.unit}</span> : null}</>}
                </div>
                <LeakConfidenceBadge confidence={spec.confidence} sourceTag={spec.sourceTag} startFrame={sceneStartFrame + 32 + i * 6} />
              </div>
            );
          })}
        </div>

        {/* Phone image */}
        <div style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${colors.glass.border}`, marginTop: 4, opacity: interpolate(Math.max(localFrame - 12, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }) }}>
          <Img src={staticFile("assets/iphone18/img_5.jpg")} style={{ width: "100%", height: 120, objectFit: "cover", filter: "brightness(0.7) saturate(0.8)" }} />
        </div>
      </div>

      {/* RIGHT: Donut chart + flow nodes */}
      <div style={{ position: "absolute", right: 64, top: 0, bottom: 0, width: 580, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
        {/* Donut */}
        <AIDonutChart localPct={95} startFrame={sceneStartFrame + 15} />
        <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: interpolate(Math.max(localFrame - 30, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }) }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: colors.accent.green }} />
            <span style={{ fontSize: 12, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui" }}>On-Device (95%)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, opacity: interpolate(Math.max(localFrame - 34, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }) }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: colors.accent.red }} />
            <span style={{ fontSize: 12, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui" }}>Cloud (5%)</span>
          </div>
        </div>

        {/* Flow nodes */}
        <div style={{ position: "relative", width: 420, height: 200, marginTop: 24 }}>
          <FlowNode label="Siri" icon="🎙️" color={colors.accent.blue} x={0} y={60} startFrame={sceneStartFrame + 38} />
          <FlowNode label="Photos AI" icon="📸" color={colors.accent.purple} x={80} y={10} startFrame={sceneStartFrame + 43} />
          <FlowNode label="A20 NPU" icon="⚡" color={colors.accent.green} x={175} y={70} startFrame={sceneStartFrame + 30} />
          <FlowNode label="Writing" icon="✍️" color={colors.accent.orange} x={270} y={10} startFrame={sceneStartFrame + 48} />
          <FlowNode label="Private Cloud" icon="🔒" color={colors.accent.red} x={355} y={60} startFrame={sceneStartFrame + 53} />
          {/* Lines from nodes to center */}
          <svg style={{ position: "absolute", inset: 0, overflow: "visible" }} width={420} height={200}>
            {[[26,86,201,96],[106,36,201,96],[306,36,201,96],[381,86,201,96]].map(([x1,y1,x2,y2],i) => {
              const lineSpr = spring({ frame: Math.max(frame - sceneStartFrame - 38 - i*5, 0), fps, config:{stiffness:200,damping:28} });
              const opacity = interpolate(lineSpr,[0,1],[0,0.4]);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={colors.accent.green} strokeWidth={1} strokeDasharray="4 4" opacity={opacity} />;
            })}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
