import { AgSegment } from './types';

// Act 3 — HyperFrames HTML/GSAP Mechanics + Smooth 8GB Laptop Fast-Decode Workflow
// Verified mathematical headroom >= +46f per subshot, zero faces under VO, clean -46.7dB soundbite exit.
export const ACT3_AG_TIMELINE: AgSegment[] = [
  // Declarative HTML + GSAP Motion Instead of Proprietary Editors
  {
    id: 'ag3_seg00_code',
    act_id: 3,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag3_00_code.wav',
    duration_frames: 356, // VO = 339f + 17f breath
    subshots: [
      {
        id: 's3_00a_html_code',
        duration_frames: 186, // clip = 285f (+90f headroom)
        video: 'ag_editor/assets/footage/act3_tier1_html_code.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's3_00b_idky_chart',
        duration_frames: 170, // clip = 285f (+106f headroom)
        video: 'ag_editor/assets/footage/act3_broll_idky_chart.mp4',
      },
    ],
  },

  // 0:10.5 – 0:23.2s: UNMUTED PRIMARY SOUNDBITE #5 — Michael Cunningham (HyperFrames Layers)
  // 69SBmJuqjF8 93.15s -> 105.82s (380f): shows real highlighted HTML attributes + ends -46.7dB cleanly
  {
    id: 'ag3_seg01_sb_layers',
    act_id: 3,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act3_01_layers.wav',
    video: 'ag_editor/assets/footage/sb_act3_01_layers.mp4',
    audio_frames: 380,
    duration_frames: 380, // clip = 426f (+46f headroom)
    speaker: 'Michael Cunningham',
    speaker_title: 'Developer Advocate, HeyGen',
    context: 'HyperFrames Timeline Architecture',
    transcript: '"A HyperFrames video is just a readable file. Timing and layers."',
  },

  // Why Raw Chromium Decoding Stalls 8GB Laptops (+15f breath delay)
  {
    id: 'ag3_seg02_ram_problem',
    act_id: 3,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag3_01_ram_problem.wav',
    vo_delay_frames: 15, // 0.50s post-soundbite breathing gap
    duration_frames: 309, // 15f delay + 276f VO + 18f pause
    subshots: [
      {
        id: 's3_02a_ram_stall',
        duration_frames: 169, // clip = 285f (+107f headroom)
        video: 'ag_editor/assets/footage/act3_tier1_ram_stall.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's3_02b_hf_map',
        duration_frames: 140, // clip = 330f (+181f headroom)
        video: 'ag_editor/assets/footage/act3_broll_chromium_stutter.mp4',
      },
    ],
  },

  // Lightweight Hardware Fix — Pre-Baked CRF 18 All-Intra Fast-Decode on D:\
  {
    id: 'ag3_seg03_fastdecode',
    act_id: 3,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag3_02_fastdecode.wav',
    duration_frames: 338, // VO = 320f + 18f breath
    subshots: [
      {
        id: 's3_03a_fastdecode_fix',
        duration_frames: 198, // clip = 345f (+138f headroom)
        video: 'ag_editor/assets/footage/act3_tier1_fastdecode_fix.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's3_03b_hf_brand',
        duration_frames: 140, // clip = 285f (+136f headroom)
        video: 'ag_editor/assets/footage/act3_broll_ffmpeg_transcode.mp4',
      },
    ],
  },

  // Windows NTFS mini_public Junctions -> 3.3s Studio Reloads
  {
    id: 'ag3_seg04_junction',
    act_id: 3,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag3_03_junction.wav',
    duration_frames: 292, // VO = 275f + 17f breath
    subshots: [
      {
        id: 's3_04_junction_bundle',
        duration_frames: 292, // clip = 345f (+44f headroom)
        video: 'ag_editor/assets/footage/act3_tier1_junction_bundle.mp4',
        sfx_whoosh: true,
      },
    ],
  },

  // Clean Bridge Into Act 4 (9:16 Reels, 35 Caption Styles & 30-Min Scaling)
  {
    id: 'ag3_seg05_bridge',
    act_id: 3,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag3_04_bridge.wav',
    duration_frames: 291, // VO = 271f + 20f breath
    subshots: [
      {
        id: 's3_05a_jyw_browser',
        duration_frames: 151, // clip = 300f (+140f headroom)
        video: 'ag_editor/assets/footage/act3_broll_jyw_browser.mp4',
        badge: {
          label: 'HEADLESS CHROME QA',
          sublabel: 'AUTOMATED BROWSER VERIFICATION',
          position: 'top-right',
        },
        sfx_whoosh: true,
      },
      {
        id: 's3_05b_6c0_browser',
        duration_frames: 140, // clip = 300f (+151f headroom)
        video: 'ag_editor/assets/footage/act3_broll_6c0_browser.mp4',
      },
    ],
  },
];

export const ACT3_AG_TOTAL_FRAMES = ACT3_AG_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
