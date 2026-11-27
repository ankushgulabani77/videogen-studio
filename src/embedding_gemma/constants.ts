// Design tokens, color palette, and timing constants for EmbeddingGemma 2 Documentary

export const COLOR_NAVY = '#060C1A';
export const COLOR_SURFACE = '#0B1528';
export const COLOR_CARD = 'rgba(11, 21, 40, 0.88)';
export const COLOR_BORDER = 'rgba(56, 189, 248, 0.25)';
export const COLOR_CYAN = '#38BDF8';
export const COLOR_CORAL = '#FF6B4A';
export const COLOR_EMERALD = '#10B981';
export const COLOR_AMBER = '#FACC15';
export const COLOR_WHITE = '#F8FAFC';
export const COLOR_MUTED = '#94A3B8';

// Scene Duration Constants (calculated precisely at 30 fps to match V2 audio manifest)
export const SCENE_DURATIONS = {
  // Scene 0: Ivan Llanos unmuted cold open demo (0:00 - 0:24.8)
  scene0_cold_open: 745, // 24.83s (clip1_hook_unmuted_moment_finder)

  // Scene 1: Title Slam & Hook Narration (0:24.8 - 0:53.2)
  scene1_title_hook: 852, // 90f title + 762f vo_01 (28.40s)

  // Scene 2: Sebastian Russo unmuted intro (0:53.2 - 1:01.9)
  scene2_act1_intro: 261, // 8.70s (clip2_engineer_intro_unmuted)

  // Scene 3: Act 1 Part 1 — Modular Architecture (1:01.9 - 1:30.7)
  scene3_act1_silos: 863, // 28.78s vo_02

  // Scene 4: Act 1 Part 2 — The 3D Vector Space & Cat (1:30.7 - 2:05.2)
  scene4_act1_cat: 1037, // 34.56s vo_03

  // Scene 5: Act 2 Unmuted Architecture — Sahil Dua (2:05.2 - 2:23.4)
  scene5_act2_arch: 546, // 18.20s (clip5_sahil_modular_matryoshka)

  // Scene 6: Act 2 Part 1 — Matryoshka Math (2:23.4 - 2:54.0)
  scene6_act2_matryoshka: 917, // 30.58s vo_04

  // Scene 7: Act 2 Part 2 — Running in 191 MB RAM (2:54.0 - 3:21.1)
  scene7_act2_phone_ram: 814, // 27.14s vo_05

  // Scene 8: Act 3 Part 1 — Video Moment Finder (3:21.1 - 3:49.2)
  scene8_act3_gallery_video: 841, // 28.03s vo_06

  // Scene 9: Act 3 Part 2 — Foresight Ambient Agent (3:49.2 - 4:14.2)
  scene9_act3_foresight: 751, // 25.03s vo_07

  // Scene 10: Act 4 Unmuted Release (4:14.2 - 4:20.4)
  scene10_act4_release: 186, // 6.20s (clip8_huggingface_open_weights)

  // Scene 11: Act 4 Part 2 — Verdict & Outro (4:20.4 - 4:47.9)
  scene11_act4_verdict: 825, // 27.50s vo_08
};

export const TOTAL_DOCUMENTARY_FRAMES = Object.values(SCENE_DURATIONS).reduce(
  (acc, curr) => acc + curr,
  0
);
