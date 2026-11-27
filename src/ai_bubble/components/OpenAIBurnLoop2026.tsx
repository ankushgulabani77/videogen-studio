import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';

export interface OpenAIBurnLoop2026Props {
  enterFrame?: number;
}

const CORAL = '#FF6B4A';
const PEACH = '#FF8A65';
const WHITE = '#FFFFFF';
const RED = '#EF4444';

export const OpenAIBurnLoop2026: React.FC<OpenAIBurnLoop2026Props> = ({ enterFrame = 0 }) => {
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

  // Animated flow dash
  const dashOffset = (frame * 2.5) % 30;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 80,
          right: 80,
          height: 245,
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
              FINANCIAL AUDIT · LEAKED FINANCIAL STATEMENTS
            </span>
            <span
              style={{
                color: '#E2E8F0',
                fontSize: 13,
                fontWeight: 600,
                textShadow: '0 1px 4px rgba(0,0,0,0.8)',
              }}
            >
              OPENAI 2025–2026 INCOME STATEMENT & AZURE CAPITAL LOOP
            </span>
          </div>
          <div
            style={{
              fontSize: 12,
              color: 'rgba(255, 255, 255, 0.75)',
              fontWeight: 700,
            }}
          >
            SOURCE: FINANCIAL TIMES & SEC 10-K DISCLOSURES
          </div>
        </div>

        {/* 3 Metric Columns + Flow Explanation */}
        <div style={{ display: 'flex', gap: 30, alignItems: 'center', flex: 1, marginTop: 10 }}>
          {/* Revenue */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(6, 12, 26, 0.70)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: '#93C5FD', letterSpacing: '0.05em' }}>
              2025 GROSS REVENUE
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: WHITE, textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              $13.07 BILLION
            </div>
            <div style={{ fontSize: 11, color: '#E2E8F0', fontWeight: 600 }}>
              Subscriptions &amp; API Sales
            </div>
          </div>

          {/* Operating Loss */}
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(239, 68, 68, 0.28)',
              borderRadius: 12,
              padding: '12px 18px',
              border: '1.5px solid rgba(239, 68, 68, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: '#FECACA', letterSpacing: '0.05em' }}>
              2025 OPERATING LOSS
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: '#FF4D4D', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              -$20.92 BILLION
            </div>
            <div style={{ fontSize: 11, color: '#FEE2E2', fontWeight: 600 }}>
              Total Costs: $34.0B
            </div>
          </div>

          {/* Azure Round-Trip Compute Payback */}
          <div
            style={{
              flex: 1.4,
              backgroundColor: 'rgba(255, 107, 74, 0.28)',
              borderRadius: 12,
              padding: '12px 20px',
              border: '1.5px solid rgba(255, 107, 74, 0.65)',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: PEACH, letterSpacing: '0.05em' }}>
              AZURE CLOUD PAYOUT (EXCEEDS REVENUE)
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, color: CORAL, textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
              $17.20 BILLION
            </div>
            <div style={{ fontSize: 11, color: WHITE, fontWeight: 700 }}>
              Paid to Microsoft: 131% of total revenue
            </div>
          </div>
        </div>

        {/* Bottom Banner Explaining Round-Trip Loop */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            borderRadius: 8,
            padding: '6px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 800, color: WHITE, letterSpacing: '0.04em' }}>
            THE CIRCULAR CAPITAL ENGINE:
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, color: '#E2E8F0' }}>
            VC Equity Injected into OpenAI -&gt; $17.2B Paid to Azure Compute -&gt; Booked as MSFT Cloud Growth
          </span>
          <span style={{ fontSize: 11, fontWeight: 900, color: CORAL }}>
            ROUND-TRIP REVENUE
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
