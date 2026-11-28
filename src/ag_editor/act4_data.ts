import { AgSegment } from './types';

// Act 4 — 9:16 Reels & 35 Caption Styles + Up to 30-Min Multi-Act Scaling + Safe Reference Prompting
// Strictly face-free B-roll under VO, +15f post-soundbite breathing gap, verified headroom across every shot.
export const ACT4_AG_TIMELINE: AgSegment[] = [
  // Portrait 1080x1920 Vertical Reels + 35 Embedded Whisper Caption Styles
  {
    id: 'ag4_seg00_reels',
    act_id: 4,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag4_00_reels.wav',
    duration_frames: 330, // VO = 312f + 18f breath
    subshots: [
      {
        id: 's4_00a_916_captions',
        duration_frames: 185, // clip = 300f (+106f headroom)
        video: 'ag_editor/assets/footage/act4_tier1_916_captions.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's4_00b_jyw_voice',
        duration_frames: 145, // clip = 324f (+170f headroom)
        video: 'ag_editor/assets/footage/act4_broll_jyw_voice.mp4',
        badge: {
          label: 'WHISPER WORD-SYNC AUDIO',
          sublabel: 'AUTO VOICE & 9:16 EXPORT',
          position: 'top-right',
        },
      },
    ],
  },

  // Scaling Cleanly Up to 30-Minute Multi-Act Compositions (XFADE 9f)
  {
    id: 'ag4_seg01_multiact',
    act_id: 4,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag4_01_multiact.wav',
    duration_frames: 259, // VO = 243f + 16f breath
    subshots: [
      {
        id: 's4_01a_30min_scale',
        duration_frames: 149, // clip = 315f (+157f headroom)
        video: 'ag_editor/assets/footage/act4_tier1_30min_scale.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's4_01b_6c0_schedules',
        duration_frames: 110, // clip = 360f (+241f headroom)
        video: 'ag_editor/assets/footage/act4_broll_6c0_schedules.mp4',
      },
    ],
  },

  // 0:20.9 – 0:29.8s: UNMUTED PRIMARY SOUNDBITE #6 — Kevin Hou (Google Antigravity Engineering)
  // 6C0FjHoN3qE 13.80s -> 22.70s (267f): starts -45.9dB silence, ends -45.8dB cleanly after "...new features."
  {
    id: 'ag4_seg02_sb_kevin',
    act_id: 4,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act4_01_kevin.wav',
    video: 'ag_editor/assets/footage/sb_act4_01_kevin.mp4',
    audio_frames: 267,
    duration_frames: 267, // clip = 312f (+45f headroom)
    speaker: 'Kevin Hou',
    speaker_title: 'Engineering, Google Antigravity',
    context: 'Google Antigravity 2.0 Launch Briefing',
    transcript: '"Millions of users loved working in the Agent Manager... we built a bunch of new features."',
  },

  // Copyright-Safe Reference Extraction (/ankush SOP) (+15f post-soundbite pause)
  {
    id: 'ag4_seg03_remix',
    act_id: 4,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag4_02_remix.wav',
    vo_delay_frames: 15, // 0.50s breathing gap after Kevin Hou finishes
    duration_frames: 339, // 15f delay + 306f VO + 18f breath
    subshots: [
      {
        id: 's4_03a_safe_clone',
        duration_frames: 199, // clip = 315f (+107f headroom)
        video: 'ag_editor/assets/footage/act4_tier1_safe_clone.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's4_03b_jyw_sidebar',
        duration_frames: 140, // clip = 186f (+37f headroom)
        video: 'ag_editor/assets/footage/act4_broll_jyw_sidebar.mp4',
        badge: {
          label: '100% ORIGINAL SCRIPT',
          sublabel: 'OFFICIAL SOURCES ONLY',
          position: 'top-right',
        },
      },
    ],
  },

  // Bridge Into Act 5 Final Free vs Paid Breakdown + Checklist
  {
    id: 'ag4_seg04_bridge',
    act_id: 4,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag4_03_bridge.wav',
    duration_frames: 307, // VO = 287f + 20f breath
    subshots: [
      {
        id: 's4_04a_jyw_transcript',
        duration_frames: 157, // clip = 261f (+95f headroom)
        video: 'ag_editor/assets/footage/act4_broll_jyw_transcript.mp4',
        badge: {
          label: 'ACT 5 · FINAL VERDICT',
          sublabel: 'FREE HYDROGEN VS PRO TIERS',
          position: 'bottom-left',
        },
        subscribe_toast: true,
        sfx_whoosh: true,
      },
      {
        id: 's4_04b_6c0_map_complete',
        duration_frames: 150, // clip = 300f (+141f headroom)
        video: 'ag_editor/assets/footage/act4_broll_6c0_map_complete.mp4',
      },
    ],
  },
];

export const ACT4_AG_TOTAL_FRAMES = ACT4_AG_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
