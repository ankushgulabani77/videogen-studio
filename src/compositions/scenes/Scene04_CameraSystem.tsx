// src/compositions/scenes/Scene04_CameraSystem.tsx
// DESIGN IDENTITY: Aperture iris SVG animation as HERO, camera specs orbit around it
import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { scene04 } from "../lib/data";
import { KineticText } from "../ui/KineticText";
import { LeakConfidenceBadge } from "../ui/LeakConfidenceBadge";
import { colors } from "../lib/colors";

// Animated aperture iris (6 blades)
const ApertureIris: React.FC<{ progress: number; size: number }> = ({ progress, size }) => {
  const blades = 6;
  const r = size / 2;
  const openAngle = interpolate(progress, [0, 1], [0, 55]); // blade rotation
  const bladeOpacity = interpolate(progress, [0, 0.2, 1], [0, 0.8, 1]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: "visible" }}>
      <defs>
        <filter id="irisGlow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <radialGradient id="irisGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={colors.accent.blue} stopOpacity="0.1" />
          <stop offset="100%" stopColor={colors.accent.blue} stopOpacity="0.0" />
        </radialGradient>
      </defs>

      {/* Outer ring */}
      <circle cx={r} cy={r} r={r - 2} fill="none" stroke={`${colors.accent.blue}30`} strokeWidth={3} />
      <circle cx={r} cy={r} r={r - 10} fill="url(#irisGrad)" />

      {/* Blades */}
      {Array.from({ length: blades }).map((_, i) => {
        const angle = (360 / blades) * i + openAngle;
        return (
          <g key={i} transform={`rotate(${angle}, ${r}, ${r})`} opacity={bladeOpacity} filter="url(#irisGlow)">
            <ellipse cx={r} cy={r * 0.38} rx={r * 0.22} ry={r * 0.48}
              fill={`${colors.accent.blue}25`} stroke={colors.accent.blue} strokeWidth={1.5} />
          </g>
        );
      })}

      {/* Center f-stop ring */}
      <circle cx={r} cy={r} r={r * 0.28} fill="rgba(0,0,0,0.9)" stroke={`${colors.accent.blue}60`} strokeWidth={2} />
      <circle cx={r} cy={r} r={r * 0.12} fill={colors.accent.blue} opacity={0.3} />

      {/* Tick marks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (360 / 12) * i;
        const isMajor = i % 3 === 0;
        const inner = r * (isMajor ? 0.82 : 0.87);
        const outer2 = r * 0.94;
        const rad = (a * Math.PI) / 180;
        return (
          <line key={i}
            x1={r + inner * Math.cos(rad)} y1={r + inner * Math.sin(rad)}
            x2={r + outer2 * Math.cos(rad)} y2={r + outer2 * Math.sin(rad)}
            stroke={`${colors.accent.blue}80`} strokeWidth={isMajor ? 2 : 1} />
        );
      })}
    </svg>
  );
};

// Light intake comparison (vertical bars)
const LightIntakeBar: React.FC<{ label: string; value: number; maxValue: number; color: string; startFrame: number; index: number }> = ({ label, value, maxValue, color, startFrame, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({ frame: Math.max(frame - startFrame - index * 10, 0), fps, config: { stiffness: 200, damping: 28 } });
  const barH = interpolate(spr, [0, 1], [0, (value / maxValue) * 140]);
  const opacity = interpolate(spr, [0, 0.1, 1], [0, 1, 1]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, opacity }}>
      <div style={{ fontSize: 13, fontWeight: 700, color, fontFamily: "SF Pro Rounded, system-ui" }}>{Math.round((value / maxValue) * 100)}%</div>
      <div style={{ width: 48, height: 140, background: "rgba(255,255,255,0.06)", borderRadius: 8, display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        <div style={{ width: "100%", height: barH, background: `linear-gradient(0deg, ${color}, ${color}80)`, borderRadius: 8, boxShadow: `0 0 16px ${color}60` }} />
      </div>
      <div style={{ fontSize: 10, color: colors.text.tertiary, fontFamily: "SF Pro Rounded, system-ui", textAlign: "center", maxWidth: 80 }}>{label}</div>
    </div>
  );
};

export const Scene04_CameraSystem: React.FC<{ sceneStartFrame: number; sceneDuration: number }> = ({ sceneStartFrame, sceneDuration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - sceneStartFrame;
  if (localFrame < 0 || localFrame > sceneDuration) return null;

  const globalOpacity = interpolate(localFrame, [0, 10, sceneDuration - 8, sceneDuration], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const spr = spring({ frame: Math.max(localFrame, 0), fps, config: { stiffness: 200, damping: 26 } });

  // Iris slowly opens
  const irisProgress = interpolate(spr, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ opacity: globalOpacity }}>
      {/* Subtle noise */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.02, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, pointerEvents: "none" }} />
      {/* Blue lens glow center */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${colors.accent.blue}12 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* CENTER: Huge aperture iris */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 1 }}>
        <ApertureIris progress={irisProgress} size={380} />
      </div>

      {/* LEFT: Tag + Headline + Image */}
      <div style={{ position: "absolute", left: 64, top: "50%", transform: "translateY(-50%)", width: 380, zIndex: 2 }}>
        <div style={{ opacity: interpolate(Math.max(localFrame - 3, 0), [0, 16], [0, 1], { extrapolateRight: "clamp" }), marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", color: colors.accent.blue, fontFamily: "SF Pro Rounded, system-ui" }}>{scene04.title}</span>
        </div>
        <div style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 10 }}>
          <KineticText text={scene04.headline} splitBy="words" delay={5} />
        </div>
        <div style={{ fontSize: 15, color: colors.text.secondary, fontFamily: "SF Pro Rounded, system-ui", marginBottom: 20 }}>
          <KineticText text={scene04.subhead} splitBy="words" delay={14} />
        </div>
        <div style={{ borderRadius: 16, overflow: "hidden", border: `1px solid ${colors.glass.border}`, boxShadow: "0 20px 50px rgba(0,0,0,0.6)", opacity: interpolate(Math.max(localFrame - 10, 0), [0, 18], [0, 1], { extrapolateRight: "clamp" }), transform: `scale(${interpolate(spr,[0,1],[0.93,1])})` }}>
          <Img src={staticFile("assets/iphone18/img_4.jpg")} style={{ width: "100%", height: 180, objectFit: "cover" }} />
        </div>
        {/* Specs below image */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
          {scene04.specs.slice(0, 2).map((spec, i) => {
            const lf = Math.max(localFrame - 30 - i * 6, 0);
            const s = spring({ frame: lf, fps, config: { stiffness: 260, damping: 28 } });
            return (
              <div key={spec.label} style={{ background: colors.glass.light, border: `1px solid ${colors.glass.border}`, borderRadius: 12, padding: "10px 14px", opacity: interpolate(s, [0,1],[0,1]) }}>
                <div style={{ fontSize: 9, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.value}</div>
                <LeakConfidenceBadge confidence={spec.confidence} sourceTag={spec.sourceTag} startFrame={sceneStartFrame + 36 + i * 6} />
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT: Light intake bars */}
      <div style={{ position: "absolute", right: 64, top: "50%", transform: "translateY(-50%)", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1.5, fontFamily: "SF Pro Rounded, system-ui" }}>LIGHT INTAKE</div>
        <div style={{ display: "flex", gap: 28, alignItems: "flex-end" }}>
          {scene04.chart!.data.map((d, i) => (
            <LightIntakeBar key={d.label} label={d.label} value={d.value} maxValue={d.maxValue} color={d.color} startFrame={sceneStartFrame + 28} index={i} />
          ))}
        </div>
        {/* Remaining specs */}
        {scene04.specs.slice(2).map((spec, i) => {
          const lf = Math.max(localFrame - 40 - i * 6, 0);
          const s = spring({ frame: lf, fps, config: { stiffness: 260, damping: 28 } });
          return (
            <div key={spec.label} style={{ background: colors.glass.light, border: `1px solid ${colors.glass.border}`, borderRadius: 12, padding: "10px 16px", width: 200, opacity: interpolate(s, [0,1],[0,1]) }}>
              <div style={{ fontSize: 9, color: colors.text.tertiary, textTransform: "uppercase", letterSpacing: 1, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.label}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: colors.text.primary, fontFamily: "SF Pro Rounded, system-ui" }}>{spec.value}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
