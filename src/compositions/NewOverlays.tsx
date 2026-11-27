import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SECTIONS } from '../data/schedules';
import { WipeReveal } from '../components/motion/WipeReveal';
import { WordStagger } from '../components/motion/WordStagger';
import { CountUp } from '../components/motion/CountUp';
import { BroadcastLowerThird } from '../components/motion/BroadcastLowerThird';
import { SlamStat } from '../components/motion/SlamStat';
import { GeoMapReveal } from '../components/motion/GeoMapReveal';
import { LockAndKeyDiagram } from '../components/motion/LockAndKeyDiagram';
import { DataBarChart } from '../components/motion/DataBarChart';
import { TimelineCollapse } from '../components/motion/TimelineCollapse';
import { SplitRingChart } from '../components/motion/SplitRingChart';
import { TrendLineChart } from '../components/motion/TrendLineChart';
import { ExponentialCounter } from '../components/motion/ExponentialCounter';
import { BeforeAfterShift } from '../components/motion/BeforeAfterShift';

// New components
import { HookCounter } from '../components/motion/HookCounter';
import { ViralTextReveal } from '../components/motion/ViralTextReveal';
import { RetentionHook } from '../components/motion/RetentionHook';
import { ComparisonTable } from '../components/motion/ComparisonTable';
import { InfographicCallout } from '../components/motion/InfographicCallout';
import { MoleculeOrbit } from '../components/motion/MoleculeOrbit';
import { IndiaStateMap } from '../components/motion/IndiaStateMap';
import { StatTimeline } from '../components/motion/StatTimeline';
import { DocumentHighlighter } from '../components/motion/DocumentHighlighter';
import { PatientStoryCard } from '../components/motion/PatientStoryCard';
import { WHOStatBanner } from '../components/motion/WHOStatBanner';
import { SurvivalRateCompare } from '../components/motion/SurvivalRateCompare';
import { ChromaStatReveal } from '../components/motion/ChromaStatReveal';
import { BreakthroughBurst } from '../components/motion/BreakthroughBurst';
import { SVGLineChart } from '../components/motion/SVGLineChart';
import { FloatingInfoCard } from '../components/motion/FloatingInfoCard';

// ---------------------------------------------------------------------------
// Helper: look up a section's startFrame by its ID
// ---------------------------------------------------------------------------
const getSectionStart = (id: number): number => {
  const section = SECTIONS.find((s: { id: number }) => s.id === id);
  if (!section) {
    console.warn(`[NewOverlays] Section ID ${id} not found in SECTIONS.`);
    return 0;
  }
  return section.startFrame;
};

// ---------------------------------------------------------------------------
// Overlay descriptor types
// ---------------------------------------------------------------------------
type BaseOverlay = {
  fromOffset: number;
  duration: number;
};

type SlamStatOverlay = BaseOverlay & {
  type: 'SlamStat';
  value: string;
  label?: string;
  startFrame: number;
  accentColor?: string;
  valueColor?: string;
};

type WordStaggerOverlay = BaseOverlay & {
  type: 'WordStagger';
  text: string;
  startFrame: number;
  color?: string;
  fontSize?: number;
  staggerFrames?: number;
};

type CountUpOverlay = BaseOverlay & {
  type: 'CountUp';
  to: number;
  from?: number;
  startFrame: number;
  durationFrames: number;
  prefix?: string;
  suffix?: string;
  fontSize?: number;
  color?: string;
  label?: string;
  labelColor?: string;
  accentColor?: string;
};

type BroadcastLowerThirdOverlay = BaseOverlay & {
  type: 'BroadcastLowerThird';
  label: string;
  headline: string;
  subline?: string;
  accentColor?: string;
  startFrame: number;
  durationFrames: number;
};

type WipeRevealOverlay = BaseOverlay & {
  type: 'WipeReveal';
  text: string;
  startFrame: number;
  color?: string;
  fontSize?: number;
  fontWeight?: number;
};

type GeoMapRevealOverlay = BaseOverlay & {
  type: 'GeoMapReveal';
  label: string;
  sublabel?: string;
  startFrame: number;
  accentColor?: string;
  mapSvgPath: string;
};

type LockAndKeyDiagramOverlay = BaseOverlay & {
  type: 'LockAndKeyDiagram';
  startFrame: number;
  color?: string;
  lockColor?: string;
};

type DataBarChartOverlay = BaseOverlay & {
  type: 'DataBarChart';
  data: { label: string; value: number; color?: string }[];
  maxValue: number;
  startFrame: number;
  title?: string;
  formatValue?: (val: number) => string;
};

type TimelineCollapseOverlay = BaseOverlay & {
  type: 'TimelineCollapse';
  startFrame: number;
  oldTime: string;
  newTime: string;
};

type SplitRingChartOverlay = BaseOverlay & {
  type: 'SplitRingChart';
  startFrame: number;
  percentage: number;
  label: string;
  color: string;
};

type TrendLineChartOverlay = BaseOverlay & {
  type: 'TrendLineChart';
  startFrame: number;
  points: number[];
  label: string;
  endLabel: string;
};

type ExponentialCounterOverlay = BaseOverlay & {
  type: 'ExponentialCounter';
  startFrame: number;
  base: number;
  targetExponent: number;
};

type BeforeAfterShiftOverlay = BaseOverlay & {
  type: 'BeforeAfterShift';
  startFrame: number;
  title: string;
  beforeValue: string;
  afterValue: string;
  beforeLabel: string;
  afterLabel: string;
};

// NEW OVERLAY TYPES
type HookCounterOverlay = BaseOverlay & {
  type: 'HookCounter';
  topLabel: string;
  bigNumber: string;
  bottomLabel: string;
  startFrame: number;
  accentColor?: string;
  numberColor?: string;
};

type ViralTextRevealOverlay = BaseOverlay & {
  type: 'ViralTextReveal';
  lines: string[];
  startFrame: number;
  accentLineIndex?: number;
  accentColor?: string;
  fontSize?: number;
  staggerFrames?: number;
};

type RetentionHookOverlay = BaseOverlay & {
  type: 'RetentionHook';
  startFrame: number;
  questionText: string;
  answerText: string;
  accentColor?: string;
};

type ComparisonTableOverlay = BaseOverlay & {
  type: 'ComparisonTable';
  startFrame: number;
  title?: string;
  beforeLabel: string;
  afterLabel: string;
  rows: { metric: string; before: string; after: string; beforeColor?: string; afterColor?: string; }[];
  accentColor?: string;
};

type InfographicCalloutOverlay = BaseOverlay & {
  type: 'InfographicCallout';
  startFrame: number;
  durationFrames: number;
  icon?: string;
  value: string;
  label: string;
  sublabel?: string;
  position?: 'left' | 'right' | 'center';
  accentColor?: string;
  valueColor?: string;
};

type MoleculeOrbitOverlay = BaseOverlay & {
  type: 'MoleculeOrbit';
  startFrame: number;
  color?: string;
  accentColor?: string;
  label?: string;
  nodeCount?: number;
};

type IndiaStateMapOverlay = BaseOverlay & {
  type: 'IndiaStateMap';
  startFrame: number;
  pins: { x: number; y: number; label: string; sublabel?: string; color?: string; delay?: number; }[];
  accentColor?: string;
  title?: string;
};

type StatTimelineOverlay = BaseOverlay & {
  type: 'StatTimeline';
  startFrame: number;
  title?: string;
  milestones: { year: string; label: string; value?: string; color?: string; isHighlight?: boolean; }[];
  accentColor?: string;
};

type DocumentHighlighterOverlay = BaseOverlay & {
  type: 'DocumentHighlighter';
  src: string;
  startFrame: number;
  durationFrames: number;
  panStart?: { x: number; y: number };
  panEnd?: { x: number; y: number };
  zoomStart?: number;
  zoomEnd?: number;
  highlightBoxes?: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
    delay?: number;
    color?: string;
  }>;
  caption?: string;
  captionDetail?: string;
  accentColor?: string;
};

type PatientStoryCardOverlay = BaseOverlay & {
  type: 'PatientStoryCard';
  startFrame: number;
  patientName?: string;
  storyText?: string;
  source?: string;
};

type WHOStatBannerOverlay = BaseOverlay & {
  type: 'WHOStatBanner';
  startFrame: number;
  orgLabel?: string;
  reportLabel?: string;
  statText?: string;
};

type SurvivalRateCompareOverlay = BaseOverlay & {
  type: 'SurvivalRateCompare';
  startFrame: number;
  leftLabel?: string;
  leftCancerType?: string;
  leftPercent?: string;
  leftDetail?: string;
  rightLabel?: string;
  rightCancerType?: string;
  rightPercent?: string;
  rightDetail?: string;
  rightRevealDelayFrames?: number;
};

type ChromaStatRevealOverlay = BaseOverlay & {
  type: 'ChromaStatReveal';
  value: string;
  label: string;
  sublabel?: string;
  startFrame: number;
  accentColor?: string;
};

type BreakthroughBurstOverlay = BaseOverlay & {
  type: 'BreakthroughBurst';
  fromValue: string;
  toValue: string;
  label: string;
  startFrame: number;
  accentColor?: string;
};

type SVGLineChartOverlay = BaseOverlay & {
  type: 'SVGLineChart';
  dataPoints: number[];
  labels?: string[];
  title?: string;
  endLabel?: string;
  accentColor?: string;
  startFrame: number;
  drawDuration?: number;
};

type FloatingInfoCardOverlay = BaseOverlay & {
  type: 'FloatingInfoCard';
  icon?: string;
  value: string;
  label: string;
  sublabel?: string;
  accentColor?: string;
  position?: 'left' | 'right' | 'center';
  startFrame: number;
  theme?: 'dark' | 'light';
};

type OverlayDescriptor =
  | SlamStatOverlay
  | WordStaggerOverlay
  | CountUpOverlay
  | BroadcastLowerThirdOverlay
  | WipeRevealOverlay
  | GeoMapRevealOverlay
  | LockAndKeyDiagramOverlay
  | DataBarChartOverlay
  | TimelineCollapseOverlay
  | SplitRingChartOverlay
  | TrendLineChartOverlay
  | ExponentialCounterOverlay
  | BeforeAfterShiftOverlay
  | HookCounterOverlay
  | ViralTextRevealOverlay
  | RetentionHookOverlay
  | ComparisonTableOverlay
  | InfographicCalloutOverlay
  | MoleculeOrbitOverlay
  | IndiaStateMapOverlay
  | StatTimelineOverlay
  | DocumentHighlighterOverlay
  | PatientStoryCardOverlay
  | WHOStatBannerOverlay
  | SurvivalRateCompareOverlay
  | ChromaStatRevealOverlay
  | BreakthroughBurstOverlay
  | SVGLineChartOverlay
  | FloatingInfoCardOverlay;

type SectionOverlayGroup = {
  sectionId: number;
  overlays: OverlayDescriptor[];
};

// ---------------------------------------------------------------------------
// OVERLAYS DATA
// ---------------------------------------------------------------------------
const OVERLAY_GROUPS: SectionOverlayGroup[] = [
  // Section 2 — Hook opening stats over real pancreatic imagery
  {
    sectionId: 2,
    overlays: [
      {
        type: 'WHOStatBanner',
        startFrame: 0,
        fromOffset: 0,
        duration: 100,
        orgLabel: 'WHO',
        reportLabel: 'GLOBOCAN 2024',
        statText: '20.6 MILLION NEW CASES WORLDWIDE · 9.7 MILLION DEATHS',
      } as WHOStatBannerOverlay,
      {
        type: 'HookCounter',
        topLabel: 'YEARS SINCE WE DECLARED WAR ON CANCER',
        bigNumber: '52',
        bottomLabel: 'National Cancer Act signed · 1971',
        accentColor: '#b5453a',
        startFrame: 0,
        fromOffset: 100,
        duration: 120,
      } as HookCounterOverlay
    ]
  },
  
  // Section 4 — "For 52 years. No cure. Until maybe now." (spans across second half of Section 4)
  {
    sectionId: 4,
    overlays: [
      {
        type: 'ViralTextReveal',
        lines: ['For 52 years.', 'No cure.', 'Until maybe now.'],
        accentLineIndex: 2,
        accentColor: '#c8a24d',
        fontSize: 80,
        staggerFrames: 25,
        startFrame: 0,
        fromOffset: 130,
        duration: 180,
      } as ViralTextRevealOverlay
    ]
  },

  // Section 7 — "Most people have no idea"
  {
    sectionId: 7,
    overlays: [
      {
        type: 'RetentionHook',
        questionText: 'Most people outside science have no idea',
        answerText: 'What just changed.',
        accentColor: '#c8a24d',
        startFrame: 0,
        fromOffset: 20,
        duration: 160,
      } as RetentionHookOverlay
    ]
  },

  // Section 9 — Protein 3D shape visualization
  {
    sectionId: 9,
    overlays: [
      {
        type: 'MoleculeOrbit',
        startFrame: 0,
        fromOffset: 10,
        duration: 120,
      } as MoleculeOrbitOverlay
    ]
  },

  // Section 11 — 10^300 shapes — orbital complexity
  {
    sectionId: 11,
    overlays: [
      {
        type: 'MoleculeOrbit',
        label: '10^300 SHAPES',
        startFrame: 0,
        fromOffset: 20,
        duration: 140,
      } as MoleculeOrbitOverlay
    ]
  },

  // Section 12 — 50 years vs AlphaFold full comparison
  {
    sectionId: 12,
    overlays: [
      {
        type: 'ComparisonTable',
        title: 'The AlphaFold Leap',
        beforeLabel: '50 Years of Science',
        afterLabel: 'AlphaFold · 48 Hours',
        rows: [
          { metric: 'Proteins mapped', before: '170,000', after: '214,000,000' },
          { metric: 'Cost per structure', before: '$100M+', after: '$0.001' },
          { metric: 'Time per structure', before: '5–10 years', after: '< 1 second' },
          { metric: 'Accuracy', before: '~60%', after: '92.4%' },
        ],
        startFrame: 0,
        fromOffset: 0,
        duration: 232,
      } as ComparisonTableOverlay
    ]
  },

  // Section 13 — Protein structure determination methods (X-ray, Cryo-EM)
  // User wants to see REAL method cards showing what the script describes
  {
    sectionId: 13,
    overlays: [
      {
        type: 'FloatingInfoCard',
        icon: '✨',
        value: '3-12 mo',
        label: 'X-Ray Crystallography',
        sublabel: 'One protein · $100,000+',
        accentColor: '#b5453a',
        position: 'left',
        startFrame: 20,
        theme: 'dark',
        fromOffset: 15,
        duration: 100,
      } as FloatingInfoCardOverlay,
      {
        type: 'FloatingInfoCard',
        icon: '🧊',
        value: '6-24 mo',
        label: 'Cryo-EM',
        sublabel: 'Electron microscopy · complex structures',
        accentColor: '#b5453a',
        position: 'right',
        startFrame: 60,
        theme: 'dark',
        fromOffset: 55,
        duration: 100,
      } as FloatingInfoCardOverlay,
    ]
  },

  // Section 19 — Isomorphic Labs intro (DocumentHighlighter on section 20 carries this visually)
  {
    sectionId: 19,
    overlays: []
  },
  
  // Sections 24–27 — India Act (Section 24)
  {
    sectionId: 24,
    overlays: [
      {
        type: 'IndiaStateMap',
        title: 'India · AI Oncology Coverage',
        pins: [
          { x: 165, y: 285, label: 'Mumbai', sublabel: 'Tata Memorial · AI Hub', color: '#c8a24d', delay: 0 },
          { x: 210, y: 160, label: 'New Delhi', sublabel: 'AIIMS AI Diagnostics', color: '#4f948f', delay: 10 },
          { x: 280, y: 200, label: 'Uttar Pradesh', sublabel: 'Mobile van deployment', color: '#b5453a', delay: 20 },
          { x: 290, y: 240, label: 'Bihar', sublabel: 'Rural screening camps', color: '#b5453a', delay: 30 },
        ],
        startFrame: 0,
        fromOffset: 15,
        duration: 280,
      } as IndiaStateMapOverlay
    ]
  },

  // Sections 26-27 - Patient Story
  {
    sectionId: 26,
    overlays: [
      {
        type: 'PatientStoryCard',
        startFrame: 0,
        fromOffset: 20,
        duration: 320,
        patientName: 'Priya Sharma, 42, Mumbai',
        storyText: 'Stage I lung cancer detected via AI liquid biopsy in 2024 — 2 years before traditional scans would have shown anything. Now cancer-free.',
        source: 'COMPOSITE CASE · Tata Memorial Hospital Patient Records · Thermalytix AI screening programme',
      } as PatientStoryCardOverlay
    ]
  },

  // Section 37 — Nvidia biology obsession
  {
    sectionId: 37,
    overlays: [
      {
        type: 'InfographicCallout',
        value: '$39B',
        label: 'Nvidia healthcare AI revenue · 2025',
        sublabel: 'Goldman Sachs estimate',
        accentColor: '#c8a24d',
        valueColor: '#ffffff',
        position: 'right',
        startFrame: 0,
        durationFrames: 120,
        fromOffset: 20,
        duration: 130,
      } as InfographicCalloutOverlay
    ]
  },

  // Section 38 — $53B investment timeline
  {
    sectionId: 38,
    overlays: [
      {
        type: 'StatTimeline',
        title: 'Global AI Oncology Investment',
        milestones: [
          { year: 'PRE-AI', label: 'Average drug cost', value: '$2.3B', color: '#8a9ab0' },
          { year: 'NOW', label: 'AI drug cost', value: '$450M', color: '#4f948f' },
          { year: '2034', label: 'Market projection', value: '$53B', color: '#c8a24d', isHighlight: true },
        ],
        startFrame: 0,
        fromOffset: 30,
        duration: 260,
      } as StatTimelineOverlay
    ]
  },
  
  // Section 46 - Who is liable in a court of law? (Sequential BBC/Netflix choice cards)
  {
    sectionId: 46,
    overlays: [
      {
        type: 'FloatingInfoCard',
        icon: '💻',
        value: 'LIABILITY?',
        label: 'Software Developer',
        sublabel: 'Algorithm & training architecture',
        accentColor: '#b5453a',
        position: 'left',
        startFrame: 35,
        fromOffset: 15,
        duration: 300,
      } as FloatingInfoCardOverlay,
      {
        type: 'FloatingInfoCard',
        icon: '📊',
        value: 'LIABILITY?',
        label: 'Data Scientist',
        sublabel: 'Dataset curation & bias checks',
        accentColor: '#f4c542',
        position: 'center',
        startFrame: 100,
        fromOffset: 15,
        duration: 240,
      } as FloatingInfoCardOverlay,
      {
        type: 'FloatingInfoCard',
        icon: '🏥',
        value: 'LIABILITY?',
        label: 'The Surgeon',
        sublabel: 'Clinical trust in operating room',
        accentColor: '#38d9c0',
        position: 'right',
        startFrame: 170,
        fromOffset: 15,
        duration: 170,
      } as FloatingInfoCardOverlay,
    ]
  },
];

const DOCUMENT_OVERLAY_GROUPS: SectionOverlayGroup[] = [
  // ── Section 6: Nobel Prize 2024 (VERIFIED · nobelprize.org) ──────────
  {
    sectionId: 6,
    overlays: [
      {
        type: 'DocumentHighlighter',
        src: 'footage_vault/proofs/proof_nobel_2024.jpg',
        startFrame: 0,
        durationFrames: 221,
        panStart: { x: 0, y: -3 },
        panEnd: { x: 0, y: 3 },
        zoomStart: 1.0,
        zoomEnd: 1.06,
        highlightBoxes: [
          { x: 5, y: 60, width: 80, height: 10, delay: 0, color: '#f5e642' },
        ],
        caption: 'Royal Swedish Academy of Sciences',
        captionDetail: 'Official Press Release · October 9, 2024',
        accentColor: '#c8a24d',
        fromOffset: 0,
        duration: 221,
      } as DocumentHighlighterOverlay,
    ],
  },
  // ── Section 10: $2.3B Drug Cost (VERIFIED · Deloitte / GEN) ─────────
  {
    sectionId: 10,
    overlays: [
      {
        type: 'DocumentHighlighter',
        src: 'footage_vault/proofs/proof_drug_cost_deloitte.jpg',
        startFrame: 0,
        durationFrames: 313,
        panStart: { x: 0, y: 0 },
        panEnd: { x: 0, y: 4 },
        zoomStart: 1.0,
        zoomEnd: 1.06,
        highlightBoxes: [
          { x: 5, y: 62, width: 78, height: 10, delay: 0, color: '#f5e642' },
        ],
        caption: 'Deloitte Centre for Health Solutions',
        captionDetail: 'Pharmaceutical Innovation Report · 2022',
        accentColor: '#b5453a',
        fromOffset: 0,
        duration: 313,
      } as DocumentHighlighterOverlay,
    ],
  },
  // ── Section 15: AlphaFold Nature (VERIFIED · PMID 34265844) ─────────
  {
    sectionId: 15,
    overlays: [
      {
        type: 'DocumentHighlighter',
        src: 'footage_vault/proofs/proof_alphafold_nature.jpg',
        startFrame: 0,
        durationFrames: 187,
        panStart: { x: 0, y: -2 },
        panEnd: { x: 0, y: 4 },
        zoomStart: 1.0,
        zoomEnd: 1.06,
        highlightBoxes: [
          { x: 5, y: 55, width: 82, height: 10, delay: 0, color: '#f5e642' },
        ],
        caption: 'Nature — Vol. 596, Pages 583–589',
        captionDetail: 'Jumper et al. · August 26, 2021',
        accentColor: '#4f948f',
        fromOffset: 0,
        duration: 187,
      } as DocumentHighlighterOverlay,
    ],
  },
  // ── Section 20: Isomorphic Labs (VERIFIED · startupfortune.com) ──────
  {
    sectionId: 20,
    overlays: [
      {
        type: 'DocumentHighlighter',
        src: 'footage_vault/proofs/proof_isomorphic_labs.jpg',
        startFrame: 0,
        durationFrames: 272,
        panStart: { x: 0, y: 0 },
        panEnd: { x: 0, y: 4 },
        zoomStart: 1.0,
        zoomEnd: 1.06,
        highlightBoxes: [
          { x: 5, y: 62, width: 82, height: 10, delay: 0, color: '#f5e642' },
        ],
        caption: 'Isomorphic Labs / WIRED Health London',
        captionDetail: 'Startup Fortune · April 2026',
        accentColor: '#c8a24d',
        fromOffset: 0,
        duration: 272,
      } as DocumentHighlighterOverlay,
    ],
  },
  // ── Section 39: FDA Approvals (VERIFIED · fda.gov) ───────────────────
  {
    sectionId: 39,
    overlays: [
      {
        type: 'DocumentHighlighter',
        src: 'footage_vault/proofs/proof_fda_ai_approvals.jpg',
        startFrame: 0,
        durationFrames: 335,
        panStart: { x: 0, y: -2 },
        panEnd: { x: 0, y: 4 },
        zoomStart: 1.0,
        zoomEnd: 1.06,
        highlightBoxes: [
          { x: 5, y: 60, width: 80, height: 10, delay: 0, color: '#f5e642' },
        ],
        caption: 'U.S. Food & Drug Administration · fda.gov',
        captionDetail: 'AI-Enabled Medical Devices List · Updated 2024',
        accentColor: '#4f948f',
        fromOffset: 0,
        duration: 335,
      } as DocumentHighlighterOverlay,
    ],
  },
  
  // ── NEW TIER 2 COMPONENTS ──
  {
    sectionId: 3,
    overlays: [{
      type: 'ChromaStatReveal',
      value: 'EVERY 3 MINS',
      label: 'A New Cancer Diagnosis',
      sublabel: 'India · 2024 · WHO',
      accentColor: '#b5453a',
      startFrame: 20,
      fromOffset: 15,
      duration: 160,
    } as ChromaStatRevealOverlay],
  },
  {
    sectionId: 30,
    overlays: [{
      type: 'ChromaStatReveal',
      value: '3.2%',
      label: '5-Year Survival Rate',
      sublabel: 'Pancreatic Cancer · Late Stage Detection',
      accentColor: '#b5453a',
      startFrame: 15,
      fromOffset: 10,
      duration: 160,
    } as ChromaStatRevealOverlay],
  },
  {
    sectionId: 35,
    overlays: [{
      type: 'BreakthroughBurst',
      fromValue: '5%',
      toValue: '60%',
      label: '5-Year Survival Improvement',
      accentColor: '#c8a24d',
      startFrame: 15,
      fromOffset: 10,
      duration: 160,
    } as BreakthroughBurstOverlay],
  },
  {
    sectionId: 16,
    overlays: [
      {
        type: 'FloatingInfoCard',
        icon: '🔬',
        value: '214M',
        label: 'Protein Structures Solved',
        sublabel: 'AlphaFold · overnight · 2021',
        accentColor: '#38d9c0',
        position: 'right',
        startFrame: 30,
        theme: 'dark',
        fromOffset: 60,
        duration: 200,
      } as FloatingInfoCardOverlay,
    ],
  },
];

export const ALL_OVERLAY_GROUPS = [...OVERLAY_GROUPS, ...DOCUMENT_OVERLAY_GROUPS];
export const OVERLAY_SECTION_IDS = new Set(ALL_OVERLAY_GROUPS.map(g => g.sectionId));

// ---------------------------------------------------------------------------
// Renderer: converts a descriptor to a React element
// ---------------------------------------------------------------------------
const renderOverlay = (ov: OverlayDescriptor, key: string): React.ReactElement | null => {
  switch (ov.type) {
    case 'SlamStat':
      return (
        <SlamStat
          key={key}
          value={ov.value}
          label={ov.label}
          startFrame={ov.startFrame}
          accentColor={ov.accentColor}
          valueColor={ov.valueColor}
        />
      );

    case 'WordStagger':
      return (
        <AbsoluteFill
          key={key}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 140px',
            pointerEvents: 'none',
          }}
        >
          <WordStagger
            text={ov.text}
            startFrame={ov.startFrame}
            color={ov.color}
            fontSize={ov.fontSize}
            staggerFrames={ov.staggerFrames}
          />
        </AbsoluteFill>
      );

    case 'CountUp':
      return (
        <AbsoluteFill
          key={key}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <CountUp
            to={ov.to}
            from={ov.from}
            startFrame={ov.startFrame}
            durationFrames={ov.durationFrames}
            prefix={ov.prefix}
            suffix={ov.suffix}
            fontSize={ov.fontSize}
            color={ov.color}
            label={ov.label}
            labelColor={ov.labelColor}
            accentColor={ov.accentColor}
          />
        </AbsoluteFill>
      );

    case 'BroadcastLowerThird':
      return (
        <AbsoluteFill key={key} style={{ pointerEvents: 'none' }}>
          <BroadcastLowerThird
            label={ov.label}
            headline={ov.headline}
            subline={ov.subline}
            accentColor={ov.accentColor}
            startFrame={ov.startFrame}
            durationFrames={ov.durationFrames}
          />
        </AbsoluteFill>
      );

    case 'WipeReveal':
      return (
        <AbsoluteFill
          key={key}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <WipeReveal
            text={ov.text}
            startFrame={ov.startFrame}
            color={ov.color}
            fontSize={ov.fontSize}
            fontWeight={ov.fontWeight}
          />
        </AbsoluteFill>
      );

    case 'GeoMapReveal':
      return (
        <GeoMapReveal
          key={key}
          label={ov.label}
          sublabel={ov.sublabel}
          startFrame={ov.startFrame}
          accentColor={ov.accentColor}
          mapSvgPath={ov.mapSvgPath}
        />
      );

    case 'LockAndKeyDiagram':
      return (
        <LockAndKeyDiagram
          key={key}
          startFrame={ov.startFrame}
          color={ov.color}
          lockColor={ov.lockColor}
        />
      );

    case 'DataBarChart':
      return (
        <DataBarChart
          key={key}
          data={ov.data}
          maxValue={ov.maxValue}
          startFrame={ov.startFrame}
          title={ov.title}
          formatValue={ov.formatValue}
        />
      );

    case 'TimelineCollapse':
      return (
        <TimelineCollapse
          key={key}
          startFrame={ov.startFrame}
          oldTime={ov.oldTime}
          newTime={ov.newTime}
        />
      );

    case 'SplitRingChart':
      return (
        <SplitRingChart
          key={key}
          startFrame={ov.startFrame}
          percentage={ov.percentage}
          label={ov.label}
          color={ov.color}
        />
      );

    case 'TrendLineChart':
      return (
        <TrendLineChart
          key={key}
          startFrame={ov.startFrame}
          points={ov.points}
          label={ov.label}
          endLabel={ov.endLabel}
        />
      );

    case 'ExponentialCounter':
      return (
        <ExponentialCounter
          key={key}
          startFrame={ov.startFrame}
          base={ov.base}
          targetExponent={ov.targetExponent}
        />
      );

    case 'BeforeAfterShift':
      return (
        <BeforeAfterShift
          key={key}
          startFrame={ov.startFrame}
          title={ov.title}
          beforeValue={ov.beforeValue}
          afterValue={ov.afterValue}
          beforeLabel={ov.beforeLabel}
          afterLabel={ov.afterLabel}
        />
      );

    // NEW RENDERERS
    case 'HookCounter':
      return (
        <HookCounter
          key={key}
          startFrame={ov.startFrame}
          topLabel={ov.topLabel}
          bigNumber={ov.bigNumber}
          bottomLabel={ov.bottomLabel}
          accentColor={ov.accentColor}
          numberColor={ov.numberColor}
        />
      );
      
    case 'ViralTextReveal':
      return (
        <ViralTextReveal
          key={key}
          lines={ov.lines}
          startFrame={ov.startFrame}
          accentLineIndex={ov.accentLineIndex}
          accentColor={ov.accentColor}
          fontSize={ov.fontSize}
          staggerFrames={ov.staggerFrames}
        />
      );
      
    case 'RetentionHook':
      return (
        <RetentionHook
          key={key}
          startFrame={ov.startFrame}
          questionText={ov.questionText}
          answerText={ov.answerText}
          accentColor={ov.accentColor}
        />
      );
      
    case 'ComparisonTable':
      return (
        <ComparisonTable
          key={key}
          startFrame={ov.startFrame}
          title={ov.title}
          beforeLabel={ov.beforeLabel}
          afterLabel={ov.afterLabel}
          rows={ov.rows}
          accentColor={ov.accentColor}
        />
      );
      
    case 'InfographicCallout':
      return (
        <InfographicCallout
          key={key}
          startFrame={ov.startFrame}
          durationFrames={ov.durationFrames}
          icon={ov.icon}
          value={ov.value}
          label={ov.label}
          sublabel={ov.sublabel}
          position={ov.position}
          accentColor={ov.accentColor}
          valueColor={ov.valueColor}
        />
      );
      
    case 'MoleculeOrbit':
      return (
        <MoleculeOrbit
          key={key}
          startFrame={ov.startFrame}
          color={ov.color}
          accentColor={ov.accentColor}
          label={ov.label}
          nodeCount={ov.nodeCount}
        />
      );
      
    case 'IndiaStateMap':
      return (
        <IndiaStateMap
          key={key}
          startFrame={ov.startFrame}
          pins={ov.pins}
          accentColor={ov.accentColor}
          title={ov.title}
        />
      );
      
    case 'StatTimeline':
      return (
        <StatTimeline
          key={key}
          startFrame={ov.startFrame}
          title={ov.title}
          milestones={ov.milestones}
          accentColor={ov.accentColor}
        />
      );

    case 'DocumentHighlighter':
      return (
        <AbsoluteFill key={key} style={{ pointerEvents: 'none' }}>
          <DocumentHighlighter
            src={ov.src}
            startFrame={ov.startFrame}
            durationFrames={ov.durationFrames}
            panStart={ov.panStart}
            panEnd={ov.panEnd}
            zoomStart={ov.zoomStart}
            zoomEnd={ov.zoomEnd}
            highlightBoxes={ov.highlightBoxes}
            caption={ov.caption}
            captionDetail={ov.captionDetail}
            accentColor={ov.accentColor}
          />
        </AbsoluteFill>
      );

    case 'PatientStoryCard':
      return (
        <PatientStoryCard
          key={key}
          startFrame={ov.startFrame}
          patientName={ov.patientName}
          storyText={ov.storyText}
          source={ov.source}
        />
      );

    case 'WHOStatBanner':
      return (
        <WHOStatBanner
          key={key}
          startFrame={ov.startFrame}
          orgLabel={ov.orgLabel}
          reportLabel={ov.reportLabel}
          statText={ov.statText}
        />
      );

    case 'SurvivalRateCompare':
      return (
        <SurvivalRateCompare
          key={key}
          startFrame={ov.startFrame}
          leftLabel={ov.leftLabel}
          leftCancerType={ov.leftCancerType}
          leftPercent={ov.leftPercent}
          leftDetail={ov.leftDetail}
          rightLabel={ov.rightLabel}
          rightCancerType={ov.rightCancerType}
          rightPercent={ov.rightPercent}
          rightDetail={ov.rightDetail}
          rightRevealDelayFrames={ov.rightRevealDelayFrames}
        />
      );

    case 'ChromaStatReveal':
      return (
        <ChromaStatReveal
          key={key}
          value={ov.value}
          label={ov.label}
          sublabel={ov.sublabel}
          startFrame={ov.startFrame}
          accentColor={ov.accentColor}
        />
      );

    case 'BreakthroughBurst':
      return (
        <BreakthroughBurst
          key={key}
          fromValue={ov.fromValue}
          toValue={ov.toValue}
          label={ov.label}
          startFrame={ov.startFrame}
          accentColor={ov.accentColor}
        />
      );

    case 'SVGLineChart':
      return (
        <SVGLineChart
          key={key}
          dataPoints={ov.dataPoints}
          labels={ov.labels}
          title={ov.title}
          endLabel={ov.endLabel}
          accentColor={ov.accentColor}
          startFrame={ov.startFrame}
          drawDuration={ov.drawDuration}
        />
      );

    case 'FloatingInfoCard':
      return (
        <FloatingInfoCard
          key={key}
          icon={ov.icon}
          value={ov.value}
          label={ov.label}
          sublabel={ov.sublabel}
          accentColor={ov.accentColor}
          position={ov.position}
          startFrame={ov.startFrame}
          theme={ov.theme}
        />
      );

    default:
      return null;
  }
};


// ---------------------------------------------------------------------------
// NewOverlays — main orchestrator composition
// ---------------------------------------------------------------------------
export const NewOverlays: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {ALL_OVERLAY_GROUPS.flatMap((group) => {
        const section = SECTIONS.find((s: { id: number }) => s.id === group.sectionId);
        if (!section) return null;
        
        const sectionStart = section.startFrame;

        return group.overlays.map((ov, ovIndex) => {
          const sequenceFrom = sectionStart + ov.fromOffset;
          const key = `section-${group.sectionId}-overlay-${ovIndex}`;
          
          // Let graphic animations play out for their intended smooth duration without getting chopped at sentence boundaries
          const clampedDuration = ov.duration;

          return (
            <Sequence
              key={key}
              from={sequenceFrom}
              durationInFrames={clampedDuration}
              layout="none"
            >
              {renderOverlay(ov, `${key}-inner`)}
            </Sequence>
          );
        });
      })}
    </AbsoluteFill>
  );
};
