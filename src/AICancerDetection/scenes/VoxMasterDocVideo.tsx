// VoxMasterDocVideo.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🎬 COMPLETE VIDEO PRODUCTION MASTER COMPOSITION v3.0
// VOX-Style | Light Mode | Full Asset-Mapped | 3–5 Second Cut Rule
// Total Duration: 300 Seconds (9000 Frames @ 30fps)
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

// ── CLINICAL FRAMED IMAGE ──
const FramedImage: React.FC<{
  src: string;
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

// ── CLINICAL FRAMED VIDEO ──
const FramedVideo: React.FC<{
  src: string;
  startFrom?: number;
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

// ── WORLD MAP DOT REVEAL (ANIM 10) ──
const WorldMapDots: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dots = [
    { x: 480, y: 340, name: 'Mass General Hospital', city: 'Boston, USA', delay: 0 },
    { x: 960, y: 280, name: 'Karolinska Institute', city: 'Stockholm, Sweden', delay: 18 },
    { x: 1420, y: 440, name: 'NTU Hospital', city: 'Taipei, Taiwan', delay: 36 },
  ];

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Img
        src={staticFile('assets/images/world_map_hospitals.jpg')}
        style={{
          width: '92%',
          height: '75%',
          objectFit: 'cover',
          borderRadius: 12,
          border: `2px solid ${VOX.colors.borderLight}`,
          filter: 'brightness(1.15) saturate(0.7)',
        }}
      />

      {dots.map((d, i) => {
        const local = Math.max(0, frame - d.delay);
        const scale = spring({ frame: local, fps, config: VOX.easing.standard });
        if (local <= 0) return null;

        return (
          <div key={i} style={{ position: 'absolute', left: d.x, top: d.y, transform: `scale(${scale})` }}>
            {/* Outer pulse */}
            <div
              style={{
                position: 'absolute',
                left: -12,
                top: -12,
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: `3px solid ${VOX.colors.red}`,
                opacity: Math.max(0, 1 - (local % 30) / 30),
              }}
            />
            {/* Dot */}
            <div style={{ width: 20, height: 20, borderRadius: '50%', backgroundColor: VOX.colors.red }} />
            {/* Label Card */}
            <div
              style={{
                position: 'absolute',
                top: 28,
                left: -60,
                backgroundColor: VOX.colors.bgPure,
                border: `2px solid ${VOX.colors.borderLight}`,
                borderRadius: 8,
                padding: '8px 14px',
                boxShadow: VOX.shadows.card,
                whiteSpace: 'nowrap',
              }}
            >
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 16, fontWeight: 700, color: VOX.colors.textPrimary }}>{d.name}</div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 13, color: VOX.colors.textTertiary }}>{d.city}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ── LIGHT SURVIVAL LINE CHART ──
const VoxSurvivalChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const line1 = spring({ frame: Math.max(0, frame - 10), fps, config: VOX.easing.chartDraw, durationInFrames: 25 });
  const line2 = spring({ frame: Math.max(0, frame - 22), fps, config: VOX.easing.chartDraw, durationInFrames: 25 });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ fontFamily: VOX.fonts.headline, fontSize: 32, fontWeight: 700, color: VOX.colors.textPrimary }}>
        5-Year Survival Rates: AI Early Detection vs. Current Standard
      </div>

      <svg width={920} height={420} style={{ backgroundColor: VOX.colors.bgPure, borderRadius: 12, border: `1px solid ${VOX.colors.borderLight}`, padding: 20 }}>
        {[0, 25, 50, 75, 100].map((t) => {
          const y = 350 - (t / 100) * 300;
          return (
            <g key={t}>
              <line x1={60} y1={y} x2={860} y2={y} stroke={VOX.colors.gridLine} strokeWidth={1} />
              <text x={45} y={y + 4} textAnchor="end" fill={VOX.colors.textTertiary} fontSize={14} fontFamily={VOX.fonts.body}>{t}%</text>
            </g>
          );
        })}

        <line x1={60} y1={350} x2={860} y2={350} stroke={VOX.colors.gridAxis} strokeWidth={2} />
        {['Stage I', 'Stage II', 'Stage III', 'Stage IV'].map((st, i) => (
          <text key={st} x={160 + i * 220} y={380} textAnchor="middle" fill={VOX.colors.textSecondary} fontSize={16} fontFamily={VOX.fonts.body} fontWeight={600}>{st}</text>
        ))}

        {/* AI Line (Green) */}
        <path
          d="M 160 70 L 380 115 L 600 160 L 820 235"
          fill="none"
          stroke={VOX.colors.green}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={900}
          strokeDashoffset={900 * (1 - line1)}
        />

        {/* Standard Line (Red) */}
        <path
          d="M 160 140 L 380 215 L 600 275 L 820 320"
          fill="none"
          stroke={VOX.colors.red}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={900}
          strokeDashoffset={900 * (1 - line2)}
        />
      </svg>
    </div>
  );
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🎬 VOX MASTER DOCUMENTARY COMPOSITION (300 SECONDS = 9000 FRAMES)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const VoxMasterDocVideo: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure }}>

      {/* ══════════════════════════════════════════════════════════
          SCENE 1: HOOK — THE PROBLEM (0:00 – 0:45) [1350 Frames]
      ══════════════════════════════════════════════════════════ */}

      {/* 0:00 – 0:03 — Opening Card */}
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

      {/* 0:03 – 0:06 — Hospital Corridor Context */}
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
          rightMedia={<FramedVideo src="assets/video/hospital_corridor.mp4" startFrom={2} />}
        />
        <VoxCitation text="WHO Global Cancer Report 2023" />
      </Sequence>

      {/* 0:06 – 0:10 — Cell Microscope Footage */}
      <Sequence from={fps * 6} durationInFrames={fps * 4}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 48, fontWeight: 800, color: VOX.colors.textPrimary }}>
                What if AI could change this?
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                That's exactly what researchers are testing.
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/cancer_cells_microscope.mp4" startFrom={1} />}
        />
      </Sequence>

      {/* 0:10 – 0:13 — Stat Cards Reveal */}
      <Sequence from={fps * 10} durationInFrames={fps * 3}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 48 }}>
          <VoxStatCard number="94.4%" label="AI Detection Accuracy" color={VOX.colors.red} subtext="MIT Sybil Study (JCO 2023)" delay={0} />
          <VoxStatCard number="5.7%" label="Reduction in False Positives" color={VOX.colors.green} subtext="DeepMind Mammography (Nature 2020)" delay={8} />
        </AbsoluteFill>
      </Sequence>

      {/* 0:13 – 0:16 — MRI Hospital Scanner */}
      <Sequence from={fps * 13} durationInFrames={fps * 3}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FramedVideo src="assets/video/mri_hospital.mp4" startFrom={2} height="65%" />
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 36, fontWeight: 700, color: VOX.colors.textPrimary }}>
              AI doesn't get tired. <VoxUnderline text="It doesn't miss." delay={10} color={VOX.colors.red} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 0:16 – 0:45 — Continued Hook Story Bridge */}
      <Sequence from={fps * 16} durationInFrames={fps * 29}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                Early detection changes everything.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                Catching tumors before symptoms appear <VoxUnderline text="multiplies survival by 3×." delay={14} color={VOX.colors.green} />
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/hospital_corridor.mp4" startFrom={6} />}
        />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 2: CHAPTER 1 — THE SCIENCE (0:45 – 1:30) [1350 Frames]
      ══════════════════════════════════════════════════════════ */}

      {/* 0:45 – 0:48 — Chapter 1 Title Card */}
      <Sequence from={fps * 45} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 1" title="Understanding What AI Is Actually Detecting" color={VOX.colors.red} />
      </Sequence>

      {/* 0:48 – 0:52 — DNA Animation Genomics */}
      <Sequence from={fps * 48} durationInFrames={fps * 4}>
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
          rightMedia={<FramedVideo src="assets/video/dna_animation.mp4" startFrom={0} />}
        />
      </Sequence>

      {/* 0:52 – 0:56 — DNA Strand 3.2B Base Pairs */}
      <Sequence from={fps * 52} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FramedVideo src="assets/video/dna_strand_animation.mp4" startFrom={3} height="60%" />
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

      {/* 0:56 – 1:00 — 3-Panel Organ CT Grid */}
      <Sequence from={fps * 56} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
          <div style={{ fontFamily: VOX.fonts.headline, fontSize: 40, fontWeight: 800, color: VOX.colors.textPrimary }}>
            AI can screen for 7 different cancer types
          </div>
          <div style={{ display: 'flex', gap: 32 }}>
            <VoxCard padding="16px" delay={0}>
              <FramedImage src="assets/images/lung_ct_scan.jpg" maxWidth={360} />
              <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 18, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Lung CT</div>
            </VoxCard>
            <VoxCard padding="16px" delay={8}>
              <FramedImage src="assets/images/colon_ct_scan.jpg" maxWidth={360} />
              <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 18, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Colorectal CT</div>
            </VoxCard>
            <VoxCard padding="16px" delay={16}>
              <FramedImage src="assets/images/pancreas_ct_scan.jpg" maxWidth={360} />
              <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 18, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Pancreatic CT</div>
            </VoxCard>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 1:00 – 1:04 — Mammogram + Brain MRI Side by Side */}
      <Sequence from={fps * 60} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 48 }}>
          <VoxCard padding="20px" delay={0}>
            <FramedImage src="assets/images/breast_mammogram.jpg" maxWidth={440} />
            <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 22, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Breast Cancer Screening</div>
          </VoxCard>
          <VoxCard padding="20px" delay={10}>
            <FramedImage src="assets/images/brain_mri_clean.jpg" maxWidth={440} />
            <div style={{ textAlign: 'center', fontFamily: VOX.fonts.body, fontSize: 22, fontWeight: 700, marginTop: 8, color: VOX.colors.textSecondary }}>Brain Tumor Screening</div>
          </VoxCard>
        </AbsoluteFill>
      </Sequence>

      {/* 1:04 – 1:30 — Continued Genomics Science Bridge */}
      <Sequence from={fps * 64} durationInFrames={fps * 26}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 42, fontWeight: 800, color: VOX.colors.textPrimary }}>
                High-dimensional pattern recognition.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                Algorithms analyze billions of pixel features simultaneously.
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/cancer_cells_microscope.mp4" startFrom={5} />}
        />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 3: CHAPTER 2 — MIT SYBIL (1:30 – 2:30) [1800 Frames]
      ══════════════════════════════════════════════════════════ */}

      {/* 1:30 – 1:33 — Chapter 2 Title Card */}
      <Sequence from={fps * 90} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 2" title="The AI Models That Are Already Saving Lives" color={VOX.colors.blue} />
      </Sequence>

      {/* 1:33 – 1:37 — Neural Network Architecture */}
      <Sequence from={fps * 93} durationInFrames={fps * 4}>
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
          rightMedia={<FramedVideo src="assets/video/neural_network_viz.mp4" startFrom={1} />}
        />
      </Sequence>

      {/* 1:37 – 1:41 — MIT Sybil Paper Highlight */}
      <Sequence from={fps * 97} durationInFrames={fps * 4}>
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

      {/* 1:41 – 1:45 — AUC Score Counter Reveal */}
      <Sequence from={fps * 101} durationInFrames={fps * 4.5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: VOX.fonts.headline, fontSize: 36, color: VOX.colors.textSecondary, marginBottom: 24 }}>
            Validation across 27,292 real patients...
          </div>
          <VoxStatCard number="0.944 AUC" label="Prediction Accuracy across 1–6 Year Window" color={VOX.colors.red} delay={0} />
        </AbsoluteFill>
      </Sequence>

      {/* 1:45.5 – 1:49.5 — Lung CT Scan AI Reveal */}
      <Sequence from={fps * 105.5} durationInFrames={fps * 4.5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure }}>
          <AIDetectionSplit />
        </AbsoluteFill>
        <VoxCitation text="Anonymized Lung CT Scan (TCIA NSCLC Dataset)" />
      </Sequence>

      {/* 1:49.5 – 1:53.5 — Brain MRI Reveal */}
      <Sequence from={fps * 110} durationInFrames={fps * 4.5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <VoxCard width={1000} padding="30px" style={{ textAlign: 'center' }}>
            <FramedImage src="assets/images/brain_mri_ai_detected.jpg" maxWidth={800} />
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 30, fontWeight: 700, color: VOX.colors.red, marginTop: 16 }}>
              AI Flags 2.3mm Brain Lesion — Stage 1 Treatable
            </div>
          </VoxCard>
        </AbsoluteFill>
      </Sequence>

      {/* 1:53.5 – 1:57.5 — Lab Scientists B-Roll */}
      <Sequence from={fps * 114.5} durationInFrames={fps * 4}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                The AI isn't guessing.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                It was trained on patterns from millions of real scans.
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/lab_scientists.mp4" startFrom={2} />}
        />
      </Sequence>

      {/* 1:57.5 – 2:30 — Continued MIT Sybil Section Bridge */}
      <Sequence from={fps * 118.5} durationInFrames={fps * 31.5}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 42, fontWeight: 800, color: VOX.colors.textPrimary }}>
                Validated across independent hospital networks.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                From Mass General in Boston to Chang Gung in Taiwan.
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/mri_hospital.mp4" startFrom={1} />}
        />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 4: CHAPTER 3 — DEEPMIND (2:30 – 3:20) [1500 Frames]
      ══════════════════════════════════════════════════════════ */}

      {/* 2:30 – 2:33 — Chapter 3 Title Card */}
      <Sequence from={fps * 150} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 3" title="Google DeepMind vs. The Best Radiologists in the World" color={VOX.colors.blue} />
      </Sequence>

      {/* 2:33 – 2:37 — DeepMind Nature Table 1 Highlight */}
      <Sequence from={fps * 153} durationInFrames={fps * 4}>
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

      {/* 2:37 – 2:41 — Mammogram False Positive Reduction */}
      <Sequence from={fps * 157} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 48 }}>
          <VoxStatCard number="-5.7%" label="False Positives Reduced" color={VOX.colors.green} subtext="Google DeepMind Mammography" delay={0} />
          <VoxStatCard number="-9.4%" label="False Negatives Reduced" color={VOX.colors.blue} subtext="Nature 2020 Study" delay={10} />
        </AbsoluteFill>
      </Sequence>

      {/* 2:41 – 2:45 — Hospital Patient Screening */}
      <Sequence from={fps * 161} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FramedVideo src="assets/video/mri_hospital.mp4" startFrom={4} height="65%" />
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 34, fontWeight: 700, color: VOX.colors.textPrimary }}>
              This isn't theoretical. <VoxUnderline text="Patients are being screened right now." delay={10} color={VOX.colors.red} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 2:45 – 3:20 — Continued DeepMind Section Bridge */}
      <Sequence from={fps * 165} durationInFrames={fps * 35}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                Outperforming individual experts.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                Reducing workload for radiologists while boosting diagnostic accuracy.
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/lab_scientists.mp4" startFrom={0} />}
        />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 5: CHAPTER 4 — GLOBAL TRIALS (3:20 – 4:10) [1500 Frames]
      ══════════════════════════════════════════════════════════ */}

      {/* 3:20 – 3:23 — Chapter 4 Title Card */}
      <Sequence from={fps * 200} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 4" title="Where This Is Already Happening — Right Now" color={VOX.colors.green} />
      </Sequence>

      {/* 3:23 – 3:28 — World Map Dot Reveal */}
      <Sequence from={fps * 203} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure }}>
          <WorldMapDots />
        </AbsoluteFill>
        <VoxCitation text="Global AI Clinical Trial Registries 2023" />
      </Sequence>

      {/* 3:28 – 3:32 — Survival Rate Line Chart */}
      <Sequence from={fps * 208} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <VoxSurvivalChart />
        </AbsoluteFill>
        <VoxCitation text={CITATIONS.seer.text} />
      </Sequence>

      {/* 3:32 – 3:36 — Hospital Corridor Stage 1 Jump */}
      <Sequence from={fps * 212} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FramedVideo src="assets/video/hospital_corridor.mp4" startFrom={3} height="65%" />
          <div style={{ marginTop: 24, textAlign: 'center', maxWidth: 1100 }}>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 34, fontWeight: 700, color: VOX.colors.textPrimary }}>
              For Stage I patients, 5-year survival jumps from <span style={{ color: VOX.colors.red }}>10%</span> to <span style={{ color: VOX.colors.green }}>over 90%</span>.
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 3:36 – 4:10 — Continued Global Clinical Trials Bridge */}
      <Sequence from={fps * 216} durationInFrames={fps * 34}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                Over 200,000 active trial participants.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                Translating laboratory breakthroughs into standard clinical practice.
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/mri_hospital.mp4" startFrom={0} />}
        />
      </Sequence>

      {/* ══════════════════════════════════════════════════════════
          SCENE 6: CHAPTER 5 — THE FUTURE (4:10 – 5:00) [1500 Frames]
      ══════════════════════════════════════════════════════════ */}

      {/* 4:10 – 4:13 — Chapter 5 Title Card */}
      <Sequence from={fps * 250} durationInFrames={fps * 3}>
        <VoxChapterCard chapterNum="CHAPTER 5" title="The Future: AI That Detects Cancer Before Symptoms Exist" color={VOX.colors.purple} />
      </Sequence>

      {/* 4:13 – 4:18 — Future City Tech B-Roll Climax */}
      <Sequence from={fps * 253} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <FramedVideo src="assets/video/scene_06_future_city_tech.mp4" startFrom={5} height="70%" />
          <div style={{ marginTop: 24, textAlign: 'center' }}>
            <div style={{ fontFamily: VOX.fonts.display, fontSize: 44, fontWeight: 900, color: VOX.colors.textPrimary }}>
              By 2030, AI could screen entire populations annually.
            </div>
            <div style={{ fontFamily: VOX.fonts.headline, fontSize: 32, color: VOX.colors.purple, marginTop: 8 }}>
              <VoxUnderline text="For less than the cost of a blood test." delay={14} color={VOX.colors.purple} />
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 4:18 – 4:22 — DNA + Neural Net Technology Synthesis */}
      <Sequence from={fps * 258} durationInFrames={fps * 4}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgPure, display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
          <FramedVideo src="assets/video/dna_strand_animation.mp4" startFrom={2} width="46%" height="75%" />
          <FramedVideo src="assets/video/neural_network_viz.mp4" startFrom={1} width="46%" height="75%" />
        </AbsoluteFill>
      </Sequence>

      {/* 4:22 – 4:27 — Final 3-Card Stat Wall */}
      <Sequence from={fps * 262} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ backgroundColor: VOX.colors.bgOff, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32 }}>
          <div style={{ fontFamily: VOX.fonts.display, fontSize: 48, fontWeight: 900, color: VOX.colors.textPrimary }}>
            The evidence is already here.
          </div>
          <div style={{ display: 'flex', gap: 36 }}>
            <VoxStatCard number="0.944 AUC" label="MIT Sybil Accuracy" color={VOX.colors.red} subtext="JCO 2023" delay={0} />
            <VoxStatCard number="-9.4%" label="False Negatives Reduced" color={VOX.colors.blue} subtext="Nature 2020" delay={8} />
            <VoxStatCard number="+80%" label="Survival Improvement" color={VOX.colors.green} subtext="Stage 1 SEER Data" delay={16} />
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 4:27 – 4:30 — Closing CTA Bookend */}
      <Sequence from={fps * 267} durationInFrames={fps * 33}>
        <VoxSplitScreen
          leftContent={
            <>
              <div style={{ fontFamily: VOX.fonts.headline, fontSize: 44, fontWeight: 800, color: VOX.colors.textPrimary }}>
                AI won't solve cancer alone.
              </div>
              <div style={{ fontFamily: VOX.fonts.body, fontSize: 26, color: VOX.colors.textSecondary, marginTop: 12 }}>
                But it will give us something we've never had before:
              </div>
              <div style={{ fontFamily: VOX.fonts.display, fontSize: 88, fontWeight: 900, color: VOX.colors.red, marginTop: 16 }}>
                <VoxUnderline text="Time." delay={16} color={VOX.colors.red} />
              </div>
            </>
          }
          rightMedia={<FramedVideo src="assets/video/cancer_cells_microscope.mp4" startFrom={10} />}
        />
      </Sequence>

    </AbsoluteFill>
  );
};
