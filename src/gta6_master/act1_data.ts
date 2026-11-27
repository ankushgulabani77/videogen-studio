import { TimelineSegment } from './types';

// ============================================================================
// ACT 1: THE $2 BILLION ENTERTAINMENT GAMBLE (GTA VI MASTER DOCUMENTARY)
// Bloomberg Originals × Vice City Sunset Editorial Motion System
// Literal 1:1 Voiceover-to-Visual Synchronization · Zero Consecutive Repeats
// Strict Zero-Face Under Voiceover · All-Intra CRF 18 · Positive Headroom
// ============================================================================

export const ACT1_TIMELINE: TimelineSegment[] = [
  // SEGMENT 1: The Holiday Bomb Scare (VO) - Total 695 frames (~23.17s)
  // Script: "If you saw GTA Six hit $3.79 billion in 24 hours, why did a $200B industry lose its nerve before launch?
  //          It wasn't just a release—it was a bomb scare. Competing publishers evacuated the entire holiday calendar,
  //          delaying hundred-million-dollar titles to avoid being vaporized inside gaming's greatest monopoly."
  {
    id: "act1_seg01_bomb_scare",
    act_id: 1,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act1_scene1_hook.wav",
    audio_frames: 675,
    pause_after_frames: 20,
    duration_frames: 695,
    sub_shots: [
      {
        // Beat 1: High-CTR Opening Hook + $3.79B Day-One Proof Counter
        id: "s1_01_pursuit",
        duration_frames: 185,
        video: "gta6/assets/footage/act1_real_01_chase_5star.mp4",
        title_punch: {
          white: "$3.79B IN 24 HOURS",
          accent: "$200B INDUSTRY SHAKEN",
          subtitle: "WHY RIVALS LOST THEIR NERVE BEFORE LAUNCH",
          use_sunset_gradient: true,
        },
        stat_callout: {
          prefix: "$",
          target: 3.79,
          decimals: 2,
          suffix: "B",
          label: "DAY-ONE GROSS · NOV 19, 2026",
        },
        badge: {
          label: "VICE CITY · LIVE PS5 GAMEPLAY",
          position: "bottom-right",
          color: "#FF9E64",
        },
      },
      {
        // Beat 2: Full-Screen Bloomberg Headline Card (m07_555s Style)
        id: "s1_02_miami_skyline",
        duration_frames: 170,
        video: "gta6/assets/footage/act1_real_02_miami_skyline.mp4",
        headline_card: {
          kicker: "DREAMS UNTOLD BRIEFING · NOV 2026",
          white_line: "Publishers Evacuate Q4 to",
          sunset_line: "Avoid the 'GTA 6' Blast Radius",
          byline: "Competing Studios Delay $100M+ Releases Around Rockstar",
          hold_frames: 75,
        },
        badge: {
          label: "METRO MIAMI DUSK · VICE CITY",
          position: "bottom-right",
          color: "#FFFFFF",
        },
      },
      {
        // Beat 3: Holiday Calendar Evacuated + $100M+ Counter
        id: "s1_03_everglades",
        duration_frames: 170,
        video: "gta6/assets/footage/act1_real_03_everglades.mp4",
        title_punch: {
          white: "HOLIDAY CALENDAR",
          accent: "EVACUATED",
          subtitle: "HUNDRED-MILLION-DOLLAR TITLES DELAYED",
          position: "bottom-left",
          use_sunset_gradient: true,
        },
        stat_callout: {
          prefix: "$",
          target: 100,
          decimals: 0,
          suffix: "M+",
          label: "RIVAL TITLES FORCED OFF-CALENDAR",
        },
        badge: {
          label: "FLORIDA EVERGLADES · LEONIDA SIMULATION",
          position: "bottom-right",
          color: "#FFFFFF",
        },
      },
      {
        // Beat 4: Clean Direct Crimson Kinetic Punch + Pro Hook Subscribe Pill
        id: "s1_04_ocean_shore",
        duration_frames: 170,
        video: "gta6/assets/footage/act1_real_04_ocean_drive_beach.mp4",
        title_punch: {
          white: "GAMING'S GREATEST",
          accent: "MONOPOLY",
          subtitle: "ZERO SURVIVORS INSIDE THE BLAST RADIUS",
          accent_color: "#EF4444",
        },
        subscribe_toast: true,
      },
    ],
  },

  // SEGMENT 2: Soundbite 1 - Jason Schreier on Attention Black Hole (400 frames / 13.33s)
  {
    id: "act1_seg02_schreier_blackhole",
    act_id: 1,
    is_soundbite: true,
    video: "gta6/assets/footage/sb1_schreier_blackhole.mp4",
    audio: "gta6/assets/audio/sb1_schreier_blackhole.wav",
    audio_frames: 375,
    pause_after_frames: 25,
    duration_frames: 400,
    speaker: {
      name: "Jason Schreier",
      role: "INVESTIGATIVE REPORTER · BLOOMBERG NEWS",
      topic: "THE ATTENTION BLACK HOLE · INDUSTRY SHOCKWAVE",
    },
  },

  // SEGMENT 3: The Two Billion Dollar Bank Vault (VO) - Total 607 frames (~20.23s)
  // Script: "Over thirteen years in development. Over four thousand seven hundred developers across eleven global studios.
  //          Rockstar Games isn't just making a game. They're constructing the most expensive entertainment artifact in human history.
  //          A two-billion-dollar bet that exceeds the construction cost of the Burj Khalifa tower."
  {
    id: "act1_seg03_bank_vault",
    act_id: 1,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act1_scene2_vault.wav",
    audio_frames: 587,
    pause_after_frames: 20,
    duration_frames: 607,
    sub_shots: [
      {
        // Beat 1: Transparent Direct Typography + Top-Left Stat Callout (zero blocking box!)
        id: "s3_01_bank_shootout",
        duration_frames: 160,
        video: "gta6/assets/footage/act1_real_05_bank_shootout.mp4",
        title_punch: {
          white: "13 YEARS IN THE MAKING",
          accent: "11 GLOBAL STUDIOS",
          subtitle: "4,700+ DEVELOPERS BUILDING ONE WORLD",
          use_sunset_gradient: true,
        },
        stat_callout: {
          target: 4700,
          decimals: 0,
          suffix: "+",
          label: "DEVELOPERS ACROSS 11 ROCKSTAR STUDIOS",
        },
        badge: {
          label: "BLAINE COUNTY VAULT · LIVE GAMEPLAY",
          position: "bottom-right",
          color: "#FF9E64",
        },
      },
      {
        // Beat 2: Full-Screen Bloomberg Press Headline Card (uncluttered, matches Image 4 style!)
        id: "s3_02_gta6_leak",
        duration_frames: 150,
        video: "gta6/assets/footage/act1_real_06_gta6_leak_diner.mp4",
        headline_card: {
          kicker: "DEVELOPMENT SCALE · GTA VI",
          white_line: "The Most Expensive Artifact",
          sunset_line: "Ever Built in Entertainment",
          byline: "Performance Capture, Neural Physics & 13 Years of Engineering",
        },
        badge: {
          label: "PERFORMANCE CAPTURE ARCHIVE",
          position: "bottom-right",
          color: "#FFFFFF",
        },
      },
      {
        // Beat 3: Clean Top-Left Kinetic Title over RDR2 Horse Mocap (center 100% clear!)
        id: "s3_03_rdr2_engine",
        duration_frames: 150,
        video: "gta6/assets/footage/act1_real_07_rdr2_ragdoll.mp4",
        title_punch: {
          white: "BESPOKE RAGE ENGINE",
          accent: "BIOMECHANICS",
          subtitle: "LIVE EQUINE MOCAP STAGE · ZERO SHORTCUTS",
          position: "top-left",
          use_sunset_gradient: true,
        },
        badge: {
          label: "ROCKSTAR MOCAP ARENA · PROPRIETARY TECH",
          position: "bottom-right",
          color: "#FFFFFF",
        },
      },
      {
        // Beat 4: Clean Direct Bottom-Left Punch + Top-Left $2.0B Counter (zero card blocking Burj Khalifa!)
        id: "s3_04_burj_comparison",
        duration_frames: 147,
        video: "gta6/assets/footage/broll_11_gta_budgets_fraction.mp4",
        title_punch: {
          white: "COSTLIER THAN THE",
          accent: "BURJ KHALIFA",
          subtitle: "$2.0 BILLION GAME VS. $1.5 BILLION SKYSCRAPER",
          accent_color: "#EF4444",
        },
        stat_callout: {
          prefix: "$",
          target: 2.0,
          decimals: 1,
          suffix: "B",
          label: "EXCEEDS BURJ KHALIFA ($1.5B CONSTRUCTION)",
        },
        badge: {
          label: "BURJ KHALIFA ($1.5B) SURPASSED",
          position: "bottom-right",
          color: "#EF4444",
        },
      },
    ],
  },

  // SEGMENT 4: The Industry Graveyard / Layoffs vs Expansion (VO) - Total 532 frames (~17.73s)
  // Script: "While the rest of the industry burned through twenty-five thousand layoffs across Microsoft, Sony, and Electronic Arts,
  //          Take-Two Interactive doubled down. Pouring hundreds of millions into proprietary physics,
  //          neural animation systems, and a living, breathing recreation of Miami."
  {
    id: "act1_seg04_tech_graveyard",
    act_id: 1,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act1_scene3_graveyard.wav",
    audio_frames: 512,
    pause_after_frames: 20,
    duration_frames: 532,
    sub_shots: [
      {
        // Beat 1: Clean Corner Stat Callout + Bottom-Left Punch over Sony HQ (zero blocking card!)
        id: "s4_01_sony_layoffs",
        duration_frames: 180,
        video: "gta6/assets/footage/act1_real_08_industry_layoffs.mp4",
        title_punch: {
          white: "INDUSTRY BURNED",
          accent: "25,000+ LAYOFFS",
          subtitle: "MICROSOFT · SONY · ELECTRONIC ARTS",
          accent_color: "#EF4444",
        },
        stat_callout: {
          target: 25000,
          decimals: 0,
          suffix: "+",
          label: "GAME WORKERS LAID OFF WORLDWIDE",
        },
        badge: {
          label: "GLOBAL STUDIO CONTRACTION",
          position: "bottom-right",
          color: "#EF4444",
        },
      },
      {
        // Beat 2: Full-Screen Centered Headline Card (exact Image 4 look the user loved!)
        id: "s4_02_industry_montage",
        duration_frames: 176,
        video: "gta6/assets/footage/broll_10_gaming_layoffs_montage.mp4",
        headline_card: {
          kicker: "INDUSTRY REALIGNMENT",
          white_line: "As Rivals Cut 25,000 Jobs,",
          sunset_line: "Take-Two Doubled Down",
          byline: "Hundreds of Millions Invested in Physics & Neural Animation",
        },
        badge: {
          label: "CAPITAL CONTRARIAN STRATEGY",
          position: "bottom-right",
          color: "#FF9E64",
        },
      },
      {
        // Beat 3: Top-Left Clean Typography over Studio Footage (zero blocking green highway box!)
        id: "s4_03_rockstar_growth",
        duration_frames: 176,
        video: "gta6/assets/footage/broll_09_taketwo_stock_surge.mp4",
        title_punch: {
          white: "PROPRIETARY TECH",
          accent: "MIAMI AT SCALE",
          subtitle: "NEURAL ANIMATION & LIVING WORLD PHYSICS",
          position: "top-left",
          use_sunset_gradient: true,
        },
        badge: {
          label: "TAKE-TWO INTERACTIVE · NASDAQ: TTWO",
          position: "bottom-right",
          color: "#FFFFFF",
        },
      },
    ],
  },

  // SEGMENT 5: Soundbite 2 - Strauss Zelnick on Quality over Deadlines (384 frames / 12.80s)
  {
    id: "act1_seg05_zelnick_quality",
    act_id: 1,
    is_soundbite: true,
    video: "gta6/assets/footage/sb2_zelnick_quality.mp4",
    audio: "gta6/assets/audio/sb2_zelnick_quality.wav",
    audio_frames: 364,
    pause_after_frames: 20,
    duration_frames: 384,
    speaker: {
      name: "Strauss Zelnick",
      role: "CHAIRMAN & CEO · TAKE-TWO INTERACTIVE",
      topic: "REFUSING SLAVISH DEVOTION TO DEADLINES",
    },
  },

  // SEGMENT 6: The Golden Bridge to Act 2 (VO) - Total 343 frames (~11.43s)
  // Script: "To understand how a Scottish studio that started with a top-down pixelated car-theft simulator
  //          reached a two-billion-dollar blank check, we have to look inside the cash engine that made it possible."
  {
    id: "act1_seg06_bridge_to_act2",
    act_id: 1,
    is_soundbite: false,
    audio: "gta6/assets/audio/vo_act1_scene4_bridge.wav",
    audio_frames: 323,
    pause_after_frames: 20,
    duration_frames: 343,
    sub_shots: [
      {
        // Beat 1: Clean Top-Left Kinetic Title ("Dundee, Scotland 1997")
        id: "s6_01_gta1_pixel",
        duration_frames: 170,
        video: "gta6/assets/footage/act1_real_10_vice_street_bridge.mp4",
        title_punch: {
          white: "DUNDEE, SCOTLAND 1997",
          accent: "DMA DESIGN GENESIS",
          subtitle: "FROM TOP-DOWN PIXEL SIMULATOR TO VICE CITY",
          position: "top-left",
          use_sunset_gradient: true,
        },
        badge: {
          label: "ORIGIN OF A FRANCHISE EMPIRE",
          position: "bottom-right",
          color: "#FFFFFF",
        },
      },
      {
        // Beat 2: Full-Screen Centered Headline Bridge into Act 2 (clean Image 4 look!)
        id: "s6_02_engine_verdict",
        duration_frames: 173,
        video: "gta6/assets/footage/act1_real_09_freeway_sunset.mp4",
        headline_card: {
          kicker: "NEXT CHAPTER · ACT 2",
          white_line: "Inside the Cash Engine That",
          sunset_line: "Bought a $2 Billion Blank Check",
          byline: "Coming Up: Rockstar's 235M-Copy Fortress of Autonomy",
        },
        badge: {
          label: "ENTERING ACT 2 · THE CASH ENGINE",
          position: "bottom-right",
          color: "#FF9E64",
        },
      },
    ],
  },
];

export const ACT1_TOTAL_FRAMES = ACT1_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);
