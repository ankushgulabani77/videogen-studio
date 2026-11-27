// src/ai-cancer-detection/scenes/Scene1_TheHook_V2.tsx
// FULL RETROFIT: real footage + tick system + branded transitions + citations

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Video,
  Img,
  Sequence,
  staticFile,
  Easing,
} from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';
import { ClockTickOverlay } from '../components/ClockTickOverlay';
import { SceneTransition } from '../components/SceneTransition';
import { CitationLowerThird } from '../components/CitationLowerThird';

// ── Reusable lower-third dialogue text ──────────────────────
const LowerThird: React.FC<{ text: string; highlight?: string; color?: string; delay?: number }> = ({
  text,
  highlight,
  color = AI_CANCER.colors.lifeGreen,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slideIn = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 20, stiffness: 160 } });
  const words = text.split(' ');

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '14%',
        left: '50%',
        transform: `translateX(-50%) translateY(${(1 - slideIn) * 30}px)`,
        width: '88%',
        maxWidth: 1300,
        opacity: slideIn,
        zIndex: 30,
      }}
    >
      <div
        style={{
          background: 'rgba(10,12,16,0.92)',
          backdropFilter: 'blur(20px)',
          padding: '22px 34px',
          borderRadius: 16,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
        }}
      >
        <div
          style={{
            fontFamily: AI_CANCER.fonts.display,
            fontSize: 34,
            fontWeight: 700,
            color: AI_CANCER.colors.paper,
            lineHeight: 1.5,
            textAlign: 'center',
          }}
        >
          {words.map((w, i) => {
            const clean = w.replace(/[.,]/g, '');
            const isHi = highlight && clean.toLowerCase().includes(highlight.toLowerCase());
            return (
              <span
                key={i}
                style={{
                  color: isHi ? color : AI_CANCER.colors.paper,
                  fontWeight: isHi ? 900 : 700,
                  textShadow: isHi ? `0 0 20px ${color}` : 'none',
                  marginRight: 10,
                  display: 'inline-block',
                  opacity: interpolate(frame, [delay + i * 2, delay + i * 2 + 8], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  }),
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const MedicalHUD: React.FC<{ label: string; color: string }> = ({ label, color }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <path d="M 30 80 L 30 30 L 80 30" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
        <path d="M 1840 80 L 1840 30 L 1890 30" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
        <path d="M 30 1000 L 30 1050 L 80 1050" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
        <path d="M 1840 1000 L 1840 1050 L 1890 1050" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 30,
          background: 'rgba(10,12,16,0.9)',
          padding: '10px 20px',
          borderRadius: 8,
          border: `1.5px solid ${color}`,
        }}
      >
        <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 14, fontWeight: 800, color, letterSpacing: '0.1em' }}>
          {label}
        </div>
      </div>
    </>
  );
};

export const Scene1_TheHook_V2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* ═══ 0:00-0:03 HOOK ═══ */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <SceneTransition color="#FF4757" />
        <AbsoluteFill style={{ background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="600" height="200" style={{ opacity: interpolate(frame, [0, fps * 0.5], [0, 1]) }}>
            <path
              d="M0,100 L150,100 L170,60 L190,140 L210,100 L600,100"
              stroke={AI_CANCER.colors.criticalRed}
              strokeWidth="3"
              fill="none"
              strokeDasharray="600"
              strokeDashoffset={interpolate(frame, [0, fps * 2], [600, 0], { easing: Easing.bezier(0.4, 0, 0.2, 1) })}
              style={{ filter: `drop-shadow(0 0 8px ${AI_CANCER.colors.criticalRed})` }}
            />
          </svg>
          <div style={{ position: 'absolute', bottom: '20%', textAlign: 'center', opacity: interpolate(frame, [fps, fps * 2], [0, 1]) }}>
            <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 24, color: AI_CANCER.colors.warmGray }}>
              What if your doctor missed it...
            </div>
            <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 32, fontWeight: 900, color: AI_CANCER.colors.lifeGreen, marginTop: 8 }}>
              but AI didn't?
            </div>
          </div>
          <div data-sfx="heartbeat_deep_thump" data-time="0.0" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══ 0:03-0:08 ROUTINE SCAN ═══ */}
      <Sequence from={fps * 3} durationInFrames={fps * 5}>
        <SceneTransition color={AI_CANCER.colors.safeZone} />
        <AbsoluteFill>
          <Video
            src={staticFile('footage/medical/patient_ct_screening.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) contrast(1.1)' }}
            muted
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.7))' }} />
          <MedicalHUD label="ROUTINE SCREENING" color={AI_CANCER.colors.safeZone} />
          <LowerThird text="March 2023: A patient gets her annual CT scan." highlight="annual CT scan" color={AI_CANCER.colors.paper} delay={10} />
          <div data-sfx="medical_scanner_beep" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══ 0:08-0:13 AI DETECTS (REAL DEEPMIND FOOTAGE) ═══ */}
      <Sequence from={fps * 8} durationInFrames={fps * 5}>
        <SceneTransition color={AI_CANCER.colors.warningAmber} />
        <AbsoluteFill>
          <Video
            src={staticFile('footage/medical/google_deepmind_nhs_ai.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7) contrast(1.2) saturate(1.1)' }}
            muted
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.75))' }} />
          <MedicalHUD label="AI ANALYSIS — DEEPMIND" color={AI_CANCER.colors.warningAmber} />
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <circle
              cx="55%" cy="45%"
              r={interpolate(frame - fps * 8, [0, fps], [0, 80], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
              fill="none" stroke={AI_CANCER.colors.warningAmber} strokeWidth="3" strokeDasharray="8 4" opacity={0.9}
            />
          </svg>
          <LowerThird text="Doctor: All clear. AI: Anomaly detected." highlight="Anomaly detected" color={AI_CANCER.colors.warningAmber} delay={12} />
          <CitationLowerThird source="Nature, DeepMind/NHS 2020" delay={15} durationFrames={90} />
          <div data-sfx="ai_ping" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="rising" />
      </Sequence>

      {/* ═══ 0:13-0:18 TIMELINE (accelerating tick = tension device) ═══ */}
      <Sequence from={fps * 13} durationInFrames={fps * 5}>
        <SceneTransition color={AI_CANCER.colors.aiPurple} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 100 }}>
          {[
            { year: '2023', label: 'AI Detects', color: AI_CANCER.colors.warningAmber, delay: 0 },
            { year: '2024', label: 'No Symptoms', color: AI_CANCER.colors.warmGray, delay: 8 },
            { year: '2025', label: 'Still Normal', color: AI_CANCER.colors.warmGray, delay: 16 },
            { year: '2026', label: 'Confirmed', color: AI_CANCER.colors.criticalRed, delay: 24 },
          ].map((item, i) => {
            const appear = spring({ frame: Math.max(0, frame - fps * 13 - item.delay), fps, config: { damping: 16, stiffness: 150 } });
            return (
              <div key={i} style={{ textAlign: 'center', opacity: appear, transform: `translateY(${(1 - appear) * 50}px)` }}>
                <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: i === 3 ? 90 : 64, fontWeight: 900, color: item.color }}>
                  {item.year}
                </div>
                <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 18, color: AI_CANCER.colors.paper, marginTop: 10 }}>
                  {item.label}
                </div>
              </div>
            );
          })}
          <LowerThird text="3 years of normal life. One silent warning." highlight="silent warning" color={AI_CANCER.colors.aiPurple} delay={30} />
        </AbsoluteFill>
        <ClockTickOverlay tension="rising" />
      </Sequence>

      {/* ═══ 0:18-0:25 DIAGNOSIS (real MRI analysis footage, critical tick) ═══ */}
      <Sequence from={fps * 18} durationInFrames={fps * 7}>
        <SceneTransition color={AI_CANCER.colors.criticalRed} />
        <AbsoluteFill>
          <Video
            src={staticFile('footage/medical/doctor_mri_analysis.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.6) contrast(1.15)' }}
            muted
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.4), rgba(0,0,0,0.8))' }} />
          <MedicalHUD label="DIAGNOSIS CONFIRMED" color={AI_CANCER.colors.criticalRed} />
          <LowerThird text="January 2026: Stage 2 diagnosis confirmed." highlight="Stage 2" color={AI_CANCER.colors.criticalRed} delay={15} />
          <div data-sfx="sub_bass_drone_tension" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="critical" />
      </Sequence>

      {/* ═══ 0:25-0:32 RECOVERY / HOPE ═══ */}
      <Sequence from={fps * 25} durationInFrames={fps * 7}>
        <SceneTransition color={AI_CANCER.colors.lifeGreen} />
        <AbsoluteFill>
          <Video
            src={staticFile('footage/medical/patient_treatment_recovery.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(1.05) saturate(1.15)' }}
            muted
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.6))' }} />
          <div
            style={{
              position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)', textAlign: 'center',
              opacity: spring({ frame: Math.max(0, frame - fps * 25), fps, config: { damping: 18, stiffness: 140 } }),
            }}
          >
            <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 140, fontWeight: 900, color: AI_CANCER.colors.lifeGreen, textShadow: `0 0 40px ${AI_CANCER.colors.lifeGreen}` }}>
              94%
            </div>
            <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 24, color: AI_CANCER.colors.paper, marginTop: 12, fontWeight: 700, letterSpacing: '0.08em' }}>
              5-YEAR SURVIVAL RATE
            </div>
          </div>
          <LowerThird text="Because it was caught early, everything changed." highlight="everything changed" color={AI_CANCER.colors.lifeGreen} delay={40} />
          <CitationLowerThird source="American Cancer Society, 2023" delay={45} />
          <div data-sfx="hopeful_piano" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══ 0:32-0:42 REAL AI SYSTEMS MONTAGE (Sybil/DeepMind/Hopkins) ═══ */}
      <Sequence from={fps * 32} durationInFrames={fps * 10}>
        <SceneTransition color={AI_CANCER.colors.aiPurple} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 4, height: '100%' }}>
            {[
              { name: 'MIT Sybil — Lung Cancer', video: 'sybil_mit_lung_ai.mp4', source: 'J. Clin. Oncol. 2023', delay: 0 },
              { name: 'Google DeepMind — Breast', video: 'google_deepmind_nhs_ai.mp4', source: 'Nature 2020', delay: 15 },
              { name: 'Johns Hopkins — Pancreas', video: 'johns_hopkins_felix_ai.mp4', source: 'Johns Hopkins Medicine', delay: 30 },
              { name: 'Cellular Analysis', video: 'cancer_cells_microscope.mp4', source: 'Lab Imaging', delay: 45 },
            ].map((item, i) => {
              const appear = spring({ frame: Math.max(0, frame - fps * 32 - item.delay), fps, config: { damping: 20, stiffness: 160 } });
              return (
                <div key={i} style={{ position: 'relative', overflow: 'hidden', opacity: appear, transform: `scale(${0.9 + appear * 0.1})` }}>
                  <Video
                    src={staticFile(`footage/medical/${item.video}`)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75)' }}
                    muted loop
                  />
                  <div style={{ position: 'absolute', bottom: 16, left: 16, background: 'rgba(10,12,16,0.9)', padding: '10px 16px', borderRadius: 8, border: `2px solid ${AI_CANCER.colors.lifeGreen}` }}>
                    <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 14, fontWeight: 800, color: AI_CANCER.colors.lifeGreen }}>
                      {item.name}
                    </div>
                    <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 10, color: AI_CANCER.colors.warmGray, marginTop: 3 }}>
                      {item.source}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <LowerThird text="This isn't science fiction. It's already saving lives." highlight="saving lives" color={AI_CANCER.colors.lifeGreen} delay={70} />
          <div data-sfx="tech_montage_whoosh" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="rising" />
      </Sequence>

      {/* ═══ 0:42-0:50 SURVIVAL COMPARISON ═══ */}
      <Sequence from={fps * 42} durationInFrames={fps * 8}>
        <SceneTransition color={AI_CANCER.colors.lifeGreen} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 100 }}>
          {[
            { value: 5, label: 'Without Early Detection', color: AI_CANCER.colors.criticalRed, delay: 0 },
            { value: 94, label: 'With AI Early Detection', color: AI_CANCER.colors.lifeGreen, delay: fps * 2 },
          ].map((stat, i) => {
            const appear = spring({ frame: Math.max(0, frame - fps * 42 - stat.delay), fps, config: { damping: 16, stiffness: 140 } });
            const val = Math.floor(stat.value * appear);
            return (
              <div key={i} style={{ textAlign: 'center', opacity: appear }}>
                <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 160, fontWeight: 900, color: stat.color, textShadow: `0 0 50px ${stat.color}` }}>
                  {val}%
                </div>
                <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 22, color: AI_CANCER.colors.paper, marginTop: 16, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
          <CitationLowerThird source="American Cancer Society, SEER Database 2023" delay={10} durationFrames={140} />
          <div data-sfx="data_reveal_bloom" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>

      {/* ═══ 0:50-1:00 TITLE + HOSPITAL NETWORK ═══ */}
      <Sequence from={fps * 50} durationInFrames={fps * 10}>
        <SceneTransition color="#FFFFFF" />
        <AbsoluteFill style={{ background: '#0A0E14' }}>
          <Video
            src={staticFile('footage/medical/hospital_usa.mp4')}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35, filter: 'brightness(0.8)' }}
            muted loop
          />
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(10,14,20,0.3) 0%, rgba(10,14,20,0.9) 100%)' }} />
          <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
            <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 88, fontWeight: 900, color: AI_CANCER.colors.paper, textShadow: '0 0 40px rgba(255,255,255,0.3)', opacity: spring({ frame: Math.max(0, frame - fps * 50), fps, config: { damping: 18, stiffness: 140 } }) }}>
              AI DETECTED CANCER
            </div>
            <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 76, fontWeight: 900, color: AI_CANCER.colors.lifeGreen, textShadow: `0 0 60px ${AI_CANCER.colors.lifeGreen}`, opacity: spring({ frame: Math.max(0, frame - fps * 50 - 15), fps, config: { damping: 18, stiffness: 140 } }) }}>
              YEARS EARLY
            </div>
          </AbsoluteFill>
          <div data-sfx="epic_orchestral_hit" style={{ opacity: 0 }} />
        </AbsoluteFill>
        <ClockTickOverlay tension="normal" />
      </Sequence>
    </AbsoluteFill>
  );
};
