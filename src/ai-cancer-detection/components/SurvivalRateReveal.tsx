// SurvivalRateReveal.tsx
// VOX-style survival dashboard with animated chart, comparison bars, and kinetic typography

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const SurvivalRateReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countProgress = interpolate(frame, [fps * 0.3, fps * 1.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(...AI_CANCER.dataViz.chartEasing) });
  const currentBefore = Math.floor(5 * countProgress);
  const currentAfter = Math.floor(94 * countProgress);

  const barBefore = interpolate(countProgress, [0, 1], [0, 5]);
  const barAfter = interpolate(countProgress, [0, 1], [0, 94]);

  return (
    <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* Background Grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${AI_CANCER.colors.chartGrid} 1px, transparent 1px), linear-gradient(90deg, ${AI_CANCER.colors.chartGrid} 1px, transparent 1px)`, backgroundSize: '50px 50px' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 80, padding: '0 60px', zIndex: 2 }}>
        {/* BEFORE */}
        <div style={{ textAlign: 'center', transform: `scale(${spring({ frame, fps, config: AI_CANCER.animation.fastSpring })})` }}>
          <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 140, fontWeight: 900, color: AI_CANCER.colors.criticalRed, lineHeight: 1, textShadow: `0 0 40px ${AI_CANCER.colors.criticalRed}` }}>{currentBefore}%</div>
          <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 22, color: AI_CANCER.colors.paper, marginTop: 15, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600 }}>Without AI</div>
          <div style={{ width: 120, height: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 4, marginTop: 15, overflow: 'hidden' }}>
            <div style={{ width: `${barBefore}%`, height: '100%', background: AI_CANCER.colors.criticalRed, borderRadius: 4 }} />
          </div>
        </div>

        {/* ARROW */}
        <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 80, color: AI_CANCER.colors.lifeGreen, transform: `scale(${spring({ frame: Math.max(0, frame - fps * 0.4), fps, config: AI_CANCER.animation.bounceSpring })})`, filter: `drop-shadow(0 0 20px ${AI_CANCER.colors.lifeGreen})` }}>→</div>

        {/* AFTER */}
        <div style={{ textAlign: 'center', transform: `scale(${spring({ frame: Math.max(0, frame - fps * 0.8), fps, config: AI_CANCER.animation.fastSpring })})` }}>
          <div style={{ fontFamily: AI_CANCER.fonts.display, fontSize: 140, fontWeight: 900, color: AI_CANCER.colors.lifeGreen, lineHeight: 1, textShadow: `0 0 50px ${AI_CANCER.colors.lifeGreen}` }}>{currentAfter}%</div>
          <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 22, color: AI_CANCER.colors.paper, marginTop: 15, textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600 }}>With AI Detection</div>
          <div style={{ width: 120, height: 8, background: 'rgba(255,255,255,0.1)', borderRadius: 4, marginTop: 15, overflow: 'hidden' }}>
            <div style={{ width: `${barAfter}%`, height: '100%', background: AI_CANCER.colors.lifeGreen, borderRadius: 4 }} />
          </div>
        </div>
      </div>

      {/* Animated Survival Curve */}
      <svg style={{ position: 'absolute', bottom: 100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 120 }}>
        <path d="M0,100 C100,95 200,80 300,40 S500,10 600,10" fill="none" stroke={AI_CANCER.colors.lifeGreen} strokeWidth="4" strokeDasharray="800" strokeDashoffset={interpolate(frame, [fps * 0.5, fps * 2.5], [800, 0], { extrapolateRight: 'clamp' })} style={{ filter: `drop-shadow(0 0 8px ${AI_CANCER.colors.lifeGreen})` }} />
        <text x="20" y="30" fill={AI_CANCER.colors.warmGray} fontSize="12" fontFamily={AI_CANCER.fonts.data}>5-YEAR SURVIVAL CURVE (GLIOBLASTOMA)</text>
      </svg>

      {/* Top Label */}
      <div style={{ position: 'absolute', top: 80, left: '50%', transform: 'translateX(-50%)', opacity: spring({ frame, fps, config: AI_CANCER.animation.smoothSpring }) }}>
        <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 20, fontWeight: 800, color: AI_CANCER.colors.warmGray, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Clinical Outcome Shift</div>
      </div>
    </AbsoluteFill>
  );
};
