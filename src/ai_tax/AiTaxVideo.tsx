import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';

// Import Modular Scenes
import { Scene0_ColdOpen, SCENE_0_DURATION } from './scenes/Scene0_ColdOpen';
import { Scene1_Receipt, SCENE_1_DURATION } from './scenes/Scene1_Receipt';
import { Scene2_WaferDrain, SCENE_2_DURATION } from './scenes/Scene2_WaferDrain';
import { Scene3_Cartel, SCENE_3_DURATION } from './scenes/Scene3_Cartel';
import { Scene4_PowerRaid, SCENE_4_DURATION } from './scenes/Scene4_PowerRaid';
import { Scene5_Moratorium, SCENE_5_DURATION } from './scenes/Scene5_Moratorium';
import { Scene6_ThreePaths, SCENE_6_DURATION } from './scenes/Scene6_ThreePaths';
import { Scene7_Epilogue, SCENE_7_DURATION } from './scenes/Scene7_Epilogue';

// Import Shared Branding
import { DreamsUntoldCornerReminder } from './components/DreamsUntoldCornerReminder';

// Cumulative Frame Offsets
const S0_START = 0;
const S1_START = S0_START + SCENE_0_DURATION; // 1660 (55.3s)
const S2_START = S1_START + SCENE_1_DURATION; // 4160 (2m 18.7s)
const S3_START = S2_START + SCENE_2_DURATION; // 7557 (4m 11.9s)
const S4_START = S3_START + SCENE_3_DURATION; // 10620 (5m 54.0s)
const S5_START = S4_START + SCENE_4_DURATION; // 13287 (7m 22.9s)
const S6_START = S5_START + SCENE_5_DURATION; // 15270 (8m 29.0s)
const S7_START = S6_START + SCENE_6_DURATION; // 17270 (9m 35.7s)

export const TOTAL_DOCUMENTARY_FRAMES = S7_START + SCENE_7_DURATION; // 19270 (~10m 42s)

export const AiTaxVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          ACT 0: COLD OPEN & UNMUTED PROOF (0 -> 1660 frames | 55.3s)
          Akash Ambani live unmuted -> Title Slam -> iPhone 18 Pro Max ₹1.89L price shock
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S0_START} durationInFrames={SCENE_0_DURATION} name="Act 0: Cold Open & Hook">
        <Scene0_ColdOpen />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 1: THE INVOICE YOU NEVER RECEIVED (1660 -> 4160 frames | 83.3s)
          iPhone 18 Pro Max (₹1,99,000) -> M4 Max MacBook Pro (+$400) -> 4TB SSD (+200%) -> $760B Capex
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S1_START} durationInFrames={SCENE_1_DURATION} name="Act 1: The Receipt">
        <Scene1_Receipt />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 2: THE ZERO-SUM WAFER DRAIN (4160 -> 7557 frames | 113.2s)
          90-day wafer bake -> Jake Silverman (Bloomberg Intelligence) unmuted on 4:1 HBM wafer penalty
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S2_START} durationInFrames={SCENE_2_DURATION} name="Act 2: The Wafer Drain">
        <Scene2_WaferDrain />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 3: THE THREE-COMPANY CARTEL (7557 -> 10620 frames | 102.1s)
          Samsung, SK Hynix, Micron 90% oligopoly -> Sanjay Mehrotra unmuted -> DOJ 2006 criminal history
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S3_START} durationInFrames={SCENE_3_DURATION} name="Act 3: The Cartel">
        <Scene3_Cartel />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 4: THE INDIAN & GLOBAL POWER RAID (10620 -> 13287 frames | 88.9s)
          $23B residential power bill load -> Jensen Huang unmuted on India -> 5M gallon water drain
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S4_START} durationInFrames={SCENE_4_DURATION} name="Act 4: The Power Raid">
        <Scene4_PowerRaid />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 5: THE CITIZEN RECKONING & MORATORIUM (13287 -> 15270 frames | 66.1s)
          142 protests across 42 states -> Governor Kathy Hochul unmuted -> $68B projects frozen
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S5_START} durationInFrames={SCENE_5_DURATION} name="Act 5: The Moratorium">
        <Scene5_Moratorium />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 6: THE THREE PATHS OUT (15270 -> 17270 frames | 66.7s)
          Path 1: New fab lag -> Path 2: Sherman Act antitrust penalties -> Path 3: Capex deflation
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S6_START} durationInFrames={SCENE_6_DURATION} name="Act 6: The Three Paths">
        <Scene6_ThreePaths />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          ACT 7: EPILOGUE & DREAMS UNTOLD VERDICT (17270 -> 19270 frames | 66.7s)
          Reversed tech abundance -> Cyclical market truth -> Dreams Untold official end screen
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={S7_START} durationInFrames={SCENE_7_DURATION} name="Act 7: Epilogue & Outro">
        <Scene7_Epilogue />
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          CHANNEL BRANDING: Mid-Roll Corner Reminder (Frame 900 / 30s)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={900} durationInFrames={180}>
        <DreamsUntoldCornerReminder />
      </Sequence>
    </AbsoluteFill>
  );
};
