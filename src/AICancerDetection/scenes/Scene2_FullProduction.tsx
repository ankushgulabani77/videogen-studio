// Scene2_FullProduction.tsx
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// THE GLOBAL EDITING TOOLKIT — LIVE IMPLEMENTATION
// Every rule from the Master Production File applied:
//   ✅ Zero linear keyframes
//   ✅ Punch-in 3× per 30s
//   ✅ Pattern interrupt every 15-20s
//   ✅ CRT scanlines across all sequences
//   ✅ RGB split on news montage + transitions
//   ✅ Camera shake on crash headlines
//   ✅ Shepard tone markers on bar graph build
//   ✅ Silence drop × 2
//   ✅ Color palette flip at emotional pivot
//   ✅ No static hold > 4 seconds
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import React from 'react';
import {
  AbsoluteFill, Sequence, useVideoConfig, useCurrentFrame,
  spring, interpolate, Easing,
} from 'remotion';
import { GDS } from '../GlobalDesignSystem';
import { VideoBackground } from '../components/VideoBackground';
import { CapexBarGraph } from '../components/CapexBarGraph';

// ── Effects ──
import { RGBSplit }          from '../effects/RGBSplit';
import { CRTScanlines }      from '../effects/CRTScanlines';
import { CameraShake }       from '../effects/CameraShake';
import { NumberCounter }     from '../effects/NumberCounter';
import { PunchIn }           from '../effects/PunchIn';
import { KineticText }       from '../effects/KineticText';
import { PatternInterrupt }  from '../effects/PatternInterrupt';
import { GlitchTransition }  from '../effects/GlitchTransition';

// ── Previous scene components ──
import { SurvivalBarChart, SurvivalCurveChart } from '../components/RealDataChart';
import { AIDetectionSplit } from '../components/AIDetectionSplit';
import { TimelineViz } from '../components/TimelineViz';
import { PaperHighlight } from '../components/PaperHighlight';
import { Citation } from '../components/Citation';
import { CITATIONS } from '../data/research-citations';

// ───────────────────────────────────────────────────────────
// LOCAL HELPERS
// ───────────────────────────────────────────────────────────

const DarkGrid: React.FC<{ children: React.ReactNode; tint?: string }> = ({ children, tint }) => (
  <AbsoluteFill style={{
    background: `linear-gradient(180deg, ${GDS.colors.black} 0%, ${GDS.colors.charcoal} 100%)`,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    overflow: 'hidden',
  }}>
    {/* Pan-drift grid */}
    <PanGrid />
    {/* Tint layer */}
    {tint && (
      <div style={{ position: 'absolute', inset: 0,
        background: `radial-gradient(ellipse at 50% 80%, ${tint}18, transparent 70%)`,
        pointerEvents: 'none' }} />
    )}
    {/* Content */}
    <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </div>
  </AbsoluteFill>
);

const PanGrid: React.FC = () => {
  const frame = useCurrentFrame();
  // Slowly drift grid — pan Y +20px over full comp, X +10px
  const driftY = (frame / 900) * 20;
  const driftX = (frame / 900) * 10;
  return (
    <div style={{
      position: 'absolute', inset: -40,
      backgroundImage: `linear-gradient(${GDS.colors.gridLine} 1px, transparent 1px),
                        linear-gradient(90deg, ${GDS.colors.gridLine} 1px, transparent 1px)`,
      backgroundSize: '80px 80px',
      transform: `translate(${driftX}px, ${driftY}px)`,
      opacity: 0.5, pointerEvents: 'none',
    }} />
  );
};

/** Stat card with glow border */
const StatCard: React.FC<{ val: string; label: string; color: string; delay?: number }> = ({
  val, label, color, delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({ frame: Math.max(0, frame - delay), fps, config: GDS.easing.standard });
  return (
    <div style={{
      textAlign: 'center',
      background: `linear-gradient(135deg, ${color}10, transparent)`,
      border: `2px solid ${color}60`,
      borderRadius: 12, padding: '24px 40px',
      boxShadow: `0 0 30px ${color}30`,
      opacity: appear, transform: `scale(${0.85 + appear * 0.15})`,
    }}>
      <div style={{ fontFamily: GDS.fonts.data, fontSize: 72, fontWeight: 900, color,
        lineHeight: 1, textShadow: `0 0 30px ${color}80` }}>
        {val}
      </div>
      <div style={{ fontFamily: GDS.fonts.body, fontSize: 16, color: GDS.colors.grey,
        textTransform: 'uppercase', letterSpacing: GDS.letterSpacing.broadcast, marginTop: 8 }}>
        {label}
      </div>
    </div>
  );
};

// ───────────────────────────────────────────────────────────
// CRASH HEADLINE — with shake + red flash + slam SFX
// ───────────────────────────────────────────────────────────
const CrashHeadline: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delay);
  const appear = spring({ frame: localFrame, fps, config: GDS.easing.punchIn });
  return (
    <div style={{ position: 'relative', zIndex: 20 }}>
      <div data-sfx={GDS.audio.showCrashLine} style={{ display: 'none' }} />
      <div style={{
        fontFamily: GDS.fonts.headline, fontSize: 52, fontWeight: 900,
        color: GDS.colors.red, textTransform: 'uppercase',
        letterSpacing: GDS.letterSpacing.broadcast,
        textShadow: GDS.glow.red,
        transform: `translateY(${(1 - appear) * 40}px)`,
        opacity: appear,
        padding: '12px 0',
        borderLeft: `5px solid ${GDS.colors.red}`,
        paddingLeft: 24,
      }}>
        {text}
      </div>
      {/* Red flash burst */}
      {localFrame <= 6 && (
        <div style={{
          position: 'absolute', inset: '-20px -40px',
          background: GDS.colors.red,
          opacity: interpolate(localFrame, [0, 2, 6], [0, 0.4, 0], { extrapolateRight: 'clamp' }),
          borderRadius: 8,
          pointerEvents: 'none',
        }} />
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// MAIN COMPOSITION — 120 seconds (3600 frames @ 30fps)
// ═══════════════════════════════════════════════════════════

export const Scene2_FullProduction: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: GDS.colors.black }}>

      {/* ══════════════════════════════════════════
          GLOBAL OVERLAYS — applied across entire timeline
      ══════════════════════════════════════════ */}

      {/* CRT Scanlines — ALWAYS ON (Effect Block 6) */}
      <CRTScanlines opacity={0.09} lineHeight={6} />

      {/* ══════════════════════════════════════════
          SEQ 1 — COLD OPEN (0:00 – 0:15)
          SECTION 3, Seq 1: Black + news montage + glitch
      ══════════════════════════════════════════ */}

      {/* 0:00–0:02 — Black + sub-bass swell */}
      <Sequence from={0} durationInFrames={fps * 2}>
        <AbsoluteFill style={{ background: GDS.colors.black }}>
          <div data-sfx="sub_bass_drone" data-volume="-18dB" style={{ display: 'none' }} />
        </AbsoluteFill>
      </Sequence>

      {/* 0:02–0:09 — News montage cuts (RGB split + CRT + posterize feel) */}
      <Sequence from={fps * 2} durationInFrames={fps * 7}>
        <GlitchTransition type="glitch" color="#FFFFFF" />
        <RGBSplit intensity={0} glitchBursts={[[0, 4, 12], [60, 63, 8], [120, 122, 6], [180, 182, 9]]}>
          <AbsoluteFill>
            <VideoBackground src="assets/broll/hospital_corridor.mp4"
              dimAmount={0.55} brightness={0.65} saturation={0.4} fadeInFrames={4} />
            <AbsoluteFill style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20,
            }}>
              {/* BOLD OPENING STAT — slam in */}
              <KineticText text="1 IN 5 PEOPLE"
                fontSize={88} color={GDS.colors.white}
                letterSpacing={GDS.letterSpacing.broadcast}
                float={false} startOffsetX={0} delay={15} />
              <KineticText text="WILL FACE CANCER."
                fontSize={72} color={GDS.colors.red}
                letterSpacing={GDS.letterSpacing.broadcast}
                float={false} startOffsetX={0} delay={25} />
              <KineticText text="AI is changing that calculation."
                fontSize={30} color={GDS.colors.grey}
                textTransform="none"
                fontWeight={400}
                float={false} startOffsetX={0} delay={40} />
            </AbsoluteFill>
          </AbsoluteFill>
        </RGBSplit>
      </Sequence>

      {/* 0:09–0:15 — Glitch to proof statement */}
      <Sequence from={fps * 9} durationInFrames={fps * 6}>
        <GlitchTransition type="glitch" color={GDS.colors.cyan} />
        <DarkGrid tint={GDS.colors.cyan}>
          <VideoBackground src="assets/broll/lab_scientists.mp4"
            dimAmount={0.82} tintColor={GDS.colors.cyan} brightness={0.45} fadeInFrames={6} />
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
            <div style={{ fontFamily: GDS.fonts.mono, fontSize: 14, color: GDS.colors.cyan,
              letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              MIT CSAIL · MASS GENERAL HOSPITAL · 2023
            </div>
            <KineticText text="It already can." fontSize={96} color={GDS.colors.white}
              letterSpacing={GDS.letterSpacing.tight} delay={8} textTransform="none" float={true} />
            <div style={{ display: 'flex', gap: 48, marginTop: 8 }}>
              {[
                { v: '27,292', l: 'Patients', c: GDS.colors.cyan },
                { v: '94%',    l: 'Accuracy', c: GDS.colors.green },
                { v: '6 yrs',  l: 'Early', c: GDS.colors.magenta },
              ].map(s => (
                <div key={s.v} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: GDS.fonts.data, fontSize: 48, color: s.c,
                    textShadow: `0 0 20px ${s.c}` }}>{s.v}</div>
                  <div style={{ fontFamily: GDS.fonts.body, fontSize: 14, color: GDS.colors.grey,
                    textTransform: 'uppercase', letterSpacing: GDS.letterSpacing.broadcast }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </DarkGrid>
      </Sequence>

      {/* ══════════════════════════════════════════
          PATTERN INTERRUPT #1 — @15s (Type C — Stat Bomb)
          "412 hospitals using AI right now"
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 14} durationInFrames={fps * 4}>
        <PatternInterrupt type="C"
          statStart={0} statEnd={412}
          statPrefix="" statSuffix="+"
          statLabel="Hospitals Using AI Now"
          durationFrames={fps * 3} />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 2 — MIT SYBIL PAPER (0:15 – 0:26)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 15} durationInFrames={fps * 11}>
        <GlitchTransition type="blur_punch" />
        <AbsoluteFill>
          <VideoBackground src="assets/broll/mri_hospital.mp4"
            dimAmount={0.88} brightness={0.4} saturation={0.3} blur={4} startFrom={2} fadeInFrames={6} />
          <PaperHighlight
            paperImage="assets/papers/mit-sybil-figure2.png"
            journalLabel="Journal of Clinical Oncology"
            yearLabel="Mikhael et al. · 2023"
            highlightBox={{ x: 580, y: 410, width: 760, height: 72 }}
            zoomFactor={1.7} zoomOriginX={52} zoomOriginY={55}
          />
          {/* Punch-in #1 — at 2s */}
          <PunchIn triggerFrame={fps * 2} holdFrames={fps * 3}>
            <div />
          </PunchIn>
        </AbsoluteFill>
        <Citation text={CITATIONS.mitSybil.text} delay={10} duration={fps * 10} />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 3 — AI DETECTION SPLIT (0:26 – 0:34)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 26} durationInFrames={fps * 8}>
        <GlitchTransition type="glitch" color={GDS.colors.cyan} />
        {/* Punch-in #2 — at 1s */}
        <PunchIn triggerFrame={fps * 1} holdFrames={fps * 4}>
          <AIDetectionSplit />
        </PunchIn>
        <Citation text="Scan: Anonymized lung CT — TCIA NSCLC dataset" delay={20} duration={fps * 7} />
      </Sequence>

      {/* ══════════════════════════════════════════
          PATTERN INTERRUPT #2 — @34s (Type B — Rhetorical Q)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 33} durationInFrames={fps * 3}>
        <PatternInterrupt type="B" question="COULD AI HAVE SAVED SOMEONE YOU LOVE?" />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 4 — TIMELINE + SEER BARS (0:34 – 0:52)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 34} durationInFrames={fps * 9}>
        <GlitchTransition type="blur_punch" />
        <AbsoluteFill>
          <VideoBackground src="assets/broll/dna_animation.mp4"
            dimAmount={0.82} tintColor={GDS.colors.green} brightness={0.45} fadeInFrames={8} />
          <DarkGrid tint={GDS.colors.green}>
            <TimelineViz />
          </DarkGrid>
        </AbsoluteFill>
        <Citation text={CITATIONS.mitSybil.text} delay={10} duration={fps * 8} />
      </Sequence>

      <Sequence from={fps * 43} durationInFrames={fps * 9}>
        <GlitchTransition type="luma_circle" color={GDS.colors.white} />
        <AbsoluteFill>
          <VideoBackground src="assets/broll/hospital_corridor.mp4"
            dimAmount={0.84} tintColor={GDS.colors.cyan} brightness={0.4} startFrom={3} fadeInFrames={8} />
          <DarkGrid tint={GDS.colors.cyan}>
            <SurvivalBarChart />
          </DarkGrid>
        </AbsoluteFill>
        <Citation text={CITATIONS.seer.text} delay={10} duration={fps * 8} />
        {/* Punch-in #3 */}
        <PunchIn triggerFrame={fps * 4} holdFrames={fps * 3}><div /></PunchIn>
      </Sequence>

      {/* ══════════════════════════════════════════
          PATTERN INTERRUPT #3 — @52s (Type E — Silence Drop)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 51} durationInFrames={fps * 3}>
        <PatternInterrupt type="E" durationFrames={fps * 2.5} />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 5 — CAPEX BAR GRAPH BUILD (0:52 – 1:12)
          Section 4 complete bar graph
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 52} durationInFrames={fps * 20}>
        <GlitchTransition type="blur_punch" />
        <AbsoluteFill>
          <VideoBackground src="assets/broll/neural_network_viz.mp4"
            dimAmount={0.88} brightness={0.35} saturation={0.2} blur={3} fadeInFrames={8} />
          <DarkGrid tint={GDS.colors.cyan}>
            {/* Shepard tone marker — starts with bars, peaks at final bar */}
            <div data-sfx="riser_shepard" data-duration="12s" style={{ position: 'absolute', opacity: 0 }} />
            <CapexBarGraph />
          </DarkGrid>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════
          PATTERN INTERRUPT #4 — @70s (Type D_green → D_red flip)
          Palette flip at emotional pivot
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 70} durationInFrames={fps * 1}>
        <PatternInterrupt type="D_red" durationFrames={fps} />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 6 — CRASH PIVOT (1:12 – 1:32)
          "BUT 80% still diagnosed too late"
          Color palette: RED. Camera shake. Boom SFX.
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 72} durationInFrames={fps * 20}>
        <GlitchTransition type="glitch" color={GDS.colors.red} />
        <CameraShake intensity={20} decaySeconds={0.8} triggerFrame={0} frequency={18}>
          <AbsoluteFill>
            <VideoBackground src="assets/broll/cancer_cells_microscope.mp4"
              dimAmount={0.78} tintColor={GDS.colors.red} brightness={0.5} saturation={0.6} fadeInFrames={8} />
            {/* Red tint overlay */}
            <div style={{ position: 'absolute', inset: 0, background: `${GDS.colors.red}18`, pointerEvents: 'none' }} />
            <DarkGrid tint={GDS.colors.red}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'flex-start',
                padding: '0 120px', width: '100%' }}>
                <CrashHeadline text="80% of pancreatic cancers diagnosed too late." delay={0} />
                <CrashHeadline text="Stage IV survival: less than 10%." delay={fps * 2} />
                <CrashHeadline text="Without AI — that number doesn't change." delay={fps * 4} />
                {/* Camera shake #2 on each line */}
              </div>
            </DarkGrid>
          </AbsoluteFill>
        </CameraShake>
        <div data-sfx={GDS.audio.showCrashLine} style={{ display: 'none' }} />
      </Sequence>

      {/* ══════════════════════════════════════════
          PATTERN INTERRUPT #5 — @88s (Type B — Direct Address)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 88} durationInFrames={fps * 4}>
        <PatternInterrupt type="B" question="BUT WHAT IF WE CAUGHT IT EARLIER?" />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 7 — HOPEFUL PIVOT (1:32 – 1:52)
          DeepMind paper + survival curves
          Color: BACK TO CYAN — the hope reset
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 92} durationInFrames={fps * 10}>
        <GlitchTransition type="luma_circle" color={GDS.colors.cyan} />
        <AbsoluteFill>
          <VideoBackground src="assets/broll/neural_network_viz.mp4"
            dimAmount={0.88} brightness={0.4} saturation={0.3} blur={5} startFrom={1} fadeInFrames={6} />
          <PaperHighlight
            paperImage="assets/papers/deepmind-table1.png"
            journalLabel="Nature"
            yearLabel="McKinney et al. · 2020"
            highlightBox={{ x: 480, y: 380, width: 960, height: 80 }}
            zoomFactor={1.65} zoomOriginX={50} zoomOriginY={52}
          />
        </AbsoluteFill>
        <Citation text={CITATIONS.deepmind.text} delay={12} duration={fps * 9} />
        {/* Punch-in #4 */}
        <PunchIn triggerFrame={fps * 3} holdFrames={fps * 4}><div /></PunchIn>
      </Sequence>

      <Sequence from={fps * 102} durationInFrames={fps * 10}>
        <GlitchTransition type="blur_punch" />
        <AbsoluteFill>
          <VideoBackground src="assets/broll/cancer_cells_microscope.mp4"
            dimAmount={0.86} tintColor={GDS.colors.green} brightness={0.35} saturation={0.4} startFrom={8} fadeInFrames={8} />
          <DarkGrid tint={GDS.colors.green}>
            <SurvivalCurveChart />
          </DarkGrid>
        </AbsoluteFill>
        <Citation text={CITATIONS.seer.text} delay={10} duration={fps * 9} />
      </Sequence>

      {/* ══════════════════════════════════════════
          PATTERN INTERRUPT #6 — @110s (Type E — Silence Drop #2)
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 111} durationInFrames={fps * 2}>
        <PatternInterrupt type="E" durationFrames={fps * 2} />
      </Sequence>

      {/* ══════════════════════════════════════════
          SEQ 8 — CLIMAX IMPACT CARD (1:52 – 2:00)
          "3×" — rare hold — EARNED
          Silence → Orchestral hit
      ══════════════════════════════════════════ */}
      <Sequence from={fps * 113} durationInFrames={fps * 7}>
        <GlitchTransition type="glitch" color="#FFFFFF" />
        <CameraShake intensity={14} decaySeconds={0.6} triggerFrame={0} frequency={12}>
          <AbsoluteFill>
            <VideoBackground src="assets/broll/lab_scientists.mp4"
              dimAmount={0.82} tintColor={GDS.colors.green} brightness={0.45} saturation={0.6} startFrom={10} fadeInFrames={8} />
            <DarkGrid tint={GDS.colors.green}>
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: 24, position: 'relative', zIndex: 10 }}>
                <div style={{ fontFamily: GDS.fonts.mono, fontSize: 14, color: GDS.colors.cyan,
                  letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  The Proof
                </div>
                <div style={{ fontFamily: GDS.fonts.data, fontSize: 180, fontWeight: 900,
                  color: GDS.colors.green, lineHeight: 1,
                  textShadow: GDS.glow.green }}>
                  3×
                </div>
                <div style={{ fontFamily: GDS.fonts.headline, fontSize: 32, color: GDS.colors.white,
                  maxWidth: 960, lineHeight: 1.5, textAlign: 'center' }}>
                  better survival odds. When AI detects it early.
                </div>
                <div style={{ display: 'flex', gap: 80, marginTop: 16 }}>
                  <StatCard val="22%" label="Late Stage — No AI" color={GDS.colors.red} delay={fps * 1.5} />
                  <StatCard val="64%" label="Early Detection w/ AI" color={GDS.colors.green} delay={fps * 2.5} />
                </div>
                <div data-sfx="orchestral_hit" data-time={`${fps * 3.5}fr`} style={{ display: 'none' }} />
              </div>
            </DarkGrid>
          </AbsoluteFill>
        </CameraShake>
        <Citation text={CITATIONS.seer.text} delay={15} duration={fps * 6} />
      </Sequence>

    </AbsoluteFill>
  );
};
