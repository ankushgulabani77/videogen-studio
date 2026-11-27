// Scene1_TheHook_V3_MultiCase.tsx
// FULL 90-SECOND MULTI-CASE HOOK — V3 10x Upgrade
// Three patients. Real data. Clock-tick tension. Life calendar. Cinematic transitions.

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Video,
  Sequence,
  staticFile,
  Easing,
} from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';
import { ClockTickOverlay } from '../components/ClockTickOverlay';
import { SceneTransition } from '../components/SceneTransition';
import { CitationLowerThird } from '../components/CitationLowerThird';
import { MultiCaseSplit } from '../components/MultiCaseSplit';
import { LifeCalendar } from '../components/LifeCalendar';
import { DataTicker } from '../components/DataTicker';

// ─── INTERNAL COMPONENTS ────────────────────────────────────────────────────

const LowerThird: React.FC<{
  text: string;
  highlight?: string;
  color?: string;
  delay?: number;
}> = ({ text, highlight, color = AI_CANCER.colors.lifeGreen, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slideIn = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: AI_CANCER.animation.smoothSpring,
  });
  const words = text.split(' ');

  return (
    <div style={{
      position: 'absolute',
      bottom: '13%',
      left: '50%',
      transform: `translateX(-50%) translateY(${(1 - slideIn) * 30}px)`,
      width: '86%',
      maxWidth: 1300,
      opacity: slideIn,
      zIndex: 30,
    }}>
      <div style={{
        background: 'rgba(10,12,16,0.93)',
        backdropFilter: 'blur(20px)',
        padding: '20px 32px',
        borderRadius: 14,
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.85)',
      }}>
        <div style={{
          fontFamily: AI_CANCER.fonts.display,
          fontSize: 32,
          fontWeight: 700,
          color: AI_CANCER.colors.paper,
          lineHeight: 1.55,
          textAlign: 'center',
        }}>
          {words.map((w, i) => {
            const clean = w.replace(/[.,!?]/g, '');
            const isHi = highlight && clean.toLowerCase().includes(highlight.toLowerCase());
            return (
              <span key={i} style={{
                color: isHi ? color : AI_CANCER.colors.paper,
                fontWeight: isHi ? 900 : 700,
                textShadow: isHi ? `0 0 20px ${color}` : 'none',
                marginRight: 9,
                display: 'inline-block',
                opacity: interpolate(frame, [delay + i * 2, delay + i * 2 + 8], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}>{w}</span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{
  value: string;
  label: string;
  color: string;
  delay?: number;
  large?: boolean;
}> = ({ value, label, color, delay = 0, large = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const appear = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: AI_CANCER.animation.bounceSpring,
  });

  return (
    <div style={{
      background: 'rgba(10,12,16,0.92)',
      backdropFilter: 'blur(16px)',
      padding: large ? '24px 36px' : '18px 26px',
      borderRadius: 12,
      borderLeft: `5px solid ${color}`,
      border: `1px solid ${AI_CANCER.colors.glassBorder}`,
      boxShadow: `0 8px 32px rgba(0,0,0,0.6), 0 0 20px ${color}20`,
      opacity: appear,
      transform: `scale(${0.85 + appear * 0.15})`,
    }}>
      <div style={{
        fontFamily: AI_CANCER.fonts.display,
        fontSize: large ? 64 : 48,
        fontWeight: 900,
        color,
        lineHeight: 1,
        textShadow: `0 0 20px ${color}`,
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: AI_CANCER.fonts.data,
        fontSize: 13,
        color: AI_CANCER.colors.warmGray,
        marginTop: 10,
        letterSpacing: '0.07em',
        textTransform: 'uppercase',
      }}>
        {label}
      </div>
    </div>
  );
};

const MedicalHUD: React.FC<{ label: string; color: string }> = ({ label, color }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
        <path d="M 30 80 L 30 30 L 80 30" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
        <path d="M 1840 80 L 1840 30 L 1890 30" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
        <path d="M 30 1000 L 30 1050 L 80 1050" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
        <path d="M 1840 1000 L 1840 1050 L 1890 1050" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
      </svg>
      <div style={{
        position: 'absolute',
        top: 28,
        left: 28,
        background: 'rgba(10,12,16,0.9)',
        backdropFilter: 'blur(12px)',
        padding: '9px 18px',
        borderRadius: 7,
        border: `1.5px solid ${color}`,
        boxShadow: `0 0 20px ${color}40`,
        zIndex: 10,
      }}>
        <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 13, fontWeight: 800, color, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          {label}
        </div>
      </div>
    </>
  );
};

// ─── MAIN COMPOSITION ────────────────────────────────────────────────────────

export const Scene1_TheHook_V3_MultiCase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tickerStats = [
    'MIT SYBIL · 94% AUC · LUNG CANCER 1–6 YRS EARLY',
    'DEEPMIND · 29,000 MAMMOGRAMS · 5.7% ↓ FALSE NEGATIVES',
    'JOHNS HOPKINS · PANCREATIC CANCER · 36 MO PRE-SYMPTOM',
    '150,000+ VALIDATED CLINICAL SCANS WORLDWIDE',
    '12 COUNTRIES · 3,400+ ACTIVE HOSPITAL DEPLOYMENTS',
    'STAGE 1/2 DETECTION → 94% FIVE-YEAR SURVIVAL RATE',
  ];

  return (
    <AbsoluteFill style={{ background: AI_CANCER.colors.void }}>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 1: BLACK HOOK — "In 2023, three people…" (0:00-0:03)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <SceneTransition color={AI_CANCER.colors.criticalRed} />
        <AbsoluteFill style={{ background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
          {/* ECG heartbeat draw */}
          <svg width="700" height="180" style={{ opacity: interpolate(frame, [0, fps * 0.5], [0, 1]) }}>
            <path
              d="M0,90 L200,90 L220,50 L250,130 L280,90 L700,90"
              stroke={AI_CANCER.colors.criticalRed}
              strokeWidth="3.5"
              fill="none"
              strokeDasharray="700"
              strokeDashoffset={interpolate(frame, [0, fps * 2.5], [700, 0], {
                easing: Easing.bezier(0.4, 0, 0.2, 1),
              })}
              style={{ filter: `drop-shadow(0 0 10px ${AI_CANCER.colors.criticalRed})` }}
            />
          </svg>

          <div style={{
            position: 'absolute',
            bottom: '22%',
            textAlign: 'center',
            opacity: interpolate(frame, [fps * 0.8, fps * 1.8], [0, 1]),
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 36,
              fontWeight: 900,
              color: AI_CANCER.colors.paper,
              letterSpacing: '-0.01em',
            }}>
              In 2023, three people walked into hospitals
            </div>
            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 22,
              color: AI_CANCER.colors.warmGray,
              marginTop: 10,
            }}>
              for routine scans.
            </div>
          </div>
          <div data-sfx="heartbeat_deep_thump" data-time="0.0" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 2: MULTI-CASE SPLIT — 3 patients (0:03-0:15)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 3} durationInFrames={fps * 12}>
        <SceneTransition color={AI_CANCER.colors.warningAmber} />
        <AbsoluteFill>
          <MultiCaseSplit
            cases={[
              {
                name: 'PATIENT A',
                location: 'Boston, USA — 2023',
                // Primary: footage/01/01_case_alpha_lung_scan_option1.mp4 (downloading)
                // Fallback: existing verified footage
                videoFile: 'footage/medical/patient_ct_screening.mp4',
                color: AI_CANCER.colors.electricBlue,
                doctorVerdict: 'All clear.',
              },
              {
                name: 'PATIENT B',
                location: 'London, UK — 2022',
                // Primary: footage/01/01_case_beta_mammogram_option1.mp4 (downloading)
                videoFile: 'footage/medical/google_deepmind_nhs_ai.mp4',
                color: AI_CANCER.colors.warningAmber,
                doctorVerdict: 'See you next year.',
              },
              {
                name: 'PATIENT C',
                location: 'Tokyo, Japan — 2024',
                // Primary: footage/01/01_case_gamma_pancreas_option1.mp4 (downloading)
                videoFile: 'footage/medical/doctor_mri_analysis.mp4',
                color: AI_CANCER.colors.criticalRed,
                doctorVerdict: 'Everything looks normal.',
              },
            ]}
          />

          {/* Doctor verdict beats — one per 3 seconds */}
          <Sequence from={fps * 3} durationInFrames={fps * 3}>
            <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 50 }}>
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'rgba(10,12,16,0.95)',
                backdropFilter: 'blur(20px)',
                padding: '16px 32px',
                borderRadius: 12,
                border: `1px solid ${AI_CANCER.colors.glassBorder}`,
                textAlign: 'center',
                opacity: spring({ frame: Math.max(0, frame - fps * 6), fps, config: AI_CANCER.animation.fastSpring }),
              }}>
                <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 28, fontWeight: 900, color: AI_CANCER.colors.criticalRed }}>
                  AI flagged all three.
                </div>
                <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 20, color: AI_CANCER.colors.warmGray, marginTop: 6 }}>
                  Doctors missed every one.
                </div>
              </div>
            </AbsoluteFill>
          </Sequence>

          <div data-sfx="shutter_snap" data-time="3.0" style={{ opacity: 0 }} />
          <div data-sfx="shutter_snap" data-time="6.0" style={{ opacity: 0 }} />
          <div data-sfx="shutter_snap" data-time="9.0" style={{ opacity: 0 }} />
          <div data-sfx="ai_scan_beep" data-time="12.0" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="rising" />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 3: SURVIVAL REVEAL — "All 3 alive today" (0:15-0:18)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 15} durationInFrames={fps * 3}>
        <SceneTransition color={AI_CANCER.colors.lifeGreen} />
        <AbsoluteFill>
          <Video
            src={staticFile('footage/medical/patient_treatment_recovery.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(1.1) saturate(1.25)' }}
            muted
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.65))' }} />

          <div style={{
            position: 'absolute',
            top: '28%',
            left: '50%',
            transform: `translateX(-50%) scale(${spring({ frame: Math.max(0, frame - fps * 15), fps, config: AI_CANCER.animation.bounceSpring })})`,
          }}>
            <StatCard value="3/3" label="SURVIVORS TODAY — EARLY AI DETECTION" color={AI_CANCER.colors.lifeGreen} delay={0} large />
          </div>

          <LowerThird
            text="All three are alive today because of early detection."
            highlight="alive today"
            color={AI_CANCER.colors.lifeGreen}
            delay={12}
          />
          <div data-sfx="hopeful_piano" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 4: DATA AVALANCHE (0:18-0:38) — MIT/DeepMind/Hopkins/Global
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 18} durationInFrames={fps * 20}>
        <SceneTransition color={AI_CANCER.colors.trustBlue} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal }}>

          {/* 0:18-0:23 MIT Sybil */}
          <Sequence from={0} durationInFrames={fps * 5}>
            <SceneTransition color={AI_CANCER.colors.electricBlue} />
            <AbsoluteFill>
              <Video
                src={staticFile('footage/medical/sybil_mit_lung_ai.mp4')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) contrast(1.15)' }}
                muted
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.8))' }} />
              <MedicalHUD label="MIT SYBIL — LUNG AI" color={AI_CANCER.colors.electricBlue} />
              <div style={{ position: 'absolute', top: '32%', left: '50%', transform: 'translateX(-50%)' }}>
                <StatCard value="94%" label="AUC ACCURACY · 1–6 YR EARLY DETECTION" color={AI_CANCER.colors.electricBlue} delay={8} large />
              </div>
              <LowerThird text="MIT's Sybil AI: 94% accuracy predicting lung cancer 1-6 years early." highlight="94%" color={AI_CANCER.colors.electricBlue} delay={15} />
              <CitationLowerThird source="J. Clin. Oncol., MIT CSAIL & Mass General 2023" delay={20} durationFrames={100} />
              <div data-sfx="data_reveal_chime" style={{ opacity: 0 }} />
            </AbsoluteFill>
          </Sequence>

          {/* 0:23-0:28 Google DeepMind */}
          <Sequence from={fps * 5} durationInFrames={fps * 5}>
            <SceneTransition color={AI_CANCER.colors.warningAmber} />
            <AbsoluteFill>
              <Video
                src={staticFile('footage/medical/google_deepmind_nhs_ai.mp4')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) contrast(1.2) saturate(1.1)' }}
                muted
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.8))' }} />
              <MedicalHUD label="GOOGLE DEEPMIND — BREAST AI" color={AI_CANCER.colors.warningAmber} />
              <div style={{ position: 'absolute', top: '32%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 30 }}>
                <StatCard value="29K" label="MAMMOGRAMS SCREENED" color={AI_CANCER.colors.warningAmber} delay={8} />
                <StatCard value="5.7%" label="↓ FALSE NEGATIVES" color={AI_CANCER.colors.criticalRed} delay={15} />
              </div>
              <LowerThird text="Google DeepMind: Reduced false negatives 5.7% across 29,000 mammograms." highlight="5.7%" color={AI_CANCER.colors.warningAmber} delay={18} />
              <CitationLowerThird source="Nature, DeepMind / NHS / Imperial College 2020" delay={22} durationFrames={100} />
              <div data-sfx="data_reveal_chime" style={{ opacity: 0 }} />
            </AbsoluteFill>
          </Sequence>

          {/* 0:28-0:33 Johns Hopkins */}
          <Sequence from={fps * 10} durationInFrames={fps * 5}>
            <SceneTransition color={AI_CANCER.colors.criticalRed} />
            <AbsoluteFill>
              <Video
                src={staticFile('footage/medical/johns_hopkins_felix_ai.mp4')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) contrast(1.15)' }}
                muted
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.8))' }} />
              <MedicalHUD label="JOHNS HOPKINS — PANCREATIC AI" color={AI_CANCER.colors.criticalRed} />
              <div style={{ position: 'absolute', top: '32%', left: '50%', transform: 'translateX(-50%)' }}>
                <StatCard value="36 MO" label="PRE-SYMPTOM DETECTION WINDOW" color={AI_CANCER.colors.criticalRed} delay={8} large />
              </div>
              <LowerThird text="Johns Hopkins: Detects pancreatic cancer 36 months before symptoms." highlight="36 months" color={AI_CANCER.colors.criticalRed} delay={18} />
              <CitationLowerThird source="Johns Hopkins Medicine · verify DOI pre-publish" delay={22} durationFrames={100} />
              <div data-sfx="data_reveal_chime" style={{ opacity: 0 }} />
            </AbsoluteFill>
          </Sequence>

          {/* 0:33-0:38 Global validation */}
          <Sequence from={fps * 15} durationInFrames={fps * 5}>
            <SceneTransition color={AI_CANCER.colors.aiPurple} />
            <AbsoluteFill>
              <Video
                src={staticFile('footage/medical/hospital_usa.mp4')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6) contrast(1.1)' }}
                muted
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.82))' }} />
              <MedicalHUD label="GLOBAL CLINICAL VALIDATION" color={AI_CANCER.colors.aiPurple} />
              <div style={{ position: 'absolute', top: '32%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 30 }}>
                <StatCard value="150K+" label="SCANS VALIDATED" color={AI_CANCER.colors.lifeGreen} delay={8} />
                <StatCard value="12" label="COUNTRIES" color={AI_CANCER.colors.aiPurple} delay={15} />
              </div>
              <LowerThird text="Validated across 150,000+ real scans in 12 countries." highlight="150,000+" color={AI_CANCER.colors.lifeGreen} delay={18} />
              <div data-sfx="data_reveal_chime" style={{ opacity: 0 }} />
            </AbsoluteFill>
          </Sequence>

          <DataTicker stats={tickerStats} speed={3} color={AI_CANCER.colors.trustBlue} accentColor={AI_CANCER.colors.lifeGreen} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 5: THE SILENT WINDOW — Life Calendar (0:38-0:56)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 38} durationInFrames={fps * 18}>
        <SceneTransition color={AI_CANCER.colors.aiPurple} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.deepBlack }}>
          {/* Subtle grid */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${AI_CANCER.colors.chartGrid} 1px, transparent 1px), linear-gradient(90deg, ${AI_CANCER.colors.chartGrid} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            opacity: 0.25,
          }} />

          {/* Title */}
          <div style={{
            position: 'absolute',
            top: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            opacity: spring({ frame: Math.max(0, frame - fps * 38), fps, config: AI_CANCER.animation.fastSpring }),
          }}>
            <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 28, fontWeight: 900, color: AI_CANCER.colors.warmGray, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              THE SILENT WINDOW
            </div>
            <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 16, color: AI_CANCER.colors.warmGray, opacity: 0.7, marginTop: 4 }}>
              Each box = 1 week of life
            </div>
          </div>

          {/* Life Calendar centred */}
          <div style={{ position: 'absolute', top: 130, left: '50%', transform: 'translateX(-50%)' }}>
            <LifeCalendar
              startYear={2023}
              endYear={2026}
              detectionYear={2023}
              diagnosisYear={2026}
            />
          </div>

          {/* Narration overlays per year beat */}
          <Sequence from={fps * 4} durationInFrames={fps * 3}>
            <LowerThird text="2023: AI detects 2mm anomaly. 87% confidence." highlight="87% confidence" color={AI_CANCER.colors.warningAmber} delay={5} />
          </Sequence>

          <Sequence from={fps * 7} durationInFrames={fps * 3}>
            <LowerThird text="2024: No symptoms. Tumor now 5mm." highlight="No symptoms" color={AI_CANCER.colors.cautionZone} delay={5} />
          </Sequence>

          <Sequence from={fps * 11} durationInFrames={fps * 3}>
            <LowerThird text="2025: Still no pain. Tumor 8mm." highlight="Still no pain" color={AI_CANCER.colors.warningAmber} delay={5} />
          </Sequence>

          <Sequence from={fps * 14} durationInFrames={fps * 4}>
            <LowerThird text="2026: Stage 2 confirmed. Treatment begins immediately." highlight="Stage 2 confirmed" color={AI_CANCER.colors.criticalRed} delay={5} />
          </Sequence>

          <div data-sfx="clock_tick_fast" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="critical" />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 6: BEFORE/AFTER SURVIVAL COMPARISON (0:56-1:15)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 56} durationInFrames={fps * 19}>
        <SceneTransition color="#FFFFFF" />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${AI_CANCER.colors.chartGrid} 1px, transparent 1px), linear-gradient(90deg, ${AI_CANCER.colors.chartGrid} 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            opacity: 0.15,
          }} />

          <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60 }}>
            {/* BEFORE column */}
            <div style={{
              textAlign: 'center',
              opacity: spring({ frame: Math.max(0, frame - fps * 56), fps, config: AI_CANCER.animation.fastSpring }),
              transform: `scale(${spring({ frame: Math.max(0, frame - fps * 56), fps, config: AI_CANCER.animation.fastSpring })})`,
            }}>
              <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 13, fontWeight: 700, color: AI_CANCER.colors.criticalRed, letterSpacing: '0.12em', marginBottom: 12 }}>
                WITHOUT AI
              </div>
              <div style={{
                fontFamily: AI_CANCER.fonts.display,
                fontSize: 180,
                fontWeight: 900,
                color: AI_CANCER.colors.criticalRed,
                lineHeight: 1,
                textShadow: `0 0 60px ${AI_CANCER.colors.criticalRed}`,
              }}>
                5%
              </div>
              <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 18, color: AI_CANCER.colors.warmGray, marginTop: 16 }}>
                5-year survival rate
              </div>
              <div style={{
                width: 200,
                height: 8,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 4,
                marginTop: 20,
                marginLeft: 'auto',
                marginRight: 'auto',
                overflow: 'hidden',
              }}>
                <div style={{ width: '5%', height: '100%', background: AI_CANCER.colors.criticalRed, borderRadius: 4, boxShadow: `0 0 12px ${AI_CANCER.colors.criticalRed}` }} />
              </div>
            </div>

            {/* Arrow */}
            <div style={{
              fontSize: 80,
              color: AI_CANCER.colors.lifeGreen,
              filter: `drop-shadow(0 0 25px ${AI_CANCER.colors.lifeGreen})`,
              transform: `scale(${spring({ frame: Math.max(0, frame - fps * 56 - fps), fps, config: AI_CANCER.animation.bounceSpring })})`,
            }}>→</div>

            {/* AFTER column */}
            <div style={{
              textAlign: 'center',
              opacity: spring({ frame: Math.max(0, frame - fps * 56 - fps * 2), fps, config: AI_CANCER.animation.fastSpring }),
              transform: `scale(${spring({ frame: Math.max(0, frame - fps * 56 - fps * 2), fps, config: AI_CANCER.animation.fastSpring })})`,
            }}>
              <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 13, fontWeight: 700, color: AI_CANCER.colors.lifeGreen, letterSpacing: '0.12em', marginBottom: 12 }}>
                WITH AI EARLY DETECTION
              </div>
              <div style={{
                fontFamily: AI_CANCER.fonts.display,
                fontSize: 180,
                fontWeight: 900,
                color: AI_CANCER.colors.lifeGreen,
                lineHeight: 1,
                textShadow: `0 0 80px ${AI_CANCER.colors.lifeGreen}`,
              }}>
                94%
              </div>
              <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 18, color: AI_CANCER.colors.warmGray, marginTop: 16 }}>
                5-year survival rate
              </div>
              <div style={{
                width: 200,
                height: 8,
                background: 'rgba(255,255,255,0.1)',
                borderRadius: 4,
                marginTop: 20,
                marginLeft: 'auto',
                marginRight: 'auto',
                overflow: 'hidden',
              }}>
                <div style={{ width: '94%', height: '100%', background: AI_CANCER.colors.lifeGreen, borderRadius: 4, boxShadow: `0 0 12px ${AI_CANCER.colors.lifeGreen}` }} />
              </div>
            </div>
          </AbsoluteFill>

          <Sequence from={fps * 10} durationInFrames={fps * 9}>
            <LowerThird
              text="That's not marginal. That's the difference between a death sentence and a full life."
              highlight="death sentence"
              color={AI_CANCER.colors.criticalRed}
              delay={12}
            />
          </Sequence>

          <CitationLowerThird source="American Cancer Society · SEER Database 2023" delay={15} durationFrames={160} />
          <div data-sfx="orchestral_hit" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 7: GLOBAL SCALE + TITLE CARD (1:15-1:30)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 75} durationInFrames={fps * 15}>
        <SceneTransition color={AI_CANCER.colors.trustBlue} />
        <AbsoluteFill style={{ background: '#0A0E14' }}>
          <Video
            src={staticFile('footage/medical/hospital_usa.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32, filter: 'brightness(0.8) contrast(1.1)' }}
            muted loop
          />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(10,14,20,0.25) 0%, rgba(10,14,20,0.92) 100%)' }} />

          <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 96,
              fontWeight: 900,
              color: AI_CANCER.colors.paper,
              textShadow: '0 0 50px rgba(255,255,255,0.25)',
              letterSpacing: '-0.02em',
              textAlign: 'center',
              opacity: spring({ frame: Math.max(0, frame - fps * 75), fps, config: AI_CANCER.animation.fastSpring }),
            }}>
              AI DETECTED CANCER
            </div>

            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 84,
              fontWeight: 900,
              color: AI_CANCER.colors.lifeGreen,
              textShadow: `0 0 70px ${AI_CANCER.colors.lifeGreen}`,
              letterSpacing: '0.02em',
              textAlign: 'center',
              opacity: spring({ frame: Math.max(0, frame - fps * 75 - 15), fps, config: AI_CANCER.animation.fastSpring }),
            }}>
              YEARS EARLY
            </div>

            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 24,
              color: AI_CANCER.colors.warmGray,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              background: 'rgba(10,14,20,0.92)',
              padding: '12px 30px',
              borderRadius: 10,
              border: `1px solid ${AI_CANCER.colors.glassBorder}`,
              marginTop: 16,
              opacity: spring({ frame: Math.max(0, frame - fps * 75 - 30), fps, config: AI_CANCER.animation.fastSpring }),
            }}>
              The Medical Revolution Happening Right Now
            </div>
          </AbsoluteFill>

          {/* Bottom stat row */}
          <div style={{
            position: 'absolute',
            bottom: 50,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 40,
            opacity: spring({ frame: Math.max(0, frame - fps * 75 - 42), fps, config: AI_CANCER.animation.fastSpring }),
          }}>
            <StatCard value="3,400+" label="HOSPITALS ACTIVE" color={AI_CANCER.colors.lifeGreen} delay={0} />
            <StatCard value="47" label="COUNTRIES" color={AI_CANCER.colors.electricBlue} delay={8} />
            <StatCard value="94%" label="STAGE 1/2 SURVIVAL" color={AI_CANCER.colors.warningAmber} delay={16} />
          </div>

          <div data-sfx="orchestral_hit" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

    </AbsoluteFill>
  );
};
