import React from 'react';
import { AbsoluteFill, Sequence, Img, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COMPOSITION_SETTINGS } from '../remotion.config';

// ── Persistent Layers ──
import { BackgroundPlateSequence } from '../components/BackgroundPlateSequence';
import { CaptionLayer } from '../components/CaptionLayer';
import { GhostInputSimulator } from '../components/GhostInputSimulator';
import { SafeAreaOverlay } from '../components/SafeAreaOverlay';

// ── Scene Components ──
import { GlitchText } from '../ui/GlitchText';
import { ChipletExplosion2D } from '../viz/ChipletExplosion2D';
import { TransistorDensityChart } from '../viz/TransistorDensityChart';
import { ThermalSim } from '../viz/ThermalSim';
import { ApertureIris } from '../viz/ApertureIris';
import { ModemTimeline } from '../ui/ModemTimeline';
import { NPULineChart } from '../viz/NPULineChart';
import { SpecSheetBuild } from '../ui/SpecSheetBuild';
import { BezelsShrink } from '../ui/BezelsShrink';
import { RadarChart } from '../viz/RadarChart';
import { CountdownTimer } from '../ui/CountdownTimer';
import { theme } from '../theme/designTokens';

// ── Assets (for ThermalSim backgrounds) ──
import thermalImg from '../assets/iphone_thermal_mockup_1783333984337.png';
import cameraLeakImg from '../assets/iphone_18_camera_leak_1783336585233.png';
import chipRealImg from '../assets/apple_a19_chip_real_1783336594921.png';
import electronFlowImg from '../assets/electron_flow_1783336960746.png';
import grapheneChamberImg from '../assets/graphene_chamber_1783336971754.png';
import neuralEngineImg from '../assets/neural_engine_1783337012848.png';
import satelliteImg from '../assets/satellite_5g_1783336991168.png';

// ────────────────────────────────────────────────────────────────
//  SCENE TIMING MAP  (60fps)
//  Beat 1:  Hook (0-90f)           0.0–1.5s   ChipletExplosion2D + GlitchText
//  Beat 2:  Silicon (90-300f)      1.5–5.0s   TransistorDensityChart
//  Beat 3:  Architecture (300-600f) 5.0–10.0s  ChipletExplosion2D (full)
//  Beat 4:  Thermals (600-960f)    10.0–16.0s ThermalSim
//  Beat 5:  Camera (960-1440f)     16.0–24.0s ApertureIris
//  Beat 6:  Modem (1440-1800f)     24.0–30.0s ModemTimeline
//  Beat 7a: AI Line (1800-2040f)   30.0–34.0s NPULineChart
//  Beat 7b: AI Spec (2040-2280f)   34.0–38.0s SpecSheetBuild
//  Beat 8:  Design (2280-2760f)    38.0–46.0s BezelsShrink
//  Beat 9:  Verdict (2760-3180f)   46.0–53.0s RadarChart
//  Beat 10: CTA (3180-3600f)       53.0–60.0s CountdownTimer
// ────────────────────────────────────────────────────────────────

// Scene-to-scene transition wipe
const SceneTransition: React.FC<{ startFrame: number }> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spr = spring({
    frame: Math.max(frame - startFrame, 0),
    fps,
    config: { damping: 30, stiffness: 300 },
  });
  const wipeX = interpolate(spr, [0, 1], [-1080, 1080]);
  const opacity = interpolate(spr, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  if (Math.abs(wipeX) > 1100) return null;

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: wipeX,
      width: 1080,
      height: 1920,
      background: `linear-gradient(90deg, transparent, ${theme.colors.primary}22, transparent)`,
      opacity,
      pointerEvents: 'none',
      zIndex: 50,
    }} />
  );
};

// Center content wrapper — horizontally centered, vertically centered
const ContentWrapper: React.FC<{ children: React.ReactNode; verticalOffset?: number }> = ({
  children,
  verticalOffset = 0,
}) => (
  <AbsoluteFill style={{
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: theme.safeArea.top + 120 + verticalOffset,
    paddingBottom: theme.safeArea.bottom + 300,
    paddingLeft: theme.safeArea.sides,
    paddingRight: theme.safeArea.sides,
  }}>
    {children}
  </AbsoluteFill>
);

export const Iphone18Leaks: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COMPOSITION_SETTINGS.backgroundColor }}>
      {/* ═══════════════════════════════════════════════════ */}
      {/* LAYER 0: BACKGROUND PLATES (Ken Burns / Crossfade) */}
      {/* ═══════════════════════════════════════════════════ */}
      <BackgroundPlateSequence />
      {/* ═══════════════════════════════════════════════════ */}
      {/* LAYER 1: SCENE CONTENT                             */}
      {/* ═══════════════════════════════════════════════════ */}
      {/* Beat 1: HOOK (0–90f) — ChipletExplosion2D + GlitchText */}
      <Sequence from={0} durationInFrames={100}>
        <ChipletExplosion2D />
        <AbsoluteFill style={{ justifyContent: 'flex-end', alignItems: 'center', paddingBottom: theme.safeArea.bottom + 340 }}>
          <GlitchText text="APPLE JUST LEAKED THE FUTURE." />
        </AbsoluteFill>
      </Sequence>
      {/* Beat 2: SILICON (90–300f) — TransistorDensityChart */}
      <Sequence from={90} durationInFrames={220}>
        <ContentWrapper>
          <TransistorDensityChart />
        </ContentWrapper>
      </Sequence>
      {/* Beat 3: ARCHITECTURE (300–600f) — ChipletExplosion2D full */}
      <Sequence from={300} durationInFrames={310}>
        <ChipletExplosion2D />
      </Sequence>
      {/* Beat 4: THERMALS (600–960f) */}
      <Sequence from={600} durationInFrames={370}>
        <ThermalSim bgImage1={thermalImg} bgImage2={grapheneChamberImg} />
      </Sequence>
      {/* Beat 5: CAMERA (960–1440f) — ApertureIris */}
      <Sequence from={960} durationInFrames={490}>
        <ContentWrapper>
          <ApertureIris />
        </ContentWrapper>
      </Sequence>
      {/* Beat 6: MODEM (1440–1800f) */}
      <Sequence from={1440} durationInFrames={370}>
        <ContentWrapper>
          <ModemTimeline />
        </ContentWrapper>
      </Sequence>
      {/* Beat 7a: AI LINE CHART (1800–2040f) */}
      <Sequence from={1800} durationInFrames={250}>
        <ContentWrapper>
          <NPULineChart />
        </ContentWrapper>
      </Sequence>
      {/* Beat 7b: AI SPEC SHEET (2040–2280f) */}
      <Sequence from={2040} durationInFrames={250}>
        <ContentWrapper>
          <SpecSheetBuild />
        </ContentWrapper>
      </Sequence>
      {/* Beat 8: DESIGN (2280–2760f) */}
      <Sequence from={2280} durationInFrames={490}>
        <BezelsShrink />
      </Sequence>
      {/* Beat 9: VERDICT (2760–3180f) */}
      <Sequence from={2760} durationInFrames={430}>
        <ContentWrapper>
          <RadarChart />
        </ContentWrapper>
      </Sequence>
      {/* Beat 10: CTA (3180–3600f) */}
      <Sequence from={3180} durationInFrames={420}>
        <CountdownTimer durationInFrames={420} />
      </Sequence>
      {/* ═══════════════════════════════════════════════════ */}
      {/* LAYER 2: SCENE TRANSITIONS (Flash Wipes)          */}
      {/* ═══════════════════════════════════════════════════ */}
      {[90, 300, 600, 960, 1440, 1800, 2040, 2280, 2760, 3180].map((f) => (
        <SceneTransition key={f} startFrame={f} />
      ))}
      {/* ═══════════════════════════════════════════════════ */}
      {/* LAYER 3: GHOST INPUT SIMULATOR                     */}
      {/* ═══════════════════════════════════════════════════ */}
      <GhostInputSimulator />
      {/* ═══════════════════════════════════════════════════ */}
      {/* LAYER 4: CAPTIONS (Karaoke Style)                  */}
      {/* ═══════════════════════════════════════════════════ */}
      <CaptionLayer />
      {/* ═══════════════════════════════════════════════════ */}
      {/* LAYER 5: SAFE AREA & BRANDING (Always on top)     */}
      {/* ═══════════════════════════════════════════════════ */}
      <SafeAreaOverlay />
    </AbsoluteFill>
  );
};
