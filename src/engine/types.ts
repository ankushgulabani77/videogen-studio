export interface Scene {
  id: string;
  narrativeText: string;
  visualCue?: string;
  assetType?: 'image' | 'video' | 'none';
  assetSource?: 'manual' | 'pexels' | 'generated' | '3d';
  manualAssetFilename?: string;
  evidenceShotId?: string;
  assetQuery?: string;
  // ─── 2D Layout Engine Controls ───────────────────────────
  layoutType?: 'FullScreenPan' | 'SplitScreen' | 'PictureInPicture' | 'TextOnly';
  mediaType?: 'image' | 'video' | 'none';
  mediaUrl?: string;
  overlayEffect?: 'glitch' | 'flash' | 'particles' | 'none';
  cameraShake?: boolean;
  characterAvatar?: 'robot' | 'hacker' | 'expert' | 'none';
  
  durationInFrames?: number;
  audioUrl?: string;
  assetUrl?: string;
  transitionIn?: string;
  textAnimation?: string;
  accentColor?: string;
  emphasizedWords?: string[];
  statValue?: string;
  statLabel?: string;
  statSource?: string;
  sceneType?: 'hook' | 'fact' | 'stat' | 'revelation' | 'cta' | 'default';

  // ─── Procedural Background Controls ───────────────────────────
  /** Which mathematical background engine to use for this scene */
  backgroundMode?: '3d-torus' | '3d-orb' | 'plasma-wave' | 'particle-network';
  /** Primary accent color for geometry / wave (hex, e.g. "#ff0055") */
  primaryColor?: string;
  /** Secondary color for lighting / particles */
  secondaryColor?: string;
  /**
   * Ambient visual intensity multiplier (0.1 = barely visible, slow dark waves;
   * 1.0 = full brightness, fast-spinning maximal geometry).
   * Hook/CTA scenes → 0.9-1.0, Documentary/Stat scenes → 0.2-0.4
   */
  ambientIntensity?: number;
  /** Geometry / wave animation speed multiplier */
  speedMultiplier?: number;
}

export interface VideoScript {
  title: string;
  targetDuration: number;
  scenes: Scene[];
  globalStyle: string;
  // Global 3D fallbacks (overridden per-scene)
  primaryColor?: string;
  secondaryColor?: string;
  speedMultiplier?: number;
}
