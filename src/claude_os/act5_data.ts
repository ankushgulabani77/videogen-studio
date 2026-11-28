import { ClaudeSegment } from './types';

// Act 5 — Feature 05 (Projects & Duet) + 2026 Model Decision Rule (Fable 5.2 vs Opus 5.5)
// Human-first architecture: authentic Anthropic engineer demos & proactive agent proof
export const ACT5_CLAUDE_TIMELINE: ClaudeSegment[] = [
  {
    id: 'act5_seg01_duet_human_open',
    act_id: 5,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act5_00_duet_proactive.wav',
    video: 'claude_os/assets/footage/sb_act5_00_duet_proactive.mp4',
    audio_frames: 726,
    duration_frames: 738,
    light_ui: true,
    speaker: 'Anthropic Product Lead',
    speaker_title: 'Claude Duet & Proactive Agent Demo',
    context: 'FEATURE 05 · Morning briefs & isolated cloud virtual machine',
    transcript:
      "Claude Duet turns that upside down. It's a new app where Claude works as a proactive agent and can message you first, starting with a short brief every single morning... it'll work in the background on its own virtual machine.",
  },
  {
    id: 'act5_seg02_projects_vs_duet',
    act_id: 5,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act5_01_projects_vs_duet.wav',
    duration_frames: 418,
    subshots: [
      {
        id: 's5_01_duet_sched',
        duration_frames: 160,
        video: 'claude_os/assets/footage/act4_05_duet_sched_task.mp4',
        title_punch: {
          white: 'DUET:',
          accent: 'WAITLIST VM',
          subtitle: 'RUNS IN ISOLATED CLOUD SESSION',
        },
        sfx_whoosh: true,
      },
      {
        id: 's5_02_proj_grid',
        duration_frames: 140,
        video: 'claude_os/assets/footage/act4_08_projects_grid.mp4',
        brand_ids: ['claude', 'notion'],
        badge: {
          label: 'CLAUDE PROJECTS',
          sublabel: 'LIVE WORKSPACE SYNC',
          position: 'bottom-right',
        },
      },
      {
        id: 's5_03_proj_orch',
        duration_frames: 118,
        custom_ui: 'projects_orchestrator',
        title_punch: {
          white: 'PARALLEL',
          accent: 'SUB-THREADS',
          subtitle: 'DRIVE · GITHUB · NOTION LIVE',
        },
        sfx_whoosh: true,
      },
    ],
  },
  {
    id: 'act5_seg03_opus_daily_human',
    act_id: 5,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act5_01_opus_daily.wav',
    video: 'claude_os/assets/footage/sb_act5_01_opus_daily.mp4',
    audio_frames: 439,
    duration_frames: 453,
    light_ui: false,
    speaker: 'Anthropic Engineer',
    speaker_title: '2026 Claude Model Lineup Guide',
    context: 'DAILY WORKFLOW · Why Opus 5.5 Medium stays default',
    transcript:
      "With several models to choose from, how do you pick the right one for the task in front of you? Most of the time, the answer is Opus 5.5 on medium effort. It's the daily driver for complex coding and knowledge work, and the starting point we recommend.",
  },
  {
    id: 'act5_seg04_quota_trap_vo',
    act_id: 5,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act5_02_quota_trap.wav',
    duration_frames: 388,
    subshots: [
      {
        id: 's5_04_fable_sel',
        duration_frames: 105,
        video: 'claude_os/assets/footage/act4_09_model_selector.mp4',
        title_punch: {
          white: 'AVOID DEFAULT',
          accent: 'FABLE 5.2',
          subtitle: 'BURNS WEEKLY CAPS EARLY',
        },
        sfx_whoosh: true,
      },
      {
        id: 's5_05_reason_tree',
        duration_frames: 125,
        video: 'claude_os/assets/footage/act5_07_reasoning_tree.mp4',
        badge: {
          label: '2X TOKEN QUOTA',
          sublabel: '$8 IN · $40 OUT / 1M',
          position: 'bottom-right',
        },
      },
      {
        id: 's5_06_opus_code',
        duration_frames: 158,
        video: 'claude_os/assets/footage/act5_c33_opus_demo.mp4',
        brand_ids: ['claude'],
        title_punch: {
          white: 'DEFAULT:',
          accent: 'OPUS 5.5 MEDIUM',
          subtitle: 'HALF THE COST · FULL SPEED',
        },
      },
    ],
  },
  {
    id: 'act5_seg05_fable_price_human',
    act_id: 5,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act5_02_fable_price_rule.wav',
    video: 'claude_os/assets/footage/sb_act5_02_fable_price_rule.mp4',
    audio_frames: 623,
    duration_frames: 638,
    light_ui: true,
    speaker: 'Anthropic Engineer',
    speaker_title: 'Fable 5.2 ($8/$40) Production Rule',
    context: 'WHEN TO UPGRADE · High-stakes production migrations',
    transcript:
      "At twice the price per token, it's suited to work where quality is paramount. I'll give Fable the goal and two non-negotiables: checkout can't go down, and orders can't be lost. It makes the plan, does the work, and tests as it goes.",
  },
  {
    id: 'act5_seg06_verdict_rule_vo',
    act_id: 5,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act5_03_verdict_rule.wav',
    duration_frames: 413,
    subshots: [
      {
        id: 's5_07_model_teaser',
        duration_frames: 120,
        custom_ui: 'model_teaser',
        title_punch: {
          white: 'THE 95 / 5',
          accent: 'MODEL RULE',
          subtitle: 'OPUS DAILY · FABLE FOR MIGRATIONS',
        },
        sfx_whoosh: true,
      },
      {
        id: 's5_08_proj_files',
        duration_frames: 150,
        video: 'claude_os/assets/footage/act5_05_projects_files.mp4',
        badge: {
          label: '95% DAILY WORK',
          sublabel: 'OPUS 5.5 MEDIUM',
          position: 'bottom-right',
        },
      },
      {
        id: 's5_09_fable_grid',
        duration_frames: 143,
        video: 'claude_os/assets/footage/act5_02_fable_workflow_grid.mp4',
        title_punch: {
          white: '5% CRITICAL',
          accent: 'MIGRATIONS',
          subtitle: 'CHECKOUT & DESIGN SYSTEMS',
        },
      },
    ],
  },
  {
    id: 'act5_seg07_final_outro',
    act_id: 5,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act5_04_final_outro.wav',
    duration_frames: 458,
    subshots: [
      {
        id: 's5_10_proj_life',
        duration_frames: 168,
        video: 'claude_os/assets/footage/act5_06_projects_life.mp4',
        title_punch: {
          white: '5 WORKSPACE',
          accent: 'UPGRADES',
          subtitle: 'WHITEBOARDS · SHEETS · APPS · DESIGN · PROJECTS',
        },
      },
      {
        id: 's5_11_cook_end',
        duration_frames: 170,
        video: 'claude_os/assets/footage/act5_04_cowork_finish_line.mp4',
        badge: {
          label: 'CLAUDE OS 2026',
          sublabel: 'OPUS 5.5 WORKSPACE',
          position: 'bottom-right',
        },
      },
      {
        id: 's5_12_end_portal',
        duration_frames: 120,
        custom_ui: 'end_screen_portal',
        sfx_whoosh: true,
      },
    ],
  },
];

export const ACT5_CLAUDE_TOTAL_FRAMES = ACT5_CLAUDE_TIMELINE.reduce(
  (sum, s) => sum + s.duration_frames,
  0
);
