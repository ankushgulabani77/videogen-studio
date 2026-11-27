export type GenerationType = 'topic' | 'youtube';

// ─── Visual Director Types ────────────────────────────────────────────────────

/** Every distinct visual template our system can render */
export type VisualTemplate =
  | 'glitch-hook'          // Hook: RGB glitch + particle burst (always first scene)
  | 'image-zoom-explainer' // Image: 5-act zoom → callout → chart → comparison
  | 'stat-counter'         // Stats: number counts up + animated bar chart
  | 'quote-reveal'         // Facts: glassmorphism card + word-by-word reveal
  | 'split-comparison'     // Comparison: two images/ideas side by side
  | 'dramatic-orb'         // Revelation: 3D orb + cinematic text wipe
  | 'cta-bounce'           // CTA: bouncing subscribe / link card (always last)
  | 'particle-fact'        // Default: particle network + stagger text (existing)
  | 'plasma-text'          // Variant: plasma wave + holographic text

/** Topic domain — controls color palette, energy level, and template weighting */
export type TopicDomain =
  | 'tech'         // Blues, cyans, glitch effects
  | 'finance'      // Golds, greens, chart-heavy
  | 'health'       // Greens, blues, calm pacing
  | 'science'      // Purples, cyans, data-heavy
  | 'entertainment'// Reds, pinks, high energy
  | 'gaming'       // Greens, neons, fast cuts
  | 'food'         // Warm oranges, close-ups
  | 'travel'       // Earthy, wide shots
  | 'news'         // Neutral, ticker style
  | 'motivational' // Golds, bold typography
  | 'general'      // Mixed, no domain bias

/** Gemini Vision analysis of an uploaded image */
export interface ImageAnalysis {
  title: string;            // What the image is about
  summary: string;          // One sentence description
  keyMetrics: Array<{       // Numbers/stats found in image
    label: string;
    value: number;
    unit: string;
    positionX: number;      // 0-100 (% from left)
    positionY: number;      // 0-100 (% from top)
  }>;
  focusZones: Array<{       // Important regions to zoom into
    id: string;
    label: string;
    x: number;              // 0-100 % center of zone
    y: number;              // 0-100 % center of zone
    zoomLevel: number;      // 1.5 - 4.0x
  }>;
  chartData?: Array<{       // Time series / comparison data extracted
    label: string;
    value: number;
    color?: string;
  }>;
  colorPalette: string[];   // Dominant colors (hex)
  comparisonContext?: string; // What to compare against (AI suggests)
  calloutText?: string;     // The most important text to highlight
  sentiment: 'positive' | 'negative' | 'neutral' | 'dramatic';
}

export type VideoFormat = 'youtube-short-9:16' | 'youtube-long-16:9';
export type Pacing = 'hyper-fast-tiktok' | 'cinematic-documentary';

export interface VisionInventoryItem {
  filename: string;
  description: string;
  extractedText: string;
}

// ─── Animation Spec (Scene Director System) ──────────────────────────────────
// A storyboard-in-JSON that DirectorScene.tsx executes frame by frame.
// Each act occupies a percentage of the scene's total durationInFrames.

/** Camera & Motion Acts */
export type KenBurnsAct   = { type: 'ken-burns';    targetX: number; targetY: number; fromScale?: number; toScale: number; durationPct: number; };
export type ZoomPunchAct  = { type: 'zoom-punch';   intensity?: number; durationPct: number; };
export type PushInAct     = { type: 'push-in';      toScale: number; durationPct: number; };
export type ShakeAct      = { type: 'shake';        intensity?: number; durationPct: number; };

/** Text / Typography Acts */
export type TypewriterAct   = { type: 'typewriter';    text: string; color?: string; fontSize?: number; durationPct: number; };
export type KineticWordsAct = { type: 'kinetic-words'; text: string; color?: string; fontSize?: number; emphasize?: string[]; durationPct: number; };
export type TextWipeAct     = { type: 'text-wipe';     text: string; color?: string; fontSize?: number; durationPct: number; };
export type GlitchTextAct   = { type: 'glitch-text';   text: string; durationPct: number; };
export type OverlayTextAct  = { type: 'overlay-text';  text: string; position?: 'top' | 'center' | 'bottom'; color?: string; fontSize?: number; durationPct: number; };
export type TextFadeAct     = { type: 'text-fade';     text: string; durationPct: number; };

/** Image / Asset Acts */
export type ImageZoomAct    = { type: 'image-zoom';    targetX: number; targetY: number; toScale: number; durationPct: number; };
export type CalloutCircleAct= { type: 'callout-circle'; x: number; y: number; radius?: number; label: string; color?: string; durationPct: number; };
export type CalloutArrowAct = { type: 'callout-arrow'; fromX: number; fromY: number; toX: number; toY: number; label: string; color?: string; durationPct: number; };
export type ColorSwatchesAct= { type: 'color-swatches'; colors: string[]; names: string[]; durationPct: number; };
export type SplitScreenAct  = { type: 'split-screen';  leftLabel?: string; rightLabel?: string; secondImageUrl?: string; durationPct: number; };
export type LowerThirdAct   = { type: 'lower-third';   name: string; title: string; color?: string; durationPct: number; };

/** Data / Stats Acts */
export type BarChartAct   = { type: 'bar-chart';   data: { label: string; value: number; color?: string }[]; title?: string; durationPct: number; };
export type LineChartAct  = { type: 'line-chart';  data: { label: string; value: number }[]; title?: string; color?: string; durationPct: number; };
export type CounterAct    = { type: 'counter';     from?: number; to: number; suffix?: string; prefix?: string; label?: string; durationPct: number; };
export type PriceStampAct = { type: 'price-stamp'; price: string; oldPrice?: string; currency?: string; durationPct: number; };

/** Atmosphere Acts */
export type ParticleBurstAct = { type: 'particle-burst'; color?: string; count?: number; durationPct: number; };

/** Union of all acts */
export type AnimationAct =
  | KenBurnsAct | ZoomPunchAct | PushInAct | ShakeAct
  | TypewriterAct | KineticWordsAct | TextWipeAct | GlitchTextAct | OverlayTextAct | TextFadeAct
  | ImageZoomAct | CalloutCircleAct | CalloutArrowAct | ColorSwatchesAct | SplitScreenAct | LowerThirdAct
  | BarChartAct | LineChartAct | CounterAct | PriceStampAct
  | ParticleBurstAct;

export interface AnimationSpec {
  acts: AnimationAct[];
  /** Overall mood — drives background darkness and color intensity */
  mood?: 'cinematic' | 'energetic' | 'clean' | 'dramatic';
  /** Background style when no asset is provided */
  background?: 'dark' | 'plasma' | 'particles' | 'blur';
  /** User's original prompt — stored for display and re-generation */
  sourcePrompt?: string;
}

// ─── Scene Studio Types ──────────────────────────────────────────────────────

export type SceneStatus = 'pending' | 'rendering' | 'done' | 'error';

/** A single scene in the Scene Studio workflow */
export interface SceneItem {
  id: string;
  index: number;

  // Content
  narrativeText: string;
  visualCue?: string;

  // ─── Visual Director Fields ─────────────────────────────────────────────────
  /** Which visual template to render this scene with */
  template?: VisualTemplate;
  /** Topic domain — set at script generation, drives template selection */
  topicDomain?: TopicDomain;

  // Scene type & visual settings
  sceneType: 'hook' | 'fact' | 'stat' | 'revelation' | 'cta' | 'default';
  backgroundMode: '3d-torus' | '3d-orb' | 'plasma-wave' | 'particle-network';
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  ambientIntensity: number;
  transitionIn: 'cut' | 'fade' | 'zoom-in' | 'slide-left' | 'slide-up';
  emphasizedWords?: string[];
  speedMultiplier?: number;

  // ─── Stat Scene Fields ──────────────────────────────────────────────────────
  /** The main statistic value (e.g. "4.7 TRILLION", "98%", "1,200") */
  statValue?: string;
  /** Label for the stat (e.g. "GDP Growth", "Market Share") */
  statLabel?: string;
  /** Source attribution (e.g. "Source: IMF 2025") */
  statSource?: string;
  /** Historical/comparison data for the animated bar chart */
  chartData?: Array<{ label: string; value: number; color?: string }>;

  // ─── Image Analysis Fields ─────────────────────────────────────────────────
  /** Gemini Vision analysis — populated when user uploads an image */
  imageAnalysis?: ImageAnalysis;
  /** URL to a second image for split-comparison template */
  comparisonImageUrl?: string;

  // Timing
  durationInFrames: number;

  // Asset
  assetType?: 'image' | 'video' | 'none';
  assetUrl?: string;       // URL served by asset server: /assets/filename.jpg
  assetFileName?: string;  // original file name, for display

  // Render status
  status: SceneStatus;
  renderedClipUrl?: string;   // URL to the rendered scene clip mp4
  renderedClipPath?: string;  // absolute path to the rendered scene clip
  renderProgress?: number;    // 0–100

  // Per-scene AI chat history
  chatMessages?: { role: 'user' | 'ai'; text: string }[];

  // ─── Scene Director (AnimationSpec system) ──────────────────────────────────
  /** The Scene Director prompt the user typed for this scene */
  directorPrompt?: string;
  /** AI-generated animation spec — when present, DirectorScene.tsx is used instead of fixed template */
  animationSpec?: AnimationSpec;
  /** True when the user has reviewed and approved the animation spec */
  specApproved?: boolean;
}


/** The full scene-level script returned by generate-scene-script */
export interface SceneScript {
  title: string;
  topic: string;
  targetDuration: number;
  globalStyle: string;
  primaryColor: string;
  secondaryColor: string;
  scenes: SceneItem[];
}

// ─── App State ───────────────────────────────────────────────────────────────

export interface AppState {
  generationType: GenerationType;
  topicInput: string;
  youtubeUrl: string;
  script: string;
  structuredScript?: any;
  videoUrl?: string;
  voiceEngine: 'elevenlabs' | 'standard';
  elevenLabsVoiceId: string;
  videoStyle: string;
  isGeneratingScript: boolean;
  isGeneratingVideo: boolean;
  targetDuration: number;
  mediaSources: {
    images: boolean;
    videos: boolean;
  };
  editingStyle: string;
  customInformation?: string;
  customAssets?: { type: 'image' | 'video'; url: string }[];
  shouldStartPipeline?: boolean;
  activePhase?: number;
  dataCore?: any;
  videoStrategy?: any;
  videoManifest?: any;
  /** 16:9 = YouTube landscape, 9:16 = Shorts/TikTok vertical */
  videoFormat: VideoFormat;
  pacing: Pacing;
  /** Phase 1.5 Gemini vision scan results — populated after "Analyze Assets" */
  visionInventory?: VisionInventoryItem[];
  /** True when Phase 1 research is done and the pipeline is paused awaiting asset scan */
  awaitingAssetScan?: boolean;
}
