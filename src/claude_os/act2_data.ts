import { ClaudeSegment } from './types';

export const ACT2_CLAUDE_TIMELINE: ClaudeSegment[] = [
  // Feature 02 Unmuted Human Opener: 21.6s Live Claude Sheets Formula + Collaborative Editing Demo
  {
    id: 'act2_seg00_sheets_unmuted',
    act_id: 2,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act2_00_sheets_live.wav',
    video: 'claude_os/assets/footage/sb_act2_00_sheets_live.mp4',
    audio_frames: 649,
    duration_frames: 649, // Clip = 665f (+16f headroom, ends cleanly on "...parts that changed.")
    speaker: 'Anthropic Product Team',
    speaker_title: 'Claude Sheets Collaborative Grid',
    context: 'FEATURE 02 · LIVE CLAUDE SHEETS',
    light_ui: true,
    transcript:
      "So in Claude Sheets, I asked for a scorecard of this year's goals, with a second tab for the results, and Claude built both equipped totally with formulas that show how close we got to each goal. From there, Claude starts editing the same cells right alongside my team, and every edit it makes is outlined as it lands, so we could all see exactly the parts that changed.",
  },

  // Why It Beats the Old Upload Loop + Real Live Formula Modeling
  {
    id: 'act2_seg01_human_sheets',
    act_id: 2,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act2_01_human_sheets.wav',
    vo_delay_frames: 6,
    duration_frames: 436, // VO = 408f (13.61s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's2_01_compare_flash',
        duration_frames: 120, // Brief 4.0s contrast (5% of Act 2)
        custom_ui: 'compare_sheets',
        sfx_whoosh: true,
      },
      {
        id: 's2_02_excel_formulas',
        duration_frames: 134, // Clip = 154f (+20f headroom)
        video: 'claude_os/assets/footage/act2_02_excel_formulas.mp4',
        brand_ids: ['claude', 'excel'],
        sfx_whoosh: true,
        badge: {
          label: 'CLICK CELL ➔ EDIT FORMULAS LIVE',
          position: 'bottom-left',
        },
      },
      {
        id: 's2_03_pe_lbo',
        duration_frames: 182, // Clip = 210f (+28f headroom)
        video: 'claude_os/assets/footage/act2_03_pe_lbo_grid.mp4',
        brand_ids: ['claude', 'excel', 'microsoft'],
        badge: {
          label: 'EXPORT CLEAN .XLSX WORKBOOKS ANYTIME',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Honest Limits (100K Cells / VBA) + Dynamic Assumptions Prompt Rule
  {
    id: 'act2_seg02_limits_prompt',
    act_id: 2,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act2_02_limits_prompt.wav',
    vo_delay_frames: 6,
    duration_frames: 432, // VO = 404f (13.46s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's2_04_excel_dark',
        duration_frames: 150, // Clip = 225f (+75f headroom)
        video: 'claude_os/assets/footage/act2_04_excel_dark_scenario.mp4',
        brand_ids: ['excel', 'microsoft'],
        sfx_whoosh: true,
        title_punch: {
          white: '100K',
          accent: 'CELL CAP',
          subtitle: 'STILL IN BETA · VBA MACROS STAY IN DESKTOP EXCEL',
          accent_color: '#EF4444',
        },
      },
      {
        id: 's2_05_sens_table',
        duration_frames: 140, // Clip = 165f (+25f headroom)
        video: 'claude_os/assets/footage/act2_03b_sens_table.mp4',
        brand_ids: ['claude', 'excel'],
        badge: {
          label: 'PROMPT RULE · DYNAMIC ASSUMPTIONS TAB',
          position: 'bottom-left',
        },
      },
      {
        id: 's2_06_pe_macros',
        duration_frames: 142, // Clip = 168f (+26f headroom)
        video: 'claude_os/assets/footage/act2_04b_pe_macros.mp4',
        brand_ids: ['claude', 'amplitude'],
        badge: {
          label: 'ZERO HARDCODED OUTPUT NUMBERS',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Unmuted Human Claude Data Segment (Dashboards Out of Beta, 48M Warehouse Rows)
  {
    id: 'act2_seg03_data_unmuted',
    act_id: 2,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act2_01_data_story.wav',
    video: 'claude_os/assets/footage/sb_act2_01_data_story.mp4',
    audio_frames: 439,
    duration_frames: 439, // Clip = 455f (+16f headroom, ends cleanly on "...narrated video.")
    speaker: 'Anthropic Product Team',
    speaker_title: 'Claude Data (Out of Beta)',
    context: '48M WAREHOUSE ROWS ➔ DATA STORIES',
    light_ui: true,
    transcript:
      "Now, for those of you that manage numbers a little bit bigger than a spreadsheet, Claude Dashboards is now called Data, and it's out of beta. It connects to where your numbers live, like a data warehouse, and can make sense of them by turning them into a data story or even a narrated video.",
  },

  // Real Data Story Payoff + Authentic Partner Apps Handoff into Feature 03
  {
    id: 'act2_seg04_data_payoff',
    act_id: 2,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act2_03_data_bridge.wav',
    vo_delay_frames: 6,
    duration_frames: 422, // VO = 394f (13.13s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's2_07_data_story_raw',
        duration_frames: 152, // Clip = 245f (+93f headroom)
        video: 'claude_os/assets/footage/act2_data_story_raw.mp4',
        brand_ids: ['claude', 'amplitude'],
        sfx_whoosh: true,
        badge: {
          label: 'CLAUDE DATA · CERTIFIED QUERIES & REPORTS',
          position: 'bottom-left',
        },
      },
      {
        id: 's2_08_credit_dash',
        duration_frames: 130, // Clip = 195f (+65f headroom)
        video: 'claude_os/assets/footage/act2_05_credit_dashboard.mp4',
        brand_ids: ['claude', 'excel'],
        badge: {
          label: 'LIVE EXECUTIVE REPORTS WITHOUT SCREENSHOTS',
          position: 'bottom-left',
        },
      },
      {
        id: 's2_09_apps_teaser',
        duration_frames: 140, // Clip = 168f (+28f headroom)
        video: 'claude_os/assets/footage/act2_partner_apps_teaser.mp4',
        brand_ids: ['notion', 'figma', 'asana', 'slack'],
        sfx_whoosh: true,
        badge: {
          label: 'NEXT UP · FEATURE 03 INTERACTIVE APPS',
          position: 'bottom-left',
        },
      },
    ],
  },
];

export const ACT2_CLAUDE_TOTAL_FRAMES = ACT2_CLAUDE_TIMELINE.reduce(
  (sum, s) => sum + s.duration_frames,
  0
);
