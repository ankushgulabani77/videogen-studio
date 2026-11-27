// Scene1_TheHook.tsx
// Professional YouTube hook: fast cuts, progress bar, data overlays, kinetic lower thirds
// Enhanced with microscopic cancer cell animation for 32s-37s Title Build & realistic global hospital map network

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
} from 'remotion';
import { AI_CANCER } from '../AIDetectionDesignSystem';
import { MedicalScanReveal } from '../components/MedicalScanReveal';
import { SplitScreenTimeline } from '../components/SplitScreenTimeline';
import { SurvivalRateReveal } from '../components/SurvivalRateReveal';

// Procedural Microscopic Cancer Cell Animation for Science Visuals
const CancerCellAnimation: React.FC<{ frame: number }> = ({ frame }) => {
  // Biological cancer cell structures with irregular pseudopodia & nuclei
  const cells = [
    { x: 50, y: 50, r: 160, color: '#FF4757', core: '#DC2626', spikes: 8, driftX: 0.3, driftY: 0.2 },
    { x: 25, y: 30, r: 110, color: '#FF6B9D', core: '#FF4757', spikes: 6, driftX: -0.2, driftY: 0.3 },
    { x: 75, y: 35, r: 130, color: '#8B5CF6', core: '#7C3AED', spikes: 9, driftX: 0.2, driftY: -0.25 },
    { x: 20, y: 70, r: 140, color: '#FF4757', core: '#B91C1C', spikes: 7, driftX: 0.15, driftY: -0.2 },
    { x: 80, y: 75, r: 120, color: '#FFB340', core: '#D97706', spikes: 6, driftX: -0.25, driftY: 0.15 },
    { x: 50, y: 20, r: 80, color: '#A78BFA', core: '#6D28D9', spikes: 5, driftX: -0.1, driftY: 0.2 },
    { x: 88, y: 20, r: 70, color: '#FF4757', core: '#DC2626', spikes: 6, driftX: 0.2, driftY: 0.1 },
    { x: 12, y: 15, r: 90, color: '#FF6B9D', core: '#E11D48', spikes: 7, driftX: 0.1, driftY: -0.15 },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: '#05070A' }}>
      {/* Microscopic fluid gradient background */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(35,10,25,0.95) 0%, rgba(5,7,14,0.98) 100%)',
      }} />

      {/* SVG Biological Microscopic Viewport */}
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <filter id="glow-cell" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Floating Molecular Cytoplasm Particles */}
        {Array.from({ length: 45 }, (_, i) => {
          const px = (i * 97 + frame * 0.4) % 1920;
          const py = (i * 53 + Math.sin(frame * 0.03 + i) * 30) % 1080;
          const pr = 2 + (i % 4);
          const opacity = 0.25 + Math.sin(frame * 0.05 + i) * 0.15;
          return (
            <circle
              key={`particle-${i}`}
              cx={px}
              cy={py}
              r={pr}
              fill={i % 2 === 0 ? '#FF4757' : '#8B5CF6'}
              opacity={opacity}
              style={{ filter: `blur(${pr > 3 ? 2 : 0}px)` }}
            />
          );
        })}

        {/* Render Biological Cancer Cells */}
        {cells.map((c, i) => {
          const cx = (c.x * 19.2) + Math.sin(frame * 0.02 + i) * 25 + (frame * c.driftX);
          const cy = (c.y * 10.8) + Math.cos(frame * 0.02 + i) * 20 + (frame * c.driftY);
          const pulse = Math.sin(frame * 0.06 + i) * 0.08 + 1;
          const currentR = c.r * pulse;

          // Organic irregular membrane path with spiky pseudopodia
          let pathD = '';
          const steps = c.spikes * 2;
          for (let s = 0; s <= steps; s++) {
            const angle = (s / steps) * Math.PI * 2;
            const distortion = Math.sin(angle * c.spikes + frame * 0.08 + i) * (currentR * 0.22);
            const radius = currentR + distortion;
            const xPos = cx + Math.cos(angle) * radius;
            const yPos = cy + Math.sin(angle) * radius;
            if (s === 0) pathD += `M ${xPos} ${yPos}`;
            else pathD += ` Q ${cx + Math.cos(angle - 0.2) * (radius * 1.1)} ${cy + Math.sin(angle - 0.2) * (radius * 1.1)}, ${xPos} ${yPos}`;
          }
          pathD += ' Z';

          return (
            <g key={`cell-${i}`}>
              {/* Outer membrane fluid glow */}
              <path
                d={pathD}
                fill={`${c.color}30`}
                stroke={`${c.color}80`}
                strokeWidth="3.5"
                style={{ filter: 'url(#glow-cell)' }}
              />
              {/* Glowing Cell Nucleus */}
              <ellipse
                cx={cx + Math.sin(frame * 0.04 + i) * 8}
                cy={cy + Math.cos(frame * 0.04 + i) * 6}
                rx={currentR * 0.38}
                ry={currentR * 0.32}
                fill={c.core}
                opacity={0.9}
                style={{ filter: `drop-shadow(0 0 20px ${c.core})` }}
              />
              {/* Nucleolus Inner Core */}
              <circle
                cx={cx + Math.sin(frame * 0.04 + i) * 8}
                cy={cy + Math.cos(frame * 0.04 + i) * 6}
                r={currentR * 0.16}
                fill="#ffffff"
                opacity={0.8}
              />
            </g>
          );
        })}
      </svg>

      {/* Microscopic Grid Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,71,87,0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,71,87,0.06) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
      }} />

      {/* Electron Microscope Scan Sweep Beam */}
      <div style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: `${((frame * 2.5) % 1080)}px`,
        height: 4,
        background: `linear-gradient(90deg, transparent, ${AI_CANCER.colors.criticalRed}, ${AI_CANCER.colors.aiPurple}, transparent)`,
        boxShadow: `0 0 30px ${AI_CANCER.colors.criticalRed}`,
        opacity: 0.75,
      }} />

      {/* Microscope Viewfinder HUD Badge */}
      <div style={{
        position: 'absolute',
        top: 25,
        left: 25,
        fontFamily: AI_CANCER.fonts.data,
        fontSize: 12,
        color: AI_CANCER.colors.criticalRed,
        fontWeight: 700,
        letterSpacing: '0.15em',
        background: 'rgba(10, 15, 25, 0.9)',
        padding: '8px 16px',
        borderRadius: 8,
        border: `1px solid ${AI_CANCER.colors.criticalRed}60`,
        backdropFilter: 'blur(8px)',
      }}>
        🔬 MICROSCOPIC VIEW: CANCER CELLULAR DIVISION [40,000× MAGNIFICATION]
      </div>
    </div>
  );
};

export const Scene1_TheHook: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();

  // YouTube-style progress bar
  const progress = interpolate(frame, [0, durationInFrames], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Key hospital locations for realistic map overlay
  const hospitalHubs = [
    { name: 'MAYO CLINIC (USA)', city: 'Rochester, NY', x: 26, y: 34, color: AI_CANCER.colors.lifeGreen },
    { name: 'STANFORD MED (USA)', city: 'California, US', x: 18, y: 38, color: AI_CANCER.colors.electricBlue },
    { name: 'NHS TRUST (UK)', city: 'London, UK', x: 47, y: 26, color: AI_CANCER.colors.warningAmber },
    { name: 'CHARITÉ (GERMANY)', city: 'Berlin, DE', x: 52, y: 24, color: AI_CANCER.colors.lifeGreen },
    { name: 'AIIMS (INDIA)', city: 'New Delhi, IN', x: 70, y: 44, color: AI_CANCER.colors.criticalRed },
    { name: 'TOKYO MED (JAPAN)', city: 'Tokyo, JP', x: 86, y: 38, color: AI_CANCER.colors.electricBlue },
    { name: 'SINGAPORE HEALTH', city: 'Singapore', x: 79, y: 56, color: AI_CANCER.colors.lifeGreen },
    { name: 'SYDNEY MEDICAL (AU)', city: 'Sydney, AU', x: 88, y: 76, color: AI_CANCER.colors.warningAmber },
    { name: 'ALBERT EINSTEIN (BR)', city: 'São Paulo, BR', x: 35, y: 70, color: AI_CANCER.colors.electricBlue },
    { name: 'GROOTE SCHUUR (SA)', city: 'Cape Town, ZA', x: 55, y: 78, color: AI_CANCER.colors.lifeGreen },
  ];

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* Progress Bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'rgba(255,255,255,0.1)', zIndex: 100 }}>
        <div style={{ width: `${progress}%`, height: '100%', background: AI_CANCER.colors.lifeGreen, boxShadow: `0 0 10px ${AI_CANCER.colors.lifeGreen}` }} />
      </div>

      {/* 0-2s: Black + Heartbeat Hook */}
      <Sequence from={0} durationInFrames={fps * 2}>
        <AbsoluteFill style={{ background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', background: AI_CANCER.colors.criticalRed, boxShadow: `0 0 ${30 + Math.sin(frame * 0.25) * 15}px ${AI_CANCER.colors.criticalRed}`, opacity: interpolate(frame, [0, fps, fps * 2], [0, 1, 0.5]) }} />
          <div style={{ position: 'absolute', bottom: '12%', fontFamily: AI_CANCER.fonts.body, fontSize: 18, color: AI_CANCER.colors.warmGray, letterSpacing: '0.1em', opacity: spring({ frame: Math.max(0, frame - fps * 0.5), fps, config: AI_CANCER.animation.fastSpring }) }}>
            What if your doctor missed it... but AI didn't?
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 2-5s: Clean Scan */}
      <Sequence from={fps * 2} durationInFrames={fps * 3}>
        <MedicalScanReveal scanType="clean" delay={0} />
        <SegmentOverlay bottom="10%">
          <KineticText text="In March 2023, Lisa got the all-clear." highlight="all-clear" color={AI_CANCER.colors.safeZone} />
        </SegmentOverlay>
      </Sequence>

      {/* 5-8s: AI Detection */}
      <Sequence from={fps * 5} durationInFrames={fps * 3}>
        <MedicalScanReveal scanType="ai-detected" delay={0} />
        <SegmentOverlay bottom="10%">
          <KineticText text="But Google's AI flagged a 2mm anomaly." highlight="flagged" color={AI_CANCER.colors.warningAmber} />
        </SegmentOverlay>
      </Sequence>

      {/* 8-13s: Split Timeline */}
      <Sequence from={fps * 8} durationInFrames={fps * 5}>
        <SplitScreenTimeline />
        <SegmentOverlay bottom="8%">
          <KineticText text="3 years of normal life. One silent warning." highlight="silent warning" color={AI_CANCER.colors.aiPurple} />
        </SegmentOverlay>
      </Sequence>

      {/* 13-18s: Confirmed */}
      <Sequence from={fps * 13} durationInFrames={fps * 5}>
        <MedicalScanReveal scanType="confirmed" delay={0} />
        <SegmentOverlay bottom="10%">
          <KineticText text="Jan 2026: Stage 2 Glioblastoma confirmed." highlight="Stage 2" color={AI_CANCER.colors.criticalRed} />
        </SegmentOverlay>
      </Sequence>

      {/* 18-23s: Treatment B-Roll */}
      <Sequence from={fps * 18} durationInFrames={fps * 5}>
        <AbsoluteFill>
          <Video src={staticFile('footage/medical/patient_treatment_recovery.mp4')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted loop />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.4), rgba(0,0,0,0.8))' }} />
          <SegmentOverlay bottom="15%">
            <KineticText text="Because AI caught it early, everything changed." highlight="everything changed" color={AI_CANCER.colors.lifeGreen} />
          </SegmentOverlay>
        </AbsoluteFill>
      </Sequence>

      {/* 23-28s: Survival Dashboard */}
      <Sequence from={fps * 23} durationInFrames={fps * 5}>
        <SurvivalRateReveal />
      </Sequence>

      {/* 28-33s: AI Grid Montage */}
      <Sequence from={fps * 28} durationInFrames={fps * 5}>
        <AbsoluteFill style={{ background: AI_CANCER.colors.charcoal }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 3, height: '100%' }}>
            {['lung_ct_scan.png', 'pancreas_ct_scan.png', 'breast_mammogram.png', 'colon_ct_scan.png'].map((name, i) => (
              <Sequence key={i} from={i * 8} durationInFrames={fps * 5 - i * 8}>
                <div style={{ position: 'relative', overflow: 'hidden', opacity: spring({ frame: Math.max(0, frame - i * 8), fps, config: AI_CANCER.animation.fastSpring }) }}>
                  <Img src={staticFile(`images/medical/${name}`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, border: `2px solid ${AI_CANCER.colors.aiPurple}40` }} />
                </div>
              </Sequence>
            ))}
          </div>
          <SegmentOverlay bottom="12%">
            <KineticText text="This isn't sci-fi. It's already in hospitals." highlight="already" color={AI_CANCER.colors.trustBlue} />
          </SegmentOverlay>
        </AbsoluteFill>
      </Sequence>

      {/* 33-38s: Title Build with Biological Cancer Cell Animation */}
      <Sequence from={fps * 33} durationInFrames={fps * 5}>
        <AbsoluteFill>
          {/* Microscopic Biological Cancer Cell Background */}
          <CancerCellAnimation frame={frame - fps * 33} />

          {/* Overlay Dark Blur Vignette for text readability */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 50%, rgba(10,15,25,0.65) 0%, rgba(5,7,14,0.92) 100%)',
          }} />

          <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, zIndex: 10 }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 84,
              fontWeight: 900,
              color: AI_CANCER.colors.paper,
              textAlign: 'center',
              letterSpacing: '-0.02em',
              textShadow: '0 0 40px rgba(255,255,255,0.4)',
              opacity: spring({ frame: Math.max(0, frame - fps * 33), fps, config: AI_CANCER.animation.fastSpring }),
              transform: `scale(${0.92 + spring({ frame: Math.max(0, frame - fps * 33), fps, config: AI_CANCER.animation.fastSpring }) * 0.08})`,
            }}>
              AI DETECTED CANCER
            </div>

            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 72,
              fontWeight: 900,
              color: AI_CANCER.colors.lifeGreen,
              textAlign: 'center',
              letterSpacing: '0.02em',
              textShadow: `0 0 50px ${AI_CANCER.colors.lifeGreen}`,
              opacity: spring({ frame: Math.max(0, frame - fps * 33.6), fps, config: AI_CANCER.animation.fastSpring }),
              transform: `scale(${0.92 + spring({ frame: Math.max(0, frame - fps * 33.6), fps, config: AI_CANCER.animation.fastSpring }) * 0.08})`,
            }}>
              3 YEARS EARLY
            </div>

            <div style={{
              fontFamily: AI_CANCER.fonts.body,
              fontSize: 26,
              color: AI_CANCER.colors.warmGray,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              background: 'rgba(10,15,25,0.85)',
              padding: '10px 28px',
              borderRadius: 8,
              border: `1px solid ${AI_CANCER.colors.glassBorder}`,
              backdropFilter: 'blur(8px)',
              opacity: spring({ frame: Math.max(0, frame - fps * 34.2), fps, config: AI_CANCER.animation.smoothSpring }),
            }}>
              The Medical Revolution
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </Sequence>

      {/* 38-45s: Bright & High-Clarity Global Hospital Network Map */}
      <Sequence from={fps * 38} durationInFrames={fps * 7}>
        <AbsoluteFill style={{ background: '#0b1320' }}>
          {/* Bright, Vivid World Map Image */}
          <Img
            src={staticFile('images/medical/world_map_hospitals.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.15) contrast(1.15)',
              opacity: 0.95,
              transform: `scale(${1.0 + (frame / (fps * 7)) * 0.04})`,
            }}
          />

          {/* Light edge vignette (center stays crisp and clear) */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(11, 19, 32, 0.65) 100%)',
          }} />

          {/* SVG Animated Hospital Network Connections & Pulse Rings */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            {/* Arcs between hospital hubs */}
            {hospitalHubs.slice(0, hospitalHubs.length - 1).map((hub, i) => {
              const nextHub = hospitalHubs[(i + 2) % hospitalHubs.length];
              const dashOffset = interpolate(
                frame,
                [0, fps * 4],
                [800, 0],
                { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
              );

              return (
                <path
                  key={`line-${i}`}
                  d={`M ${hub.x * 19.2} ${hub.y * 10.8} Q ${(hub.x + nextHub.x) * 9.6} ${(hub.y + nextHub.y) * 5.4 - 50} ${nextHub.x * 19.2} ${nextHub.y * 10.8}`}
                  fill="none"
                  stroke={hub.color}
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                  strokeDashoffset={dashOffset}
                  opacity={0.8}
                  style={{ filter: `drop-shadow(0 0 8px ${hub.color})` }}
                />
              );
            })}

            {/* Glowing Hospital Nodes */}
            {hospitalHubs.map((hub, i) => {
              const nodeAppear = spring({
                frame: Math.max(0, frame - i * 2),
                fps,
                config: AI_CANCER.animation.fastSpring,
              });

              const pulse = Math.sin((frame + i * 8) * 0.18) * 0.35 + 1;

              return (
                <g key={`hub-${i}`} opacity={nodeAppear}>
                  {/* Outer pulsing ring */}
                  <circle
                    cx={`${hub.x}%`}
                    cy={`${hub.y}%`}
                    r={22 * pulse * nodeAppear}
                    fill="none"
                    stroke={hub.color}
                    strokeWidth="2"
                    opacity={0.7}
                  />
                  {/* Inner solid beacon */}
                  <circle
                    cx={`${hub.x}%`}
                    cy={`${hub.y}%`}
                    r={7 * nodeAppear}
                    fill={hub.color}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    style={{ filter: `drop-shadow(0 0 14px ${hub.color})` }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Floating High-Contrast Hospital Information Badges */}
          {hospitalHubs.map((hub, i) => {
            const labelAppear = spring({
              frame: Math.max(0, frame - i * 2 - 4),
              fps,
              config: AI_CANCER.animation.fastSpring,
            });

            return (
              <div key={`label-${i}`} style={{
                position: 'absolute',
                left: `${hub.x}%`,
                top: `${hub.y}%`,
                transform: `translate(-50%, -145%) scale(${labelAppear})`,
                opacity: labelAppear,
                background: 'rgba(15, 23, 42, 0.95)',
                padding: '6px 12px',
                borderRadius: 8,
                border: `2px solid ${hub.color}`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.9), 0 0 15px ${hub.color}40`,
                pointerEvents: 'none',
                whiteSpace: 'nowrap',
                zIndex: 30,
              }}>
                <div style={{
                  fontFamily: AI_CANCER.fonts.data,
                  fontSize: 12,
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '0.04em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                }}>
                  <span style={{ fontSize: 11 }}>🏥</span>
                  {hub.name}
                </div>
                <div style={{
                  fontFamily: AI_CANCER.fonts.data,
                  fontSize: 10,
                  color: hub.color,
                  fontWeight: 700,
                  marginTop: 2,
                }}>
                  📍 {hub.city} • ACTIVE AI SCANNING
                </div>
              </div>
            );
          })}

          <SegmentOverlay bottom="10%">
            <KineticText text="And how it could save your life next." highlight="your life" color={AI_CANCER.colors.lifeGreen} />
          </SegmentOverlay>

          {/* High-Clarity Global Network Counter Badge (Top Left) */}
          <div style={{
            position: 'absolute',
            top: 36,
            left: 36,
            background: 'rgba(15, 23, 42, 0.95)',
            padding: '16px 26px',
            borderRadius: 12,
            borderLeft: `5px solid ${AI_CANCER.colors.lifeGreen}`,
            border: `1px solid ${AI_CANCER.colors.glassBorder}`,
            boxShadow: '0 12px 32px rgba(0,0,0,0.8), 0 0 20px rgba(0,229,160,0.2)',
            backdropFilter: 'blur(16px)',
            opacity: spring({ frame, fps, config: AI_CANCER.animation.fastSpring }),
            zIndex: 40,
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.display,
              fontSize: 22,
              fontWeight: 900,
              color: AI_CANCER.colors.lifeGreen,
              letterSpacing: '0.05em',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}>
              <span style={{
                width: 10, height: 10, borderRadius: '50%',
                background: AI_CANCER.colors.lifeGreen,
                boxShadow: `0 0 10px ${AI_CANCER.colors.lifeGreen}`,
              }} />
              3,400+ HOSPITALS CONNECTED
            </div>
            <div style={{
              fontFamily: AI_CANCER.fonts.data,
              fontSize: 13,
              color: AI_CANCER.colors.paper,
              marginTop: 4,
              fontWeight: 600,
            }}>
              Global AI Clinical Network • 47 Countries Live
            </div>
          </div>

          {/* Retention Hook Badge (Top Right) */}
          <div style={{
            position: 'absolute',
            top: 36,
            right: 36,
            background: 'rgba(15, 23, 42, 0.95)',
            padding: '14px 24px',
            borderRadius: 12,
            border: `2px solid ${AI_CANCER.colors.warningAmber}60`,
            boxShadow: '0 12px 32px rgba(0,0,0,0.8), 0 0 20px rgba(255,179,64,0.2)',
            backdropFilter: 'blur(16px)',
            opacity: spring({ frame: Math.max(0, frame - fps * 1.2), fps, config: AI_CANCER.animation.fastSpring }),
            zIndex: 40,
          }}>
            <div style={{
              fontFamily: AI_CANCER.fonts.data,
              fontSize: 15,
              color: AI_CANCER.colors.warningAmber,
              fontWeight: 800,
              letterSpacing: '0.04em',
            }}>
              ⏱ PART 2: HOW IT WORKS →
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// Reusable Overlay
const SegmentOverlay: React.FC<{ children: React.ReactNode; bottom?: string }> = ({ children, bottom = '12%' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ position: 'absolute', bottom, left: '50%', transform: 'translateX(-50%)', width: '90%', zIndex: 20, opacity: spring({ frame, fps, config: AI_CANCER.animation.smoothSpring }) }}>
      {children}
    </div>
  );
};

// Kinetic Typography Component
const KineticText: React.FC<{ text: string; highlight: string; color: string }> = ({ text, highlight, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  
  return (
    <div style={{ background: AI_CANCER.colors.glassBg, padding: '20px 28px', borderRadius: 14, border: `1px solid ${AI_CANCER.colors.glassBorder}`, backdropFilter: 'blur(12px)', textAlign: 'center' }}>
      <div style={{ fontFamily: AI_CANCER.fonts.body, fontSize: 32, fontWeight: 600, color: AI_CANCER.colors.paper, lineHeight: 1.4 }}>
        {words.map((w, i) => {
          const clean = w.replace(/[.,]/g, '');
          const isHighlight = clean.toLowerCase() === highlight.toLowerCase();
          const delay = i * 4;
          const wordOpacity = spring({ frame: Math.max(0, frame - delay), fps, config: AI_CANCER.animation.fastSpring });
          const scale = isHighlight ? spring({ frame: Math.max(0, frame - delay - 5), fps, config: AI_CANCER.animation.bounceSpring }) : 1;
          
          return (
            <span key={i} style={{ opacity: wordOpacity, display: 'inline-block', transform: `scale(${scale})`, color: isHighlight ? color : AI_CANCER.colors.paper, textShadow: isHighlight ? `0 0 15px ${color}` : 'none', marginRight: 8 }}>
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
