import { AgSegment } from './types';

// Act 1 — Updated Evergreen Opening: Gemini 4 Hydrogen (Medium) -> Up to 30-Min Videos + Live Link Prompt Demo
// Strictly verified soundbite start/end silence gaps + 15f vo_delay_frames breathing pause after speech.
export const ACT1_AG_TIMELINE: AgSegment[] = [
  // 0:00.0 – 0:09.8s: Real Antigravity UI + Gemini 4 Hydrogen Medium Hook (VO = 276f + 18f = 294f)
  {
    id: 'ag1_seg00_hook',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_00_hook.wav',
    duration_frames: 294, // clip = 360f (+57f net headroom)
    subshots: [
      {
        id: 's1_00_hydrogen_real',
        duration_frames: 294,
        video: 'ag_editor/assets/footage/act1_tier1_hydrogen_real.mp4',
      },
    ],
  },

  // 0:09.8 – 0:20.2s: Zoomed Antigravity Text Box + Free GitHub Repo + Reference Link (VO = 293f + 18f = 311f)
  {
    id: 'ag1_seg01_hydrogen',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_01_hydrogen.wav',
    duration_frames: 311,
    subshots: [
      {
        id: 's1_01_prompt_example',
        duration_frames: 232, // clip = 300f (+59f headroom) — finishes cleanly ~17.5s after Send + GitHub repo prompt
        video: 'ag_editor/assets/footage/act1_tier1_prompt_example.mp4',
        sfx_whoosh: true,
      },
      {
        id: 's1_02_hyd_ide',
        duration_frames: 79, // clip = 192f (+104f headroom)
        video: 'ag_editor/assets/footage/act1_broll_hydrogen_ide.mp4',
        badge: {
          label: 'GEMINI 4 HYDROGEN',
          sublabel: 'LOCAL SCENE BUILD',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Authentic Antigravity Light Window building HTML -> 1080p MP4 cleanly on 8GB laptop
  {
    id: 'ag1_seg02_html_demo',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_02_html_demo.wav',
    duration_frames: 244, // VO = 232f + 12f pause; clip = 255f (+2f headroom)
    subshots: [
      {
        id: 's1_03_light_ide',
        duration_frames: 244,
        video: 'ag_editor/assets/footage/act1_tier1_code_to_video.mp4',
        sfx_whoosh: true,
      },
    ],
  },

  // 0:27.2 – 0:33.0s: UNMUTED PRIMARY SOUNDBITE #1 — Google Antigravity Redesigned (10.02s..15.65s)
  // Word "parallel." ends 14.90s -> +0.75s clean -44dB natural decay inside WAV; zero cut syllables.
  {
    id: 'ag1_seg03_sb_ag_redesigned',
    act_id: 1,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act1_01_ag_redesigned.wav',
    video: 'ag_editor/assets/footage/sb_act1_01_ag_redesigned.mp4',
    audio_frames: 169,
    duration_frames: 172, // clip = 210f (+38f headroom)
    speaker: 'Adhithya Ramakumar',
    speaker_title: 'Product Manager, Google Antigravity',
    context: 'Google Antigravity Official Keynote',
    transcript: '"We have redesigned Antigravity as a surface made for orchestrating multiple agents in parallel."',
  },

  // Parallel Agent Workspace & Plugins + Natural 15f Breath Delay + Subscribe CTA Toast
  {
    id: 'ag1_seg04_workspace',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_03_workspace.wav',
    vo_delay_frames: 15, // 0.50s clean breath pause after Soundbite #1 before VO resumes
    duration_frames: 330, // 15f delay + 298f VO + 17f pause
    subshots: [
      {
        id: 's1_04_ag_workspace',
        duration_frames: 185, // clip = 255f (+61f headroom)
        video: 'ag_editor/assets/footage/act1_broll_ag_workspace.mp4',
        badge: {
          label: 'ANTIGRAVITY 2.0 WORKSPACE',
          sublabel: 'PARALLEL MULTI-AGENT UI',
          position: 'bottom-left',
        },
        sfx_whoosh: true,
      },
      {
        id: 's1_05_ag_plugins',
        duration_frames: 145, // clip = 225f (+71f headroom)
        video: 'ag_editor/assets/footage/act1_broll_ag_plugins.mp4',
        badge: {
          label: 'AUTOMATIONS + PLUGINS',
          sublabel: 'SKILLS & BROWSER ORCHESTRATION',
          position: 'bottom-left',
        },
      },
    ],
  },

  // HeyGen Open-Source HyperFrames Code-to-Video Engine
  {
    id: 'ag1_seg05_hyperframes',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_04_hyperframes.wav',
    duration_frames: 282, // VO = 266f + 16f pause; clip = 300f (+9f headroom)
    subshots: [
      {
        id: 's1_06_hf_publish',
        duration_frames: 282,
        video: 'ag_editor/assets/footage/act1_broll_hf_publish.mp4',
        badge: {
          label: 'HEYGEN HYPERFRAMES',
          sublabel: 'OPEN SOURCE HTML · GSAP · FFMPEG',
          position: 'top-right',
        },
        sfx_whoosh: true,
      },
    ],
  },

  // 0:50.8 – 1:02.0s: UNMUTED PRIMARY SOUNDBITE #2 — HeyGen HyperFrames (70.42s..81.58s)
  // Camera cut-in on Syllable 1 ("And..."); "...touch a single line of code." finishes 81.35s (-43dB gap).
  {
    id: 'ag1_seg06_sb_hf_agents',
    act_id: 1,
    type: 'soundbite',
    audio: 'ag_editor/assets/audio/sb_act1_02_hf_agents.wav',
    video: 'ag_editor/assets/footage/sb_act1_02_hf_agents.mp4',
    audio_frames: 335,
    duration_frames: 335, // clip = 375f (+40f headroom)
    speaker: 'Michael Cunningham',
    speaker_title: 'Developer Advocate, HeyGen',
    context: 'HyperFrames Official Guide',
    transcript: '"...AI agents can write your video code for you, so you don\'t have to touch a single line of code."',
  },

  // Free GitHub /ankush + HyperFrames Skills Install (15f delay + 279f VO + 16f breath = 310f)
  {
    id: 'ag1_seg07_skill',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_05_skill.wav',
    vo_delay_frames: 15, // 0.50s clean acoustic pause after Soundbite #2
    duration_frames: 310, // 15f delay + 279f VO + 16f pause
    subshots: [
      {
        id: 's1_07_hf_readme',
        duration_frames: 135, // clip = 210f (+66f headroom)
        video: 'ag_editor/assets/footage/act1_tier1_hf_readme.mp4',
        badge: {
          label: 'HYPERFRAMES + /ANKUSH',
          sublabel: 'GITHUB LINKS IN DESCRIPTION',
          position: 'bottom-left',
        },
        sfx_whoosh: true,
      },
      {
        id: 's1_08_skills_cli',
        duration_frames: 175, // clip = 240f (+56f headroom)
        video: 'ag_editor/assets/footage/act1_tier1_skills_setup.mp4',
      },
    ],
  },

  // Why 30-Min Builds Stay Smooth & Free on 8GB Laptops -> Setup Into Act 2
  {
    id: 'ag1_seg08_trap',
    act_id: 1,
    type: 'vo_broll',
    audio: 'ag_editor/assets/audio/vo_ag1_06_trap.wav',
    duration_frames: 375, // VO = 357f + 18f clean breath into Act 2
    subshots: [
      {
        id: 's1_09_setup_local',
        duration_frames: 190, // clip = 219f (+20f headroom)
        video: 'ag_editor/assets/footage/act1_broll_remote_pr.mp4',
        badge: {
          label: 'GEMINI 4 HYDROGEN · MEDIUM',
          sublabel: 'LOCAL FFMPEG + TTS ZERO QUOTA',
          position: 'top-right',
        },
      },
      {
        id: 's1_10_hydrogen_diff',
        duration_frames: 185, // clip = 225f (+31f headroom)
        video: 'ag_editor/assets/footage/act1_broll_hydrogen_diff.mp4',
        sfx_whoosh: true,
      },
    ],
  },
];

export const ACT1_AG_TOTAL_FRAMES = ACT1_AG_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
