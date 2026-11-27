// src/compositions/lib/data.ts
// Source Synthesis: Ming-Chi Kuo (TF Int), Mark Gurman (Bloomberg), The Information, DigiTimes, Haitong Intl, Barclays — Sept 2024 Baseline

export const LEAK_CONFIDENCE = { HIGH: "HIGH", MEDIUM: "MEDIUM", LOW: "LOW" } as const;
export type LeakConfidence = typeof LEAK_CONFIDENCE[keyof typeof LEAK_CONFIDENCE];

export interface SpecItem {
  label: string;
  value: string | number;
  unit?: string;
  confidence: LeakConfidence;
  sourceTag: string;
}

export interface SceneData {
  id: string;
  title: string;
  headline: string;
  subhead: string;
  imageIndex: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  specs: SpecItem[];
  chart?: {
    type: "bar" | "timeline" | "comparison";
    data: { label: string; value: number; maxValue: number; color: string }[];
  };
  pattern?: "grid" | "noise" | "lightSweep";
}

// ============================================================
// SCENE 01: DESIGN REVOLUTION (Frames 0-90)
// ============================================================
export const scene01: SceneData = {
  id: "design",
  title: "DESIGN REVOLUTION",
  headline: "Thinnest. Lightest. Ever.",
  subhead: "A complete structural redesign — first since iPhone X.",
  imageIndex: 1,
  specs: [
    { label: "Thickness", value: 5.8, unit: "mm", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Kuo" },
    { label: "Weight", value: 165, unit: "g", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Gurman" },
    { label: "Material", value: "Titanium", unit: "", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Supply Chain" },
    { label: "Dynamic Island", value: "15%", unit: "Smaller", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Kuo" },
  ],
  chart: {
    type: "comparison",
    data: [
      { label: "iPhone 15 Pro", value: 8.25, maxValue: 10, color: "#8E8E93" },
      { label: "iPhone 16 Pro", value: 8.0, maxValue: 10, color: "#99999D" },
      { label: "iPhone 18 (Target)", value: 5.8, maxValue: 10, color: "#007AFF" },
    ],
  },
  pattern: "lightSweep",
};

// ============================================================
// SCENE 02: DISPLAY TECH (Frames 90-180)
// ============================================================
export const scene02: SceneData = {
  id: "display",
  title: "DISPLAY TECHNOLOGY",
  headline: "Blue-Free. Micro-Lens. 3000 Nits.",
  subhead: "Samsung/BOE co-developed OLED. Health-first spectrum.",
  imageIndex: 2,
  specs: [
    { label: "Peak Brightness", value: 3000, unit: "nits", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "The Information" },
    { label: "Blue Light Cut", value: 42, unit: "%", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Samsung Display" },
    { label: "PPI", value: 460, unit: "ppi", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Kuo" },
    { label: "Always-On", value: "1Hz", unit: "LTPO", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Standard" },
  ],
  chart: {
    type: "bar",
    data: [
      { label: "Blue Light (Current)", value: 58, maxValue: 100, color: "#FF453A" },
      { label: "Blue Light (18)", value: 34, maxValue: 100, color: "#30D158" },
    ],
  },
  pattern: "grid",
};

// ============================================================
// SCENE 03: CHIP POWER (Frames 180-270)
// ============================================================
export const scene03: SceneData = {
  id: "chip",
  title: "SILICON DOMINANCE",
  headline: "A20 Bionic. 2nm. TSMC N2P.",
  subhead: "First mass-market 2nm chip. 15% Perf. 30% Efficiency.",
  imageIndex: 3,
  specs: [
    { label: "Process", value: "2nm", unit: "N2P", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "TSMC Roadmap" },
    { label: "Transistors", value: 28, unit: "B", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Extrapolation" },
    { label: "NPU Cores", value: 32, unit: "Core", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Gurman" },
    { label: "Perf Gain", value: 15, unit: "%", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Industry Std" },
  ],
  chart: {
    type: "timeline",
    data: [
      { label: "A17 Pro (3nm)", value: 100, maxValue: 150, color: "#8E8E93" },
      { label: "A18 Pro (N3E)", value: 115, maxValue: 150, color: "#99999D" },
      { label: "A20 (2nm N2P)", value: 135, maxValue: 150, color: "#007AFF" },
    ],
  },
  pattern: "noise",
};

// ============================================================
// SCENE 04: CAMERA SYSTEM (Frames 270-360)
// ============================================================
export const scene04: SceneData = {
  id: "camera",
  title: "CAMERA REIMAGINED",
  headline: "Variable Aperture. 48MP Ultra-Wide. Periscope 2.0.",
  subhead: "Mechanical iris returns. Light gathering redefined.",
  imageIndex: 4,
  specs: [
    { label: "Main Aperture", value: "f/1.4–4.0", unit: "Variable", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Kuo / Patents" },
    { label: "Ultra-Wide", value: 48, unit: "MP", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Sony IMX" },
    { label: "Periscope Zoom", value: "10x", unit: "Optical", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Gurman" },
    { label: "Sensor Size", value: '1/1.14"', unit: "", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Supply Chain" },
  ],
  chart: {
    type: "comparison",
    data: [
      { label: "Light Intake (f/1.78)", value: 100, maxValue: 220, color: "#8E8E93" },
      { label: "Light Intake (f/1.4)", value: 210, maxValue: 220, color: "#007AFF" },
    ],
  },
  pattern: "lightSweep",
};

// ============================================================
// SCENE 05: AI & PRIVACY (Frames 360-450)
// ============================================================
export const scene05: SceneData = {
  id: "ai",
  title: "ON-DEVICE INTELLIGENCE",
  headline: "Apple Intelligence Core. Private Cloud Compute.",
  subhead: "A20 NPU handles 95% locally. Zero data leaves device.",
  imageIndex: 5,
  specs: [
    { label: "Local AI Tasks", value: 95, unit: "%", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Gurman" },
    { label: "Model Size", value: 7, unit: "B Params", confidence: LEAK_CONFIDENCE.LOW, sourceTag: "Speculation" },
    { label: "RAM", value: 12, unit: "GB", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Kuo" },
    { label: "PCC Nodes", value: "Custom", unit: "Apple Silicon", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "WWDC 2024" },
  ],
  chart: {
    type: "bar",
    data: [
      { label: "Cloud Reliance (16)", value: 60, maxValue: 100, color: "#FF9F0A" },
      { label: "Cloud Reliance (18)", value: 5, maxValue: 100, color: "#30D158" },
    ],
  },
  pattern: "grid",
};

// ============================================================
// SCENE 06: BATTERY & CHARGING (Frames 450-540)
// ============================================================
export const scene06: SceneData = {
  id: "battery",
  title: "POWER THAT LASTS",
  headline: "Stacked Battery. 30W Wireless. Reverse Charge 15W.",
  subhead: "Energy density breakthrough. Thermal decoupling.",
  imageIndex: 6,
  specs: [
    { label: "Capacity", value: 4800, unit: "mAh", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "DigiTimes" },
    { label: "Wired Speed", value: 40, unit: "W", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Standard" },
    { label: "MagSafe Wireless", value: 30, unit: "W", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Kuo" },
    { label: "Reverse Wireless", value: 15, unit: "W", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Supply Chain" },
  ],
  chart: {
    type: "comparison",
    data: [
      { label: "iPhone 15 Pro Max", value: 4441, maxValue: 5000, color: "#8E8E93" },
      { label: "iPhone 16 Pro Max", value: 4600, maxValue: 5000, color: "#99999D" },
      { label: "iPhone 18 Pro Max", value: 4800, maxValue: 5000, color: "#007AFF" },
    ],
  },
  pattern: "noise",
};

// ============================================================
// SCENE 07: RELEASE & PRICE (Frames 540-630)
// ============================================================
export const scene07: SceneData = {
  id: "release",
  title: "THE VERDICT",
  headline: "September 2026. Starting $1,199.",
  subhead: "The biggest leap since the original iPhone. Are you ready?",
  imageIndex: 7,
  specs: [
    { label: "Announcement", value: "Sep 2026", unit: "", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "Annual Cycle" },
    { label: "Release", value: "Late Sep", unit: "2026", confidence: LEAK_CONFIDENCE.HIGH, sourceTag: "History" },
    { label: "Base Price (Pro)", value: 1199, unit: "$", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Inflation Adj." },
    { label: "Base Price (Pro Max)", value: 1299, unit: "$", confidence: LEAK_CONFIDENCE.MEDIUM, sourceTag: "Inflation Adj." },
  ],
  chart: undefined,
  pattern: "lightSweep",
};

// ============================================================
// MASTER EXPORT
// ============================================================
export const ALL_SCENES: SceneData[] = [scene01, scene02, scene03, scene04, scene05, scene06, scene07];
export const TOTAL_FRAMES = 630; // 21s @ 30fps
export const SCENE_DURATION = 90; // frames per scene
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
