// MedicalScanReveal.tsx
// VOX-style medical scan with live HUD, confidence meter, and kinetic data

import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';

export const MedicalScanReveal: React.FC<{
  scanType: 'clean' | 'ai-detected' | 'confirmed';
  delay?: number;
}> = ({ scanType, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const progress = spring({
    frame: Math.max(0, frame - delay * fps),
    fps,
    config: AI_CANCER.animation.fastSpring,
  });

  const overlayColor = {
    clean: AI_CANCER.colors.safeZone,
    'ai-detected': AI_CANCER.colors.warningAmber,
    confirmed: AI_CANCER.colors.criticalRed,
  }[scanType];

  const labelText = {
    clean: 'SCAN: NORMAL',
    'ai-detected': 'AI FLAG: ANOMALY',
    confirmed: 'CONFIRMED: GLIOBLASTOMA',
  }[scanType];

  const imagePath = {
    clean: 'images/medical/brain_mri_clean.png',
    'ai-detected': 'images/medical/brain_mri_ai_detected.png',
    confirmed: 'images/medical/brain_mri_confirmed.png',
  }[scanType];

  // Simulated live data readouts
  const confidence = Math.min(99, Math.floor(interpolate(frame, [delay * fps, delay * fps + fps * 1.5], [0, scanType === 'clean' ? 12 : scanType === 'ai-detected' ? 87 : 96], { extrapolateRight: 'clamp' })));
  const tumorSize = scanType === 'confirmed' ? Math.floor(interpolate(frame, [delay * fps, delay * fps + fps * 2], [0, 24], { extrapolateRight: 'clamp' })) : 0;
  const refreshTick = Math.floor(frame / AI_CANCER.hud.dataRefreshRate) % 100;

  return (
    <AbsoluteFill style={{ opacity: progress }}>
      <Img src={staticFile(imagePath)} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.65) contrast(1.3)' }} />
      
      {/* DICOM Grid */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `linear-gradient(${AI_CANCER.colors.chartGrid} 1px, transparent 1px), linear-gradient(90deg, ${AI_CANCER.colors.chartGrid} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />

      {/* AI Detection Highlight */}
      {scanType !== 'clean' && (
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <circle cx="55%" cy="42%" r={interpolate(progress, [0, 1], [0, 70])} fill="none" stroke={overlayColor} strokeWidth="3" opacity={0.5} strokeDasharray="6 3" />
          <circle cx="55%" cy="42%" r={interpolate(progress, [0, 1], [0, 50])} fill="none" stroke={overlayColor} strokeWidth="2" opacity={0.8} />
          <circle cx="55%" cy="42%" r="10" fill={overlayColor} opacity={0.9} style={{ filter: `drop-shadow(0 0 15px ${overlayColor})` }} />
        </svg>
      )}

      {/* HUD Corners */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <path d={`M20,${AI_CANCER.hud.cornerSize} L20,20 L${AI_CANCER.hud.cornerSize},20`} fill="none" stroke={AI_CANCER.colors.glassBorder} strokeWidth={AI_CANCER.hud.cornerStroke} />
        <path d={`M${100 - AI_CANCER.hud.cornerSize}%,20 Lcalc(100% - 20px),20 Lcalc(100% - 20px),${AI_CANCER.hud.cornerSize}`} fill="none" stroke={AI_CANCER.colors.glassBorder} strokeWidth={AI_CANCER.hud.cornerStroke} />
        <path d={`M20,calc(100% - ${AI_CANCER.hud.cornerSize}px) L20,calc(100% - 20px) L${AI_CANCER.hud.cornerSize},calc(100% - 20px)`} fill="none" stroke={AI_CANCER.colors.glassBorder} strokeWidth={AI_CANCER.hud.cornerStroke} />
        <path d={`Mcalc(100% - ${AI_CANCER.hud.cornerSize}px),calc(100% - 20px) Lcalc(100% - 20px),calc(100% - 20px) Lcalc(100% - 20px),calc(100% - ${AI_CANCER.hud.cornerSize}px)`} fill="none" stroke={AI_CANCER.colors.glassBorder} strokeWidth={AI_CANCER.hud.cornerStroke} />
      </svg>

      {/* Top Right Status */}
      <div style={{ position: 'absolute', top: 30, right: 30, background: AI_CANCER.colors.glassBg, padding: '12px 24px', borderRadius: 10, borderLeft: `4px solid ${overlayColor}`, backdropFilter: 'blur(12px)', transform: `translateX(${interpolate(progress, [0, 1], [80, 0])}px)` }}>
        <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 20, fontWeight: 700, color: overlayColor, letterSpacing: '0.08em' }}>{labelText}</div>
      </div>

      {/* Bottom Left Live Data */}
      <div style={{ position: 'absolute', bottom: 30, left: 30, background: AI_CANCER.colors.glassBg, padding: '14px 22px', borderRadius: 10, backdropFilter: 'blur(12px)', border: `1px solid ${AI_CANCER.colors.glassBorder}` }}>
        <div style={{ fontFamily: AI_CANCER.fonts.data, fontSize: 13, color: AI_CANCER.colors.warmGray, lineHeight: 1.7 }}>
          <div>PATIENT: MARTINEZ, L</div>
          <div>SEQ: T1-AXIAL | SLICE: 14/32</div>
          <div>AI CONFIDENCE: <span style={{ color: overlayColor, fontWeight: 700 }}>{confidence}%</span></div>
          {tumorSize > 0 && <div>EST. MASS: <span style={{ color: AI_CANCER.colors.criticalRed }}>{tumorSize}mm</span></div>}
          <div style={{ opacity: 0.5 }}>SYS.TICK: {refreshTick.toString().padStart(2, '0')}</div>
        </div>
      </div>

      {/* Scan Line */}
      {progress < 1 && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: `${progress * 100}%`, height: 2, background: `linear-gradient(90deg, transparent, ${AI_CANCER.colors.aiPurple}, transparent)`, boxShadow: `0 0 15px ${AI_CANCER.colors.aiPurple}` }} />
      )}
    </AbsoluteFill>
  );
};
