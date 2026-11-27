import { SoundbiteConfig } from './types';

// ==========================================
// FPS & RESOLUTION STANDARDS
// ==========================================
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

// ==========================================
// ASSET PATHS (Resolved via staticFile)
// ==========================================
export const ASSETS = {
  footage: {
    // Verified 100% sentence-complete soundbites
    sb_00_resignation_breaking: 'jensen_hit/assets/footage/sb_00_resignation_breaking.mp4',
    sb_01a_oust: 'jensen_hit/assets/footage/sb_01a_oust.mp4',
    sb_01b_spy: 'jensen_hit/assets/footage/sb_01b_spy.mp4',
    sb_02_trump: 'jensen_hit/assets/footage/sb_02_trump.mp4',
    sb_02_paris_agents: 'jensen_hit/assets/footage/sb_02_paris_agents.mp4',
    sb_03_dishwasher: 'jensen_hit/assets/footage/sb_03_dishwasher.mp4',
    sb_04_china: 'jensen_hit/assets/footage/sb_04_china.mp4',
    sb_05_prosperity: 'jensen_hit/assets/footage/sb_05_prosperity.mp4',
    sb_06_directreports: 'jensen_hit/assets/footage/sb_06_directreports.mp4',
    sb_07a_fired: 'jensen_hit/assets/footage/sb_07a_fired.mp4',
    sb_08_caltech: 'jensen_hit/assets/footage/sb_08_caltech.mp4',
    sb_midnight_work: 'jensen_hit/assets/footage/sb_midnight_work.mp4',
    sb_ambition_36hours: 'jensen_hit/assets/footage/sb_ambition_36hours.mp4',

    // High-retention authentic B-roll (Rapid 3s-5s cuts, 100% face-free under VO)
    broll_voyager_dusk: 'jensen_hit/assets/footage/broll_voyager_dusk.mp4',
    broll_press_flashbulbs: 'jensen_hit/assets/footage/broll_press_flashbulbs.mp4',
    broll_bloomberg_crash: 'jensen_hit/assets/footage/broll_bloomberg_crash.mp4',
    broll_cleanroom_silicon: 'jensen_hit/assets/footage/broll_cleanroom_silicon.mp4',
    broll_blackwell_rack: 'jensen_hit/assets/footage/broll_blackwell_rack.mp4',
    broll_dennys_founding: 'jensen_hit/assets/footage/broll_dennys_founding.mp4',
    broll_airforceone_tarmac: 'jensen_hit/assets/footage/broll_airforceone_tarmac.mp4',
    broll_paris_arrival: 'jensen_hit/assets/footage/broll_paris_arrival.mp4',
    broll_whitehouse_accord: 'jensen_hit/assets/footage/broll_whitehouse_accord.mp4',
    broll_robotics_walk: 'jensen_hit/assets/footage/broll_robotics_walk.mp4',
    broll_crowd_applause: 'jensen_hit/assets/footage/broll_crowd_applause.mp4',
    broll_nvidia_hq: 'jensen_hit/assets/footage/broll_voyager_dusk.mp4',
    broll_cleanroom: 'jensen_hit/assets/footage/broll_cleanroom_silicon.mp4',
    broll_airforceone: 'jensen_hit/assets/footage/broll_airforceone_tarmac.mp4',
    broll_crowd: 'jensen_hit/assets/footage/broll_crowd_applause.mp4',
  },
  audio: {
    ambient_score: 'jensen_hit/assets/audio/ambient_score.wav',
    vo_00_trailer_hook: 'jensen_hit/assets/audio/vo_00_trailer_hook.wav',
    vo_01_monopoly_scale: 'jensen_hit/assets/audio/vo_01_monopoly_scale.wav',
    vo_02_intel_boeing_warning: 'jensen_hit/assets/audio/vo_02_intel_boeing_warning.wav',
    vo_03_reform_school: 'jensen_hit/assets/audio/vo_03_reform_school.wav',
    vo_04_cuda_bet: 'jensen_hit/assets/audio/vo_04_cuda_bet.wav',
    vo_05_stock_crash_alexnet: 'jensen_hit/assets/audio/vo_05_stock_crash_alexnet.wav',
    vo_06_china_math: 'jensen_hit/assets/audio/vo_06_china_math.wav',
    vo_07_rd_flywheel: 'jensen_hit/assets/audio/vo_07_rd_flywheel.wav',
    vo_08_smuggling_myth: 'jensen_hit/assets/audio/vo_08_smuggling_myth.wav',
    vo_09_fifty_reports: 'jensen_hit/assets/audio/vo_09_fifty_reports.wav',
    vo_10_steve_jobs_warning: 'jensen_hit/assets/audio/vo_10_steve_jobs_warning.wav',
    vo_11_blackwell_engineering: 'jensen_hit/assets/audio/vo_11_blackwell_engineering.wav',
    vo_12_final_verdict: 'jensen_hit/assets/audio/vo_12_final_verdict.wav',
  }
};

// ==========================================
// SOUNDBITE METADATA & EXACT POSITIVE HEADROOM FRAMES
// ==========================================
export const SOUNDBITES: Record<string, SoundbiteConfig> = {
  sb_01a: {
    id: 'sb_01a_oust',
    file: ASSETS.footage.sb_01a_oust,
    speaker: 'Bloomberg News Anchor',
    title: 'BREAKING: NVIDIA SUCCESSION CRISIS',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG BROADCAST',
    durationInFrames: 392, // 13.07s (verified 392 packets, 100% sentence complete)
  },
  sb_01b: {
    id: 'sb_01b_spy',
    file: ASSETS.footage.sb_01b_spy,
    speaker: 'Bloomberg Reporter',
    title: 'THE CHINESE ESPIONAGE & AFFAIR ALLEGATION',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG INVESTIGATION',
    durationInFrames: 195, // 6.50s (verified 195 packets, 100% sentence complete)
  },
  sb_02: {
    id: 'sb_02_trump',
    file: ASSETS.footage.sb_02_trump,
    speaker: 'Donald Trump',
    title: 'PRESIDENTIAL PRESS GAGGLE (AIR FORCE ONE TARMAC)',
    badge: 'AUTHENTIC RECORDING · WHITE HOUSE PRESS POOL',
    durationInFrames: 180, // 6.00s (verified 180 packets, clean finish on "shape.")
  },
  sb_02_paris_agents: {
    id: 'sb_02_paris_agents',
    file: ASSETS.footage.sb_02_paris_agents,
    speaker: 'Jensen Huang',
    title: 'PARIS KEYNOTE: AI AGENTS EMERGENCE',
    badge: 'AUTHENTIC RECORDING · PARIS KEYNOTE',
    durationInFrames: 271, // 9.03s (verified 271 packets, 100% sentence complete)
  },
  sb_03: {
    id: 'sb_03_dishwasher',
    file: ASSETS.footage.sb_03_dishwasher,
    speaker: 'Jensen Huang',
    title: 'STANFORD GRADUATE SCHOOL OF BUSINESS',
    badge: 'AUTHENTIC RECORDING · STANFORD GSB KEYNOTE',
    durationInFrames: 523, // 17.45s (verified 523 packets)
  },
  sb_04: {
    id: 'sb_04_china',
    file: ASSETS.footage.sb_04_china,
    speaker: 'Jensen Huang',
    title: 'PARIS AI SUMMIT: CHINA COMPETITION',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG ORIGINALS',
    durationInFrames: 208, // 6.93s (verified 208 packets, 100% sentence complete)
  },
  sb_05: {
    id: 'sb_05_prosperity',
    file: ASSETS.footage.sb_05_prosperity,
    speaker: 'Jensen Huang',
    title: 'PARIS AI SUMMIT: RESPECTING PROSPERITY',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG ORIGINALS',
    durationInFrames: 377, // 12.57s (verified 377 packets, 100% sentence complete)
  },
  sb_06: {
    id: 'sb_06_directreports',
    file: ASSETS.footage.sb_06_directreports,
    speaker: 'Jensen Huang',
    title: 'THE 50 DIRECT REPORTS DOCTRINE',
    badge: 'AUTHENTIC RECORDING · STANFORD GSB KEYNOTE',
    durationInFrames: 553, // 18.45s (verified 553 packets)
  },
  sb_07a: {
    id: 'sb_07a_fired',
    file: ASSETS.footage.sb_07a_fired,
    speaker: 'Jensen Huang',
    title: 'ON THE THREAT OF BEING FIRED',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG ORIGINALS',
    durationInFrames: 253, // 8.43s (verified 253 packets, 100% sentence complete)
  },
  sb_08: {
    id: 'sb_08_caltech',
    file: ASSETS.footage.sb_08_caltech,
    speaker: 'Jensen Huang',
    title: 'CALTECH 2024 COMMENCEMENT ADDRESS',
    badge: 'AUTHENTIC RECORDING · CALTECH COMMENCEMENT',
    durationInFrames: 764, // 25.49s (verified 764 packets)
  },
  sb_midnight_work: {
    id: 'sb_midnight_work',
    file: ASSETS.footage.sb_midnight_work,
    speaker: 'Jensen Huang',
    title: 'PARIS ARRIVAL: MIDNIGHT WORK ETHIC',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG PARIS',
    durationInFrames: 125, // 4.17s (verified 125 packets)
  },
  sb_ambition_36hours: {
    id: 'sb_ambition_36hours',
    file: ASSETS.footage.sb_ambition_36hours,
    speaker: 'Jensen Huang',
    title: 'BLOOMBERG INTERVIEW: AMBITION & INNOVATION',
    badge: 'AUTHENTIC RECORDING · BLOOMBERG ORIGINALS',
    durationInFrames: 432, // 14.40s (verified 432 packets)
  },
};
