/**
 * Dreams Untold: Nvidia vs AMD AI Agents Documentary Constants
 * Composition ID: NvidiaVsAmdAgentsDocumentary
 */

export const FPS = 30;

// Color Design Tokens (White & Peach Liquid Glass / Technical Slate)
export const CORAL = '#FF6B4A';
export const PEACH = '#FF8A65';
export const AMBER = '#FACC15';
export const AMD_RED = '#ED1C24';
export const NVIDIA_GREEN = '#76B900';
export const OBSIDIAN = '#070B14';
export const NAVY = '#0B132B';
export const CYAN = '#38BDF8';
export const EMERALD = '#10B981';
export const WHITE = '#FFFFFF';
export const MUTED_TEXT = '#94A3B8';
export const GLASS_BG = 'rgba(15, 23, 42, 0.82)';
export const GLASS_BORDER = 'rgba(255, 255, 255, 0.15)';
export const PEACH_BORDER = 'rgba(255, 107, 74, 0.40)';

// Audio Mixing Calibrations (User Provided Soundtrack - Low-Volume Professional Bed)
export const VO_VOLUME = 1.0;
export const MUSIC_UNDER_VO = 0.16; // Low volume subtle bed under narration (never overpowering)
export const MUSIC_UNMUTED_DUCK = 0.05; // Whisper-quiet ducking during primary-source soundbites
export const MUSIC_BLACKOUT_TENSION = 0.08; // Subtle tension floor during dramatic cuts
export const MUSIC_OUTRO_SWELL = 0.22; // Controlled level into final outro fade
export const UNMUTED_SPEECH_VOLUME = 1.0;
export const SFX_VOLUME = 0.30;

// Scene Frame Durations (Exact ffprobe measured values)
export const TIMINGS = {
  // Act 1: Frame 0 Unmuted CNBC (220f / 7.33s complete sentence) + Blackout Silence (24f) + vo_act1 (1207f) = 1451f
  ACT1_UNMUTED_HOOK: 220,
  ACT1_BLACKOUT_SILENCE: 24,
  ACT1_VO: 1207,
  ACT1_TOTAL: 1451,

  // Act 2: vo_act2 = 1385f
  ACT2_TOTAL: 1385,

  // Act 3: vo_act3_partA (757f) + smoking gun breakout (510f / 17.0s complete thought) + vo_act3_partB (1052f) = 2319f
  ACT3_PART_A: 757,
  ACT3_SMOKING_GUN: 510,
  ACT3_PART_B: 1052,
  ACT3_TOTAL: 2319,

  // Act 4: vo_act4 = 1270f
  ACT4_TOTAL: 1270,

  // Act 5: vo_act5 (1051f) + Outro & Channel Emblem (120f) = 1171f
  ACT5_VO: 1051,
  ACT5_OUTRO: 120,
  ACT5_TOTAL: 1171,

  // Total Composition Duration: 7,596 frames (4m 13.2s)
  COMPOSITION_TOTAL: 7596,
};

// ============================================================================
// VERIFIED TICKING IMAGE CATALOGS (100% Unique · Broadcast/Keynote Proof)
// ============================================================================

export interface TickingCatalogItem {
  src: string;
  title: string;
  subtitle?: string;
}

/** Act 2: Cognitive Disruption (Mouths vs Hands) Ticking Sequence */
export const ACT2_TICKING_IMAGES: TickingCatalogItem[] = [
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_01_sam_altman_dots.jpg',
    title: 'OPENAI DEVDAY // DOTS AGENT LAUNCH',
    subtitle: 'Sam Altman introducing agentic automation companions',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_02_meta_muse_mobile.jpg',
    title: 'SMARTPHONE CLIENT // META MUSE LIVE UI',
    subtitle: 'Autonomous agents taking actions across consumer devices',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_03_cleanroom_tester.jpg',
    title: 'SILICON ARCHITECTURE // AMD MULTI-CHIPLET EPYC',
    subtitle: '12 compute chiplets surrounding high-bandwidth central I/O die',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_04_chip_packaging_macro.jpg',
    title: 'SEMICONDUCTOR PACKAGING // DUAL EPYC SERVER SLED',
    subtitle: 'Copper traces delivering power to out-of-order execution cores',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_05_motherboard_circuitry.jpg',
    title: 'HARDWARE TELEMETRY // SERVER MOTHERBOARD PCB',
    subtitle: 'PCIe Gen5 high-density interconnects for host virtual machines',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_06_bloomberg_app_launch.jpg',
    title: 'BLOOMBERG TV // META PAID AI INFRASTRUCTURE',
    subtitle: 'Commercial hyperscale rollout requiring CPU virtualization',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_07_jensen_supercomputer_rack.jpg',
    title: 'NVIDIA BLACKWELL // 3,000W GPU RACK CLUSTER',
    subtitle: 'Optimized for dense matrix math GEMM, not branching logic',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act2_08_server_cleanroom_inspection.jpg',
    title: 'LAB TESTING // DATACENTER CPU QUALIFICATION',
    subtitle: 'Hardware stress testing for non-stop autonomous agent sessions',
  },
];

/** Act 3: Lisa Su's Ambush (Tom's Hardware Dossier) Ticking Sequence */
export const ACT3_TICKING_IMAGES: TickingCatalogItem[] = [
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_01_zuck_foundation_lab.jpg',
    title: 'META INFRASTRUCTURE // AGENT CLOUD DATACENTERS',
    subtitle: 'Hyperscale server clusters running billions of agent interactions',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_02_toms_hardware_chyron.jpg',
    title: 'NATIONAL BROADCAST // TOMS HARDWARE EXCLUSIVE',
    subtitle: 'CNBC disclosure confirming Meta Muse runs on AMD EPYC Turin hosts',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_03_forrest_norrod_interview.jpg',
    title: 'FORREST NORROD // AMD DATACENTER EVP INTERVIEW',
    subtitle: 'Revealing the multi-year cloud architecture strategy with CNBC',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_04_lisa_su_2017_epyc.jpg',
    title: 'AUSTIN TX 2017 // ORIGINAL EPYC ROADMAP LAUNCH',
    subtitle: 'Lisa Su betting AMD survival on high-density datacenter CPUs',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_05_lisa_holding_die_close.jpg',
    title: 'KEYNOTE ARCHIVE // NEXT-GEN EPYC TURIN DIE',
    subtitle: 'Dr. Lisa Su revealing physical silicon processor to press cameras',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_06_open_compute_tray.jpg',
    title: 'COPPER MANIFOLDS // DUAL SOCKET SERVER SLED',
    subtitle: 'Open Compute Project hardware engineered for virtual machine density',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_07_helios_cabinet_lights.jpg',
    title: 'AMD HELIOS // LIQUID-COOLED RACK ARRAY',
    subtitle: 'High-density compute infrastructure for global agent orchestration',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act3_08_bloomberg_stock_reaction.jpg',
    title: 'BLOOMBERG MARKETS // HYPERSCALE CAPEX SHIFT',
    subtitle: 'Financial markets registering the transition to agent host compute',
  },
];

/** Act 4: Santa Clara Panic (Olympus Specs Card) Ticking Sequence */
export const ACT4_TICKING_IMAGES: TickingCatalogItem[] = [
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_01_jensen_computex_arena.jpg',
    title: 'COMPUTEX TAIPEI // ARENA KEYNOTE ADDRESS',
    subtitle: 'Jensen Huang walking out before thousands in Taipei',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_02_jensen_vera_reveal.jpg',
    title: 'KEYNOTE STAGE // NVIDIA VERA REVEAL',
    subtitle: 'Jensen Huang reversing thirty years of anti-CPU rhetoric',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_03_vera_specs_slide_wide.jpg',
    title: 'FORENSIC EVIDENCE // VERA: CPU FOR AGENTS',
    subtitle: 'The exact Computex slide admitting CPUs are required for agents',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_04_vera_olympus_core_zoom.jpg',
    title: 'HARDWARE SPECS // 88-CORE OLYMPUS ARCHITECTURE',
    subtitle: '88-Core/176-Thread spatial multithreading with 1.2 TB/s LPDDR5X ECC',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_05_gtc_partner_ecosystem.jpg',
    title: 'NVIDIA GTC // CLOUD ALLIANCE PARTNERS',
    subtitle: 'Meta, Oracle Cloud, CoreWeave, and Crusoe listed on stage',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_06_supercomputer_datacenter_wide.jpg',
    title: 'AI FACTORY // HYPERSCALE GPU CLUSTER',
    subtitle: 'The massive infrastructure powering foundation model training',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act4_07_vera_silicon_close.jpg',
    title: 'SILICON ARCHITECTURE // DIE LEVEL INTERCONNECT',
    subtitle: 'NVLink-C2C 1.8 TB/s chip-to-chip bus uniting CPU and GPU',
  },
];

/** Act 5: Silicon Dynasty & Verdict (Dynastic Split Screen) Ticking Sequence */
export const ACT5_TICKING_IMAGES: TickingCatalogItem[] = [
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_01_helios_tray_schematic.jpg',
    title: 'CAD BLUEPRINT // VENICE DUAL SOCKET SLED',
    subtitle: 'Next-generation AMD server architecture for 2026-2027',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_02_lisa_ces_datacenter.jpg',
    title: 'CES 2026 KEYNOTE // FUTURE OF COMPUTING',
    subtitle: 'Dr. Lisa Su detailing the computing foundation of autonomous agents',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_03_lisa_helios_reveal_stage.jpg',
    title: 'STAGE REVEAL // HELIOS RACK HARDWARE',
    subtitle: 'Lisa Su presenting the complete liquid-cooled AI datacenter rack',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_04_lisa_su_walkout_blue.jpg',
    title: 'LEADERSHIP PROFILE // DR. LISA SU',
    subtitle: 'MIT PhD engineer who resurrected AMD to a 4,000% gain',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_05_jensen_huang_walkout_black.jpg',
    title: 'LEADERSHIP PROFILE // JENSEN HUANG',
    subtitle: 'Visionary founder who built Nvidia into a $3.5T global titan',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_06_server_tray_copper_manifolds.jpg',
    title: 'LIQUID COOLING // DIRECT-TO-CHIP COLD PLATES',
    subtitle: 'The physical engineering keeping hyperscale AI racks operational',
  },
  {
    src: 'nvidia_vs_amd_agents/assets/images/ticking/act5_07_nyc_billboard_muse_wide.jpg',
    title: 'PUBLIC CONSUMPTION // BILLBOARD PROMOTION',
    subtitle: 'Muse does reservations while you do you · Meta',
  },
];

