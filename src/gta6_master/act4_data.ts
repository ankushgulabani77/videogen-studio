import { TimelineSegment } from './types';

// ============================================================================
// GRAND THEFT AUTO VI: THE $2 BILLION GAMBLE
// ACT 4: THE INDUSTRY EVACUATION & THE 2027 ONLINE ENGINE
// Bloomberg Originals × Vice City Motion Graphics · Zero Blocking Cards
// ============================================================================

export const ACT4_TIMELINE: TimelineSegment[] = [
  // SEGMENT 1: Rivals Flee Q4 2026 (VO) - 590 frames
  {
    id: "act4_seg01_evacuation",
    act_id: 4,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act4_scene1_evacuation.wav",
    audio_frames: 570,
    pause_after_frames: 20,
    duration_frames: 590,
    sub_shots: [
      {
        id: "a4_s1_01_rival_aaa",
        duration_frames: 196,
        video: "gta6/assets/footage/act4_real_01_rival_aaa.mp4",
        title_punch: {
          white: "WON NOVEMBER",
          accent: "CLEARED THE ROOM",
          subtitle: "RIVAL PUBLISHERS REFUSED TO LAUNCH HEAD-ON",
          position: "bottom-left",
          use_sunset_gradient: true
        },
        badge: {
          label: "ACT IV · INDUSTRY EVACUATION",
          position: "bottom-right",
          color: "#FF7A38"
        }
      },
      {
        id: "a4_s1_02_ubisoft_showcase",
        duration_frames: 197,
        video: "gta6/assets/footage/act4_real_02_ubisoft_showcase.mp4",
        stat_callout: {
          target: 2027,
          decimals: 0,
          label: "DELAYED RIVAL LAUNCH WINDOW"
        },
        title_punch: {
          white: "PULLED TO OCTOBER",
          accent: "OR DELAYED TO 2027",
          subtitle: "ENTIRE SLATES MOVED OUT OF ROCKSTAR'S STORM",
          position: "bottom-left",
          accent_color: "#EF4444"
        },
        spotlight: {
          name: "UBISOFT ENTERTAINMENT",
          role: "EPA: UBI",
          valuation: "Q4 SLATE RESCHEDULED AROUND GTA VI",
          logo: "gta6/assets/logos/ubisoft_official.svg"
        }
      },
      {
        id: "a4_s1_03_ps5_store",
        duration_frames: 197,
        video: "gta6/assets/footage/act4_real_03_ps5_store.mp4",
        headline_card: {
          kicker: "ATTENTION MONOPOLY",
          white_line: "Only So Many Hours in a Day",
          sunset_line: "Rockstar Swallowed the Calendar",
          byline: "Q4 2026 RELEASE VACUUM",
          hold_frames: 75
        }
      }
    ]
  },

  // SEGMENT 2: Soundbite 1 (Act 4) - Cecilia D'Anastasio on Dictating the Calendar (150 frames / 5.00s)
  {
    id: "act4_seg02_sb1_calendar",
    act_id: 4,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act4_01_cecilia_calendar.mp4",
    audio: "gta6/assets/audio/sb_act4_01_cecilia_calendar.wav",
    audio_frames: 150,
    duration_frames: 150,
    speaker: {
      name: "Cecilia D'Anastasio",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "DICTATING THE RELEASE CALENDAR"
    }
  },

  // SEGMENT 3: The 2027 Long-Term Engine — GTA VI Online & FiveM (VO) - 683 frames
  {
    id: "act4_seg03_online_engine",
    act_id: 4,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act4_scene2_online_engine.wav",
    audio_frames: 663,
    pause_after_frames: 20,
    duration_frames: 683,
    sub_shots: [
      {
        id: "a4_s3_01_fivem_rp",
        duration_frames: 228,
        video: "gta6/assets/footage/act4_real_04_fivem_rp.mp4",
        title_punch: {
          white: "SINGLE LAUNCH?",
          accent: "NOT FINAL FORM",
          subtitle: "CAMPAIGN DAY ONE IS ONLY THE FRONT DOOR",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a4_s3_02_gtao_carmeet",
        duration_frames: 228,
        video: "gta6/assets/footage/act4_real_05_gtao_carmeet.mp4",
        stat_callout: {
          target: 2027,
          decimals: 0,
          label: "FIVEM & MULTIPLAYER RECURRING ENGINE"
        },
        title_punch: {
          white: "RECURRING ENGINE",
          accent: "POWERED BY FIVEM",
          subtitle: "CREATOR WORLDS BUILT FOR INFINITE RETENTION",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a4_s3_03_gtao_casino",
        duration_frames: 227,
        video: "gta6/assets/footage/act4_real_06_gtao_casino.mp4",
        title_punch: {
          white: "NOT JUST A STORY",
          accent: "DIGITAL LIVES",
          subtitle: "PLAYERS BUILD ENTIRE ECONOMIES INSIDE LEONIDA",
          position: "top-left",
          accent_color: "#F59E0B"
        }
      }
    ]
  },

  // SEGMENT 4: Soundbite 2 (Act 4) - Cecilia D'Anastasio on GTA Online Re-engagement (388 frames / 12.93s)
  {
    id: "act4_seg04_sb2_online",
    act_id: 4,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act4_02_cecilia_online.mp4",
    audio: "gta6/assets/audio/sb_act4_02_cecilia_online.wav",
    audio_frames: 388,
    duration_frames: 388,
    speaker: {
      name: "Cecilia D'Anastasio",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "GTA ONLINE ROLEPLAY RETENTION"
    }
  },

  // SEGMENT 5: Console Lock, FiveM Floor & Bridge to Act 5 (VO) - 731 frames
  {
    id: "act4_seg05_monopoly_bridge",
    act_id: 4,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act4_scene3_monopoly_bridge.wav",
    audio_frames: 711,
    pause_after_frames: 20,
    duration_frames: 731,
    sub_shots: [
      {
        id: "a4_s5_01_gtav_jet",
        duration_frames: 244,
        video: "gta6/assets/footage/act4_real_07_gtav_jet.mp4",
        title_punch: {
          white: "PC STILL UNDATED",
          accent: "CONSOLE LOCK-IN",
          subtitle: "MILLIONS ALREADY PLAYING ON PS5 & XBOX SERIES",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a4_s5_02_times_sq_wallst",
        duration_frames: 244,
        video: "gta6/assets/footage/act4_real_08_times_sq_wallst.mp4",
        stat_callout: {
          prefix: "$",
          target: 500,
          decimals: 0,
          suffix: "M/YR",
          label: "FIVEM & ONLINE FLOOR PROJECTION"
        },
        title_punch: {
          white: "$500 MILLION+",
          accent: "JUST THE FLOOR",
          subtitle: "NEXT-YEAR FIVEM CREATOR ECONOMY SCALE-UP",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a4_s5_03_vice_sunset_bridge",
        duration_frames: 243,
        video: "gta6/assets/footage/act4_real_09_vice_sunset_bridge.mp4",
        headline_card: {
          kicker: "ACT V · INSIDE ROCKSTAR NORTH",
          white_line: "Not Just That Players Bought It",
          sunset_line: "That They Will Never Leave",
          byline: "NEXT: CULTURE OVERHAUL & THE UK UNION BATTLE",
          hold_frames: 78
        },
        badge: {
          label: "NEXT · ACT V ROCKSTAR NORTH",
          position: "bottom-right",
          color: "#FF7A38"
        }
      }
    ]
  }
];

export const ACT4_TOTAL_FRAMES = ACT4_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
