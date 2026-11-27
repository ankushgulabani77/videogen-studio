// Scene1_TheProof.tsx — V2 WITH VIDEO BACKGROUNDS
// Every blank scene now has a relevant background video at 10-20% opacity
// Real data charts and paper screenshots float OVER the footage
// Vox / Johnny Harris / Wendover documentary feel

import React from 'react';
import {
  AbsoluteFill, Sequence, useVideoConfig, useCurrentFrame,
  spring, interpolate,
} from 'remotion';
import { DESIGN } from '../Design';
import { FastTransition } from '../components/FastTransition';
import { Citation } from '../components/Citation';
import { PaperHighlight } from '../components/PaperHighlight';
import { AIDetectionSplit } from '../components/AIDetectionSplit';
import { SurvivalBarChart, SurvivalCurveChart } from '../components/RealDataChart';
import { TimelineViz } from '../components/TimelineViz';
import { VideoBackground } from '../components/VideoBackground';
import { CITATIONS } from '../data/research-citations';

// ─── HELPERS ──────────────────────────────────────────────────────────────

/** Dark base + grid lines + optional colored bottom-gradient accent */
const DarkBg: React.FC<{ children: React.ReactNode; accent?: string }> = ({ children, accent }) => (
  <AbsoluteFill style={{
    background: DESIGN.colors.deepBlack,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage: `linear-gradient(${DESIGN.colors.gridLine} 1px, transparent 1px),
                        linear-gradient(90deg, ${DESIGN.colors.gridLine} 1px, transparent 1px)`,
      backgroundSize: '60px 60px', opacity: 0.5,
    }} />
    {accent && (
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 340,
        background: `linear-gradient(180deg, transparent, ${accent}18)`,
        pointerEvents: 'none',
      }} />
    )}
    {children}
  </AbsoluteFill>
);

/** Big animated hero text */
const BigText: React.FC<{
  line1: string; line2?: string; accent?: string;
  sub?: string; delay?: number;
}> = ({ line1, line2, accent, sub, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({ frame: Math.max(0, frame - delay), fps, config: DESIGN.animation.spring.smooth });
  return (
    <div style={{
      textAlign: 'center', position: 'relative', zIndex: 10,
      opacity: appear, transform: `translateY(${(1 - appear) * 32}px)`,
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
    }}>
      <div style={{
        fontFamily: DESIGN.fonts.sans, fontSize: 74, fontWeight: 900,
        color: DESIGN.colors.paper, lineHeight: 1.15,
        textShadow: '0 2px 40px rgba(0,0,0,0.8)',
      }}>{line1}</div>
      {line2 && (
        <div style={{
          fontFamily: DESIGN.fonts.sans, fontSize: 74, fontWeight: 900,
          color: accent ?? DESIGN.colors.aiOrange, lineHeight: 1.15,
          textShadow: `0 0 50px ${accent ?? DESIGN.colors.aiOrange}80`,
        }}>{line2}</div>
      )}
      {sub && (
        <div style={{
          fontFamily: DESIGN.fonts.mono, fontSize: 20, color: DESIGN.colors.warmGray,
          marginTop: 8, letterSpacing: '0.04em',
        }}>{sub}</div>
      )}
    </div>
  );
};

// ─── MAIN COMPOSITION ─────────────────────────────────────────────────────

export const Scene1_TheProof: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: DESIGN.colors.void }}>

      {/* ═══════════════════════════════════════════════════
          0:00–0:03  HOOK — cold open on cancer cell footage
      ═══════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <FastTransition color={DESIGN.colors.aiOrange} />
        <AbsoluteFill>
          {/* Cancer cells under microscope — dark tinted background */}
          <VideoBackground
            src="assets/broll/cancer_cells_microscope.mp4"
            dimAmount={0.72}
            tintColor={DESIGN.colors.aiOrange}
            brightness={0.55}
            saturation={0.7}
            blur={1}
            fadeInFrames={10}
          />
          <DarkBg accent={DESIGN.colors.aiOrange}>
            <BigText
              line1="What if AI could detect cancer"
              line2="years before doctors?"
              accent={DESIGN.colors.aiOrange}
              sub="MIT · Google DeepMind · Johns Hopkins — 2020–2023"
            />
          </DarkBg>
        </AbsoluteFill>
        <div data-sfx="whoosh" data-time="0.0" style={{ opacity: 0 }} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:03–0:06  "It already can." — lab background
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 3} durationInFrames={fps * 3}>
        <FastTransition color="#FFFFFF" />
        <AbsoluteFill>
          <VideoBackground
            src="assets/broll/lab_scientists.mp4"
            dimAmount={0.80}
            tintColor="#0066FF"
            brightness={0.5}
            saturation={0.6}
            startFrom={4}
            fadeInFrames={8}
          />
          <DarkBg accent={DESIGN.colors.doctorBlue}>
            <div style={{
              textAlign: 'center', position: 'relative', zIndex: 10,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20,
            }}>
              <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 16, color: DESIGN.colors.aiOrange,
                letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                MIT CSAIL · Mass General · 2023
              </div>
              <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 100, fontWeight: 900,
                color: DESIGN.colors.paper, lineHeight: 1,
                textShadow: '0 0 60px rgba(255,255,255,0.15)' }}>
                It already can.
              </div>
              <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 26, color: DESIGN.colors.warmGray, marginTop: 4 }}>
                27,292 real patients · 94% accuracy · 1–6 years early
              </div>
            </div>
          </DarkBg>
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:06–0:11  MIT SYBIL PAPER — MRI scanner background
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 6} durationInFrames={fps * 5}>
        <FastTransition color={DESIGN.colors.doctorBlue} />
        <AbsoluteFill>
          {/* MRI scanner slowly panning — blurred behind the paper */}
          <VideoBackground
            src="assets/broll/mri_hospital.mp4"
            dimAmount={0.88}
            brightness={0.4}
            saturation={0.3}
            blur={4}
            startFrom={2}
            fadeInFrames={6}
          />
          <PaperHighlight
            paperImage="assets/papers/mit-sybil-figure2.png"
            journalLabel="Journal of Clinical Oncology"
            yearLabel="Mikhael et al. · 2023"
            highlightBox={{ x: 580, y: 410, width: 760, height: 72 }}
            zoomFactor={1.7}
            zoomOriginX={52}
            zoomOriginY={55}
          />
        </AbsoluteFill>
        <Citation text={CITATIONS.mitSybil.text} delay={10} duration={fps * 4.5} />
        <div data-sfx="data-pop" data-time="6.0" style={{ opacity: 0 }} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:11–0:17  AI vs DOCTOR SPLIT — uses real CT scans
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 11} durationInFrames={fps * 6}>
        <FastTransition color={DESIGN.colors.aiOrange} />
        {/* AIDetectionSplit already shows real scan images — no extra BG needed */}
        <AIDetectionSplit />
        <Citation text="Scan: Anonymized lung CT (TCIA NSCLC dataset)" delay={20} duration={fps * 5} />
        <div data-sfx="tick" data-time="11.0" style={{ opacity: 0 }} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:17–0:23  TIMELINE — DNA/neural background
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 17} durationInFrames={fps * 6}>
        <FastTransition color={DESIGN.colors.successGreen} />
        <AbsoluteFill>
          <VideoBackground
            src="assets/broll/dna_animation.mp4"
            dimAmount={0.82}
            tintColor={DESIGN.colors.successGreen}
            brightness={0.45}
            saturation={0.5}
            startFrom={0}
            fadeInFrames={8}
          />
          <DarkBg accent={DESIGN.colors.successGreen}>
            <TimelineViz />
          </DarkBg>
        </AbsoluteFill>
        <Citation text={CITATIONS.mitSybil.text} delay={20} duration={fps * 5} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:23–0:30  SEER SURVIVAL BARS — hospital corridor BG
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 23} durationInFrames={fps * 7}>
        <FastTransition color={DESIGN.colors.doctorBlue} />
        <AbsoluteFill>
          <VideoBackground
            src="assets/broll/hospital_corridor.mp4"
            dimAmount={0.84}
            tintColor={DESIGN.colors.doctorBlue}
            brightness={0.4}
            saturation={0.5}
            startFrom={3}
            fadeInFrames={8}
          />
          <DarkBg accent={DESIGN.colors.doctorBlue}>
            <SurvivalBarChart />
          </DarkBg>
        </AbsoluteFill>
        <Citation text={CITATIONS.seer.text} delay={10} duration={fps * 6.5} />
        <div data-sfx="data-pop" data-time="23.0" style={{ opacity: 0 }} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:30–0:36  DEEPMIND PAPER — neural network BG
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 30} durationInFrames={fps * 6}>
        <FastTransition color={DESIGN.colors.aiOrange} />
        <AbsoluteFill>
          <VideoBackground
            src="assets/broll/neural_network_viz.mp4"
            dimAmount={0.88}
            brightness={0.4}
            saturation={0.3}
            blur={5}
            startFrom={1}
            fadeInFrames={6}
          />
          <PaperHighlight
            paperImage="assets/papers/deepmind-table1.png"
            journalLabel="Nature"
            yearLabel="McKinney et al. · 2020"
            highlightBox={{ x: 480, y: 380, width: 960, height: 80 }}
            zoomFactor={1.65}
            zoomOriginX={50}
            zoomOriginY={52}
          />
        </AbsoluteFill>
        <Citation text={CITATIONS.deepmind.text} delay={12} duration={fps * 5.5} />
        <div data-sfx="data-pop" data-time="30.0" style={{ opacity: 0 }} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:36–0:43  SURVIVAL CURVE — microscope cells BG
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 36} durationInFrames={fps * 7}>
        <FastTransition color={DESIGN.colors.successGreen} />
        <AbsoluteFill>
          <VideoBackground
            src="assets/broll/cancer_cells_microscope.mp4"
            dimAmount={0.86}
            tintColor={DESIGN.colors.successGreen}
            brightness={0.35}
            saturation={0.4}
            startFrom={8}
            fadeInFrames={8}
          />
          <DarkBg accent={DESIGN.colors.successGreen}>
            <SurvivalCurveChart />
          </DarkBg>
        </AbsoluteFill>
        <Citation text={CITATIONS.seer.text} delay={10} duration={fps * 6.5} />
      </Sequence>

      {/* ═══════════════════════════════════════════════════
          0:43–0:50  IMPACT "3×" — lab + DNA composite BG
      ═══════════════════════════════════════════════════ */}
      <Sequence from={fps * 43} durationInFrames={fps * 7}>
        <FastTransition color="#FFFFFF" />
        <AbsoluteFill>
          <VideoBackground
            src="assets/broll/lab_scientists.mp4"
            dimAmount={0.82}
            tintColor={DESIGN.colors.successGreen}
            brightness={0.45}
            saturation={0.6}
            startFrom={10}
            fadeInFrames={8}
          />
          <DarkBg accent={DESIGN.colors.successGreen}>
            <div style={{
              textAlign: 'center', position: 'relative', zIndex: 10,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28,
            }}>
              <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 15, color: DESIGN.colors.aiOrange,
                letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                The Bottom Line
              </div>
              <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 128, fontWeight: 900,
                color: DESIGN.colors.successGreen, lineHeight: 1,
                textShadow: `0 0 80px ${DESIGN.colors.successGreen}` }}>
                3×
              </div>
              <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 34, color: DESIGN.colors.paper,
                maxWidth: 960, lineHeight: 1.55, textAlign: 'center' }}>
                better survival odds when caught in{' '}
                <span style={{ color: DESIGN.colors.aiOrange, fontWeight: 900 }}>Stage I vs Stage IV</span>
              </div>
              <div style={{ display: 'flex', gap: 80, marginTop: 8 }}>
                {[
                  { val: '22%', label: 'Without early detection', color: DESIGN.colors.warningRed },
                  { val: '64%', label: 'With AI early detection', color: DESIGN.colors.successGreen },
                ].map(s => (
                  <div key={s.val} style={{ textAlign: 'center' }}>
                    <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 58, fontWeight: 900,
                      color: s.color, textShadow: `0 0 30px ${s.color}` }}>
                      {s.val}
                    </div>
                    <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 17,
                      color: DESIGN.colors.warmGray, marginTop: 6 }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DarkBg>
        </AbsoluteFill>
        <Citation text={CITATIONS.seer.text} delay={15} duration={fps * 6.5} />
        <div data-sfx="orchestral-hit" data-time="43.0" style={{ opacity: 0 }} />
      </Sequence>

    </AbsoluteFill>
  );
};
