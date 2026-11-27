/**
 * Gemini 4 Argon: 5 Breakthroughs Master Documentary
 * Constants, Scene Durations & Audio Pacing Standard
 * Co-Explanation Review Architecture
 * 
 * Target Resolution: 1920x1080 @ 30 FPS
 * Voiceover: en-US-AndrewMultilingualNeural (-3% rate, -2Hz pitch, normalized to -14.0 LUFS)
 * Unmuted Soundbites: EBU R128 Normalized to -18.0 LUFS with 3-frame (100ms) micro-fades
 */

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Exact Mathematical Scene Durations in Frames (@ 30fps)
// 100% matched to probed audio tracks + keynote soundbites (Zero frame gap / Zero frame overrun)
export const SCENE_DURATIONS = {
  // Scene 00: The 60-Second Demo Blitz & The Hook
  // 225 (Airmail Soundbite) + 1466 (VO Part 1) + 1768 (VO Part 2) = 3459 frames (~115.30s)
  scene00_hook_demo_blitz: 3459,

  // Scene 01: The Chromium Spaghetti Nightmare & 1M Token Decode Limit
  // 315 (Intro) + 525 (Spaghetti Demo) + 1858 (VO Part 1) + 885 (20 Changes) + 1410 (VO Part 2) = 4993 frames (~166.43s)
  scene01_chromium_spaghetti: 4993,

  // Scene 02: The Robot That Learned Physics From Video
  // 420 (Robot Challenge) + 1924 (VO Part 1) + 1275 (Robot 4-Step) + 345 (Researcher Wahoo) + 1611 (VO Part 2) = 5575 frames (~185.83s)
  scene02_cornhole_robot: 5575,

  // Scene 03: Building a 3D World in Blender Without 5 Years of School
  // 540 (George Intro) + 1645 (VO Part 1) + 900 (Adversarial Loop) + 1999 (VO Part 2) = 5084 frames (~169.47s)
  scene03_blender_3d_world: 5084,

  // Scene 04: Translating 100+ Pages Without Sounding Like a Broken Robot
  // 441 (Nick Intro) + 1747 (VO Part 1) + 930 (Mexican Spanish) + 1420 (VO Part 2) = 4538 frames (~151.27s)
  scene04_multi_agent_localization: 4538,

  // Scene 05: The Honest Truth: Pricing, Security & The Final Verdict
  // 684 (Scientific Computing Intro) + 1909 (VO Part 1) + 2293 (VO Part 2) = 4886 frames (~162.87s)
  scene05_pricing_security_verdict: 4886,
};

// Total Documentary Frame Count: 28,535 frames (~15:51.17 minutes @ 30fps)
export const TOTAL_DOCUMENTARY_FRAMES =
  SCENE_DURATIONS.scene00_hook_demo_blitz +
  SCENE_DURATIONS.scene01_chromium_spaghetti +
  SCENE_DURATIONS.scene02_cornhole_robot +
  SCENE_DURATIONS.scene03_blender_3d_world +
  SCENE_DURATIONS.scene04_multi_agent_localization +
  SCENE_DURATIONS.scene05_pricing_security_verdict;
