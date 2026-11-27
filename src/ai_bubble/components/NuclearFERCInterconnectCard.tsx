import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface NuclearFERCInterconnectCardProps {
  enterFrame?: number;
}

const CORAL = '#FF6B4A';
const PEACH = '#FF8A65';
const WHITE = '#FFFFFF';
const CYAN = '#38BDF8';

export const NuclearFERCInterconnectCard: React.FC<NuclearFERCInterconnectCardProps> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = Math.max(0, rawFrame - enterFrame);

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  const translateY = interpolate(cardSpring, [0, 1], [40, 0]);
  const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 80,
          right: 80,
          height: 240,
          backgroundColor: 'rgba(255, 255, 255, 0.22)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.55)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 20,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateY(${translateY}px)`,
          opacity,
          padding: '20px 36px',
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span
              style={{
                backgroundColor: CORAL,
                color: WHITE,
                fontSize: 12,
                fontWeight: 900,
                letterSpacing: '0.12em',
                padding: '4px 12px',
                borderRadius: 6,
              }}
            >
              INFRASTRUCTURE GRID AUDIT · SEPTEMBER 2026
            </span>
            <span
              style={{
                color: '#E2E8F0',
                fontSize: 13,
                fontWeight: 600,
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              FERC INTERCONNECTION CRACKDOWN & NUCLEAR DATA CENTER DEALS
            </span>
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 700,
            }}
          >
            SOURCE: FERC DOCKET & PJM INTERCONNECTION FILINGS
          </div>
        </div>

        {/* 2 Deal Boxes + Regulatory Rulings */}
        <div style={{ display: 'flex', gap: 24, alignItems: 'stretch', flex: 1, marginTop: 10 }}>
          {/* Deal 1: Microsoft Crane Clean Energy Center */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(6, 12, 26, 0.72)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(56, 189, 248, 0.40)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: CYAN, letterSpacing: '0.08em' }}>
                MICROSOFT · CONSTELLATION ENERGY
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: WHITE, marginTop: 4, textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                Three Mile Island Restart
              </div>
              <div style={{ fontSize: 12, color: '#E2E8F0', marginTop: 4, lineHeight: 1.35 }}>
                Crane Clean Energy Center: 835 MW dedicated baseload nuclear contract (20-Year PPA).
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 900, color: '#FDBA74', marginTop: 6, textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
              Projected Online: 2027–2028 · 100% Dedicated to Azure
            </div>
          </div>

          {/* Deal 2: Amazon Talen Energy Susquehanna */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(6, 12, 26, 0.72)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(56, 189, 248, 0.40)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: CYAN, letterSpacing: '0.08em' }}>
                AMAZON AWS · TALEN ENERGY
              </div>
              <div style={{ fontSize: 18, fontWeight: 900, color: WHITE, marginTop: 4, textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                Susquehanna Nuclear Campus
              </div>
              <div style={{ fontSize: 12, color: '#E2E8F0', marginTop: 4, lineHeight: 1.35 }}>
                1,920 MW Nuclear PPA adjacent to power plant campus in Pennsylvania.
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 900, color: '#FDBA74', marginTop: 6, textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
              Behind-the-Meter Interconnection Rejected by Regulators
            </div>
          </div>

          {/* FERC Regulatory Ruling Box */}
          <div
            style={{
              flex: 1.2,
              backgroundColor: 'rgba(255, 107, 74, 0.28)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(255, 107, 74, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontSize: 11, fontWeight: 900, color: WHITE, letterSpacing: '0.08em', backgroundColor: CORAL, padding: '2px 8px', borderRadius: 4, display: 'inline-block' }}>
                FERC FEDERAL REGULATORY INTERVENTION
              </div>
              <div style={{ fontSize: 15, fontWeight: 900, color: WHITE, marginTop: 6, textShadow: '0 2px 6px rgba(0,0,0,0.8)' }}>
                Ratepayer Protection &amp; Grid Reliability
              </div>
              <div style={{ fontSize: 11, color: '#F1F5F9', marginTop: 4, lineHeight: 1.4 }}>
                FERC rules tech monopolies cannot siphon dedicated nuclear power off the public grid while shifting transmission expansion costs to residential households.
              </div>
            </div>
            <div style={{ fontSize: 11, fontWeight: 800, color: WHITE, marginTop: 6 }}>
              Consumer utility rate hikes challenged in VA, GA & PA
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
