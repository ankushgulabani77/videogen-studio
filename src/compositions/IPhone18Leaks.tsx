// src/compositions/IPhone18Leaks.tsx
// MAIN ENTRY — Apple Keynote style 16:9 1920x1080 @ 30fps, 630 frames (21s)
// Each of the 7 scenes has a UNIQUE visual design identity
import React from "react";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import { TOTAL_FRAMES, SCENE_DURATION } from "./lib/data";
import { colors } from "./lib/colors";

// 7 visually distinct scene components
import { Scene01_DesignRevolution } from "./scenes/Scene01_DesignRevolution";
import { Scene02_DisplayTech } from "./scenes/Scene02_DisplayTech";
import { Scene03_ChipPower } from "./scenes/Scene03_ChipPower";
import { Scene04_CameraSystem } from "./scenes/Scene04_CameraSystem";
import { Scene05_AIPrivacy } from "./scenes/Scene05_AIPrivacy";
import { Scene06_BatteryCharging } from "./scenes/Scene06_BatteryCharging";
import { Scene07_ReleasePrice } from "./scenes/Scene07_ReleasePrice";

// ── Scene Transition Flash ──────────────────────────────────────
const SceneFlash: React.FC<{ atFrame: number }> = ({ atFrame }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - atFrame;
  if (localFrame < 0 || localFrame > 10) return null;

  const opacity = interpolate(
    localFrame,
    [0, 1, 6, 10],
    [0, 0.4, 0.15, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(255,255,255,1)",
        opacity,
        zIndex: 100,
        pointerEvents: "none",
      }}
    />
  );
};

// ── Apple Logo Watermark ────────────────────────────────────────
const AppleWatermark: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 28,
      right: 48,
      display: "flex",
      alignItems: "center",
      gap: 10,
      zIndex: 200,
      opacity: 0.45,
    }}
  >
    <svg width="18" height="22" viewBox="0 0 22 26" fill="none">
      <path d="M18.09 13.8c-.03-3.13 2.56-4.65 2.67-4.72-1.46-2.13-3.72-2.42-4.52-2.45-1.93-.2-3.77 1.14-4.75 1.14-.99 0-2.52-1.11-4.14-1.08-2.13.03-4.1 1.24-5.2 3.14-2.22 3.85-.57 9.55 1.6 12.68 1.06 1.53 2.32 3.25 3.97 3.19 1.6-.07 2.2-1.04 4.13-1.04 1.93 0 2.47 1.04 4.16 1.01 1.72-.03 2.81-1.56 3.86-3.1.22-.31.41-.63.58-.96a7.38 7.38 0 0 1-4.36-6.81ZM15.06 4.77c.88-1.07 1.48-2.55 1.31-4.03-1.27.05-2.8.85-3.71 1.91-.81.94-1.53 2.46-1.34 3.9 1.42.11 2.87-.72 3.74-1.78Z" fill="white" />
    </svg>
    <span style={{ fontSize: 12, fontWeight: 600, color: colors.text.primary, letterSpacing: 0.5, fontFamily: "SF Pro Rounded, -apple-system, system-ui" }}>
      iPhone 18 · Leak Analysis
    </span>
  </div>
);

// ── Scene Progress Dots ─────────────────────────────────────────
const SceneDots: React.FC = () => {
  const frame = useCurrentFrame();
  const currentScene = Math.min(Math.floor(frame / SCENE_DURATION), 6);
  return (
    <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8, zIndex: 200 }}>
      {[...Array(7)].map((_, i) => (
        <div key={i} style={{
          width: i === currentScene ? 22 : 6, height: 4, borderRadius: 2,
          background: i === currentScene ? colors.accent.blue : "rgba(255,255,255,0.25)",
          transition: "all 0.3s ease",
          boxShadow: i === currentScene ? `0 0 8px ${colors.accent.blue}` : "none",
        }} />
      ))}
    </div>
  );
};

// ── Progress Bar ────────────────────────────────────────────────
const ProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = frame / TOTAL_FRAMES;
  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 3, background: "rgba(255,255,255,0.06)", zIndex: 200 }}>
      <div style={{ height: "100%", width: `${progress * 100}%`, background: `linear-gradient(90deg, ${colors.accent.blue}, ${colors.accent.purple})`, boxShadow: `0 0 8px ${colors.accent.blue}` }} />
    </div>
  );
};

// ── Main Composition ────────────────────────────────────────────
export const IPhone18LeaksWidescreen: React.FC = () => {
  const frame = useCurrentFrame();

  const globalOpacity = interpolate(
    frame,
    [0, 8, TOTAL_FRAMES - 8, TOTAL_FRAMES],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: colors.canvas.DEFAULT,
        opacity: globalOpacity,
        fontFamily: "SF Pro Rounded, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* ── SCENE LAYERS — each scene ONLY renders during its time window ── */}
      <Scene01_DesignRevolution sceneStartFrame={0}   sceneDuration={SCENE_DURATION} />
      <Scene02_DisplayTech      sceneStartFrame={90}  sceneDuration={SCENE_DURATION} />
      <Scene03_ChipPower        sceneStartFrame={180} sceneDuration={SCENE_DURATION} />
      <Scene04_CameraSystem     sceneStartFrame={270} sceneDuration={SCENE_DURATION} />
      <Scene05_AIPrivacy        sceneStartFrame={360} sceneDuration={SCENE_DURATION} />
      <Scene06_BatteryCharging  sceneStartFrame={450} sceneDuration={SCENE_DURATION} />
      <Scene07_ReleasePrice     sceneStartFrame={540} sceneDuration={SCENE_DURATION} />

      {/* ── TRANSITION FLASHES between scenes ── */}
      {[90, 180, 270, 360, 450, 540].map((f) => (
        <SceneFlash key={f} atFrame={f} />
      ))}

      {/* ── PERSISTENT UI OVERLAYS ── */}
      <AppleWatermark />
      <SceneDots />
      <ProgressBar />
    </AbsoluteFill>
  );
};
