// src/compositions/scenes/Scene02_DisplayTech.tsx
// DESIGN IDENTITY: Blue-light spectrum split — before/after side-by-side display panels + nit meter
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene02 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { DataCounter } from "../ui/DataCounter";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Animated circular nit meter (arc gauge)
const NitGauge: React.FC<{ value: number; maxValue: number; startFrame: number }> = ({ value, maxValue, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lf = Math.max(frame - startFrame, 0);
  const spr = spring({ frame: lf, fps, config: { stiffness: 150, damping: 28 } });
  const progress = interpolate(spr, [0, 1], [0, value / maxValue]);
  const angle = progress * 240; // 240° sweep
  const r = 70;
  const cx = 90; const cy = 90;
  const startAngle = -210;
  const endAngle = startAngle + angle;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const arcX = cx + r * Math.cos(toRad(endAngle));
  const arcY = cy + r * Math.sin(toRad(endAngle));
  const trackEndX = cx + r * Math.cos(toRad(startAngle + 240));
  const trackEndY = cy + r * Math.sin(toRad(startAngle + 240));
  const startX = cx + r * Math.cos(toRad(startAngle));
  const startY = cy + r * Math.sin(toRad(startAngle));
  const largeArc = angle > 180 ? 1 : 0;

  return (
    <div style={{ position: "relative", width: 180, height: 180 }}>
      <svg width={180} height={180}>
        {/* Track */}
        <path d={`M ${startX} ${startY} A ${r} ${r} 0 1 1 ${trackEndX} ${trackEndY}`} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={12} strokeLinecap="round" />
        {/* Active arc */}
        {angle > 0 && (
          <path d={`M ${startX} ${startY} A ${r} ${r} 0 ${largeArc} 1 ${arcX} ${arcY}`} fill="none" stroke={colors.accent.blue} strokeWidth={12} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 8px ${colors.accent.blue})` }} />
        )}
        {/* Glow dot at end */}
        {angle > 0 && <circle cx={arcX} cy={arcY} r={7} fill={colors.accent.blue} style={{ filter: `drop-shadow(0 0 6px ${colors.accent.blue})` }} />}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
        <div style={{ fontSize: 32, fontWeight: 800, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", letterSpacing: -1, lineHeight: 1 }}>
          <DataCounter value={value} startFrame={startFrame} />
        </div>
        <div style={{ fontSize: 10, fontWeight: 600, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui" }}>nits</div>
      </div>
    </div>
  );
};

// Blue light before/after comparison bar
const BlueBar: React.FC<{ label: string; pct: number; isGood: boolean; startFrame: number }> = ({ label, pct, isGood, startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame, 0), fps, config: { stiffness: 200, damping: 28 } });
  const w = interpolate(spr, [0, 1], [0, pct * 3.2]);
  const op = interpolate(spr, [0, 0.1, 1], [0, 1, 1]);
  const col = isGood ? colors.accent.green : colors.accent.red;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, opacity: op }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 12, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui" }}>{label}</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: col, fontFamily: "SF Pro Rounded, system-ui" }}>{pct}%</span>
      </div>
      <div style={{ height: 10, background: "rgba(255,255,255,0.06)", borderRadius: 5, overflow: "hidden" }}>
        <div style={{ height: "100%", width: w, background: col, borderRadius: 5, boxShadow: `0 0 10px ${col}80` }} />
      </div>
    </div>
  );
};

export const Scene02_DisplayTech: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 240, damping: 30 } });

  // Grid pattern fade in
  const gridOpacity = interpolate(spr, [0, 1], [0, 0.04]);

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* 8pt grid background */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: gridOpacity }}>
        <defs>
          <pattern id="g02" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#g02)" />
      </svg>
      {/* Cyan glow top-right */}
      <div style={{ position: "absolute", top: -200, right: -100, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,122,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* TOP STRIP: Full-width tag + headline */}
      <div style={{ position: "absolute", top: 52, left: 80, right: 80, zIndex: 1 }}>
        <div style={{ opacity: interpolate(Math.max(localFrame - 3, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }), marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>{scene02.title}</span>
        </div>
        <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.0, letterSpacing: -2, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>
          <KineticText text={scene02.headline} splitBy="words" delay={5} />
        </div>
        <div style={{ fontSize: 17, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", marginTop: 8 }}>
          <KineticText text={scene02.subhead} splitBy="words" delay={15} />
        </div>
      </div>

      {/* BOTTOM 3-COLUMN layout */}
      <div style={{ position: "absolute", bottom: 52, left: 80, right: 80, display: "grid", gridTemplateColumns: "1fr 280px 1fr", gap: 40, alignItems: "end", zIndex: 1 }}>
        {/* LEFT: Blue light % bars */}
        <div style={{ background: colors.glass.medium, backdropFilter: "blur(40px)", border: `1px solid ${colors.glass.border}`, borderRadius: 20, padding: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 16 }}>BLUE LIGHT INDEX</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <BlueBar label="Current iPhones" pct={58} isGood={false} startFrame={sceneStartFrame + 25} />
            <BlueBar label="iPhone 18 Target" pct={34} isGood={true} startFrame={sceneStartFrame + 33} />
          </div>
          <div style={{ marginTop: 16 }}>
            <LeakConfidenceBadge confidence="HIGH" sourceTag="Samsung Display" startFrame={sceneStartFrame + 42} />
          </div>
        </div>

        {/* CENTER: Image + Nit gauge overlay */}
        <div style={{ position: "relative", borderRadius: 20, overflow: "hidden", border: `1px solid ${colors.glass.border}`, boxShadow: "0 24px 60px rgba(0,0,0,0.7)", opacity: interpolate(Math.max(localFrame - 8, 0), [0, 20], [0, 1], { extrapolateRight: "clamp" }), transform: `scale(${interpolate(spr,[0,1],[0.93,1])})` }}>
          <Img src={staticFile("assets/iphone18/img_2.jpg")} style={{ width: "100%", height: 220, objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.8) 100%)" }} />
        </div>

        {/* RIGHT: Nit gauge + specs */}
        <div style={{ background: colors.glass.medium, backdropFilter: "blur(40px)", border: `1px solid ${colors.glass.border}`, borderRadius: 20, padding: 28 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 12 }}>PEAK BRIGHTNESS</div>
          <NitGauge value={3000} maxValue={3500} startFrame={sceneStartFrame + 20} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
            {scene02.specs.slice(2).map((spec, i) => {
              const lf = Math.max(localFrame - 38 - i * 6, 0);
              const s = spring({ frame: lf, fps, config: { stiffness: 260, damping: 28 } });
              return (
                <div key={spec.label} style={{ opacity: interpolate(s, [0,1],[0,1]) }}>
                  <div style={{ fontSize: 9, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.value}<span style={{ fontSize: 11, opacity: 0.6, marginLeft: 3 }}>{spec.unit}</span></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
