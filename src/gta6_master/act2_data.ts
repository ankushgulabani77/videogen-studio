import { TimelineSegment } from './types';

// ============================================================================
// GRAND THEFT AUTO VI: THE $2 BILLION GAMBLE
// ACT 2: THE FORTRESS OF AUTONOMY (FROM DMA TO THE $500M/YEAR CASH MACHINE)
// Bloomberg Originals × Vice City Motion Graphics · Zero Blocking Cards
// ============================================================================

export const ACT2_TIMELINE: TimelineSegment[] = [
  // SEGMENT 1: The Bonnie & Clyde Dynamic (Jason & Lucia VO) - Total 662 frames (~22.07s)
  {
    id: "act2_seg01_bonnie_clyde",
    act_id: 2,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act2_scene1_bonnie_clyde.wav",
    audio_frames: 642,
    pause_after_frames: 20,
    duration_frames: 662,
    sub_shots: [
      {
        id: "a2_s1_01_motel_room",
        duration_frames: 230,
        video: "gta6/assets/footage/act2_broll_01_motel_room.mp4",
        stat_callout: {
          target: 80,
          decimals: 0,
          suffix: " HRS",
          label: "GTA V THREE-WAY RIVALRY CAMPAIGN"
        },
        title_punch: {
          white: "BONNIE & CLYDE",
          accent: "JASON & LUCIA",
          subtitle: "SIX ANCHORS ITS CORE IN MUTUAL SURVIVAL",
          position: "bottom-left",
          use_sunset_gradient: true
        },
        badge: {
          label: "ACT II · THE FORTRESS OF AUTONOMY",
          position: "bottom-right",
          color: "#FF7A38"
        }
      },
      {
        id: "a2_s1_02_club_neon",
        duration_frames: 210,
        video: "gta6/assets/footage/act2_broll_02_club_dancers.mp4",
        title_punch: {
          white: "HYPER-SATURATED",
          accent: "VICE NIGHTLIFE",
          subtitle: "CONSUMER CULTURE & CLUBS ON OVERDRIVE",
          position: "top-left",
          accent_color: "#F59E0B"
        }
      },
      {
        id: "a2_s1_03_dirtbike_highway",
        duration_frames: 222,
        video: "gta6/assets/footage/act2_real_08_dirtbike_gang.mp4",
        headline_card: {
          kicker: "EMOTIONAL SHIFT",
          white_line: "Inside Social-Media Obsessed Leonida",
          sunset_line: "Two Outlaws Bound by Survival",
          byline: "PLAYABLE CULTURAL SATIRE",
          hold_frames: 78
        }
      }
    ]
  },

  // SEGMENT 2: Soundbite 4 - Jason Schreier on Satire & Player Freedom (276 frames / 9.20s)
  {
    id: "act2_seg02_schreier_freedom",
    act_id: 2,
    is_soundbite: true,
    video: "gta6/assets/footage/sb4_schreier_player_freedom.mp4",
    audio: "gta6/assets/audio/sb4_schreier_player_freedom.wav",
    audio_frames: 276,
    duration_frames: 276,
    speaker: {
      name: "Jason Schreier",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "SATIRE & PLAYER AUTONOMY"
    }
  },

  // SEGMENT 3: Scottish Roots to 3D Revolution (VO) - Total 641 frames (~21.37s)
  {
    id: "act2_seg03_scottish_genesis",
    act_id: 2,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act2_scene2_scottish_genesis.wav",
    audio_frames: 621,
    pause_after_frames: 20,
    duration_frames: 641,
    sub_shots: [
      {
        id: "a2_s3_01_gta1_pixel",
        duration_frames: 210,
        video: "gta6/assets/footage/act2_real_03_gta1_genesis.mp4",
        stat_callout: {
          target: 1997,
          decimals: 0,
          label: "DUNDEE, SCOTLAND · INDIE DEBUT"
        },
        title_punch: {
          white: "REWIND 30 YEARS",
          accent: "DMA DESIGN",
          subtitle: "HOW AN INDIE STUDIO EARNED A BLANK CHECK",
          position: "bottom-left",
          use_sunset_gradient: true
        },
        spotlight: {
          name: "SAM HOUSER",
          role: "PRESIDENT & CO-FOUNDER, ROCKSTAR GAMES",
          valuation: "500M+ LIFETIME FRANCHISE UNITS",
          portrait: "gta6/brand/sam_houser_portrait.jpg",
          logo: "gta6/brand/rockstar_logo.svg"
        }
      },
      {
        id: "a2_s3_02_gta3_liberty",
        duration_frames: 210,
        video: "gta6/assets/footage/act2_real_04_gta3_liberty.mp4",
        title_punch: {
          white: "TOP-DOWN PIXELS",
          accent: "TO 3D EMPIRE",
          subtitle: "THE OPEN-WORLD BLUEPRINT BORN IN 1997",
          position: "top-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a2_s3_03_rdr2_saloon",
        duration_frames: 221,
        video: "gta6/assets/footage/act2_real_05_rdr2_saloon.mp4",
        headline_card: {
          kicker: "GENESIS FORMULA",
          white_line: "Crude Top-Down Beginnings",
          sunset_line: "Held Total Player Freedom",
          byline: "DNA OF A $10B FRANCHISE",
          hold_frames: 78
        }
      }
    ]
  },

  // SEGMENT 4: Soundbite 5 - Bloomberg Originals on the Belt-Fed Cash Turret (420 frames / 14.0s)
  {
    id: "act2_seg04_critic_cashturret",
    act_id: 2,
    is_soundbite: true,
    video: "gta6/assets/footage/sb5_critic_cash_turret.mp4",
    audio: "gta6/assets/audio/sb5_critic_cash_turret.wav",
    audio_frames: 420,
    duration_frames: 420,
    speaker: {
      name: "Bloomberg Originals",
      role: "CULTURE & INDUSTRY COMMENTARY",
      topic: "THE BELT-FED CASH TURRET"
    }
  },

  // SEGMENT 5: The Infinite Money Machine ($500M Annual Net Bookings VO) - Total 705 frames (~23.5s)
  {
    id: "act2_seg05_cash_machine",
    act_id: 2,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act2_scene4_cash_turret.wav",
    audio_frames: 685,
    pause_after_frames: 20,
    duration_frames: 705,
    sub_shots: [
      {
        id: "a2_s5_01_midnight_queue",
        duration_frames: 175,
        video: "gta6/assets/footage/act2_broll_06_midnight_queue.mp4",
        stat_callout: {
          target: 5,
          decimals: 0,
          suffix: " YRS",
          label: "GAP BETWEEN GTA IV & GTA V"
        },
        title_punch: {
          white: "AFTER 2013",
          accent: "CALENDAR FROZE",
          subtitle: "WHY THE SEQUEL PIPELINE STOPPED FOR A DECADE",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a2_s5_02_online_heist",
        duration_frames: 175,
        video: "gta6/assets/footage/act2_real_07_gta_online_heist.mp4",
        stat_callout: {
          prefix: "$",
          target: 500,
          decimals: 0,
          suffix: "M/YR",
          label: "GTA ONLINE ANNUAL CASH ENGINE"
        },
        title_punch: {
          white: "GTA ONLINE",
          accent: "HIGH-MARGIN MACHINE",
          subtitle: "UNPRECEDENTED RECURRING DIGITAL REVENUE",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a2_s5_03_alligator_chaos",
        duration_frames: 175,
        video: "gta6/assets/footage/act2_real_09_alligator_store.mp4",
        stat_callout: {
          target: 13,
          decimals: 0,
          suffix: " YRS",
          label: "STRAIGHT YEARS OF $500M/YR PROFIT"
        },
        title_punch: {
          white: "THIRTEEN YEARS",
          accent: "ZERO PRESSURE",
          subtitle: "AN AUTOMATED CASH FLOW FORTRESS",
          position: "bottom-left",
          accent_color: "#F59E0B"
        }
      },
      {
        id: "a2_s5_04_vice_horizon",
        duration_frames: 180,
        video: "gta6/assets/footage/act2_real_13_vice_horizon_night.mp4",
        title_punch: {
          white: "NO RUSHED LAUNCHES",
          accent: "SELF-FUNDED",
          subtitle: "HOW ONLINE BANKROLLED NEXT-GEN R&D",
          position: "top-left",
          use_sunset_gradient: true
        }
      }
    ]
  },

  // SEGMENT 6: Bridge to Act 3 (The $3 Billion Box Office Shockwave) - Total 497 frames (~16.57s)
  {
    id: "act2_seg06_bridge_act3",
    act_id: 2,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act2_scene5_box_office_bridge.wav",
    audio_frames: 477,
    pause_after_frames: 20,
    duration_frames: 497,
    sub_shots: [
      {
        id: "a2_s6_01_speedboats",
        duration_frames: 166,
        video: "gta6/assets/footage/act2_real_10_speedboats.mp4",
        headline_card: {
          kicker: "FINANCIAL AUTONOMY",
          white_line: "Past Hits Bought More Than Cash",
          sunset_line: "They Built an Impregnable Fortress",
          byline: "ROCKSTAR INDEPENDENCE",
          hold_frames: 75
        }
      },
      {
        id: "a2_s6_02_sunset_bridge",
        duration_frames: 166,
        video: "gta6/assets/footage/act2_real_12_sunset_causeway.mp4",
        stat_callout: {
          prefix: "$",
          target: 3.0,
          decimals: 1,
          suffix: "B",
          label: "PRE-LAUNCH 4-MONTH WALL ST FORECAST"
        },
        title_punch: {
          white: "FIRST 4 MONTHS",
          accent: "$3 BILLION FORECAST",
          subtitle: "WALL STREET'S PRE-LAUNCH ESTIMATE",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a2_s6_03_act3_launch_bridge",
        duration_frames: 165,
        video: "gta6/assets/footage/act2_real_14_ps5pro_daylight.mp4",
        stat_callout: {
          target: 90,
          decimals: 0,
          suffix: " DAYS",
          label: "TO ECLIPSE ALL HOLLYWOOD BLOCKBUSTERS"
        },
        title_punch: {
          white: "NOVEMBER 19",
          accent: "THE COLLISION",
          subtitle: "NEXT: RECORD LAUNCH VS 30,000 LAYOFFS",
          position: "bottom-left",
          accent_color: "#EF4444"
        },
        badge: {
          label: "NEXT · ACT III LAUNCH & TURMOIL",
          position: "bottom-right",
          color: "#FF7A38"
        }
      }
    ]
  }
];

export const ACT2_TOTAL_FRAMES = ACT2_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
