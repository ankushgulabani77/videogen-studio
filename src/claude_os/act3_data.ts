import { ClaudeSegment } from './types';

export const ACT3_CLAUDE_TIMELINE: ClaudeSegment[] = [
  // Feature 03 Unmuted Human Opener: 22.8s Interactive Connectors (Adobe / Atlassian / Box beside chat)
  {
    id: 'act3_seg00_connectors_unmuted',
    act_id: 3,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act3_00_connectors_intro.wav',
    video: 'claude_os/assets/footage/sb_act3_00_connectors_intro.mp4',
    audio_frames: 683,
    duration_frames: 683, // Clip = 699f (+16f headroom, ends cleanly after "...on all plans.")
    speaker: 'Anthropic Product Team',
    speaker_title: 'Interactive Connectors Rollout',
    context: 'FEATURE 03 · APPS INSIDE CHAT (ALL PLANS)',
    light_ui: true,
    transcript:
      "As for the apps you have opened in all of those tabs, they can also now be opened in full beside your conversation, starting with partners like Adobe, Atlassian, and Box. And since you're already signed into your account, you can make the change yourself or ask Claude to, and you approve everything it does as it goes. These are called interactive connectors, and they're rolling out on web and desktop on all plans.",
  },

  // Real Apps Demo: Notion + Amplitude + Asana Side-by-Side
  {
    id: 'act3_seg01_apps_flow',
    act_id: 3,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act3_01_apps_flow.wav',
    vo_delay_frames: 6,
    duration_frames: 398, // VO = 371f (12.36s) + 6 delay + 21f cushion
    subshots: [
      {
        id: 's3_01_notion_modal',
        duration_frames: 148, // Clip = 240f (+92f headroom)
        video: 'claude_os/assets/footage/act3_01_connectors_notion.mp4',
        brand_ids: ['claude', 'notion'],
        sfx_whoosh: true,
        title_punch: {
          white: 'APPS OPEN',
          accent: 'IN CHAT',
          subtitle: 'NOTION · AMPLITUDE · ASANA BESIDE YOUR PROMPT',
          accent_color: '#3B82F6',
        },
      },
      {
        id: 's3_02_amplitude_live',
        duration_frames: 125, // Clip = 186f (+61f headroom)
        video: 'claude_os/assets/footage/act1_06_amplitude_chart.mp4',
        brand_ids: ['claude', 'amplitude'],
        badge: {
          label: 'AMPLITUDE · LIVE FUNNELS INSIDE CHAT',
          position: 'bottom-left',
        },
      },
      {
        id: 's3_03_asana_live',
        duration_frames: 125, // Clip = 156f (+31f headroom)
        video: 'claude_os/assets/footage/act1_07_asana_tasks.mp4',
        brand_ids: ['claude', 'asana'],
        badge: {
          label: 'ASANA · APPROVE OWNERS BEFORE SAVING',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Real Slack Tagging, Drafts & Code Fixes
  {
    id: 'act3_seg02_slack_real_work',
    act_id: 3,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act3_02_slack_real_work.wav',
    vo_delay_frames: 6,
    duration_frames: 340, // VO = 312f (10.39s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's3_04_slack_mention',
        duration_frames: 110, // Clip = 225f (+115f headroom)
        video: 'claude_os/assets/footage/act3_03_slack_thread.mp4',
        brand_ids: ['slack', 'claude'],
        sfx_whoosh: true,
        badge: {
          label: 'SLACK · TAG @CLAUDE IN #PRODUCT-TEAM',
          position: 'bottom-left',
        },
      },
      {
        id: 's3_05_slack_draft',
        duration_frames: 115, // Clip = 255f (+140f headroom)
        video: 'claude_os/assets/footage/act3_04_slack_draft_live.mp4',
        brand_ids: ['claude', 'slack'],
        badge: {
          label: 'APPROVE REPLIES BEFORE SENDING',
          position: 'bottom-left',
        },
      },
      {
        id: 's3_06_slack_code_fix',
        duration_frames: 115, // Clip = 255f (+140f headroom)
        video: 'claude_os/assets/footage/act3_05_slack_code_fix.mp4',
        brand_ids: ['claude', 'slack', 'github'],
        badge: {
          label: 'TRIGGER CLAUDE CODE FIXES FROM CHAT',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Expanded 16.1s Unmuted Soundbite: Otto on Agent Skills Architecture
  {
    id: 'act3_seg03_otto_skills',
    act_id: 3,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act3_01_otto_skills.wav',
    video: 'claude_os/assets/footage/sb_act3_01_otto_skills.mp4',
    audio_frames: 469,
    duration_frames: 484, // Clip = 504f (+20f headroom, 15f silent room-tone decay after "task at hand.")
    speaker: 'Otto',
    speaker_title: 'Developer Relations · Anthropic',
    context: 'WHY PARTNER PLUGINS PACKAGE DOMAIN SKILLS',
    transcript:
      "Agents today are pretty intelligent, but they don't always have the domain expertise you need for real work. And skills help solve this. You can think of skills as organized folders that package expertise that Claude can automatically invoke when relevant to the task at hand.",
  },

  // Unmuted Mobile & Multi-Account Upgrades (17.6s complete thought)
  {
    id: 'act3_seg04_mobile_unmuted',
    act_id: 3,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act3_02_mobile_switch.wav',
    video: 'claude_os/assets/footage/sb_act3_02_mobile_switch.mp4',
    audio_frames: 512,
    duration_frames: 527, // Clip = 543f (+16f headroom, 15f silent tail after "...changes on mobile.")
    speaker: 'Anthropic Product Team',
    speaker_title: 'iOS, iPad & Android Workspace Upgrades',
    context: 'SIDE-BY-SIDE MOBILE + MULTI-ACCOUNT SWITCH',
    light_ui: true,
    transcript:
      "Then there are the upgrades that you'll feel every single day. On iPad and iPhone Duo, what Claude makes now opens beside the chat instead of over it. And if you're on iOS or Android, you can now switch between multiple accounts without ever needing to sign out. This is one of the most requested changes on mobile.",
  },

  // Navigation Tip (Plugins Menu) + Subscribe Reminder (~4m 10s > 3:00 cliff) + Design Handoff
  {
    id: 'act3_seg05_plugins_bridge',
    act_id: 3,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act3_03_plugins_bridge.wav',
    vo_delay_frames: 6,
    duration_frames: 431, // VO = 403f (13.44s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's3_07_cowork_workspace',
        duration_frames: 134, // Clip = 156f (+22f headroom)
        video: 'claude_os/assets/footage/act3_08_cowork_workspace.mp4',
        brand_ids: ['claude', 'notion'],
        sfx_whoosh: true,
        badge: {
          label: 'SKILLS & CONNECTORS ➔ PLUGINS MENU',
          position: 'bottom-left',
        },
      },
      {
        id: 's3_08_nav_plugins_brief',
        duration_frames: 135, // Brief 4.5s visual map (<5% of Act 3) + Subscribe after 3:00 cliff
        custom_ui: 'compare_nav_plugins',
        subscribe_toast: true,
        sfx_whoosh: true,
      },
      {
        id: 's3_09_plugins_directory',
        duration_frames: 162, // Clip = 195f (+33f headroom)
        video: 'claude_os/assets/footage/act3_plugins_menu_raw.mp4',
        brand_ids: ['claude', 'figma', 'linear'],
        badge: {
          label: 'NEXT UP · FEATURE 04 BUILT-IN DESIGN',
          position: 'bottom-left',
        },
      },
    ],
  },
];

export const ACT3_CLAUDE_TOTAL_FRAMES = ACT3_CLAUDE_TIMELINE.reduce(
  (sum, s) => sum + s.duration_frames,
  0
);
