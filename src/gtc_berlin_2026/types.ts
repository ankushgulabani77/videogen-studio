export interface SceneProps {
  fps?: number;
  width?: number;
  height?: number;
}

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// Master Scene Frame Durations @ 30fps (Zero Dead-Air Tight-Sync Master Edition)
// Calibrated to exact millisecond Whisper soundbites and AndrewMultilingualNeural voice stems
// Direct Unmuted Keynote Hook Edition: Starts immediately at 00:00 with Jensen unmuted
// Total Runtime: 26,496 frames (14:43.20 @ 30fps) - 100% Complete Unmuted Sentences & Zero Mid-Cutoffs
export const SCENE_DURATIONS = {
  SCENE_0_PROLOGUE: 1741,             // 00:00 - 00:58.03 (1,741 frames) [Direct Unmuted Keynote Hook]
  SCENE_1_RTX_SPARK: 4498,            // 00:58.03 - 03:27.97 (4,498 frames) [N1X Silicon + DGX-1 + DGX Station]
  SCENE_1_SILICON_WALL: 4498,         // Backward-compatible alias
  SCENE_2_PHYSICAL_AI_AGENTS: 6535,   // 03:27.97 - 07:05.80 (6,535 frames) [MicroDuck & OpenShell Sandbox Full Soundbites]
  SCENE_2_INDUSTRIAL_TOLLBOOTH: 6535, // Backward-compatible alias
  SCENE_3_RUBIN_SILICON: 6424,        // 07:05.80 - 10:39.93 (6,424 frames) [Vera Rubin NVL72 Full Soundbites]
  SCENE_3_HANDHELD_SECURITY: 6424,    // Backward-compatible alias
  SCENE_4_TOLLBOOTH_VERDICT: 7298,    // 10:39.93 - 14:43.20 (7,298 frames) [28.5t DSX Pod & Final Verdict]
  SCENE_4_PHYSICAL_AI_VERDICT: 7298,  // Backward-compatible alias
} as const;

export const TOTAL_DOCUMENTARY_FRAMES =
  SCENE_DURATIONS.SCENE_0_PROLOGUE +
  SCENE_DURATIONS.SCENE_1_RTX_SPARK +
  SCENE_DURATIONS.SCENE_2_PHYSICAL_AI_AGENTS +
  SCENE_DURATIONS.SCENE_3_RUBIN_SILICON +
  SCENE_DURATIONS.SCENE_4_TOLLBOOTH_VERDICT; // 26,496 frames = 14:43.20

export const SAFE_ZONES = {
  BOTTOM_CLEARANCE_PX: 180, // Clears YouTube CC subtitle zone (160px)
  TOP_RIGHT_CLEARANCE_PX: 120, // Clears info cards / watermark
  HORIZONTAL_MARGIN_PX: 80, // Clean 5% broadcast padding
  MIN_LABEL_FONT_SIZE_PX: 32, // Mobile readability minimum
  PUNCH_TITLE_FONT_SIZE_PX: 64,
} as const;
