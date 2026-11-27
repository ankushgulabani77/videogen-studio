import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface FinalEvidenceRecordProps {
  enterFrame?: number;
}

const EVIDENCE = [
  { claim: '$750B+ Annual Capex from Big 4 Hyperscalers', source: 'SEC 10-K Filings & Consensus, 2026' },
  { claim: 'Gartner: Only 24% of Enterprise AI Meets ROI', source: 'Gartner Enterprise Survey, 2026' },
  { claim: 'OpenAI: $21B Operating Loss, $17.2B Paid to Azure', source: 'Audited Financial Statements, 2026' },
  { claim: 'FERC Rejects Behind-The-Meter Nuclear Interconnects', source: 'Federal Energy Regulatory Commission, 2026' },
  { claim: '$700B+ Hardware Depreciation Cliff Looms for 2027', source: 'Wall Street Research Consensus, 2026' },
  { claim: 'Inference Costs Down 80%, Collapsing Software Margins', source: 'Bloomberg Intelligence, 2026' },
];

export const FinalEvidenceRecord: React.FC<FinalEvidenceRecordProps> = ({ enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < enterFrame) {
    return null;
  }

  const relFrame = Math.max(0, frame - enterFrame);

  // Card springs in from translateY(60) opacity 0 → full at frame 0
  const cardSpring = spring({
    frame: relFrame,
    fps,
    config: { damping: 15, mass: 0.8, stiffness: 100 },
  });

  const cardTranslateY = interpolate(cardSpring, [0, 1], [60, 0]);
  const cardOpacity = interpolate(cardSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 175,
          left: 80,
          right: 80,
          maxWidth: 1040,
          marginLeft: 'auto',
          marginRight: 'auto',
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: '6px solid #FF6B4A',
          borderRadius: 20,
          boxShadow: 'none',
          padding: '18px 32px',
          boxSizing: 'border-box',
          transform: `translateY(${cardTranslateY}px)`,
          opacity: cardOpacity,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Header row (inside card) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
            paddingBottom: 12,
            marginBottom: 16,
          }}
        >
          {/* Left: peach pill badge */}
          <div
            style={{
              backgroundColor: '#FF6B4A',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: '0.08em',
              borderRadius: 6,
              padding: '5px 14px',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            THE INVESTIGATIVE RECORD · SEPTEMBER 2026
          </div>

          {/* Right: verified source label */}
          <div
            style={{
              fontSize: 13,
              color: 'rgba(255, 255, 255, 0.85)',
              fontWeight: 700,
              letterSpacing: '0.05em',
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            }}
          >
            DOCUMENTARY EVIDENCE ARCHIVE
          </div>
        </div>

        {/* 2-column x 3-row grid: 6 verified evidence rows */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px 28px',
          }}
        >
          {EVIDENCE.map((item, idx) => {
            const rowSpring = spring({
              frame: Math.max(0, relFrame - 8 - idx * 4),
              fps,
              config: { damping: 14, stiffness: 120 },
            });
            const rowOpacity = interpolate(rowSpring, [0, 1], [0, 1]);
            const rowX = interpolate(rowSpring, [0, 1], [15, 0]);

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  opacity: rowOpacity,
                  transform: `translateX(${rowX}px)`,
                }}
              >
                {/* Checkmark icon in peach */}
                <div
                  style={{
                    color: '#FF6B4A',
                    fontSize: 14,
                    fontWeight: 900,
                    lineHeight: '20px',
                    flexShrink: 0,
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      lineHeight: 1.3,
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {item.claim}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: 'rgba(255, 255, 255, 0.65)',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {item.source}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
