import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { AI_CANCER } from '../../ai-cancer-detection/AIDetectionDesignSystem';

export const CitationLowerThird: React.FC<{
  journal: string;
  institution: string;
  year: string;
  doi?: string;
  delay?: number;
}> = ({ journal, institution, year, doi, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 18, stiffness: 150 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        left: 24,
        background: 'rgba(10, 12, 16, 0.92)',
        backdropFilter: 'blur(16px)',
        padding: '10px 18px',
        borderRadius: 8,
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderLeft: `3px solid ${AI_CANCER.colors.lifeGreen}`,
        boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
        opacity: appear,
        transform: `translateY(${(1 - appear) * 20}px)`,
        zIndex: 400,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          fontFamily: AI_CANCER.fonts.data,
          fontSize: 11,
          fontWeight: 800,
          color: AI_CANCER.colors.lifeGreen,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span>📑</span> SCIENTIFIC CITATION
      </div>
      <div
        style={{
          fontFamily: AI_CANCER.fonts.body,
          fontSize: 13,
          fontWeight: 700,
          color: '#FFFFFF',
          marginTop: 4,
        }}
      >
        {journal} • {institution} ({year})
      </div>
      {doi && (
        <div
          style={{
            fontFamily: AI_CANCER.fonts.data,
            fontSize: 10,
            color: AI_CANCER.colors.warmGray,
            marginTop: 2,
          }}
        >
          DOI: {doi}
        </div>
      )}
    </div>
  );
};
