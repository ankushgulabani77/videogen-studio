import React from 'react';
import { Composition } from 'remotion';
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
} from './index';

export const RootArgon: React.FC = () => {
  return (
    <>
      {/* Primary Master Composition (17:32 Minutes @ 30fps) */}
      <Composition
        id="GeminiArgon-5Breakthroughs-Master"
        component={GeminiArgonMaster}
        durationInFrames={GEMINI_ARGON_TOTAL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* Individual Modular Scenes */}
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
    </>
  );
};
