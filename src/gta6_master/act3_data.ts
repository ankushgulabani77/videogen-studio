import { TimelineSegment } from './types';

// ============================================================================
// GRAND THEFT AUTO VI: THE $2 BILLION GAMBLE
// ACT 3: HISTORIC LAUNCH & INDUSTRY TURMOIL (NOV 19 LAUNCH vs 30,000 LAYOFFS)
// Bloomberg Originals × Vice City Motion Graphics · Zero Blocking Cards
// ============================================================================

export const ACT3_TIMELINE: TimelineSegment[] = [
  // SEGMENT 1: Impossible Expectations & Historic Nov 19 Launch (VO) - 952 frames
  {
    id: "act3_seg01_expectations",
    act_id: 3,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act3_scene1_expectations.wav",
    audio_frames: 932,
    pause_after_frames: 20,
    duration_frames: 952,
    sub_shots: [
      {
        id: "a3_s1_01_vice_street_gun",
        duration_frames: 159,
        video: "gta6/assets/footage/act3_real_01_vice_street_gun.mp4",
        stat_callout: {
          target: 500,
          decimals: 0,
          suffix: "M",
          label: "LIFETIME FRANCHISE UNITS SOLD"
        },
        title_punch: {
          white: "235M GTA V ALONE",
          accent: "500M FRANCHISE",
          subtitle: "THE UNCHALLENGED KING OF DIGITAL MEDIA",
          position: "bottom-left",
          use_sunset_gradient: true
        },
        badge: {
          label: "ACT III · LAUNCH & TURMOIL",
          position: "bottom-right",
          color: "#FF7A38"
        }
      },
      {
        id: "a3_s1_02_vice_boulevard_drive",
        duration_frames: 159,
        video: "gta6/assets/footage/act3_real_02_vice_boulevard_drive.mp4",
        title_punch: {
          white: "$3B IN 4 MONTHS?",
          accent: "SHATTERED DAY ONE",
          subtitle: "NOVEMBER 19 OBSCURED EVERY ESTIMATE",
          position: "top-left",
          accent_color: "#F59E0B"
        }
      },
      {
        id: "a3_s1_03_hotel_supercars",
        duration_frames: 159,
        video: "gta6/assets/footage/act3_real_03_hotel_supercars.mp4",
        stat_callout: {
          target: 32.5,
          decimals: 1,
          suffix: "M",
          label: "VERIFIED GLOBAL PRE-ORDERS"
        },
        title_punch: {
          white: "NOVEMBER 19, 2026",
          accent: "32.5M PRE-ORDERS",
          subtitle: "HISTORIC DEMAND ACROSS CONSOLES",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a3_s1_04_beach_heli_chase",
        duration_frames: 159,
        video: "gta6/assets/footage/act3_real_04_beach_heli_chase.mp4",
        stat_callout: {
          prefix: "$",
          target: 3.79,
          decimals: 2,
          suffix: "B",
          label: "GROSS REVENUE IN 24 HOURS"
        },
        title_punch: {
          white: "$3.79 BILLION",
          accent: "IN 24 HOURS",
          subtitle: "FASTEST OPENING IN ENTERTAINMENT HISTORY",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a3_s1_05_street_rpg_chaos",
        duration_frames: 158,
        video: "gta6/assets/footage/act3_real_05_street_rpg_chaos.mp4",
        stat_callout: {
          target: 99,
          decimals: 0,
          suffix: "/100",
          label: "METACRITIC LAUNCH RATING"
        },
        title_punch: {
          white: "METACRITIC",
          accent: "99 OUT OF 100",
          subtitle: "NEAR-UNIVERSAL CRITICAL CONSENSUS",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a3_s1_06_night_skyline_cruise",
        duration_frames: 158,
        video: "gta6/assets/footage/act3_real_06_night_skyline_cruise.mp4",
        headline_card: {
          kicker: "WALL STREET PROXY",
          white_line: "Take-Two Whispered Three Letters",
          sunset_line: "And Global Markets Moved",
          byline: "NASDAQ: TTWO",
          hold_frames: 75
        }
      }
    ]
  },

  // SEGMENT 2: Soundbite 1 (Act 3) - Nathan Naidu on Take-Two Proxy (322 frames / 10.73s)
  {
    id: "act3_seg02_sb1_ttwo_proxy",
    act_id: 3,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act3_01_ttwo_proxy.mp4",
    audio: "gta6/assets/audio/sb_act3_01_ttwo_proxy.wav",
    audio_frames: 322,
    duration_frames: 322,
    speaker: {
      name: "Nathan Naidu",
      role: "ANALYST · BLOOMBERG INTELLIGENCE",
      topic: "GTA VI AS AN INDUSTRY PROXY"
    }
  },

  // SEGMENT 3: The Gaming Industry Bloodbath & $69B Consolidation (VO) - 929 frames
  {
    id: "act3_seg03_turmoil",
    act_id: 3,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act3_scene2_turmoil.wav",
    audio_frames: 909,
    pause_after_frames: 20,
    duration_frames: 929,
    sub_shots: [
      {
        id: "a3_s3_01_pillar_shootout",
        duration_frames: 155,
        video: "gta6/assets/footage/act3_real_07_pillar_shootout.mp4",
        title_punch: {
          white: "OUTSIDE THE FORTRESS",
          accent: "INDUSTRY BLEEDING",
          subtitle: "ROCKSTAR ROSE WHILE RIVALS COLLAPSED",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a3_s3_02_wallstreet_stocks",
        duration_frames: 155,
        video: "gta6/assets/footage/act3_real_08_wallstreet_stocks.mp4",
        title_punch: {
          white: "ZERO-RATE MONEY",
          accent: "DRIED UP",
          subtitle: "THE PANDEMIC HIRING SPREE CRASHED",
          position: "top-left",
          accent_color: "#F59E0B"
        }
      },
      {
        id: "a3_s3_03_msft_activision",
        duration_frames: 155,
        video: "gta6/assets/footage/act3_real_09_msft_activision.mp4",
        stat_callout: {
          prefix: "$",
          target: 69,
          decimals: 0,
          suffix: "B",
          label: "MICROSOFT · ACTIVISION BLIZZARD BUYOUT"
        },
        title_punch: {
          white: "DEFENSIVE M&A",
          accent: "$69B BUYOUT",
          subtitle: "TECH GIANTS CONSOLIDATED LEGACY IP",
          position: "bottom-left",
          accent_color: "#EF4444"
        },
        spotlight: {
          name: "MICROSOFT CORP.",
          role: "NASDAQ: MSFT",
          valuation: "$69B ACTIVISION BLIZZARD DEAL",
          logo: "gta6/assets/logos/microsoft_official.svg"
        }
      },
      {
        id: "a3_s3_04_mocap_stunt_rig",
        duration_frames: 155,
        video: "gta6/assets/footage/act3_real_10_mocap_stunt_rig.mp4",
        title_punch: {
          white: "HUNDREDS OF MILLIONS",
          accent: "NEVER RECOUPED",
          subtitle: "MEGA-BUDGET FLOPS BANKRUPTED TEAMS",
          position: "top-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a3_s3_05_mocap_wall_climb",
        duration_frames: 155,
        video: "gta6/assets/footage/act3_real_11_mocap_wall_climb.mp4",
        title_punch: {
          white: "DEV BUDGETS",
          accent: "OUT OF CONTROL",
          subtitle: "THE AAA ARMS RACE GREW UNSUSTAINABLE",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      },
      {
        id: "a3_s3_06_msft_rain_layoffs",
        duration_frames: 154,
        video: "gta6/assets/footage/act3_real_12_msft_rain_layoffs.mp4",
        stat_callout: {
          target: 30000,
          decimals: 0,
          suffix: "+",
          label: "GAMING WORKERS LAID OFF GLOBALLY"
        },
        title_punch: {
          white: "BRUTAL FALLOUT",
          accent: "30,000+ LAID OFF",
          subtitle: "STUDIO CLOSURES & CANCELED BLOCKBUSTERS",
          position: "bottom-left",
          accent_color: "#EF4444"
        }
      }
    ]
  },

  // SEGMENT 4: Soundbite 2 (Act 3) - Cecilia D'Anastasio on Layoffs & Closures (369 frames / 12.30s)
  {
    id: "act3_seg04_sb2_cecilia_layoffs",
    act_id: 3,
    is_soundbite: true,
    video: "gta6/assets/footage/sb_act3_02_cecilia_layoffs.mp4",
    audio: "gta6/assets/audio/sb_act3_02_cecilia_layoffs.wav",
    audio_frames: 369,
    duration_frames: 369,
    speaker: {
      name: "Cecilia D'Anastasio",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "STUDIO CLOSURES & MASS LAYOFFS"
    }
  },

  // SEGMENT 5: The Lethal Penalty & Bridge to Act 4 (VO) - 566 frames
  {
    id: "act3_seg05_penalty",
    act_id: 3,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act3_scene3_penalty.wav",
    audio_frames: 546,
    pause_after_frames: 20,
    duration_frames: 566,
    sub_shots: [
      {
        id: "a3_s5_01_dune_escape",
        duration_frames: 189,
        video: "gta6/assets/footage/act3_real_13_dune_escape.mp4",
        title_punch: {
          white: "PLAYERS ARE HERE",
          accent: "AUDIENCE REMAINS",
          subtitle: "GLOBAL GAMER DEMAND NEVER VANISHED",
          position: "bottom-left",
          use_sunset_gradient: true
        }
      },
      {
        id: "a3_s5_02_coastal_surf_chase",
        duration_frames: 189,
        video: "gta6/assets/footage/act3_real_14_coastal_surf_chase.mp4",
        headline_card: {
          kicker: "THE BRUTAL TRUTH",
          white_line: "The Penalty for Mediocrity",
          sunset_line: "Is Now Total Extinction",
          byline: "ZERO ROOM FOR AVERAGE LAUNCHES",
          hold_frames: 78
        }
      },
      {
        id: "a3_s5_03_vice_night_pursuit",
        duration_frames: 188,
        video: "gta6/assets/footage/act3_real_15_vice_night_pursuit.mp4",
        title_punch: {
          white: "OXYGEN GONE",
          accent: "RIVALS EVACUATE",
          subtitle: "NEXT: HOW PUBLISHERS FLED LATE 2026",
          position: "top-left",
          accent_color: "#EF4444"
        },
        badge: {
          label: "NEXT · ACT IV THE EVACUATION",
          position: "bottom-right",
          color: "#FF7A38"
        }
      }
    ]
  }
];

export const ACT3_TOTAL_FRAMES = ACT3_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
