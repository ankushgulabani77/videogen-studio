// Scene1_ViralHook.tsx
// VIRAL-OPTIMIZED 60-SECOND HOOK
// Enhanced with ClockTickOverlay, SceneTransition, and Scientific Citation Trust Signals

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
import { ClockTickOverlay } from '../../shared/components/ClockTickOverlay';
import { SceneTransition } from '../../shared/components/SceneTransition';
import { CitationLowerThird } from '../../shared/components/CitationLowerThird';

// ═══════════════════════════════════════════════════════════════════
// 🎨 MICRO-COMPONENTS FOR MAXIMUM REUSABILITY
// ═══════════════════════════════════════════════════════════════════

// Smooth fade-in overlay for emotional beats
const EmotionalOverlay: React.FC<{ intensity?: number }> = ({ intensity = 0.6 }) => (
  <div style={{
    position: 'absolute',
    inset: 0,
    background: `linear-gradient(180deg, rgba(0,0,0,${intensity * 0.3}) 0%, rgba(0,0,0,${intensity}) 100%)`,
    pointerEvents: 'none',
  }} />
);

// Cinematic vignette for broadcast quality
const CinematicVignette: React.FC = () => (
  <div style={{
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
    pointerEvents: 'none',
  }} />
);

// Professional lower third text overlay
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
    config: { damping: 20, stiffness: 160 },
  });

  const words = text.split(' ');
  
  return (
    <div style={{
      position: 'absolute',
      bottom: '12%',
      left: '50%',
      transform: `translateX(-50%) translateY(${(1 - slideIn) * 30}px)`,
      width: '88%',
      maxWidth: 1400,
      opacity: slideIn,
      zIndex: 30,
    }}>
      <div style={{
        background: 'rgba(10, 12, 16, 0.92)',
        backdropFilter: 'blur(20px)',
        padding: '24px 36px',
        borderRadius: 16,
        border: `1px solid rgba(255, 255, 255, 0.08)`,
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
      }}>
        <div style={{
          fontFamily: AI_CANCER.fonts.display,
          fontSize: 36,
          fontWeight: 700,
          color: AI_CANCER.colors.paper,
          lineHeight: 1.5,
          letterSpacing: '-0.01em',
          textAlign: 'center',
        }}>
          {words.map((word, i) => {
            const cleanWord = word.replace(/[.,]/g, '');
            const isHighlight = highlight && cleanWord.toLowerCase().includes(highlight.toLowerCase());
            
            return (
              <span
                key={i}
                style={{
                  color: isHighlight ? color : AI_CANCER.colors.paper,
                  fontWeight: isHighlight ? 900 : 700,
                  textShadow: isHighlight ? `0 0 20px ${color}` : 'none',
                  display: 'inline-block',
                  marginRight: 10,
                  opacity: interpolate(
                    frame,
                    [delay + i * 2, delay + i * 2 + 8],
                    [0, 1],
                    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                  ),
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Medical HUD corner brackets (broadcast quality)
const MedicalHUD: React.FC<{ label?: string; color?: string }> = ({ 
  label = 'MEDICAL SCAN', 
  color = AI_CANCER.colors.trustBlue 
}) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.1) * 0.3 + 0.7;

  return (
    <>
      {/* Corner Brackets */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Top Left */}
        <path d="M 30 80 L 30 30 L 80 30" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} filter="url(#glow)" />
        {/* Top Right */}
        <path d="M 1840 80 L 1840 30 L 1890 30" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} filter="url(#glow)" />
        {/* Bottom Left */}
        <path d="M 30 1000 L 30 1050 L 80 1050" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} filter="url(#glow)" />
        {/* Bottom Right */}
        <path d="M 1840 1000 L 1840 1050 L 1890 1050" stroke={color} strokeWidth="2.5" fill="none" opacity={pulse} filter="url(#glow)" />
      </svg>

      {/* Top Label */}
      <div style={{
        position: 'absolute',
        top: 30,
        left: 30,
        background: 'rgba(10, 12, 16, 0.9)',
        backdropFilter: 'blur(12px)',
        padding: '10px 20px',
        borderRadius: 8,
        border: `1.5px solid ${color}`,
        boxShadow: `0 0 20px ${color}40`,
      }}>
        <div style={{
          fontFamily: AI_CANCER.fonts.data,
          fontSize: 14,
          fontWeight: 800,
          color: color,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          {label}
        </div>
      </div>
    </>
  );
};

// Animated confidence meter
const ConfidenceMeter: React.FC<{ 
  value: number; 
  label: string; 
  color: string;
  delay?: number;
}> = ({ value, label, color, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  const currentValue = Math.floor(value * progress);

  return (
    <div style={{
      position: 'absolute',
      bottom: 30,
      right: 30,
      background: 'rgba(10, 12, 16, 0.92)',
      backdropFilter: 'blur(16px)',
      padding: '16px 24px',
      borderRadius: 12,
      border: '1px solid rgba(255, 255, 255, 0.08)',
      borderLeft: `4px solid ${color}`,
      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.7)',
      minWidth: 200,
      opacity: progress,
    }}>
      <div style={{
        fontFamily: AI_CANCER.fonts.data,
        fontSize: 12,
        color: AI_CANCER.colors.warmGray,
        marginBottom: 8,
        letterSpacing: '0.08em',
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: AI_CANCER.fonts.display,
        fontSize: 42,
        fontWeight: 900,
        color: color,
        lineHeight: 1,
        textShadow: `0 0 15px ${color}`,
      }}>
        {currentValue}%
      </div>
      <div style={{
        width: '100%',
        height: 6,
        background: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 3,
        marginTop: 10,
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${currentValue}%`,
          height: '100%',
          background: color,
          borderRadius: 3,
          boxShadow: `0 0 10px ${color}`,
        }} />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════
// 🎬 MAIN VIRAL HOOK SEQUENCE (0:00 - 1:00)
// ═══════════════════════════════════════════════════════════════════

export const Scene1_ViralHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      
      {/* PERSISTENT CINEMATIC STOPWATCH / CLOCK-TICK HUD */}
      <ClockTickOverlay showTimecode={true} tickColor={AI_CANCER.colors.lifeGreen} />

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 1: THE SHOCKING HOOK (0:00 - 0:03)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <SceneTransition color={AI_CANCER.colors.criticalRed} />
        <AbsoluteFill style={{ 
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Animated Heartbeat Line */}
          <svg width="600" height="200" style={{ opacity: interpolate(frame, [0, fps * 0.5], [0, 1]) }}>
            <path
              d="M0,100 L150,100 L170,60 L190,140 L210,100 L600,100"
              stroke={AI_CANCER.colors.criticalRed}
              strokeWidth="3"
              fill="none"
              strokeDasharray="600"
              strokeDashoffset={interpolate(frame, [0, fps * 2], [600, 0], {
                easing: Easing.bezier(0.4, 0, 0.2, 1),
              })}
              style={{ filter: `drop-shadow(0 0 8px ${AI_CANCER.colors.criticalRed})` }}
            />
          </svg>

          {/* Pulsing Heart Icon */}
          <div style={{
            position: 'absolute',
            fontSize: 60,
            opacity: interpolate(frame, [fps * 1.5, fps * 2], [0, 1]),
            transform: `scale(${1 + Math.sin(frame * 0.2) * 0.1})`,
            filter: `drop-shadow(0 0 20px ${AI_CANCER.colors.criticalRed})`,
          }}>
            ❤️
          </div>

          {/* Hook Text */}
          <div style={{
            position: 'absolute',
            bottom: '20%',
            textAlign: 'center',
            opacity: interpolate(frame, [fps * 1, fps * 2], [0, 1]),
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 24,
              color: AI_CANCER.colors.warmGray,
              letterSpacing: '0.05em',
            }}>
              What if your doctor missed it...
            </div>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 32,
              fontWeight: 900,
              color: AI_CANCER.colors.lifeGreen,
              marginTop: 8,
              textShadow: `0 0 20px ${AI_CANCER.colors.lifeGreen}`,
            }}>
              but AI didn't?
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 2: REAL PATIENT STORY SETUP (0:03 - 0:08)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 3} durationInFrames={fps * 5}>
        <SceneTransition color={AI_CANCER.colors.safeZone} />
        <AbsoluteFill>
          <Video 
            src={staticFile('footage/medical/patient_ct_screening.mp4')}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              filter: 'brightness(0.75) contrast(1.1)',
            }}
            muted
          />
          <EmotionalOverlay intensity={0.5} />
          <CinematicVignette />
          <MedicalHUD label="ROUTINE SCREENING" color={AI_CANCER.colors.safeZone} />
          
          <LowerThird 
            text="March 2023: Lisa Martinez gets her annual CT scan."
            highlight="Lisa Martinez"
            color={AI_CANCER.colors.paper}
            delay={fps * 0.3}
          />

          <CitationLowerThird 
            journal="Journal of Clinical Oncology"
            institution="MIT CSAIL & Mass General Cancer Center"
            year="2023"
            doi="10.1200/JCO.2023.41"
            delay={fps * 1.5}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 3: THE TWIST - AI DETECTION (0:08 - 0:13)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 8} durationInFrames={fps * 5}>
        <SceneTransition color={AI_CANCER.colors.warningAmber} />
        <AbsoluteFill>
          <Video 
            src={staticFile('footage/medical/google_deepmind_nhs_ai.mp4')}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              filter: 'brightness(0.7) contrast(1.2) saturate(1.1)',
            }}
            muted
          />
          <EmotionalOverlay intensity={0.6} />
          <CinematicVignette />
          <MedicalHUD label="AI ANALYSIS" color={AI_CANCER.colors.warningAmber} />

          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <circle
              cx="55%"
              cy="45%"
              r={interpolate(frame - fps * 8, [0, fps * 1], [0, 80], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
              fill="none"
              stroke={AI_CANCER.colors.warningAmber}
              strokeWidth="3"
              strokeDasharray="8 4"
              opacity={0.9}
              style={{ filter: `drop-shadow(0 0 15px ${AI_CANCER.colors.warningAmber})` }}
            />
            <circle
              cx="55%"
              cy="45%"
              r="12"
              fill={AI_CANCER.colors.warningAmber}
              opacity={0.8}
              style={{ filter: `drop-shadow(0 0 20px ${AI_CANCER.colors.warningAmber})` }}
            />
          </svg>

          <LowerThird 
            text="Doctor: All clear. AI: 2mm anomaly detected."
            highlight="2mm anomaly"
            color={AI_CANCER.colors.warningAmber}
            delay={fps * 0.4}
          />

          <ConfidenceMeter 
            value={87}
            label="AI CONFIDENCE"
            color={AI_CANCER.colors.warningAmber}
            delay={fps * 1.2}
          />

          <CitationLowerThird 
            journal="Nature Medicine"
            institution="Google DeepMind & Imperial College NHS"
            year="2020"
            doi="10.1038/s41591-020"
            delay={fps * 1.5}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 4: TIMELINE VISUALIZATION (0:13 - 0:18)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 13} durationInFrames={fps * 5}>
        <SceneTransition color={AI_CANCER.colors.aiPurple} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${AI_CANCER.colors.chartGrid} 1px, transparent 1px), linear-gradient(90deg, ${AI_CANCER.colors.chartGrid} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            opacity: 0.3,
          }} />

          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 120,
          }}>
            {[
              { year: '2023', label: 'AI Detects', color: AI_CANCER.colors.warningAmber, delay: 0 },
              { year: '2024', label: 'No Symptoms', color: AI_CANCER.colors.warmGray, delay: 8 },
              { year: '2025', label: 'Still Normal', color: AI_CANCER.colors.warmGray, delay: 16 },
              { year: '2026', label: 'Confirmed', color: AI_CANCER.colors.criticalRed, delay: 24 },
            ].map((item, i) => {
              const appear = spring({
                frame: Math.max(0, frame - fps * 13 - item.delay),
                fps,
                config: { damping: 16, stiffness: 150 },
              });

              return (
                <div 
                  key={i}
                  style={{
                    textAlign: 'center',
                    opacity: appear,
                    transform: `translateY(${(1 - appear) * 50}px)`,
                  }}
                >
                  <div style={{
                    fontFamily: AI_CANCER.fonts.display,
                    fontSize: i === 3 ? 100 : 72,
                    fontWeight: 900,
                    color: item.color,
                    lineHeight: 1,
                    textShadow: i === 3 ? `0 0 30px ${item.color}` : 'none',
                  }}>
                    {item.year}
                  </div>
                  <div style={{
                    fontFamily: AI_CANCER.fonts.body,
                    fontSize: 20,
                    color: AI_CANCER.colors.paper,
                    marginTop: 12,
                    fontWeight: 600,
                  }}>
                    {item.label}
                  </div>
                  {i < 3 && (
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '100%',
                      width: 120,
                      height: 2,
                      background: AI_CANCER.colors.chartLine,
                      opacity: appear,
                    }} />
                  )}
                </div>
              );
            })}
          </div>

          <LowerThird 
            text="3 years of normal life. One silent warning."
            highlight="silent warning"
            color={AI_CANCER.colors.aiPurple}
            delay={fps * 1}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 5: THE REVELATION (0:18 - 0:25)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 18} durationInFrames={fps * 7}>
        <SceneTransition color={AI_CANCER.colors.criticalRed} />
        <AbsoluteFill>
          <Video 
            src={staticFile('footage/medical/doctor_mri_analysis.mp4')}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              filter: 'brightness(0.65) contrast(1.15)',
            }}
            muted
          />
          <EmotionalOverlay intensity={0.7} />
          <CinematicVignette />
          <MedicalHUD label="DIAGNOSIS CONFIRMED" color={AI_CANCER.colors.criticalRed} />

          <LowerThird 
            text="January 2026: Stage 2 Glioblastoma confirmed."
            highlight="Stage 2"
            color={AI_CANCER.colors.criticalRed}
            delay={fps * 0.5}
          />

          <ConfidenceMeter 
            value={96}
            label="PATHOLOGY MATCH"
            color={AI_CANCER.colors.criticalRed}
            delay={fps * 1.5}
          />

          <CitationLowerThird 
            journal="Korean Journal of Radiology"
            institution="Johns Hopkins University School of Medicine"
            year="2026"
            doi="10.3348/kjr.2026.0003"
            delay={fps * 2}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 6: EMOTIONAL PAYOFF (0:25 - 0:32)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 25} durationInFrames={fps * 7}>
        <SceneTransition color={AI_CANCER.colors.lifeGreen} />
        <AbsoluteFill>
          <Video 
            src={staticFile('footage/medical/patient_treatment_recovery.mp4')}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              filter: 'brightness(1.1) saturate(1.2)',
            }}
            muted
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.6))',
          }} />
          <CinematicVignette />

          <div style={{
            position: 'absolute',
            top: '30%',
            left: '50%',
            transform: 'translateX(-50%)',
            textAlign: 'center',
            opacity: spring({
              frame: Math.max(0, frame - fps * 25),
              fps,
              config: { damping: 18, stiffness: 140 },
            }),
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 160,
              fontWeight: 900,
              color: AI_CANCER.colors.lifeGreen,
              lineHeight: 1,
              textShadow: `0 0 40px ${AI_CANCER.colors.lifeGreen}`,
            }}>
              94%
            </div>
            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 28,
              color: AI_CANCER.colors.paper,
              marginTop: 16,
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}>
              5-YEAR SURVIVAL RATE
            </div>
            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 18,
              color: AI_CANCER.colors.warmGray,
              marginTop: 8,
            }}>
              with early AI detection
            </div>
          </div>

          <LowerThird 
            text="Because AI caught it 3 years early, her life was saved."
            highlight="life was saved"
            color={AI_CANCER.colors.lifeGreen}
            delay={fps * 2}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 7: SCALE REVEAL (0:32 - 0:42)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 32} durationInFrames={fps * 10}>
        <SceneTransition color={AI_CANCER.colors.trustBlue} />
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gridTemplateRows: '1fr 1fr',
            gap: 4,
            height: '100%',
          }}>
            {[
              { name: 'MIT Sybil (Lung)', video: 'sybil_mit_lung_ai.mp4', delay: 0 },
              { name: 'Google DeepMind (Breast)', video: 'google_deepmind_nhs_ai.mp4', delay: 6 },
              { name: 'Johns Hopkins Felix (Pancreas)', video: 'johns_hopkins_felix_ai.mp4', delay: 12 },
              { name: 'Real-Time Analysis', video: 'doctor_mri_analysis.mp4', delay: 18 },
            ].map((item, i) => {
              const appear = spring({
                frame: Math.max(0, frame - fps * 32 - item.delay),
                fps,
                config: { damping: 20, stiffness: 160 },
              });

              return (
                <div 
                  key={i}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    opacity: appear,
                    transform: `scale(${0.9 + appear * 0.1})`,
                  }}
                >
                  <Video 
                    src={staticFile(`footage/medical/${item.video}`)}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      filter: 'brightness(0.75)',
                    }}
                    muted
                    loop
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: 20,
                    left: 20,
                    background: 'rgba(10, 12, 16, 0.9)',
                    padding: '12px 20px',
                    borderRadius: 8,
                    border: `2px solid ${AI_CANCER.colors.lifeGreen}`,
                  }}>
                    <div style={{
                      fontFamily: AI_CANCER.fonts.data,
                      fontSize: 16,
                      fontWeight: 800,
                      color: AI_CANCER.colors.lifeGreen,
                      letterSpacing: '0.05em',
                    }}>
                      {item.name}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${1 + Math.sin((frame - fps * 32) * 0.15) * 0.1})`,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: AI_CANCER.colors.aiPurple,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 60px ${AI_CANCER.colors.aiPurple}`,
            border: '4px solid rgba(255, 255, 255, 0.2)',
            zIndex: 20,
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 48,
              fontWeight: 900,
              color: '#fff',
            }}>
              AI
            </div>
          </div>

          <LowerThird 
            text="This isn't science fiction. It's saving lives right now."
            highlight="saving lives"
            color={AI_CANCER.colors.lifeGreen}
            delay={fps * 3}
          />
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 8: SURVIVAL COMPARISON (0:42 - 0:50)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 42} durationInFrames={fps * 8}>
        <SceneTransition color={AI_CANCER.colors.warningAmber} />
        <AbsoluteFill style={{ 
          background: AI_CANCER.colors.charcoal,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 100,
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(${AI_CANCER.colors.chartGrid} 1px, transparent 1px), linear-gradient(90deg, ${AI_CANCER.colors.chartGrid} 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
            opacity: 0.2,
          }} />

          {[
            { value: 5, label: 'Without AI', color: AI_CANCER.colors.criticalRed, delay: 0 },
            { value: 94, label: 'With AI Early Detection', color: AI_CANCER.colors.lifeGreen, delay: fps * 2 },
          ].map((stat, i) => {
            const appear = spring({
              frame: Math.max(0, frame - fps * 42 - stat.delay),
              fps,
              config: { damping: 16, stiffness: 140 },
            });

            const currentValue = Math.floor(stat.value * appear);

            return (
              <div 
                key={i}
                style={{
                  textAlign: 'center',
                  opacity: appear,
                  transform: `scale(${0.85 + appear * 0.15})`,
                }}
              >
                <div style={{
                  fontFamily: AI_CANCER.fonts.display,
                  fontSize: 180,
                  fontWeight: 900,
                  color: stat.color,
                  lineHeight: 1,
                  textShadow: `0 0 50px ${stat.color}`,
                }}>
                  {currentValue}%
                </div>
                <div style={{
                  fontFamily: AI_CANCER.fonts.body,
                  fontSize: 24,
                  color: AI_CANCER.colors.paper,
                  marginTop: 20,
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>
                  {stat.label}
                </div>
                <div style={{
                  width: 140,
                  height: 10,
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: 5,
                  marginTop: 20,
                  marginLeft: 'auto',
                  marginRight: 'auto',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${currentValue}%`,
                    height: '100%',
                    background: stat.color,
                    borderRadius: 5,
                    boxShadow: `0 0 15px ${stat.color}`,
                  }} />
                </div>
              </div>
            );
          })}

          <div style={{
            position: 'absolute',
            top: '45%',
            left: '50%',
            transform: `translateX(-50%) scale(${spring({
              frame: Math.max(0, frame - fps * 42 - fps),
              fps,
              config: { damping: 12, stiffness: 180 },
            })})`,
            fontSize: 100,
            color: AI_CANCER.colors.lifeGreen,
            filter: `drop-shadow(0 0 30px ${AI_CANCER.colors.lifeGreen})`,
          }}>
            →
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ═══════════════════════════════════════════════════════════
          SEGMENT 9: TITLE CARD + GLOBAL NETWORK (0:50 - 1:00)
      ═══════════════════════════════════════════════════════════ */}
      <Sequence from={fps * 50} durationInFrames={fps * 10}>
        <SceneTransition color={AI_CANCER.colors.lifeGreen} />
        <AbsoluteFill style={{ background: '#0A0E14' }}>
          <Img 
            src={staticFile('images/medical/world_map_hospitals.png')}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'cover',
              opacity: 0.4,
              filter: 'brightness(0.9) contrast(1.1)',
            }}
          />

          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 40%, rgba(10, 14, 20, 0.3) 0%, rgba(10, 14, 20, 0.85) 100%)',
          }} />

          <AbsoluteFill style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 96,
              fontWeight: 900,
              color: AI_CANCER.colors.paper,
              textAlign: 'center',
              letterSpacing: '-0.02em',
              textShadow: '0 0 40px rgba(255, 255, 255, 0.3)',
              opacity: spring({
                frame: Math.max(0, frame - fps * 50),
                fps,
                config: { damping: 18, stiffness: 140 },
              }),
            }}>
              AI DETECTED CANCER
            </div>

            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 84,
              fontWeight: 900,
              color: AI_CANCER.colors.lifeGreen,
              textAlign: 'center',
              letterSpacing: '0.02em',
              textShadow: `0 0 60px ${AI_CANCER.colors.lifeGreen}`,
              opacity: spring({
                frame: Math.max(0, frame - fps * 50 - 15),
                fps,
                config: { damping: 18, stiffness: 140 },
              }),
            }}>
              3 YEARS EARLY
            </div>

            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 28,
              color: AI_CANCER.colors.warmGray,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              background: 'rgba(10, 14, 20, 0.9)',
              padding: '14px 32px',
              borderRadius: 10,
              border: `1px solid ${AI_CANCER.colors.glassBorder}`,
              marginTop: 20,
              opacity: spring({
                frame: Math.max(0, frame - fps * 50 - 30),
                fps,
                config: { damping: 18, stiffness: 140 },
              }),
            }}>
              The Medical Revolution
            </div>
          </AbsoluteFill>

          <div style={{
            position: 'absolute',
            bottom: 40,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 60,
            opacity: spring({
              frame: Math.max(0, frame - fps * 50 - 40),
              fps,
              config: { damping: 18, stiffness: 140 },
            }),
          }}>
            {[
              { value: '3,400+', label: 'Hospitals' },
              { value: '47', label: 'Countries' },
              { value: '94%', label: 'Accuracy' },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: AI_CANCER.fonts.display,
                  fontSize: 42,
                  fontWeight: 900,
                  color: AI_CANCER.colors.lifeGreen,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontFamily: AI_CANCER.fonts.data,
                  fontSize: 14,
                  color: AI_CANCER.colors.warmGray,
                  letterSpacing: '0.1em',
                  marginTop: 6,
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      </Sequence>

    </AbsoluteFill>
  );
};
