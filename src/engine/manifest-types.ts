/**
 * ============================================================
 *  VideoGen Studio — Manifest Type Definitions
 *  These interfaces define the 3-phase JSON pipeline:
 *    Phase 1: DataCore        → data_core.json
 *    Phase 2: VideoStrategy   → video_strategy.json
 *    Phase 3: VideoManifest   → video_manifest.json  (source of truth for Remotion)
 * ============================================================
 */

// ─── PHASE 1 ────────────────────────────────────────────────

export interface EvidenceShot {
  id: string;
  url: string;
  targetText: string;
  shotType: 'headline' | 'paragraph';
  status: 'pending' | 'harvested' | 'failed' | 'approved' | 'rejected';
  screenshotPath?: string;
  fallbackQuery: string;
}

export interface DataCore {
  topic: string;
  generatedAt: string;
  research: {
    summary: string;
    keyFacts: string[];
    statistics: { label: string; value: string; source?: string }[];
    definitions: { term: string; definition: string }[];
    hooks: string[];           // Attention-grabbing opening lines
    callToActions: string[];   // Suggested CTAs for end cards
  };
  evidenceShots: EvidenceShot[]; // Upgraded Phase 1 & 1.5 Bridge
  requiredVisualAssets: {
    id: string;
    description: string;       // e.g. "3D rotating data grid", "cinematic city timelapse"
    type: "image" | "video" | "3d-animation" | "generated";
    suggestedQuery: string;    // Pexels/DALL-E search query
  }[];
  inputMediaInventory: {       // Scanned from /input_media/ folder
    filename: string;
    type: "image" | "video";
    path: string;
  }[];
}

// ─── PHASE 2 ────────────────────────────────────────────────

export type VideoStylePreset =
  | "pro-youtube"       // Fast cuts, bold kinetic typography, yellow highlights
  | "documentary"       // Slow burns, cinematic overlays, serif italic text
  | "minimal"           // Clean, text-dominant, dark background
  | "3d-abstract"       // React Three Fiber particle / grid animation
  | "cinematic"         // Wide shots, dramatic music, moody color grading
  | "news-broadcast"    // Lower-thirds, ticker, authoritative typography
  | "tutorial";         // Split-screen, annotation overlays, step callouts

export interface ScriptScene {
  id: string;
  startSecond: number;
  endSecond: number;
  startFrame: number;
  durationInFrames: number;
  narrativeText: string;       // Voiceover / on-screen caption text
  visualCue: string;           // Director's visual description
  assetType: "image" | "video" | "3d-animation" | "none";
  assetSource: "manual" | "pexels" | "generated" | "3d";
  assetQuery?: string;         // Pexels / DALL-E query
  manualAssetFilename?: string; // If pulled from /input_media/
  assetUrl?: string;           // Asset filename or url assigned by AI director
  evidenceShotId?: string;     // Reference to the extracted evidence shot
  transitionIn: "cut" | "fade" | "slide-left" | "slide-up" | "zoom-in";
  textAnimation: "pop" | "kinetic-word" | "typewriter" | "fade-slide" | "none";
  accentColor?: string;        // Per-scene color override
  emphasizedWords?: string[];  // Words to highlight in kinetic text
  /**
   * Ken Burns camera move — only used when assetSource === 'manual'.
   * Drives CinematicImage.tsx full-screen documentary animation.
   */
  cameraMove?: "pan-down" | "pan-up" | "pan-right" | "pan-left" | "zoom-in" | "zoom-out" | "drift";
}

export interface VideoStrategy {
  topic: string;
  generatedAt: string;
  recommendedStyle: VideoStylePreset;
  styleRationale: string;
  totalDurationSeconds: number;
  totalFrames: number;
  fps: number;
  colorPalette: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  typography: {
    headlineFont: string;
    bodyFont: string;
    accentFont: string;
  };
  retentionTactics: string[];   // e.g. "Open loop hook", "Pattern interrupt at 15s"
  openingHook: string;
  closingCTA: string;
  scenes: ScriptScene[];
}

// ─── PHASE 3 ────────────────────────────────────────────────

export interface ManifestAsset {
  sceneId: string;
  resolvedUrl: string;          // Final URL or local path ready for Remotion <Img>/<Video>
  type: "image" | "video";
  source: "manual" | "pexels" | "generated";
  credit?: string;
}

export interface VideoManifest {
  // ── Meta ──
  projectId: string;            // e.g. "business-website-promo"
  topic: string;
  generatedAt: string;
  version: number;

  // ── Render Config ──
  compositionId: "MainVideo"; // DynamicAbstract3D is deprecated — always MainVideo
  fps: number;
  width: number;
  height: number;
  totalDurationInFrames: number;
  codec: "h264" | "h265" | "vp8" | "vp9";
  outputFileName: string;
  /** Aspect ratio preference from the user's Dashboard selection */
  aspectRatio?: "16:9" | "9:16";

  // ── Style ──
  globalStyle: VideoStylePreset;
  colorPalette: VideoStrategy["colorPalette"];
  typography: VideoStrategy["typography"];

  // ── 3D-specific (only when globalStyle === "3d-abstract") ──
  primaryColor?: string;
  secondaryColor?: string;
  speedMultiplier?: number;

  // ── Content ──
  title: string;
  openingHook: string;
  closingCTA: string;
  scenes: (ScriptScene & { audioUrl?: string; assetUrl?: string })[];

  // ── Asset Registry ──
  assets: ManifestAsset[];

  // ── Paths ──
  paths: {
    projectRoot: string;        // e.g. "video-projects/business-website-promo"
    inputMediaDir: string;      // e.g. "video-projects/business-website-promo/input_media"
    dataCoreFile: string;
    strategyFile: string;
    manifestFile: string;       // Self-reference (for traceability)
    outputFile: string;         // e.g. "public/assets/video_<id>.mp4"
  };
}
