// src/components/motion/SurvivalRateCompare.tsx
// Dramatic side-by-side survival rate comparison.
// IMPORTANT: labels say "Late-Stage Diagnosis" vs "Early-Stage Diagnosis"
// because these are STAGE statistics, not "AI vs no-AI" — this is verified by ACS/SEER data.
// Left reveals first, right reveals after 1 second (30 frames) — maximum dramatic impact.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface SurvivalRateCompareProps {
  leftLabel?: string;
  leftCancerType?: string;
  leftPercent?: string;
  leftDetail?: string;
  rightLabel?: string;
  rightCancerType?: string;
  rightPercent?: string;
  rightDetail?: string;
  rightRevealDelayFrames?: number;
  startFrame?: number;
}

export const SurvivalRateCompare: React.FC<SurvivalRateCompareProps> = ({
  leftLabel = 'LATE-STAGE DIAGNOSIS',
  leftCancerType = 'Colorectal Cancer',
  leftPercent = '~14%',
  leftDetail = 'Distant / Stage IV · 5-year survival',
  rightLabel = 'EARLY-STAGE DIAGNOSIS',
  rightCancerType = 'Colorectal Cancer',
  rightPercent = '~91%',
  rightDetail = 'Localized / Stage I · 5-year survival',
  rightRevealDelayFrames = 28,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const driverFrame = Math.max(0, frame - startFrame);

  // Left side — immediate
  const leftSpring = spring({
    frame: driverFrame,
    fps,
    config: { damping: 36, stiffness: 160, mass: 1.0 },
  });
  const leftOpacity = interpolate(leftSpring, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const leftY = interpolate(leftSpring, [0, 1], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Right side — delayed
  const rightDriver = Math.max(0, driverFrame - rightRevealDelayFrames);
  const rightSpring = spring({
    frame: rightDriver,
    fps,
    config: { damping: 36, stiffness: 160, mass: 1.0 },
  });
  const rightOpacity = interpolate(rightSpring, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rightY = interpolate(rightSpring, [0, 1], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Source line fades in last
  const sourceOpacity = interpolate(
    frame,
    [startFrame + rightRevealDelayFrames + 18, startFrame + rightRevealDelayFrames + 32],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const panelBase: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 40px',
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#08090e',
        fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif',
        flexDirection: 'column',
        pointerEvents: 'none',
      }}
    >
      {/* Top label */}
      <div
        style={{
          fontFamily: '"IBM Plex Mono","Courier New",monospace',
          fontSize: 16,
          fontWeight: 700,
          color: '#c8a24d',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginTop: 60,
          marginBottom: 32,
          opacity: leftOpacity,
        }}
      >
        AI ENABLES EARLIER DETECTION · STAGE SURVIVAL DATA · ACS / SEER
      </div>

      {/* Two columns */}
      <div style={{ display: 'flex', flex: 1, alignItems: 'center' }}>

        {/* LEFT — bad outcome */}
        <div style={{ ...panelBase, opacity: leftOpacity, transform: `translateY(${leftY}px)` }}>
          <div style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 14,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: 20,
            textAlign: 'center',
          }}>
            {leftLabel}
          </div>

          <div style={{
            fontSize: 140,
            fontWeight: 900,
            color: '#E63946',
            lineHeight: 0.9,
            letterSpacing: '-6px',
            textAlign: 'center',
          }}>
            {leftPercent}
          </div>

          <div style={{
            fontSize: 26,
            fontWeight: 600,
            color: '#f0f4f8',
            marginTop: 22,
            textAlign: 'center',
          }}>
            {leftCancerType}
          </div>

          <div style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 14,
            color: 'rgba(255,255,255,0.4)',
            marginTop: 8,
            letterSpacing: '1px',
            textAlign: 'center',
          }}>
            {leftDetail}
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'stretch', margin: '80px 0' }} />

        {/* RIGHT — AI early detection outcome */}
        <div style={{ ...panelBase, opacity: rightOpacity, transform: `translateY(${rightY}px)` }}>
          <div style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 14,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            marginBottom: 20,
            textAlign: 'center',
          }}>
            {rightLabel}
          </div>

          <div style={{
            fontSize: 140,
            fontWeight: 900,
            color: '#4f948f',
            lineHeight: 0.9,
            letterSpacing: '-6px',
            textAlign: 'center',
          }}>
            {rightPercent}
          </div>

          <div style={{
            fontSize: 26,
            fontWeight: 600,
            color: '#f0f4f8',
            marginTop: 22,
            textAlign: 'center',
          }}>
            {rightCancerType}
          </div>

          <div style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 14,
            color: 'rgba(255,255,255,0.4)',
            marginTop: 8,
            letterSpacing: '1px',
            textAlign: 'center',
          }}>
            {rightDetail}
          </div>
        </div>

      </div>

      {/* Source attribution — BBC always cites */}
      <div style={{
        fontFamily: '"IBM Plex Mono","Courier New",monospace',
        fontSize: 13,
        color: 'rgba(255,255,255,0.25)',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        textAlign: 'center',
        paddingBottom: 40,
        opacity: sourceOpacity,
      }}>
        SOURCE: American Cancer Society (cancer.org) · SEER Database, NCI · Cancer Research UK
      </div>
    </AbsoluteFill>
  );
};
