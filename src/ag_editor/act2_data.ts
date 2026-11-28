import { AgSegment } from './types';

// Act 2 — Automated YouTube Outlier Research, Hook Rubric, Parallel Subagents & Whisper Gate
// All video clips start cleanly at pts=0 with >= +33f mathematical headroom and zero muted talking heads.
export const ACT2_AG_TIMELINE: AgSegment[] = [
  // 0:00.0 – 0:10.2s: Local yt-dlp Outlier Multiplier Scan ($0 SaaS Free)
  {
    id: 'ag2_seg00_outliers',
    act_id: 2,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag2_00_outliers.wav',
    duration_frames: 306, // VO = 289f + 17f breath
    subshots: [
      {
        id: 's2_00_outliers_cli',
        duration_frames: 196, // clip = 285f (+80f net headroom)
        video: 'ag_editor/assets/footage/act2_tier1_ytdlp_outliers.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's2_00b_worktree',
        duration_frames: 110, // clip = 300f (+181f net headroom)
        video: 'ag_editor/assets/footage/act2_broll_ag_worktree.mp4',
        badge: {
          label: 'ANTIGRAVITY WORKSPACES',
          sublabel: 'CLEAN ISOLATED BRANCH RUNS',
          position: 'bottom-left',
        },
      },
    ],
  },

  // 0:10.2 – 0:18.7s: Local Hook Rubric Linter + Implementation Plan
  {
    id: 'ag2_seg01_hookscore',
    act_id: 2,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag2_01_hookscore.wav',
    duration_frames: 254, // VO = 238f + 16f breath
    subshots: [
      {
        id: 's2_01a_hook_rubric',
        duration_frames: 134, // clip = 315f (+172f net headroom)
        video: 'ag_editor/assets/footage/act2_tier1_hook_whisper.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's2_01b_plan',
        duration_frames: 120, // clip = 276f (+147f net headroom)
        video: 'ag_editor/assets/footage/act2_broll_ag2_plan.mp4',
      },
    ],
  },

  // 0:20.5 – 0:31.6s: UNMUTED PRIMARY SOUNDBITE #3 — Varun Mohan (Google Antigravity Lead)
  // o3_gwrKLkF4 88.55s -> 99.72s (starts -45.2dB, ends -52.5dB cleanly on "...actually complete.")
  {
    id: 'ag2_seg02_sb_varun',
    act_id: 2,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act2_01_varun.wav',
    video: 'ag_editor/assets/footage/sb_act2_01_varun.mp4',
    audio_frames: 335,
    duration_frames: 335, // clip = 378f (+43f headroom)
    speaker: 'Varun Mohan',
    speaker_title: 'Lead, Google Antigravity Team',
    context: 'Google AI Studio · Antigravity Briefing',
    transcript: '"Agents now can operate over tens of minutes... come back and wait for the agent to actually complete."',
  },

  // Async Parallel Agents + D:\ Scratch Staging (+15f breath delay)
  {
    id: 'ag2_seg03_parallel',
    act_id: 2,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag2_02_parallel.wav',
    vo_delay_frames: 15, // 0.50s clean post-soundbite pause
    duration_frames: 322, // 15f delay + 289f VO + 18f breath
    subshots: [
      {
        id: 's2_03a_subagents',
        duration_frames: 162, // clip = 315f (+144f headroom)
        video: 'ag_editor/assets/footage/act2_broll_ag2_subagents.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's2_03b_4agents',
        duration_frames: 160, // clip = 450f (+281f headroom)
        video: 'ag_editor/assets/footage/act2_broll_4agents_panel.mp4',
      },
    ],
  },

  // Visual Contact Sheet & Whisper Word-Timestamp Verification
  {
    id: 'ag2_seg04_whisper',
    act_id: 2,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag2_03_whisper.wav',
    duration_frames: 330, // VO = 318f + 12f breath; clip = 345f (+6f headroom)
    subshots: [
      {
        id: 's2_04_whisper_sheets',
        duration_frames: 330,
        video: 'ag_editor/assets/footage/act2_tier1_whisper_sheets.mp4',
        sfx_whoosh: true,
      },
    ],
  },

  // 0:52.8 – 1:06.0s: UNMUTED PRIMARY SOUNDBITE #4 — Michael Cunningham (HeyGen HyperFrames)
  // 4iMWm0aOx8E 97.45s -> 110.60s (starts -50.7dB, ends -46.7dB cleanly on "...HTML to making video.")
  {
    id: 'ag2_seg05_sb_skill',
    act_id: 2,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act2_02_skill.wav',
    video: 'ag_editor/assets/footage/sb_act2_02_skill.mp4',
    audio_frames: 394,
    duration_frames: 394, // clip = 435f (+41f headroom)
    speaker: 'Michael Cunningham',
    speaker_title: 'Developer Advocate, HeyGen',
    context: 'HyperFrames + AI Agents Official Tutorial',
    transcript: '"It writes a composition, times the clips, wires the animation, checks its own work, and renders the video."',
  },

  // Clean Bridge Into Act 3 (8GB Laptop Lightweight Workflow, +15f delay)
  {
    id: 'ag2_seg06_bridge',
    act_id: 2,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag2_04_bridge.wav',
    vo_delay_frames: 15, // 0.50s clean post-soundbite pause
    duration_frames: 322, // 15f delay + 287f VO + 20f natural transition breath
    subshots: [
      {
        id: 's2_06a_composer',
        duration_frames: 165, // clip = 420f (+246f headroom)
        video: 'ag_editor/assets/footage/act2_broll_ag2_composer.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's2_06b_flowchart',
        duration_frames: 157, // clip = 270f (+104f headroom)
        video: 'ag_editor/assets/footage/act2_broll_ag2_flowchart.mp4',
      },
    ],
  },
];

export const ACT2_AG_TOTAL_FRAMES = ACT2_AG_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
