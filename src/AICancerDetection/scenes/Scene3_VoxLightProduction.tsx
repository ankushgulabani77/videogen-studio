// Scene3_VoxLightProduction.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🎬 COMPLETE VIDEO PRODUCTION MASTER SCENE v3.0 (VOX LIGHT MODE)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// Pure Light Mode (#FFFFFF, #F4F4F4, #EEF2FF)
// 3–5 Second Cut Discipline
// Asset-Mapped for exact B-roll & Research Papers
// Staggered text (zero overlap), Yellow Underlines (#F5C518)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useVideoConfig,
  useCurrentFrame,
  spring,
  interpolate,
  Video,
  Img,
  staticFile,
} from 'remotion';

import { VOX } from '../VoxDesignSystem';
import {
  VoxUnderline,
  VoxCard,
  VoxChapterCard,
  VoxSplitScreen,
  VoxStatCard,
  VoxCitation,
} from '../VoxComponents';

import { PaperHighlight } from '../components/PaperHighlight';
import { AIDetectionSplit } from '../components/AIDetectionSplit';
import { CITATIONS } from '../data/research-citations';

// ── HELPER: FRAMED IMAGE WITH CLINICAL BORDER (NO RAW RECTANGLES) ──
const VoxFramedImage: React.FC<{
  src: string;
  alt?: string;
  maxWidth?: string | number;
  maxHeight?: string | number;
  delay?: number;
}> = ({ src, maxWidth = '90%', maxHeight = '85%', delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({ frame: Math.max(0, frame - delay), fps, config: VOX.easing.cardUp });

  return (
    <div
      style={{
        backgroundColor: VOX.colors.bgPure,
        border: `2px solid ${VOX.colors.borderLight}`,
        borderRadius: 12,
        boxShadow: VOX.shadows.card,
        padding: 12,
        maxWidth,
        maxHeight,
        opacity: appear,
        transform: `scale(${0.92 + appear * 0.08})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          maxWidth: '100%',
          maxHeight: '100%',
          objectFit: 'contain',
          borderRadius: 6,
        }}
      />
    </div>
  );
};

// ── HELPER: FRAMED B-ROLL VIDEO ──
const VoxVideoFrame: React.FC<{
  src: string;
  startFrom?: number;
  aspectRatio?: string;
  width?: string | number;
  height?: string | number;
}> = ({ src, startFrom = 0, width = '92%', height = '88%' }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 12,
        overflow: 'hidden',
        border: `2px solid ${VOX.colors.borderLight}`,
        boxShadow: VOX.shadows.card,
        backgroundColor: VOX.colors.bgPure,
      }}
    >
      <Video
        src={staticFile(src)}
        startFrom={Math.round(startFrom * 30)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
        loop
      />
    </div>
  );
};

// ── HELPER: LIGHT MODE SURVIVAL CURVE CHART ──
const LightSurvivalChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress1 = spring({ frame: Math.max(0, frame - 10), fps, config: VOX.easing.chartDraw, durationInFrames: 25 });
  const lineProgress2 = spring({ frame: Math.max(0, frame - 22), fps, config: VOX.easing.chartDraw, durationInFrames: 25 });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div
        style={{
          fontFamily: VOX.fonts.headline,
          fontSize: 32,
          fontWeight: 700,
          color: VOX.colors.textPrimary,
        }}
      >
        5-Year Survival Rates: AI Early Detection vs. Current Standard
      </div>

      <svg width={900} height={420} style={{ backgroundColor: VOX.colors.bgPure, borderRadius: 12, border: `1px solid ${VOX.colors.borderLight}`, padding: 20 }}>
        {/* Grid lines */}
        {[0, 25, 50, 75, 100].map((tick) => {
          const y = 350 - (tick / 100) * 300;
          return (
            <g key={tick}>
              <line x1={60} y1={y} x2={840} y2={y} stroke={VOX.colors.gridLine} strokeWidth={1} />
              <text x={45} y={y + 4} textAnchor="end" fill={VOX.colors.textTertiary} fontSize={14} fontFamily={VOX.fonts.body}>
                {tick}%
              </text>
            </g>
          );
        })}

        {/* X Axis */}
        <line x1={60} y1={350} x2={840} y2={350} stroke={VOX.colors.gridAxis} strokeWidth={2} />
        {['Stage I', 'Stage II', 'Stage III', 'Stage IV'].map((stage, i) => (
          <text key={stage} x={150 + i * 210} y={380} textAnchor="middle" fill={VOX.colors.textSecondary} fontSize={16} fontFamily={VOX.fonts.body} fontWeight={600}>
            {stage}
          </text>
        ))}

        {/* Green AI Early Detection Line */}
        <path
          d={`M 150 70 L 360 115 L 570 160 L 780 235`}
          fill="none"
          stroke={VOX.colors.green}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={900}
          strokeDashoffset={900 * (1 - lineProgress1)}
        />

        {/* Red Current Standard Line */}
        <path
          d={`M 150 140 L 360 215 L 570 275 L 780 320`}
          fill="none"
          stroke={VOX.colors.red}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={900}
          strokeDashoffset={900 * (1 - lineProgress2)}
        />
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MAIN COMPOSITION: VOX LIGHT MODE (150 Seconds @ 30FPS = 4500 Frames)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const Scene3_VoxLightProduction: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure }}>

      {/* ══════════════════════════════════════════════════════════
          SCENE 1: HOOK — THE PROBLEM (0:00 – 0:45)
      ══════════════════════════════════════════════════════════ */}

      {/* 0:00 – 0:03 — Opening White Card */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <VoxCard width={1100} padding="40px 60px" style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 56, fontWeight: 800, color: VOX.colors.textPrimary, lineHeight: 1.25 }}>
              Every year, 10 million people die from cancer.
            </div>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 38, fontWeight: 700, color: VOX.colors.red, marginTop: 16 }}>
              Most of them didn't have to.
            </div>
          </VoxCard>
        </AbsoluteFill>
      </Sequence>

      {/* 0:03 – 0:06 — Split Screen: Hospital Corridor B-Roll */}
      <Sequence from={fps * 3} durationInFrames={fps * 3}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                Standard screening catches cancer...
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 32, fontWeight: 600, color: VOX.colors.red, marginTop: 12 }}>
                <VoxUnderline text="too late, in 40% of cases." delay={10} color={VOX.colors.red} />
              </div>
            </>
          }
          rightMedia={<VoxVideoFrame src="assets/broll/hospital_corridor.mp4" startFrom={2} />}
        />
        <VoxCitation text="WHO Global Cancer Report 2023" />
      </Sequence>

      {/* 0:06 – 0:10 — Cancer Cells Microscope B-Roll */}
      <Sequence from={fps * 6} durationInFrames={fps * 4}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: VOX.fontSizes.headline, fontWeight: 800, color: VOX.colors.textPrimary }}>
                What if AI could change this?
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                That's exactly what researchers are testing right now.
              </div>
            </>
          }
          rightMedia={<VoxVideoFrame src="assets/broll/cancer_cells_microscope.mp4" startFrom={1} />}
        />
      </Sequence>

      {/* 0:10 – 0:13 — Stat Cards: 94.4% and 5.7% */}
      <Sequence from={fps * 10} durationInFrames={fps * 3}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 48 }}>
          <VoxStatCard number="94.4%" label="AI Detection Accuracy" color={VOX.colors.red} subtext="MIT Sybil Study (JCO 2023)" delay={0} />
          <VoxStatCard number="5.7%" label="False Positive Reduction" color={VOX.colors.green} subtext="DeepMind Mammography (Nature 2020)" delay={8} />
        </AbsoluteFill>
      </Sequence>

      {/* 0:13 – 0:16 — MRI Hospital Scanner B-Roll */}
      <Sequence from={fps * 13} durationInFrames={fps * 3}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <VoxVideoFrame src="assets/broll/mri_hospital.mp4" startFrom={2} height="65%" />
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 36, fontWeight: 700, color: VOX.colors.textPrimary }}>
              AI doesn't get tired. <VoxUnderline text="It doesn't miss." delay={10} color={VOX.colors.red} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 2: CHAPTER 1 — THE SCIENCE (0:16 – 0:45)
      ══════════════════════════════════════════════════════════ */}

      {/* 0:16 – 0:19 — Chapter 1 Title Card */}
      <Sequence from={fps * 16} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 1" title="Understanding What AI Is Actually Detecting" color={VOX.colors.red} />
      </Sequence>

      {/* 0:19 – 0:23 — DNA Animation Genomics Intro */}
      <Sequence from={fps * 19} durationInFrames={fps * 4}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                Cancer begins with a <VoxUnderline text="mutation." delay={10} />
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                A single cell's DNA replication goes wrong.
              </div>
            </>
          }
          rightMedia={<VoxVideoFrame src="assets/broll/dna_animation.mp4" startFrom={0} />}
        />
      </Sequence>

      {/* 0:23 – 0:27 — DNA Strand 3.2 Billion Base Pairs */}
      <Sequence from={fps * 23} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <VoxVideoFrame src="assets/broll/dna_strand_animation.mp4" startFrom={3} height="60%" />
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.display, fontSize: 48, fontWeight: 900, color: VOX.colors.textPrimary }}>
              The human genome has 3.2 billion base pairs.
            </div>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 32, color: VOX.colors.red, marginTop: 8 }}>
              <VoxUnderline text="AI reads every single one." delay={12} color={VOX.colors.red} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 0:27 – 0:31 — 3-Panel Organ CT Scans */}
      <Sequence from={fps * 27} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <div style={{ fontFamily: VOX.fonts.headline, fontSize: 40, fontWeight: 800, color: VOX.colors.textPrimary }}>
            AI can screen for multiple cancer types simultaneously
          </div>
          <div style={{ display: 'flex', gap: 32 }}>
            <VoxCard padding="16px" delay={0}>
              <VoxFramedImage src="assets/scans/lung-ct-clean.png" maxWidth={360} />
              <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 18, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Lung CT Scan</div>
            </VoxCard>
            <VoxCard padding="16px" delay={8}>
              <VoxFramedImage src="assets/papers/mit-sybil-figure2.png" maxWidth={360} />
              <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 18, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>ROC Curve Data</div>
            </VoxCard>
            <VoxCard padding="16px" delay={16}>
              <VoxFramedImage src="assets/papers/deepmind-table1.png" maxWidth={360} />
              <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 18, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Mammography Data</div>
            </VoxCard>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 3: CHAPTER 2 — MIT SYBIL (0:31 – 1:05)
      ══════════════════════════════════════════════════════════ */}

      {/* 0:31 – 0:34 — Chapter 2 Title Card */}
      <Sequence from={fps * 31} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 2" title="The AI Models That Are Already Saving Lives" color={VOX.colors.blue} />
      </Sequence>

      {/* 0:34 – 0:38 — Neural Network Viz */}
      <Sequence from={fps * 34} durationInFrames={fps * 4}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 48, fontWeight: 800, color: VOX.colors.textPrimary }}>
                MIT built Sybil.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 28, color: VOX.colors.textSecondary, marginTop: 12 }}>
                Trained on <VoxUnderline text="15,000 patient CT scans." delay={10} color={VOX.colors.purple} />
              </div>
            </>
          }
          rightMedia={<VoxVideoFrame src="assets/broll/neural_network_viz.mp4" startFrom={1} />}
        />
      </Sequence>

      {/* 0:38 – 0:42 — MIT Sybil Research Paper Highlight */}
      <Sequence from={fps * 38} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PaperHighlight
            paperImage="assets/papers/mit-sybil-figure2.png"
            journalLabel="Journal of Clinical Oncology"
            yearLabel="Mikhael et al. · 2023"
            highlightBox={{ x: 580, y: 410, width: 760, height: 72 }}
            zoomFactor={1.6}
          />
        </AbsoluteFill>
        <VoxCitation text={CITATIONS.mitSybil.text} />
      </Sequence>

      {/* 0:42 – 0:46 — AI Detection Split Screen View */}
      <Sequence from={fps * 42} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure }}>
          <AIDetectionSplit />
        </AbsoluteFill>
        <VoxCitation text="Anonymized Lung CT Scan (TCIA NSCLC Dataset)" />
      </Sequence>

      {/* 0:46 – 0:50 — Research Lab Scientists B-Roll */}
      <Sequence from={fps * 46} durationInFrames={fps * 4}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                The AI isn't guessing.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                It identifies micro-patterns <VoxUnderline text="invisible to human eyes." delay={12} color={VOX.colors.blue} />
              </div>
            </>
          }
          rightMedia={<VoxVideoFrame src="assets/broll/lab_scientists.mp4" startFrom={2} />}
        />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 4: CHAPTER 3 — DEEPMIND (1:05 – 1:25)
      ══════════════════════════════════════════════════════════ */}

      {/* 1:05 – 1:08 — Chapter 3 Title Card */}
      <Sequence from={fps * 65} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 3" title="Google DeepMind vs. The Best Radiologists" color={VOX.colors.purple} />
      </Sequence>

      {/* 1:08 – 1:12 — DeepMind Nature Table 1 Highlight */}
      <Sequence from={fps * 68} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PaperHighlight
            paperImage="assets/papers/deepmind-table1.png"
            journalLabel="Nature"
            yearLabel="McKinney et al. · 2020"
            highlightBox={{ x: 480, y: 380, width: 960, height: 80 }}
            zoomFactor={1.6}
          />
        </AbsoluteFill>
        <VoxCitation text={CITATIONS.deepmind.text} />
      </Sequence>

      {/* 1:12 – 1:16 — Survival Rate Line Chart (Light Mode) */}
      <Sequence from={fps * 72} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <LightSurvivalChart />
        </AbsoluteFill>
        <VoxCitation text={CITATIONS.seer.text} />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 5: CHAPTER 4 — FUTURE & CONCLUSION (1:25 – 1:50)
      ══════════════════════════════════════════════════════════ */}

      {/* 1:25 – 1:28 — Chapter 4 Title Card */}
      <Sequence from={fps * 85} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 4" title="The Future: Early Screening for Everyone" color={VOX.colors.green} />
      </Sequence>

      {/* 1:28 – 1:33 — Future City Tech B-Roll Climax */}
      <Sequence from={fps * 88} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <VoxVideoFrame src="assets/broll/scene_06_future_city_tech.mp4" startFrom={5} height="70%" />
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.display, fontSize: 44, fontWeight: 900, color: VOX.colors.textPrimary }}>
              AI won't replace doctors.
            </div>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 36, color: VOX.colors.green, marginTop: 8 }}>
              <VoxUnderline text="It gives them the power to save millions." delay={12} color={VOX.colors.green} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 1:33 – 1:38 — Final 3× Impact Card Callout */}
      <Sequence from={fps * 93} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgBlue, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <div style={{ fontFamily: VOX.fonts.body, fontSize: 20, fontWeight: 800, color: VOX.colors.blue, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
            The Bottom Line
          </div>
          <div style={{ fontFamily: VOX.fonts.display, fontSize: 140, fontWeight: 900, color: VOX.colors.green, lineHeight: 1 }}>
            3×
          </div>
          <div style={{ fontFamily: VOX.fonts.headline, fontSize: 36, fontWeight: 700, color: VOX.colors.textPrimary, textAlign: 'center', maxWidth: 880 }}>
            Higher survival odds when cancer is detected at Stage I vs Stage IV
          </div>
          <div style={{ display: 'flex', gap: 48, marginTop: 12 }}>
            <VoxStatCard number="22%" label="Without Early AI" color={VOX.colors.red} delay={10} />
            <VoxStatCard number="64%" label="With AI Early Detection" color={VOX.colors.green} delay={18} />
          </div>
        </AbsoluteFill>
        <VoxCitation text="NCI SEER Cancer Statistics 2023" />
      </Sequence>

    </AbsoluteFill>
  );
};
