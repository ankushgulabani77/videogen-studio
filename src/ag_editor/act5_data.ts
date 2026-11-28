import { AgSegment } from './types';

// Act 5 — Honest Free vs Pro Tier Verdict, 4-Step Quickstart Checklist & Final CTA Bridge
export const ACT5_AG_TIMELINE: AgSegment[] = [
  // Free Hydrogen Medium vs AI Pro vs Legacy Paid Editors
  {
    id: 'ag5_seg00_matrix',
    act_id: 5,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag5_00_matrix.wav',
    duration_frames: 352, // VO = 334f + 18f breath
    subshots: [
      {
        id: 's5_00a_matrix',
        duration_frames: 202, // clip = 285f (+74f headroom)
        video: 'ag_editor/assets/footage/act5_tier1_free_vs_pro.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's5_00b_6c0_split',
        duration_frames: 150, // clip = 270f (+111f headroom)
        video: 'ag_editor/assets/footage/act5_broll_6c0_split.mp4',
      },
    ],
  },

  // Exact 4-Step Actionable Quickstart Checklist + GitHub Skills (VO = 287f + 19f = 306f)
  {
    id: 'ag5_seg01_checklist',
    act_id: 5,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag5_01_checklist.wav',
    duration_frames: 306, // clip = 405f (+90f headroom)
    subshots: [
      {
        id: 's5_01_checklist',
        duration_frames: 306,
        video: 'ag_editor/assets/footage/act5_tier1_checklist.mp4',
        sfx_whoosh: true,
      },
    ],
  },

  // 0:22.3 – 0:26.9s: UNMUTED PRIMARY SOUNDBITE #7 — Official Google Antigravity Hydrogen Close
  // kyhw-v_iVf0 78.88s -> 83.55s (140f): starts clean close-up cut, ends -43.5dB after "...today."
  {
    id: 'ag5_seg02_sb_close',
    act_id: 5,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act5_01_hydrogen_today.wav',
    video: 'ag_editor/assets/footage/sb_act5_01_hydrogen_today.mp4',
    audio_frames: 140,
    duration_frames: 140, // clip = 174f (+34f headroom)
    speaker: 'Nick',
    speaker_title: 'Developer Relations, Google Antigravity',
    context: 'Gemini 4 Hydrogen Launch Briefing',
    transcript: '"Start working with Gemini 4 Hydrogen in Google Antigravity today."',
  },

  // Outro + GitHub Prompt Watch Bridge (+15f pause + 214f VO + 40f hold = 269f)
  {
    id: 'ag5_seg03_outro',
    act_id: 5,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag5_02_outro.wav',
    vo_delay_frames: 15, // 0.50s pause after official sign-off
    duration_frames: 269, // 15f delay + 214f VO + 40f smooth hold (clip = 375f, +97f headroom)
    subshots: [
      {
        id: 's5_03_endscreen',
        duration_frames: 269,
        video: 'ag_editor/assets/footage/act5_tier1_endscreen.mp4',
        subscribe_toast: true,
        subscribe_toast_delay: 90,
        sfx_whoosh: true,
      },
    ],
  },
];

export const ACT5_AG_TOTAL_FRAMES = ACT5_AG_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
