// SplitScreenTimeline.tsx
// YouTube-style split screen with animated timeline, survival preview, and kinetic text

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Video,
  staticFile,
} from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const SplitScreenTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const years = [
    { year: 2023, label: 'AI Detection', color: AI_CANCER.colors.warningAmber },
    { year: 2024, label: 'Asymptomatic', color: AI_CANCER.colors.paper },
    { year: 2025, label: 'Still Normal', color: AI_CANCER.colors.paper },
    { year: 2026, label: 'Diagnosis', color: AI_CANCER.colors.criticalRed },
  ];

  const dividerPulse = Math.sin(frame * 0.15) * 0.15 + 1;

  return (
    <AbsoluteFill>
      {/* LEFT: Life Footage */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: '50%', height: '100%', overflow: 'hidden' }}>
        <Video src={staticFile('footage/medical/patient_daily_life.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted loop />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.2), rgba(0,0,0,0.8))' }} />
        
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
          <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 42, fontWeight: 900, color: AI_CANCER.colors.lifeGreen, textShadow: `0 0 30px ${AI_CANCER.colors.lifeGreen}`, marginBottom: 10, opacity: spring({ frame, fps, config: AI_CANCER.animation.smoothSpring }) }}>
            LIFE CONTINUES
          </div>
          <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 18, color: AI_CANCER.colors.paper, opacity: 0.8 }}>
            No symptoms • No pain • Normal scans
          </div>
        </div>
      </div>

      {/* RIGHT: Animated Timeline */}
      <div style={{ position: 'absolute', right: 0, top: 0, width: '50%', height: '100%', background: AI_CANCER.colors.charcoal, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '60px 50px', gap: 0 }}>
        {/* Timeline Line */}
        <div style={{ position: 'absolute', left: 60, top: '15%', bottom: '15%', width: 3, background: AI_CANCER.colors.chartLine, borderRadius: 2 }} />
        
        {years.map((item, i) => {
          const appear = spring({ frame: Math.max(0, frame - i * 12), fps, config: AI_CANCER.animation.fastSpring });
          const isLast = i === 3;
          
          return (
            <div key={item.year} style={{ position: 'relative', paddingLeft: 80, marginBottom: 40, opacity: appear, transform: `translateX(${(1 - appear) * 30}px)` }}>
              <div style={{ position: 'absolute', left: 48, top: 8, width: 26, height: 26, borderRadius: '50%', background: AI_CANCER.colors.charcoal, border: `3px solid ${item.color}`, boxShadow: `0 0 15px ${item.color}40` }} />
              <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: isLast ? 80 : 56, fontWeight: 900, color: isLast ? item.color : AI_CANCER.colors.paper, lineHeight: 1, textShadow: isLast ? `0 0 30px ${item.color}` : 'none' }}>
                {item.year}
              </div>
              <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: isLast ? 20 : 16, color: isLast ? AI_CANCER.colors.paper : AI_CANCER.colors.warmGray, marginTop: 6, fontWeight: 600, letterSpacing: '0.04em' }}>
                {item.label}
              </div>
            </div>
          );
        })}

        {/* Survival Curve Preview */}
        <svg style={{ position: 'absolute', bottom: 60, right: 50, width: 180, height: 80, opacity: 0.6 }}>
          <path d="M0,70 Q40,65 80,40 T160,10" fill="none" stroke={AI_CANCER.colors.lifeGreen} strokeWidth="3" strokeDasharray="200" strokeDashoffset={interpolate(frame, [0, fps * 2], [200, 0], { extrapolateRight: 'clamp' })} />
          <text x="10" y="20" fill={AI_CANCER.colors.warmGray} fontSize="10" fontFamily={AI_CANCER.fonts.data}>SURVIVAL PROBABILITY</text>
        </svg>
      </div>

      {/* Center AI Divider */}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%, -50%) scale(${dividerPulse})`, width: 90, height: 90, borderRadius: '50%', background: AI_CANCER.colors.aiPurple, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 60px ${AI_CANCER.colors.aiPurple}`, border: '4px solid rgba(255,255,255,0.2)', zIndex: 10 }}>
        <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 36, fontWeight: 900, color: '#fff' }}>AI</div>
      </div>
      <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.1)', transform: 'translateX(-50%)' }} />
    </AbsoluteFill>
  );
};
