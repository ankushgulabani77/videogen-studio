import React from 'react';
import { Composition } from 'remotion';

// Master Gemini 4 Documentary
import { Gemini4Master } from './gemini4/Gemini4Master';

// ========================================================
// DREAMS UNTOLD YOUTUBE SHORTS (9:16 VERTICAL STUDIO)
// ========================================================

// 1. Awesome Free LLM APIs Vertical Short (9:16)
import {
  AwesomeFreeLlmShortMaster,
  AWESOME_FREE_LLMS_SHORT_DURATION,
} from './awesome_free_llms_short/AwesomeFreeLlmShortMaster';

// 2. Neta Art Claude World Builder Vertical Short (9:16)
import {
  NetaArtShortMaster,
  NETA_ART_SHORT_DURATION,
} from './neta_art_short/NetaArtShortMaster';

// 3. Claude Code 5 MCP Servers Vertical Short (9:16)
import {
  ClaudeMcpShortMaster,
  CLAUDE_MCP_SHORT_DURATION,
} from './claude_mcp_short';

// 4. Claude Collaborative Multiplayer Artifacts Short (9:16)
import {
  ClaudeCollabShortMaster,
  CLAUDE_COLLAB_SHORT_DURATION,
} from './claude_collab_short/ClaudeCollabShortMaster';

// 5. Gemini 4 Argon YouTube Shorts (9:16)
import {
  GeminiShort02_Master4m42s_Robot,
  GEMINI_SHORT_4M42S_DURATION,
  GeminiShort01_Master7m48s_Blender,
  GEMINI_SHORT_7M48S_DURATION,
} from './gemini_argon/shorts';

// 6. OpenAI GPT Image 2.6 vs Google Imagen 3 Master Long-Form Documentary (16:9)
import { GptImage26Master } from './gpt_image_26_vs_imagen3';
import gptImage26Manifest from './gpt_image_26_vs_imagen3/manifest.json';

// 8. NVIDIA RTX 5070 vs 4090 Executive Keynote & Spec Clash Short (9:16)
import {
  Rtx5070ShortMaster,
  RTX5070_SHORT_TOTAL_FRAMES,
} from './rtx5070_vs_4090_short/Rtx5070ShortMaster';

// 8b. Jensen Huang "AI Job Apocalypse is Complete Nonsense" 2026 Keynote Short (9:16)
import {
  JensenJobRantShortMaster,
  JENSEN_JOB_RANT_TOTAL_FRAMES,
} from './rtx5070_vs_4090_short/JensenJobRantShortMaster';

// 9. Claude Code: The Autonomous Engineering Revolution Master Deep Dive (16:9)
import { ClaudeCodeMaster, CLAUDE_CODE_MASTER_DURATION } from './claude_code_deep_dive';

// 10. The AI Rate Limit Crisis: Why Elon Slashed Grok While Meta Went Autonomous (16:9)
import { GrokMuseMaster, GROK_MUSE_MASTER_DURATION } from './grok_bot_limits_vs_meta_muse';


// 12. The Claude Academy Goldmine Sample (16:9 Motion Graphics Prototype)
import { ClaudeAcademySample30s } from './claude_academy_sample/ClaudeAcademySample30s';

// 13. Claude Editorial Master Style (Anthropic Official Product Documentary Standard)
import { ClaudeEditorialMaster } from './claude_editorial_style/ClaudeEditorialMaster';
import { ClaudeFastMotionMaster } from './claude_editorial_style/ClaudeFastMotionGraphics';
import { MasterMotionShowcase25, MASTER_SHOWCASE_25_DURATION } from './motion_master/showcase/MasterMotionShowcase25';

import { Claude7FeaturesHook, CLAUDE_7_HOOK_TOTAL_FRAMES } from './claude_7_features_breakthrough/Claude7FeaturesHook';

import { Claude7FeaturesMaster, CLAUDE_7_MASTER_TOTAL_FRAMES } from './claude_7_features_breakthrough/Claude7FeaturesMaster';

// 18. SpaceX Starship: Go For Orbit YouTube Short (9:16)
import {
  StarshipShortMaster,
  STARSHIP_SHORT_TOTAL_FRAMES,
} from './starship_short';

// 19. SpaceX Starship: Go For Orbit Motion Graphics Suite & Master Documentary (16:9)
import {
  StarshipLaunchTelemetryHUD,
  RaptorEngineSixFailureVisualizer,
  SeventeenMinuteClockHUD,
  StarlinkV3PayloadMatrix,
  CryogenicBoilOffThermalDiagram,
} from './starship_orbit_override/components';
import { StarshipOrbitMaster } from './starship_orbit_override/StarshipOrbitMaster';

// 21. Claude Fable 5.2: The $8 Hardware Revolution Master Documentary (16:9)
import {
  ClaudeFableMaster,
  CLAUDE_FABLE_MASTER_DURATION,
} from './claude_fable_hardware/ClaudeFableMaster';
import { Dave2DPricingMatrix } from './claude_fable_hardware/components/Dave2DPricingMatrix';
import { DiodePcbGymLeaderboard } from './claude_fable_hardware/components/DiodePcbGymLeaderboard';
import { FableVsMythosDossier } from './claude_fable_hardware/components/FableVsMythosDossier';
import { BroadcastEndScreen } from './claude_fable_hardware/components/BroadcastEndScreen';

// 22. Jensen Huang: The Indispensable Founder (16:9 Theatrical Documentary)
import {
  JensenHuangMaster,
  JENSEN_HUANG_MASTER_DURATION,
  TRAILER_HOOK_FRAMES,
} from './jensen_hit/JensenHuangMaster';
import { TrailerHookScene } from './jensen_hit/scenes/TrailerHookScene';

export const Root: React.FC = () => {
  return (
    <>
      {/* ========================================================
          CLAUDE FABLE 5.2: THE $8 HARDWARE REVOLUTION (16:9)
          How an $8 AI Model Routed a 4-Layer PCB and Built Working Hardware
          (7m 57s / 14,353 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeFable-HardwareMaster-16x9"
        component={ClaudeFableMaster}
        durationInFrames={CLAUDE_FABLE_MASTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-Dave2DPricingMatrix-16x9"
        component={Dave2DPricingMatrix}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-DiodePcbGymLeaderboard-16x9"
        component={DiodePcbGymLeaderboard}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-FableVsMythosDossier-16x9"
        component={FableVsMythosDossier}
        durationInFrames={360}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ClaudeFable-BroadcastEndScreen-16x9"
        component={BroadcastEndScreen}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* ========================================================
          1. AWESOME FREE LLM APIS VERTICAL SHORT (9:16)
          (60.00s / 1,800 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="AwesomeFreeLlm-Short-1080x1920"
        component={AwesomeFreeLlmShortMaster}
        durationInFrames={AWESOME_FREE_LLMS_SHORT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          2. NETA ART CLAUDE WORLD BUILDER VERTICAL SHORT (9:16)
          (56.66s / 1,700 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="NetaArt-Short-1080x1920"
        component={NetaArtShortMaster}
        durationInFrames={NETA_ART_SHORT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          3. CLAUDE CODE 5 MCP SERVERS SHORT (9:16)
          (1m 09s / 2,087 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeMcp-Short-1080x1920"
        component={ClaudeMcpShortMaster}
        durationInFrames={CLAUDE_MCP_SHORT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          4. CLAUDE COLLAB MULTIPLAYER SHORT (9:16)
          (1m 08s / 2,047 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeCollab-Short-1080x1920"
        component={ClaudeCollabShortMaster}
        durationInFrames={CLAUDE_COLLAB_SHORT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          5. GEMINI 4 ROBOT SHORT (9:16)
          ======================================================== */}
      <Composition
        id="GeminiShort-Master4m42s-Robot-Native9x16"
        component={GeminiShort02_Master4m42s_Robot}
        durationInFrames={GEMINI_SHORT_4M42S_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          6. GEMINI 4 BLENDER SHORT (9:16)
          ======================================================== */}
      <Composition
        id="GeminiShort-Master7m48s-Blender-Native9x16"
        component={GeminiShort01_Master7m48s_Blender}
        durationInFrames={GEMINI_SHORT_7M48S_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          7. OPENAI GPT IMAGE 2.6 VS GOOGLE IMAGEN 3 MASTER (16:9)
          (4m 51s / 8,741 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="GPT-Image-26-vs-Imagen-3-Master"
        component={GptImage26Master}
        durationInFrames={gptImage26Manifest.total_duration_frames}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          8. NVIDIA RTX 5070 VS 4090 EXECUTIVE KEYNOTE SHORT (9:16)
          (57.00s / 1,710 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Rtx5070-vs-4090-Short-1080x1920"
        component={Rtx5070ShortMaster}
        durationInFrames={RTX5070_SHORT_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          8b. JENSEN HUANG 2026 KEYNOTE: AI JOBS IS COMPLETE NONSENSE (9:16)
          (56.04s / 1,681 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Jensen-AiJobs-Nonsense-Short-1080x1920"
        component={JensenJobRantShortMaster}
        durationInFrames={JENSEN_JOB_RANT_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          9. CLAUDE CODE: THE AUTONOMOUS ENGINEERING REVOLUTION (16:9)
          (Master 14-Feature Deep Dive @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeCode-Master-DeepDive"
        component={ClaudeCodeMaster}
        durationInFrames={CLAUDE_CODE_MASTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
          {/* ========================================================
          10. THE AI RATE LIMIT CRISIS: GROK VS META MUSE (16:9)
          (Option 2: MKBHD Live Demo Blitz @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="GrokLimits-vs-MetaMuse-LiveDemoBlitz"
        component={GrokMuseMaster}
        durationInFrames={GROK_MUSE_MASTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />


    
      {/* ========================================================
          12. THE CLAUDE ACADEMY GOLDMINE (16:9 SAMPLE)
          (30-Second Motion Graphics Prototype @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeAcademy-Sample-30s"
        component={ClaudeAcademySample30s}
        durationInFrames={840}
        fps={30}
        width={1920}
        height={1080}
      />
    
      {/* ========================================================
          13. CLAUDE EDITORIAL MASTER: WORKING SMARTER (16:9)
          (Anthropic Official Editorial Style @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeEditorial-WorkingSmarter-16x9"
        component={ClaudeEditorialMaster}
        durationInFrames={720}
        fps={30}
        width={1920}
        height={1080}
      />
    
      {/* ========================================================
          14. CLAUDE FAST MOTION GRAPHICS: PURE KINETIC MOTION (16:9)
          (Second-by-Second Dynamic Motion @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="ClaudeFastMotion-PureMotionGraphics-16x9"
        component={ClaudeFastMotionMaster}
        durationInFrames={720}
        fps={30}
        width={1920}
        height={1080}
      />
    
      {/* ========================================================
          15. MASTER MOTION GRAPHICS SHOWCASE 25 (16:9 PRO STUDIO)
          (The Viral Claude Opus 5.5 / Linear / Apple 25 Master Patterns @ 30fps)
          ======================================================== */}
      <Composition
        id="MasterMotionShowcase-25-ProStudio"
        component={MasterMotionShowcase25}
        durationInFrames={MASTER_SHOWCASE_25_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    
      {/* ========================================================
          16. CLAUDE 7 REVOLUTIONARY FEATURES BREAKTHROUGH: THE HOOK (16:9)
          (Master Word-for-Word Retention Standard @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Claude7Features-Breakthrough-Hook-16x9"
        component={Claude7FeaturesHook}
        durationInFrames={CLAUDE_7_HOOK_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

    
      {/* ========================================================
          17. CLAUDE 7 REVOLUTIONARY FEATURES BREAKTHROUGH: FULL MASTERCLASS (16:9)
          (Master 14-Minute / 7-Minute Lean Retention Standard @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Claude7Features-Breakthrough-Master-16x9"
        component={Claude7FeaturesMaster}
        durationInFrames={CLAUDE_7_MASTER_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

    
      {/* ========================================================
          18. SPACEX STARSHIP: GO FOR ORBIT YOUTUBE SHORT (9:16)
          (Master 62s Retention Standard @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="StarshipGoForOrbitShort"
        component={StarshipShortMaster}
        durationInFrames={STARSHIP_SHORT_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

    
      {/* ========================================================
          19. SPACEX STARSHIP: GO FOR ORBIT MOTION GRAPHICS SUITE (16:9)
          (Master Remotion 4 Production Standards @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Starship-LaunchTelemetryHUD-16x9"
        component={StarshipLaunchTelemetryHUD}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Starship-EngineSixFailure-16x9"
        component={RaptorEngineSixFailureVisualizer}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Starship-17MinClockHUD-16x9"
        component={SeventeenMinuteClockHUD}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Starship-StarlinkV3Matrix-16x9"
        component={StarlinkV3PayloadMatrix}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Starship-CryoBoilOffDiagram-16x9"
        component={CryogenicBoilOffThermalDiagram}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          20. SPACEX STARSHIP: GO FOR ORBIT MASTER DOCUMENTARY (16:9)
          The 17 Minutes That Saved Starship: Inside the Abort Override
          (11m 30s / 20,700 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Starship-OrbitMaster-16x9"
        component={StarshipOrbitMaster}
        durationInFrames={20700}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          22. JENSEN HUANG: THE INDISPENSABLE FOUNDER (16:9)
          Why Silicon Valley Cannot Replace NVIDIA's Founder
          (Master Remotion 4 Production Standards @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="JensenHuangDocumentary"
        component={JensenHuangMaster}
        durationInFrames={JENSEN_HUANG_MASTER_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="JensenHuangTrailerHook"
        component={TrailerHookScene}
        durationInFrames={TRAILER_HOOK_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          23. GOOGLE GEMINI 4: HYDROGEN VS CARBON VS ARGON (16:9)
          The Real Dollar Cost & 1M-Token Architecture Breakdown
          (10m 19s / 18,587 frames @ 30fps CFR BT.709)
          ======================================================== */}
      <Composition
        id="Gemini4-Master-10m19s"
        component={Gemini4Master}
        durationInFrames={18587}
        fps={30}
        width={1920}
        height={1080}
      />


    </>
  );
};
