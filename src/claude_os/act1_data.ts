import { ClaudeSegment } from './types';

export const ACT1_CLAUDE_TIMELINE: ClaudeSegment[] = [
  // 0:00 – 0:12.9s: UNMUTED HUMAN COLD OPEN HOOK (EuOg5f_Egns)
  {
    id: 'act1_seg00_cold_open',
    act_id: 1,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act1_00_empty_folder_os.wav',
    video: 'claude_os/assets/footage/sb_act1_00_empty_folder_os.mp4',
    audio_frames: 388,
    duration_frames: 388, // Clip = 404f (+16f headroom, ends cleanly after "...month's recap.")
    speaker: 'Anthropic Product Team',
    speaker_title: 'Claude November 2026 Briefing',
    context: 'EMPTY FOLDER ➔ WORKING LAPTOP OS (DAY 8)',
    transcript:
      "We gave our new model an empty folder and one job. Eight days later it had built an entire working operating system that boots on a laptop. That model is Claude Fable 5.2, and it's the first update in this month's recap.",
  },

  // 0:12.9s – 0:31.9s: PUNCHY HUMAN COMMENTARY HOOK + 5-FEATURE OVERVIEW (84 STRONG on hookscore.py)
  {
    id: 'act1_seg01_human_hook',
    act_id: 1,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act1_01_human_hook.wav',
    vo_delay_frames: 6,
    duration_frames: 568, // VO = 541f (18.02s) + 6 delay + 21f breath
    subshots: [
      {
        id: 's1_01_wb_prompt',
        duration_frames: 154, // Clip = 169f (+15f headroom)
        video: 'claude_os/assets/footage/act1_wb_prompt.mp4',
        brand_ids: ['claude', 'figma', 'excel', 'slack'],
        sfx_whoosh: true,
        badge: {
          label: '5 DAILY APPS ➔ 1 CLAUDE WORKSPACE',
          sublabel: 'WHITEBOARDS · SHEETS · APPS · DESIGN · PROJECTS',
          position: 'top-left',
        },
      },
      {
        id: 's1_02_mac_files',
        duration_frames: 124, // Clip = 144f (+20f headroom)
        video: 'claude_os/assets/footage/act1_04_mac_files_pick.mp4',
        brand_ids: ['claude', 'drive', 'excel'],
        badge: {
          label: 'SHARED FOLDERS · LIVE CONTEXT',
          position: 'bottom-left',
        },
      },
      {
        id: 's1_03_hero_roadmap',
        duration_frames: 136, // Brief 4.5s episode index only (<6% of Act 1)
        custom_ui: 'hero_roadmap',
        sfx_whoosh: true,
      },
      {
        id: 's1_04_standup_deck',
        duration_frames: 154, // Clip = 174f (+20f headroom)
        video: 'claude_os/assets/footage/act1_05_standup_deck.mp4',
        brand_ids: ['claude', 'powerpoint'],
        badge: {
          label: '1 THREAD ➔ FULL WORKSPACE DELIVERABLES',
          position: 'bottom-left',
        },
      },
    ],
  },

  // 0:31.9s – 0:48.0s: FEATURE 01 UNMUTED HUMAN EXPLAINER (16.2s complete live sticky-note demo)
  {
    id: 'act1_seg02_wb_unmuted',
    act_id: 1,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act1_01_whiteboards_demo.wav',
    video: 'claude_os/assets/footage/sb_act1_01_whiteboards_demo.mp4',
    audio_frames: 485,
    duration_frames: 485, // Clip = 500f (+15f headroom, full 2-sentence thought + 19f breath)
    speaker: 'Anthropic Product Team',
    speaker_title: 'Claude Meetings & Whiteboards Walkthrough',
    context: 'FEATURE 01 · CLAUDE WHITEBOARDS (LIVE DEMO)',
    light_ui: true,
    transcript:
      "This is called Meetings, and the board it's placing all the context on is the new Claude Whiteboards, which my team and I can all work on at the same time. When one part gets messy like the dozens of projects we've added, I drag a box around it, and ask, what are the best performing of the year?",
  },

  // 0:48.0s – 1:02.7s: FEATURE 01 HOW IT HELPS + REAL CANVAS FOOTAGE
  {
    id: 'act1_seg03_wb_how',
    act_id: 1,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act1_02_wb_how.wav',
    vo_delay_frames: 6,
    duration_frames: 440, // VO = 414f (13.80s) + 6 delay + 20f cushion
    subshots: [
      {
        id: 's1_05_wb_live_canvas',
        duration_frames: 210, // Clip = 244f (+34f headroom)
        video: 'claude_os/assets/footage/act1_wb_live_canvas.mp4',
        brand_ids: ['claude', 'figma', 'notion'],
        sfx_whoosh: true,
        badge: {
          label: 'FEATURE 01 · LIVE MULTIPLAYER WHITEBOARDS',
          sublabel: 'LIVE CURSORS · STICKY CLUSTERS · ASK CLAUDE',
          position: 'bottom-left',
        },
      },
      {
        id: 's1_06_wb_closeup',
        duration_frames: 115, // Clip = 188f (+73f headroom)
        video: 'claude_os/assets/footage/act1_wb_closeup.mp4',
        brand_ids: ['claude', 'powerpoint'],
        badge: {
          label: 'PUSH BOARDS STRAIGHT TO DOCS & DECKS',
          position: 'bottom-left',
        },
      },
      {
        id: 's1_07_browser_dash',
        duration_frames: 115, // Clip = 186f (+71f headroom)
        video: 'claude_os/assets/footage/act1_08_browser_dashboard.mp4',
        brand_ids: ['claude', 'amplitude'],
        badge: {
          label: 'SHAREABLE TEAM OUTPUT LINK',
          position: 'bottom-left',
        },
      },
    ],
  },

  // 1:02.7s – 1:18.7s: HONEST BETA CATCH + PRO TIP + REAL TRANSITION TO SHEETS
  {
    id: 'act1_seg04_wb_catch_tip',
    act_id: 1,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act1_03_wb_catch_tip.wav',
    vo_delay_frames: 6,
    duration_frames: 481, // VO = 454f (15.14s) + 6 delay + 21f cushion
    subshots: [
      {
        id: 's1_08_wb_flow_catch',
        duration_frames: 172, // Clip = 204f (+32f headroom)
        video: 'claude_os/assets/footage/act1_02_whiteboard_flow.mp4',
        brand_ids: ['claude', 'figma'],
        sfx_whoosh: true,
        title_punch: {
          white: '6-WORD',
          accent: 'CARD LIMIT',
          subtitle: 'STILL IN BETA · PREVENT PARAGRAPH CLUTTER',
          accent_color: '#EF4444',
        },
      },
      {
        id: 's1_09_wb_to_sheets',
        duration_frames: 162, // Clip = 184f (+22f headroom)
        video: 'claude_os/assets/footage/act1_wb_to_sheets.mp4',
        brand_ids: ['claude', 'excel'],
        sfx_whoosh: true,
        badge: {
          label: 'NEXT UP · FEATURE 02 LIVE SHEETS',
          position: 'bottom-left',
        },
      },
      {
        id: 's1_10_sheets_preview',
        duration_frames: 147, // Clip >= 166f (+19f headroom)
        video: 'claude_os/assets/footage/act1_wb_sheets_preview.mp4',
        brand_ids: ['claude', 'excel'],
        badge: {
          label: 'NATIVE IN-CHAT SPREADSHEETS (.XLSX)',
          position: 'bottom-left',
        },
      },
    ],
  },
];

export const ACT1_CLAUDE_TOTAL_FRAMES = ACT1_CLAUDE_TIMELINE.reduce(
  (sum, s) => sum + s.duration_frames,
  0
);
