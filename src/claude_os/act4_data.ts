import { ClaudeSegment } from './types';

export const ACT4_CLAUDE_TIMELINE: ClaudeSegment[] = [
  // Feature 04 Unmuted Human Opener: 20.3s Collaborative Artifacts & Design Walkthrough
  {
    id: 'act4_seg00_artifacts_unmuted',
    act_id: 4,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act4_00_artifacts_design.wav',
    video: 'claude_os/assets/footage/sb_act4_00_artifacts_design.mp4',
    audio_frames: 599,
    duration_frames: 609, // Clip = 631f (+22f headroom, 10f quiet breath tail after "...from a chat.")
    speaker: 'Anthropic Product Team',
    speaker_title: 'Claude Artifacts, Docs & Design',
    context: 'FEATURE 04 · DESIGN, DECKS & DASHBOARDS IN CHAT',
    light_ui: true,
    transcript:
      "No more downloading, sharing, editing and sending back. You can now work together, seeing each other's comments and changes as they happen, right in Claude. In Claude, you can create and share artifacts like documents, slide decks, designs, animations, and even dashboards that update on their own, right from a chat.",
  },

  // Critical Dec 14 Migration Warning + Brief Visual Guide (4.3s) + Social Ads B-Roll
  {
    id: 'act4_seg01_design_migrate',
    act_id: 4,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act4_01_design_migrate.wav',
    vo_delay_frames: 6,
    duration_frames: 406, // VO = 378f (12.60s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's4_01_design_deck_gen',
        duration_frames: 144, // Clip = 183f (+39f headroom)
        video: 'claude_os/assets/footage/act4_01_design_deck_gen.mp4',
        brand_ids: ['claude', 'powerpoint'],
        sfx_whoosh: true,
        title_punch: {
          white: 'EXPORT BY',
          accent: 'DEC 14',
          subtitle: 'STANDALONE CLAUDE.AI/DESIGN RETIRING · SAVE BRAND KITS',
          accent_color: '#EF4444',
        },
      },
      {
        id: 's4_02_design_migration_brief',
        duration_frames: 128, // Brief 4.27s migration guide (5.7% of Act 4)
        custom_ui: 'design_migration',
        sfx_whoosh: true,
      },
      {
        id: 's4_03_social_ads',
        duration_frames: 134, // Clip = 156f (+22f headroom)
        video: 'claude_os/assets/footage/act4_02_design_social_ads.mp4',
        brand_ids: ['claude', 'canva', 'figma'],
        badge: {
          label: 'BRAND KITS · 1:1 & 4:5 SOCIAL AD EXPORTS',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Reusable Brand Kits -> Editable Slides, Prototypes & .PPTX Decks
  {
    id: 'act4_seg02_design_exports',
    act_id: 4,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act4_02_design_exports.wav',
    vo_delay_frames: 6,
    duration_frames: 344, // VO = 316f (10.54s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's4_04_aipwa_slides',
        duration_frames: 168, // Clip = 195f (+27f headroom)
        video: 'claude_os/assets/footage/act4_03_aipwa_slides_edit.mp4',
        brand_ids: ['canva', 'powerpoint', 'claude'],
        sfx_whoosh: true,
        badge: {
          label: 'EDITABLE SLIDES & WEB PROTOTYPES',
          position: 'bottom-left',
        },
      },
      {
        id: 's4_05_ppt_deck',
        duration_frames: 176, // Clip = 231f (+55f headroom)
        video: 'claude_os/assets/footage/act4_04_ppt_deck_build.mp4',
        brand_ids: ['claude', 'powerpoint'],
        badge: {
          label: 'EXPORT STRAIGHT TO CANVA & .PPTX',
          position: 'bottom-left',
        },
      },
    ],
  },

  // Second Unmuted Engineer Anchor: Doug (Product Engineer, Anthropic) on Live Verification
  {
    id: 'act4_seg03_doug_unmuted',
    act_id: 4,
    type: 'soundbite',
    audio: 'claude_os/assets/audio/sb_act4_01_doug_docs.wav',
    video: 'claude_os/assets/footage/sb_act4_01_doug_docs.mp4',
    audio_frames: 495,
    duration_frames: 509, // Clip = 525f (+16f headroom, 14f clean pause after "...communicating.")
    speaker: 'Doug',
    speaker_title: 'Product Engineer · Anthropic',
    context: 'ASK CLAUDE TO PULL CHARTS & VERIFY CLAIMS',
    light_ui: true,
    transcript:
      "However, I don't want to dig up all the numbers, so I ask Claude for those. It puts the chart right in the doc. One thing I really like to do is ask Claude, is this right? Claude checks, and either confirms or corrects me, which helps me build confidence in what I'm communicating.",
  },

  // Call Brand Kits Inside Regular Chats + Clean Handoff into Feature 05 (Projects & Model Verdict)
  {
    id: 'act4_seg04_design_bridge',
    act_id: 4,
    type: 'vo_broll',
    audio: 'claude_os/assets/audio/vo_act4_03_design_bridge.wav',
    vo_delay_frames: 6,
    duration_frames: 380, // VO = 352f (11.74s) + 6 delay + 22f cushion
    subshots: [
      {
        id: 's4_06_thread_design',
        duration_frames: 140, // Clip = 306f (+166f headroom)
        video: 'claude_os/assets/footage/act4_04b_thread_design.mp4',
        brand_ids: ['claude', 'figma', 'canva'],
        sfx_whoosh: true,
        badge: {
          label: 'SUMMON BRAND KITS IN ANY NORMAL THREAD',
          position: 'bottom-left',
        },
      },
      {
        id: 's4_07_share_doc_ui',
        duration_frames: 120, // Clip = 216f (+96f headroom)
        video: 'claude_os/assets/footage/act4_share_doc_ui.mp4',
        brand_ids: ['claude', 'drive'],
        badge: {
          label: 'LIVE TEAM PERMISSIONS & SHARED DECKS',
          position: 'bottom-left',
        },
      },
      {
        id: 's4_08_tracker_handoff',
        duration_frames: 120, // Clip = 216f (+96f headroom)
        video: 'claude_os/assets/footage/act4_tracker_handoff.mp4',
        brand_ids: ['claude'],
        sfx_whoosh: true,
        badge: {
          label: 'NEXT · FEATURE 05 PROJECTS & MODEL RULE',
          position: 'bottom-left',
        },
      },
    ],
  },
];

export const ACT4_CLAUDE_TOTAL_FRAMES = ACT4_CLAUDE_TIMELINE.reduce(
  (sum, s) => sum + s.duration_frames,
  0
);
