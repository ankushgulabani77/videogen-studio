import { TimelineSegment } from './types';

// ============================================================================
// GRAND THEFT AUTO VI: THE $2 BILLION GAMBLE
// ACT 6: HARDWARE CATALYST, $10B HORIZON & THE FINAL VERDICT
// Bloomberg Originals × Vice City Motion Graphics · Official Subscribe Outro
// ============================================================================

export const ACT6_TIMELINE: TimelineSegment[] = [
  // SEGMENT 1: PS5 Pro Hardware Showcase (Locked 30fps + 4K PSSR) - 572 frames
  {
    id: "act6_seg01_hardware_push",
    act_id: 6,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act6_scene1_hardware_push.wav",
    audio_frames: 552,
    pause_after_frames: 20,
    duration_frames: 572,
    sub_shots: [
      {
        id: "a6_s1_01_ps5_pro",
        duration_frames: 286,
        video: "gta6/assets/footage/act6_real_01_ps5_pro.mp4",
        title_punch: {
          white: "NOVEMBER 19",
          accent: "PS5 PRO SHOWCASE",
          subtitle: "THE DEFINITIVE CONSOLE VERSION AT LAUNCH",
          position: "bottom-left",
          use_sunset_gradient: true
        },
        badge: {
          label: "ACT VI · THE FINAL VERDICT",
          position: "bottom-right",
          color: "#FF7A38"
        }
      },
      {
        id: "a6_s1_02_tsmc_fab",
        duration_frames: 286,
        video: "gta6/assets/footage/act6_real_03_tsmc_fab.mp4",
        stat_callout: {
          target: 30,
          decimals: 0,
          suffix: " FPS",
          label: "LOCKED SIMULATION · 4K PSSR UPSCALING"
        },
        title_punch: {
          white: "LOCKED 30 FPS",
          accent: "4K PSSR RAY TRACING",
          subtitle: "CUSTOM AMD SILICON PUSHES CRISP VICE CITY",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      }
    ]
  },

  // SEGMENT 2: Soundbite 1 (Act 6) - Nathan Naidu on 20M Unit Benchmark (143 frames / 4.77s)
  {
    id: "act6_seg02_sb1_naidu_20m",
    act_id: 6,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act6_01_naidu_20m.mp4",
    audio: "gta6/assets/audio/sb_act6_01_naidu_20m.wav",
    audio_frames: 143,
    duration_frames: 143,
    speaker: {
      name: "Nathan Naidu",
      role: "ANALYST · BLOOMBERG INTELLIGENCE",
      topic: "BENCHMARKING RECORD UNIT SALES"
    }
  },

  // SEGMENT 3: $3.79B Day One, $4B+ Weekend & $10B Horizon (VO) - 458 frames
  {
    id: "act6_seg03_billion_horizon",
    act_id: 6,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act6_scene2_billion_horizon.wav",
    audio_frames: 438,
    pause_after_frames: 20,
    duration_frames: 458,
    sub_shots: [
      {
        id: "a6_s3_01_gta6_beach",
        duration_frames: 229,
        video: "gta6/assets/footage/act6_real_05_gta6_beach.mp4",
        stat_callout: {
          prefix: "$",
          target: 4.0,
          decimals: 1,
          suffix: "B+",
          label: "OPENING WEEKEND · ~45M COPIES SOLD"
        },
        title_punch: {
          white: "~45M COPIES",
          accent: "$4B+ WEEKEND",
          subtitle: "FROM $3.79B DAY ONE TO RECORD LAUNCH WEEK",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a6_s3_02_gta6_keys",
        duration_frames: 229,
        video: "gta6/assets/footage/act6_real_06_gta6_keys.mp4",
        stat_callout: {
          prefix: "$",
          target: 10.0,
          decimals: 1,
          suffix: "B",
          label: "ANALYST LIFETIME REVENUE HORIZON"
        },
        title_punch: {
          white: "KEYS TO VICE CITY",
          accent: "$10B HORIZON",
          subtitle: "THE MOST AMBITIOUS ENTERTAINMENT BET EVER",
          position: "bottom-left",
          accent_color: "#F59E0B"
        }
      }
    ]
  },

  // SEGMENT 4: Soundbite 2 (Act 6) - Nathan Naidu on 13 Years of $500M/yr (386 frames / 12.87s)
  {
    id: "act6_seg04_sb2_naidu_500m",
    act_id: 6,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act6_02_naidu_500m.mp4",
    audio: "gta6/assets/audio/sb_act6_02_naidu_500m.wav",
    audio_frames: 386,
    duration_frames: 386,
    speaker: {
      name: "Nathan Naidu",
      role: "ANALYST · BLOOMBERG INTELLIGENCE",
      topic: "13 YEARS OF $500M ANNUAL REVENUE"
    }
  },

  // SEGMENT 5: The Final Verdict & Subscribe Outro (VO) - 420 frames
  {
    id: "act6_seg05_final_verdict",
    act_id: 6,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act6_scene3_final_verdict.wav",
    audio_frames: 400,
    pause_after_frames: 20,
    duration_frames: 420,
    sub_shots: [
      {
        id: "a6_s5_01_gta6_downtown",
        duration_frames: 210,
        video: "gta6/assets/footage/act6_real_07_gta6_downtown.mp4",
        headline_card: {
          kicker: "THE FINAL VERDICT",
          white_line: "One Studio Bent Wall Street",
          sunset_line: "The $2B Gamble Paid Off",
          byline: "REDEFINING GLOBAL ENTERTAINMENT",
          hold_frames: 78
        }
      },
      {
        id: "a6_s5_02_vice_aerial",
        duration_frames: 210,
        video: "gta6/assets/footage/act6_real_08_vice_aerial.mp4",
        subscribe_outro: true
      }
    ]
  }
];

export const ACT6_TOTAL_FRAMES = ACT6_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
