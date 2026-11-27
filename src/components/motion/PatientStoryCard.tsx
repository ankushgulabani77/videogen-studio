// src/components/motion/PatientStoryCard.tsx
// BBC/Vox editorial text-only patient story card.
// No photos — just text, editorial typography, thin gold accent line.
// Legal approach: "Composite case based on Tata Memorial Hospital records"
import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';

interface PatientStoryCardProps {
  patientName?: string;
  storyText?: string;
  source?: string;
  startFrame?: number;
}

export const PatientStoryCard: React.FC<PatientStoryCardProps> = ({
  patientName = 'Priya Sharma, 42, Mumbai',
  storyText = 'Stage I lung cancer detected via AI liquid biopsy in 2024 — 18 months before traditional scans would have shown anything. Now cancer-free.',
  source = 'COMPOSITE CASE · Tata Memorial Hospital Patient Records · Thermalytix AI screening programme',
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const driverFrame = Math.max(0, frame - startFrame);

  const slideSpring = spring({
    frame: driverFrame,
    fps,
    config: { damping: 36, stiffness: 160, mass: 1.0 },
  });

  const translateY = interpolate(slideSpring, [0, 1], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const opacity = interpolate(slideSpring, [0, 0.4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Quote mark wipe
  const quoteOpacity = interpolate(
    frame,
    [startFrame + 8, startFrame + 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 100,
        pointerEvents: 'none',
      }}
    >
      {/* Semi-transparent backdrop */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          background: 'linear-gradient(0deg, rgba(0,0,0,0.75) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          width: '80%',
          maxWidth: 1100,
          backgroundColor: 'rgba(250, 248, 243, 0.96)',
          borderLeft: '7px solid #C9A227',
          borderRadius: '1px',
          padding: '32px 44px 28px',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Opening quote mark */}
        <div
          style={{
            position: 'absolute',
            top: -18,
            left: 36,
            fontSize: 80,
            color: '#C9A227',
            lineHeight: 1,
            fontFamily: 'Georgia, serif',
            opacity: quoteOpacity,
          }}
        >
          "
        </div>

        {/* Patient name */}
        <div
          style={{
            fontFamily: '"Inter","Helvetica Neue",Arial,sans-serif',
            fontWeight: 800,
            fontSize: 28,
            color: '#111111',
            marginBottom: 10,
            letterSpacing: '-0.3px',
          }}
        >
          {patientName}
        </div>

        {/* Story text */}
        <div
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 22,
            lineHeight: 1.6,
            color: '#2B2B2B',
            marginBottom: 20,
          }}
        >
          {storyText}
        </div>

        {/* Source line */}
        <div
          style={{
            fontFamily: '"IBM Plex Mono","Courier New",monospace',
            fontSize: 12,
            letterSpacing: '2px',
            color: '#8A7A4A',
            fontWeight: 600,
            textTransform: 'uppercase',
            borderTop: '1px solid rgba(0,0,0,0.08)',
            paddingTop: 12,
          }}
        >
          {source}
        </div>
      </div>
    </AbsoluteFill>
  );
};
