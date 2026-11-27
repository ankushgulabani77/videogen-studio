import React from 'react';
import { Composition } from 'remotion';
import { TactileMotionShowcase } from './components/motion/tactile/TactileMotionShowcase';
import { EmbeddingGemmaDocumentary } from './embedding_gemma/EmbeddingGemmaDocumentary';
import { TOTAL_DOCUMENTARY_FRAMES, SCENE_DURATIONS } from './embedding_gemma/constants';
import { Scene0_ColdOpenUnmuted } from './embedding_gemma/scenes/Scene0_ColdOpenUnmuted';
import { Scene1_TitleAndHook } from './embedding_gemma/scenes/Scene1_TitleAndHook';
import { Scene2_Act1IntroUnmuted } from './embedding_gemma/scenes/Scene2_Act1IntroUnmuted';
import { Scene3_Act1Silos } from './embedding_gemma/scenes/Scene3_Act1Silos';
import { Scene4_Act1CatVector } from './embedding_gemma/scenes/Scene4_Act1CatVector';
import { Scene5_Act2ArchitectureUnmuted } from './embedding_gemma/scenes/Scene5_Act2ArchitectureUnmuted';
import { Scene6_Act2MatryoshkaMath } from './embedding_gemma/scenes/Scene6_Act2MatryoshkaMath';
import { Scene7_Act2PhoneRam } from './embedding_gemma/scenes/Scene7_Act2PhoneRam';
import { Scene8_Act3VideoMoments } from './embedding_gemma/scenes/Scene8_Act3VideoMoments';
import { Scene9_Act3ForesightAgent } from './embedding_gemma/scenes/Scene9_Act3ForesightAgent';
import { Scene10_Act4ReleaseUnmuted } from './embedding_gemma/scenes/Scene10_Act4ReleaseUnmuted';
import { Scene11_Act4VerdictOutro } from './embedding_gemma/scenes/Scene11_Act4VerdictOutro';
import { NvidiaVsAmdMotionShowcase } from './nvidia_vs_amd_agents/NvidiaVsAmdMotionShowcase';
import { NvidiaVsAmdAgentsDocumentary } from './nvidia_vs_amd_agents/NvidiaVsAmdAgentsDocumentary';
import { TIMINGS } from './nvidia_vs_amd_agents/constants';
import {
  Scene_ColdOpenHookUnmuted,
  Scene_Act3SmokingGunBreakout,
  Scene_Act4ComputexSlideUnmuted,
  Act1ImperialShift,
  Act2CognitiveDisruption,
  Act3LisaAmbush,
  Act4SantaClaraPanic,
  Act5DynastyVerdict,
} from './nvidia_vs_amd_agents/scenes';
import { GooglebookDocumentary, DURATION_FRAMES as GOOGLEBOOK_FRAMES } from './googlebook_vs_mac_pc/GooglebookDocumentary';
import { GooglebookMotionShowcase } from './googlebook_vs_mac_pc/GooglebookMotionShowcase';
import { GooglebookMotionShowcase_v3 } from './googlebook_vs_mac_pc/GooglebookMotionShowcase_v3';
import { Scene1Hook, SCENE_1_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene1Hook';
import { Scene2ScreenBuild, SCENE_2_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene2ScreenBuild';
import { Scene3BatterySpeed, SCENE_3_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene3BatterySpeed';
import { Scene4AndroidContinuity, SCENE_4_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene4AndroidContinuity';
import { Scene5LocalAI, SCENE_5_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene5LocalAI';
import { Scene6Limitations, SCENE_6_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene6Limitations';
import { Scene7Verdict, SCENE_7_FRAMES } from './googlebook_vs_mac_pc/scenes_v2/Scene7Verdict';
import {
  GooglebookDocumentary_v3,
  TOTAL_FEATURE_FRAMES_V3,
} from './googlebook_vs_mac_pc/GooglebookDocumentary_v3';
import {
  Scene1Hook_v3,
  Scene2ScreenBuild_v3,
  Scene3BatterySpeed_v3,
  Scene4AndroidContinuity_v3,
  SCENE_4_FRAMES as SCENE_4_FRAMES_V3,
  Scene5LocalAI_v3,
  Scene6Limitations_v3,
  Scene7Verdict_v3,
} from './googlebook_vs_mac_pc/scenes_v3';
import {
  MuseWonderDocumentary,
  TOTAL_DOCUMENTARY_FRAMES as MUSE_WONDER_TOTAL_FRAMES,
  SCENE_DURATIONS as MUSE_WONDER_SCENE_DURATIONS,
} from './muse_wonder/MuseWonderDocumentary';
import { Scene1Hook as MuseWonderScene1Hook } from './muse_wonder/scenes/Scene1Hook';
import { Scene2ActiveMemory as MuseWonderScene2ActiveMemory } from './muse_wonder/scenes/Scene2ActiveMemory';
import { Scene3ActiveFocus as MuseWonderScene3ActiveFocus } from './muse_wonder/scenes/Scene3ActiveFocus';
import { Scene4MuseCodeSecurity as MuseWonderScene4MuseCodeSecurity } from './muse_wonder/scenes/Scene4MuseCodeSecurity';
import { Scene5Verdict as MuseWonderScene5Verdict } from './muse_wonder/scenes/Scene5Verdict';

import {
  NvidiaChipFabDocumentary,
  TOTAL_DOCUMENTARY_FRAMES as NVIDIA_TOTAL_FRAMES,
  ACT1_FRAMES as NVIDIA_ACT1_FRAMES,
} from './nvidia_semiconductor/NvidiaChipFabDocumentary';
import { Act1DemoBlitz as NvidiaAct1DemoBlitz } from './nvidia_semiconductor/scenes/Act1DemoBlitz';

import {
  TeslaRoadsterDocumentary,
  TOTAL_DOCUMENTARY_FRAMES as TESLA_ROADSTER_TOTAL_FRAMES,
  SCENE_DURATIONS as TESLA_ROADSTER_SCENE_DURATIONS,
} from './tesla_flying_roadster/TeslaRoadsterDocumentary';
import { Scene1Hook as TeslaRoadsterScene1Hook } from './tesla_flying_roadster/scenes/Scene1Hook';
import { Scene1HookReels as TeslaRoadsterScene1HookReels, SCENE_1_REELS_DURATION as TESLA_REELS_FRAMES } from './tesla_flying_roadster/scenes/Scene1HookReels';
import { Scene2TireParadoxAndSuction as TeslaRoadsterScene2TireParadox } from './tesla_flying_roadster/scenes/Scene2TireParadoxAndSuction';
import { Scene3RocketThrustAndMachDiamonds as TeslaRoadsterScene3RocketThrust } from './tesla_flying_roadster/scenes/Scene3RocketThrustAndMachDiamonds';
import { Scene4AerospaceChassisAndAvionics as TeslaRoadsterScene4AerospaceChassis } from './tesla_flying_roadster/scenes/Scene4AerospaceChassisAndAvionics';
import { Scene5PriceDisruptionAndVerdict as TeslaRoadsterScene5PriceDisruption } from './tesla_flying_roadster/scenes/Scene5PriceDisruptionAndVerdict';
import {
  RtxSparkDocumentary,
  TOTAL_DOCUMENTARY_FRAMES as RTX_SPARK_TOTAL_FRAMES,
  ACT1_FRAMES as RTX_SPARK_ACT1_FRAMES,
  ACT2_FRAMES as RTX_SPARK_ACT2_FRAMES,
  ACT3_FRAMES as RTX_SPARK_ACT3_FRAMES,
  ACT4_FRAMES as RTX_SPARK_ACT4_FRAMES,
  ACT5_FRAMES as RTX_SPARK_ACT5_FRAMES,
} from './rtx_spark/RtxSparkDocumentary';
import { Act1SuperpowersScene } from './rtx_spark/scenes/Act1SuperpowersScene';
import { Act2LocalAiScene } from './rtx_spark/scenes/Act2LocalAiScene';
import { Act3GamingPrismScene } from './rtx_spark/scenes/Act3GamingPrismScene';
import { Act4CreativeRealityScene } from './rtx_spark/scenes/Act4CreativeRealityScene';
import { Act5BuyingVerdictScene } from './rtx_spark/scenes/Act5BuyingVerdictScene';
import { RtxSparkMotionShowcase } from './rtx_spark/RtxSparkMotionShowcase';
import { BroadcastSplitScreenComparison } from './rtx_spark/components';
import { ClaudeDuetMotionShowcase } from './claude_duet/ClaudeDuetMotionShowcase';
import { ClaudeDuetMasterVideo } from './claude_duet/ClaudeDuetMasterVideo';
import { Act1NotificationScene as ClaudeDuetAct1Scene } from './claude_duet/scenes/Act1NotificationScene';
import { Act2SuperpowersScene as ClaudeDuetAct2Scene } from './claude_duet/scenes/Act2SuperpowersScene';
import { Act3RealityCheckScene as ClaudeDuetAct3Scene } from './claude_duet/scenes/Act3RealityCheckScene';
import { Act4FrontierWarsScene as ClaudeDuetAct4Scene } from './claude_duet/scenes/Act4FrontierWarsScene';
import { Act5BuyingVerdictScene as ClaudeDuetAct5Scene } from './claude_duet/scenes/Act5BuyingVerdictScene';
import { GtcBerlinDocumentary } from './gtc_berlin_2026/GtcBerlinDocumentary';
import { GtcBerlinMotionShowcase } from './gtc_berlin_2026/GtcBerlinMotionShowcase';
import { GtcBerlinShortsHook, GTC_BERLIN_SHORTS_DURATION } from './gtc_berlin_2026/scenes/GtcBerlinShortsHook';
import { GtcBerlinMicroDuckShorts, MICRODUCK_SHORTS_DURATION } from './gtc_berlin_2026/scenes/GtcBerlinMicroDuckShorts';
import { RtxSparkShortsHook, RTX_SPARK_SHORTS_DURATION } from './rtx_spark/scenes/RtxSparkShortsHook';
import { GoogleRobotShortsHook, GOOGLE_ROBOT_SHORTS_DURATION } from './robotics_war/scenes/GoogleRobotShortsHook';
import {
  GeminiShort01_BlenderPagoda,
  GEMINI_SHORT_01_DURATION,
  GeminiShort02_RobotPhysics,
  GEMINI_SHORT_02_DURATION,
  GeminiShort01_Master7m48s_Blender,
  GEMINI_SHORT_7M48S_DURATION,
  GeminiShort02_Master4m42s_Robot,
  GeminiShort01_YouTuber_Blender,
  GEMINI_SHORT_YOUTUBER_BLENDER_DURATION,
  GeminiShort02_YouTuber_Robot,
  GEMINI_SHORT_YOUTUBER_ROBOT_DURATION,
  GEMINI_SHORT_4M42S_DURATION,
} from './gemini_argon/shorts';
import {
  ClaudeShort01_MouseTakeover,
  CLAUDE_SHORT_01_DURATION,
  ClaudeShort02_RedToGreen,
  CLAUDE_SHORT_02_DURATION,
} from './claude_duet/shorts';

import {
  GeminiArgonMaster,
  TOTAL_DOCUMENTARY_FRAMES as GEMINI_ARGON_TOTAL_FRAMES,
  SCENE_DURATIONS as GEMINI_ARGON_SCENE_DURATIONS,
  Scene00_HookDemoBlitz as GeminiArgonScene00,
  Scene01_ChromiumSpaghetti as GeminiArgonScene01,
  Scene02_CornholeRobotSpatial as GeminiArgonScene02,
  Scene03_Blender3DWorld as GeminiArgonScene03,
  Scene04_MultiAgentLocalization as GeminiArgonScene04,
  Scene05_PricingSecurityVerdict as GeminiArgonScene05,
} from './gemini_argon';

import { TOTAL_DOCUMENTARY_FRAMES as GTC_BERLIN_TOTAL_FRAMES, SCENE_DURATIONS as GTC_BERLIN_SCENE_DURATIONS } from './gtc_berlin_2026/types';
import {
  Scene0_PrologueAndHook,
  Scene1_SiliconWallRubin,
  Scene2_IndustrialTollboothDsx,
  Scene3_HandheldSupercomputerOpenShell,
  Scene4_PhysicalAiAndVerdict,
} from './gtc_berlin_2026/scenes';

export const Root: React.FC = () => {
  return (
    <>
      {/* ========================================================
          GEMINI 4 ARGON: 5 BREAKTHROUGHS MASTER DOCUMENTARY (PRIMARY)
         ======================================================== */}
      <Composition
        id="GeminiArgon-5Breakthroughs-Master"
        component={GeminiArgonMaster}
        durationInFrames={GEMINI_ARGON_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Gemini 4 Argon Individual Modular Scenes */}
      <Composition
        id="GeminiArgon-Scene00-HookDemoBlitz"
        component={GeminiArgonScene00}
        durationInFrames={GEMINI_ARGON_SCENE_DURATIONS.scene00_hook_demo_blitz}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeminiArgon-Scene01-ChromiumSpaghetti"
        component={GeminiArgonScene01}
        durationInFrames={GEMINI_ARGON_SCENE_DURATIONS.scene01_chromium_spaghetti}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeminiArgon-Scene02-CornholeRobotSpatial"
        component={GeminiArgonScene02}
        durationInFrames={GEMINI_ARGON_SCENE_DURATIONS.scene02_cornhole_robot}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeminiArgon-Scene03-Blender3DWorld"
        component={GeminiArgonScene03}
        durationInFrames={GEMINI_ARGON_SCENE_DURATIONS.scene03_blender_3d_world}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeminiArgon-Scene04-MultiAgentLocalization"
        component={GeminiArgonScene04}
        durationInFrames={GEMINI_ARGON_SCENE_DURATIONS.scene04_multi_agent_localization}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GeminiArgon-Scene05-PricingSecurityVerdict"
        component={GeminiArgonScene05}
        durationInFrames={GEMINI_ARGON_SCENE_DURATIONS.scene05_pricing_security_verdict}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          MASTER INVESTIGATIVE DOCUMENTARY: HOW NVIDIA JUST LOCKED DOWN THE NEXT DECADE OF AI (GTC BERLIN 2026)
         ======================================================== */}
      
      {/* ========================================================
          YOUTUBE SHORTS (NATIVE 9:16 VERTICAL 1080x1920)
         ======================================================== */}
      {/* Gemini 4 Argon — Master Video Short 1: From 7:48 (Blender 3D Pagoda) */}
      <Composition
        id="GeminiShort-Master7m48s-Blender-Native9x16"
        component={GeminiShort01_Master7m48s_Blender}
        durationInFrames={GEMINI_SHORT_7M48S_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Gemini 4 Argon — Master Video Short 2: From 4:42 (Robot Learned Physics) */}
      <Composition
        id="GeminiShort-Master4m42s-Robot-Native9x16"
        component={GeminiShort02_Master4m42s_Robot}
        durationInFrames={GEMINI_SHORT_4M42S_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Gemini 4 Argon — YouTuber Dynamic Short 1: Blender 3D (9:16 to 4:5 Transitions) */}
      <Composition
        id="GeminiShort-YoutuberCut-Blender-9x16to4x5"
        component={GeminiShort01_YouTuber_Blender}
        durationInFrames={GEMINI_SHORT_YOUTUBER_BLENDER_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Gemini 4 Argon — YouTuber Dynamic Short 2: Robot Physics (9:16 to 4:5 Transitions) */}
      <Composition
        id="GeminiShort-YoutuberCut-Robot-9x16to4x5"
        component={GeminiShort02_YouTuber_Robot}
        durationInFrames={GEMINI_SHORT_YOUTUBER_ROBOT_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Gemini 4 Argon — Short 1: 3D Pagoda in 1 Prompt */}
      <Composition
        id="GeminiShort01-BlenderPagoda-Native9x16"
        component={GeminiShort01_BlenderPagoda}
        durationInFrames={GEMINI_SHORT_01_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Gemini 4 Argon — Short 2: Robot Learned Physics from Video */}
      <Composition
        id="GeminiShort02-RobotPhysics-Native9x16"
        component={GeminiShort02_RobotPhysics}
        durationInFrames={GEMINI_SHORT_02_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Claude Duet — Short 1: Claude Took Over My Mouse */}
      <Composition
        id="ClaudeShort01-MouseTakeover-Native9x16"
        component={ClaudeShort01_MouseTakeover}
        durationInFrames={CLAUDE_SHORT_01_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* Claude Code — Short 2: Red to Green in 10 Seconds */}
      <Composition
        id="ClaudeShort02-RedToGreen-Native9x16"
        component={ClaudeShort02_RedToGreen}
        durationInFrames={CLAUDE_SHORT_02_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoogleRobot-ShortsHook-Native9x16"
        component={GoogleRobotShortsHook}
        durationInFrames={GOOGLE_ROBOT_SHORTS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="RtxSpark-ShortsHook-Native9x16"
        component={RtxSparkShortsHook}
        durationInFrames={RTX_SPARK_SHORTS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GtcBerlin-MicroDuckRobot-Shorts9x16"
        component={GtcBerlinMicroDuckShorts}
        durationInFrames={MICRODUCK_SHORTS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GtcBerlin-ShortsHook-Native9x16"
        component={GtcBerlinShortsHook}
        durationInFrames={GTC_BERLIN_SHORTS_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GtcBerlinDocumentary"
        component={GtcBerlinDocumentary}
        durationInFrames={GTC_BERLIN_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtcBerlin-Scene0-PrologueAndHook"
        component={Scene0_PrologueAndHook}
        durationInFrames={GTC_BERLIN_SCENE_DURATIONS.SCENE_0_PROLOGUE}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtcBerlin-Scene1-SiliconWallRubin"
        component={Scene1_SiliconWallRubin}
        durationInFrames={GTC_BERLIN_SCENE_DURATIONS.SCENE_1_SILICON_WALL}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtcBerlin-Scene2-IndustrialTollboothDsx"
        component={Scene2_IndustrialTollboothDsx}
        durationInFrames={GTC_BERLIN_SCENE_DURATIONS.SCENE_2_INDUSTRIAL_TOLLBOOTH}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtcBerlin-Scene3-HandheldSupercomputerOpenShell"
        component={Scene3_HandheldSupercomputerOpenShell}
        durationInFrames={GTC_BERLIN_SCENE_DURATIONS.SCENE_3_HANDHELD_SECURITY}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtcBerlin-Scene4-PhysicalAiAndVerdict"
        component={Scene4_PhysicalAiAndVerdict}
        durationInFrames={GTC_BERLIN_SCENE_DURATIONS.SCENE_4_PHYSICAL_AI_VERDICT}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="GtcBerlinMotionShowcase"
        component={GtcBerlinMotionShowcase}
        durationInFrames={1400}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* ========================================================
          MASTER TECH RELEASE: NVIDIA RTX SPARK VS APPLE M5 MAX (OCTOBER 2026)
         ======================================================== */}
      <Composition
        id="RtxSparkDocumentary"
        component={RtxSparkDocumentary}
        durationInFrames={RTX_SPARK_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="RtxSpark-Act1Superpowers"
        component={Act1SuperpowersScene}
        durationInFrames={RTX_SPARK_ACT1_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="RtxSpark-Act2LocalAi"
        component={Act2LocalAiScene}
        durationInFrames={RTX_SPARK_ACT2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="RtxSpark-Act3GamingPrism"
        component={Act3GamingPrismScene}
        durationInFrames={RTX_SPARK_ACT3_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="RtxSpark-Act4CreativeReality"
        component={Act4CreativeRealityScene}
        durationInFrames={RTX_SPARK_ACT4_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="RtxSpark-Act5BuyingVerdict"
        component={Act5BuyingVerdictScene}
        durationInFrames={RTX_SPARK_ACT5_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          MASTER INVESTIGATIVE DOCUMENTARY: TESLA FLYING ROADSTER (OCTOBER 2026)
         ======================================================== */}
      <Composition
        id="TeslaRoadsterDocumentary"
        component={TeslaRoadsterDocumentary}
        durationInFrames={TESLA_ROADSTER_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TeslaRoadster-Feed-Native4x5"
        component={TeslaRoadsterDocumentary}
        durationInFrames={TESLA_ROADSTER_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1350}
      />

      <Composition
        id="TeslaRoadster-Scene1Hook"
        component={TeslaRoadsterScene1Hook}
        durationInFrames={TESLA_ROADSTER_SCENE_DURATIONS.scene1}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TeslaRoadster-ReelsHook-Native9x16"
        component={TeslaRoadsterScene1HookReels}
        durationInFrames={TESLA_REELS_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="TeslaRoadster-Scene2TireParadox"
        component={TeslaRoadsterScene2TireParadox}
        durationInFrames={TESLA_ROADSTER_SCENE_DURATIONS.scene2}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TeslaRoadster-Scene3RocketThrust"
        component={TeslaRoadsterScene3RocketThrust}
        durationInFrames={TESLA_ROADSTER_SCENE_DURATIONS.scene3}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TeslaRoadster-Scene4AerospaceChassis"
        component={TeslaRoadsterScene4AerospaceChassis}
        durationInFrames={TESLA_ROADSTER_SCENE_DURATIONS.scene4}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TeslaRoadster-Scene5PriceDisruption"
        component={TeslaRoadsterScene5PriceDisruption}
        durationInFrames={TESLA_ROADSTER_SCENE_DURATIONS.scene5}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          MASTER INVESTIGATIVE DOCUMENTARY: NVIDIA AI-DEFINED FAB (OCTOBER 2026)
         ======================================================== */}
      <Composition
        id="NvidiaChipFabDocumentary"
        component={NvidiaChipFabDocumentary}
        durationInFrames={NVIDIA_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaChipFab-Feed-Native4x5"
        component={NvidiaChipFabDocumentary}
        durationInFrames={NVIDIA_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1350}
      />

      <Composition
        id="NvidiaChipFab-ReelsHook-Native9x16"
        component={NvidiaAct1DemoBlitz}
        durationInFrames={NVIDIA_ACT1_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* ========================================================
          0. MASTER TECH RELEASE: META MUSE WONDER & MUSE WONDER FULL (OCTOBER 2026)
         ======================================================== */}
      <Composition
        id="MuseWonderDocumentary"
        component={MuseWonderDocumentary}
        durationInFrames={MUSE_WONDER_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="MuseWonder-Feed-Native4x5"
        component={MuseWonderDocumentary}
        durationInFrames={MUSE_WONDER_TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1350}
      />

      <Composition
        id="MuseWonder-ReelsHook-Native9x16"
        component={MuseWonderScene1Hook}
        durationInFrames={MUSE_WONDER_SCENE_DURATIONS.scene1}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="MuseWonder-Scene1Hook"
        component={MuseWonderScene1Hook}
        durationInFrames={MUSE_WONDER_SCENE_DURATIONS.scene1}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="MuseWonder-Scene2ActiveMemory"
        component={MuseWonderScene2ActiveMemory}
        durationInFrames={MUSE_WONDER_SCENE_DURATIONS.scene2}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="MuseWonder-Scene3ActiveFocus"
        component={MuseWonderScene3ActiveFocus}
        durationInFrames={MUSE_WONDER_SCENE_DURATIONS.scene3}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="MuseWonder-Scene4MuseCodeSecurity"
        component={MuseWonderScene4MuseCodeSecurity}
        durationInFrames={MUSE_WONDER_SCENE_DURATIONS.scene4}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="MuseWonder-Scene5Verdict"
        component={MuseWonderScene5Verdict}
        durationInFrames={MUSE_WONDER_SCENE_DURATIONS.scene5}
        fps={30}
        width={1920}
        height={1080}
      />


      {/* ========================================================
          0. MASTER CONSUMER TECH COMPARISON: GOOGLEBOOK VS MAC & PC (V3)
         ======================================================== */}
      <Composition
        id="GooglebookDocumentary"
        component={GooglebookDocumentary_v3}
        durationInFrames={TOTAL_FEATURE_FRAMES_V3}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Feed-Native4x5"
        component={GooglebookDocumentary_v3}
        durationInFrames={TOTAL_FEATURE_FRAMES_V3}
        fps={30}
        width={1080}
        height={1350}
      />

      <Composition
        id="Googlebook-ReelsHook-Native9x16"
        component={Scene1Hook_v3}
        durationInFrames={SCENE_1_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        id="GooglebookMotionShowcase"
        component={GooglebookMotionShowcase}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="GooglebookMotionShowcase-v3"
        component={GooglebookMotionShowcase_v3}
        durationInFrames={740}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch1Hook"
        component={Scene1Hook_v3}
        durationInFrames={SCENE_1_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch2ScreenBuild"
        component={Scene2ScreenBuild_v3}
        durationInFrames={SCENE_2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch3BatterySpeed"
        component={Scene3BatterySpeed_v3}
        durationInFrames={SCENE_3_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch4AndroidContinuity"
        component={Scene4AndroidContinuity_v3}
        durationInFrames={SCENE_4_FRAMES_V3}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch5LocalAI"
        component={Scene5LocalAI_v3}
        durationInFrames={SCENE_5_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch6Limitations"
        component={Scene6Limitations_v3}
        durationInFrames={SCENE_6_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-Ch7Verdict"
        component={Scene7Verdict_v3}
        durationInFrames={SCENE_7_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          0.1 RAPID-CUT ANTI-FREEZE MASTER: GOOGLEBOOK V3
         ======================================================== */}
      <Composition
        id="GooglebookDocumentary-v3"
        component={GooglebookDocumentary_v3}
        durationInFrames={TOTAL_FEATURE_FRAMES_V3}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch1Hook"
        component={Scene1Hook_v3}
        durationInFrames={SCENE_1_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch2ScreenBuild"
        component={Scene2ScreenBuild_v3}
        durationInFrames={SCENE_2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch3BatterySpeed"
        component={Scene3BatterySpeed_v3}
        durationInFrames={SCENE_3_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch4AndroidContinuity"
        component={Scene4AndroidContinuity_v3}
        durationInFrames={SCENE_4_FRAMES_V3}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch5LocalAI"
        component={Scene5LocalAI_v3}
        durationInFrames={SCENE_5_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch6Limitations"
        component={Scene6Limitations_v3}
        durationInFrames={SCENE_6_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Googlebook-v3-Ch7Verdict"
        component={Scene7Verdict_v3}
        durationInFrames={SCENE_7_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* ========================================================
          1. MASTER ACTIVE DOCUMENTARY: NVIDIA VS AMD AI AGENTS
         ======================================================== */}
      <Composition
        id="NvidiaVsAmdAgentsDocumentary"
        component={NvidiaVsAmdAgentsDocumentary}
        durationInFrames={TIMINGS.COMPOSITION_TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* NVIDIA VS AMD ACT SCENES FOR QA */}
      <Composition
        id="NvidiaAmd-Act1ImperialShift"
        component={Act1ImperialShift}
        durationInFrames={TIMINGS.ACT1_TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaAmd-Act2CognitiveDisruption"
        component={Act2CognitiveDisruption}
        durationInFrames={TIMINGS.ACT2_TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaAmd-Act3LisaAmbush"
        component={Act3LisaAmbush}
        durationInFrames={TIMINGS.ACT3_TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaAmd-Act4SantaClaraPanic"
        component={Act4SantaClaraPanic}
        durationInFrames={TIMINGS.ACT4_TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaAmd-Act5DynastyVerdict"
        component={Act5DynastyVerdict}
        durationInFrames={TIMINGS.ACT5_TOTAL}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* NVIDIA VS AMD UNMUTED PRIMARY-SOURCE SCENES */}
      <Composition
        id="NvidiaAmd-SceneColdOpenHookUnmuted"
        component={Scene_ColdOpenHookUnmuted}
        durationInFrames={TIMINGS.ACT1_UNMUTED_HOOK}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaAmd-SceneAct3SmokingGunBreakout"
        component={Scene_Act3SmokingGunBreakout}
        durationInFrames={TIMINGS.ACT3_SMOKING_GUN}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="NvidiaAmd-SceneAct4ComputexSlideUnmuted"
        component={Scene_Act4ComputexSlideUnmuted}
        durationInFrames={400}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* NVIDIA VS AMD AI AGENTS MOTION GRAPHICS SHOWCASE */}
      <Composition
        id="NvidiaVsAmdMotionShowcase"
        component={NvidiaVsAmdMotionShowcase}
        durationInFrames={700}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* ========================================================
          ARCHIVAL DOCUMENTARY: EMBEDDING GEMMA (PAST PROJECT)
         ======================================================== */}
      <Composition
        id="Archival-EmbeddingGemmaDocumentary"
        component={EmbeddingGemmaDocumentary}
        durationInFrames={TOTAL_DOCUMENTARY_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene0-ColdOpen"
        component={Scene0_ColdOpenUnmuted}
        durationInFrames={SCENE_DURATIONS.scene0_cold_open}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene1-TitleHook"
        component={Scene1_TitleAndHook}
        durationInFrames={SCENE_DURATIONS.scene1_title_hook}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene2-Act1Intro"
        component={Scene2_Act1IntroUnmuted}
        durationInFrames={SCENE_DURATIONS.scene2_act1_intro}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene3-Act1Silos"
        component={Scene3_Act1Silos}
        durationInFrames={SCENE_DURATIONS.scene3_act1_silos}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene4-Act1CatVector"
        component={Scene4_Act1CatVector}
        durationInFrames={SCENE_DURATIONS.scene4_act1_cat}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene5-Act2Architecture"
        component={Scene5_Act2ArchitectureUnmuted}
        durationInFrames={SCENE_DURATIONS.scene5_act2_arch}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene6-Act2Matryoshka"
        component={Scene6_Act2MatryoshkaMath}
        durationInFrames={SCENE_DURATIONS.scene6_act2_matryoshka}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene7-Act2PhoneRam"
        component={Scene7_Act2PhoneRam}
        durationInFrames={SCENE_DURATIONS.scene7_act2_phone_ram}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene8-Act3VideoMoments"
        component={Scene8_Act3VideoMoments}
        durationInFrames={SCENE_DURATIONS.scene8_act3_gallery_video}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene9-Act3Foresight"
        component={Scene9_Act3ForesightAgent}
        durationInFrames={SCENE_DURATIONS.scene9_act3_foresight}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene10-Act4Release"
        component={Scene10_Act4ReleaseUnmuted}
        durationInFrames={SCENE_DURATIONS.scene10_act4_release}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="Archival-Scene11-Act4Verdict"
        component={Scene11_Act4VerdictOutro}
        durationInFrames={SCENE_DURATIONS.scene11_act4_verdict}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Tactile 2.5D Motion & Recordly Studio Showcase */}
      <Composition
        id="TactileMotionShowcase"
        component={TactileMotionShowcase}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* NVIDIA RTX Spark Chip Processor & 12s Subscribe Motion Graphics Suite */}
      <Composition
        id="RtxSparkMotionShowcase"
        component={RtxSparkMotionShowcase}
        durationInFrames={540}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Broadcast Split-Screen Comparisons (Dave2D / MKBHD Broadcast Duel Standard) */}
      <Composition
        id="RtxSpark-SplitScreen-Cinebench"
        component={() => <BroadcastSplitScreenComparison mode="cinebench" durationInFrames={125} />}
        durationInFrames={125}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="RtxSpark-SplitScreen-Cyberpunk"
        component={() => <BroadcastSplitScreenComparison mode="cyberpunk" durationInFrames={125} />}
        durationInFrames={125}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="RtxSpark-SplitScreen-LocalAi"
        component={() => <BroadcastSplitScreenComparison mode="local_ai" durationInFrames={125} />}
        durationInFrames={125}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* Claude Duet 2.5D/3D Motion Graphics & Cinetic Overlays Suite */}
      <Composition
        id="ClaudeDuetMotionShowcase"
        component={ClaudeDuetMotionShowcase}
        durationInFrames={600}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Claude Duet Master Documentary (Full 5 Acts ~5:04 min) */}
      <Composition
        id="ClaudeDuetMasterVideo"
        component={ClaudeDuetMasterVideo}
        durationInFrames={9116}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Claude Duet Individual Acts */}
      <Composition
        id="ClaudeDuet-Act1"
        component={ClaudeDuetAct1Scene}
        durationInFrames={1735}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeDuet-Act2"
        component={ClaudeDuetAct2Scene}
        durationInFrames={1830}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeDuet-Act3"
        component={ClaudeDuetAct3Scene}
        durationInFrames={1990}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeDuet-Act4"
        component={ClaudeDuetAct4Scene}
        durationInFrames={1720}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ClaudeDuet-Act5"
        component={ClaudeDuetAct5Scene}
        durationInFrames={1841}
        fps={30}
        width={1920}
        height={1080}
      />

      </>
  );
};
