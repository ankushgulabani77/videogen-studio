import { TimelineSegment } from './types';

// ============================================================================
// GRAND THEFT AUTO VI: THE $2 BILLION GAMBLE
// ACT 5: CULTURE OVERHAUL, CRUNCH REFORM & FLORIDA SATIRE
// Bloomberg Originals × Vice City Motion Graphics · Zero Blocking Cards
// ============================================================================

export const ACT5_TIMELINE: TimelineSegment[] = [
  // SEGMENT 1: Culture Overhaul, Union Vote & Crunch Reform (VO) - 761 frames
  {
    id: "act5_seg01_culture_reform",
    act_id: 5,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act5_scene1_culture_reform.wav",
    audio_frames: 741,
    pause_after_frames: 20,
    duration_frames: 761,
    sub_shots: [
      {
        id: "a5_s1_01_edinburgh",
        duration_frames: 254,
        video: "gta6/assets/footage/act5_real_01_edinburgh.mp4",
        stat_callout: {
          prefix: "$",
          target: 2.0,
          decimals: 1,
          suffix: "B",
          label: "DEVELOPMENT SCALE · EDINBURGH HQ"
        },
        title_punch: {
          white: "ROCKSTAR NORTH",
          accent: "NEW PLAYBOOK",
          subtitle: "TEARING UP OLD POST-RDR2 CRUNCH HABITS",
          position: "bottom-left",
          use_sunset_gradient: true
        },
        badge: {
          label: "ACT V · CRAFT & SATIRE",
          position: "bottom-right",
          color: "#FF7A38"
        }
      },
      {
        id: "a5_s1_02_ue5_world",
        duration_frames: 254,
        video: "gta6/assets/footage/act5_real_02_ue5_world.mp4",
        stat_callout: {
          target: 1600,
          decimals: 0,
          suffix: "+",
          label: "UK STAFF IN NOV 2026 UNION VOTE"
        },
        title_punch: {
          white: "4,700+ STAFF",
          accent: "1,600+ UNION VOTE",
          subtitle: "RECORD LAUNCH COLLIDES WITH UK LABOR PUSH",
          position: "bottom-left",
          accent_color: "#F59E0B"
        }
      },
      {
        id: "a5_s1_03_everglades",
        duration_frames: 253,
        video: "gta6/assets/footage/act5_real_03_everglades.mp4",
        title_punch: {
          white: "UNDER SPOTLIGHT",
          accent: "PLAYABLE SATIRE",
          subtitle: "TURNING REAL FLORIDA CHAOS INTO WORLD DESIGN",
          position: "top-left",
          use_sunset_gradient: true
        }
      }
    ]
  },

  // SEGMENT 2: Soundbite 1 (Act 5) - Jason Schreier on 4,700 Employees & Costs (356 frames / 11.87s)
  {
    id: "act5_seg02_sb1_schreier",
    act_id: 5,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act5_01_schreier_headcount.mp4",
    audio: "gta6/assets/audio/sb_act5_01_schreier_headcount.wav",
    audio_frames: 356,
    duration_frames: 356,
    speaker: {
      name: "Jason Schreier",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "4,700+ EMPLOYEES & RISING COSTS"
    }
  },

  // SEGMENT 3: Florida Parody & Viral Social Media Era (VO) - 415 frames
  {
    id: "act5_seg03_florida_satire",
    act_id: 5,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act5_scene2_florida_satire.wav",
    audio_frames: 395,
    pause_after_frames: 20,
    duration_frames: 415,
    sub_shots: [
      {
        id: "a5_s3_01_gta6_mud",
        duration_frames: 208,
        video: "gta6/assets/footage/act5_real_04_gta6_mud.mp4",
        headline_card: {
          kicker: "WELCOME TO LEONIDA",
          white_line: "Mud Clubs, Swamps & Viral Stunts",
          sunset_line: "Absurd Headlines Brought to Life",
          byline: "MODERN AMERICAN PARODY",
          hold_frames: 78
        }
      },
      {
        id: "a5_s3_02_gta6_yacht",
        duration_frames: 207,
        video: "gta6/assets/footage/act5_real_05_gta6_yacht.mp4",
        title_punch: {
          white: "EVERY YACHT & STREET",
          accent: "MIRRORS AMERICA",
          subtitle: "A FUNHOUSE REFLECTION OF VIRAL CULTURE",
          position: "top-left",
          accent_color: "#EF4444"
        }
      }
    ]
  },

  // SEGMENT 4: Soundbite 2 (Act 5) - Cecilia D'Anastasio on GTA Satire (244 frames / 8.13s)
  {
    id: "act5_seg04_sb2_cecilia",
    act_id: 5,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act5_02_cecilia_satire.mp4",
    audio: "gta6/assets/audio/sb_act5_02_cecilia_satire.wav",
    audio_frames: 244,
    duration_frames: 244,
    speaker: {
      name: "Cecilia D'Anastasio",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "SATIRIZING MODERN AMERICAN CULTURE"
    }
  },

  // SEGMENT 5: RAGE 9 Ray-Tracing & Bridge to Act 6 (VO) - 450 frames
  {
    id: "act5_seg05_rage9_bridge",
    act_id: 5,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act5_scene3_rage9_bridge.wav",
    audio_frames: 430,
    pause_after_frames: 20,
    duration_frames: 450,
    sub_shots: [
      {
        id: "a5_s5_01_gta6_rain",
        duration_frames: 225,
        video: "gta6/assets/footage/act5_real_07_gta6_rain.mp4",
        stat_callout: {
          prefix: "RAGE ",
          target: 9,
          decimals: 0,
          label: "RAY-TRACED RAIN & LIGHTING ENGINE"
        },
        title_punch: {
          white: "RAY-TRACED RAIN",
          accent: "CAMERA REALISM",
          subtitle: "PARODY INDISTINGUISHABLE FROM LIVE VIDEO",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a5_s5_02_gta6_chopper",
        duration_frames: 225,
        video: "gta6/assets/footage/act5_real_09_gta6_chopper.mp4",
        title_punch: {
          white: "CONSOLE HARDWARE",
          accent: "PUSHED TO THE LIMIT",
          subtitle: "NEXT: PS5 PRO & THE $10 BILLION HORIZON",
          position: "top-left",
          accent_color: "#EF4444"
        },
        badge: {
          label: "NEXT · ACT VI FINAL VERDICT",
          position: "bottom-right",
          color: "#FF7A38"
        }
      }
    ]
  }
];

export const ACT5_TOTAL_FRAMES = ACT5_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
