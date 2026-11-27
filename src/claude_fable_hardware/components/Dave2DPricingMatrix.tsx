import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface PricingRow {
  model: string;
  provider: string;
  inputCost: string;
  outputCost: string;
  cacheCost: string;
  isHero?: boolean;
  deltaBadge?: string;
}

export interface Dave2DPricingMatrixProps {
  title?: string;
  subtitle?: string;
}

export const Dave2DPricingMatrix: React.FC<Dave2DPricingMatrixProps> = ({
  title = "THE $8.00 FRONTIER PRICE PARADOX",
  subtitle = "CLAUDE FABLE 5.2 VS FRONTIER LAB API TOKEN ECONOMICS",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const containerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 100 },
  });

  const subtleDrift = interpolate(frame, [0, 180], [1.0, 1.025], {
    extrapolateRight: 'clamp',
  });

  const rows: PricingRow[] = [
    {
      model: 'Claude Fable 5.2',
      provider: 'Anthropic (New Release)',
      inputCost: '$8.00',
      outputCost: '$40.00',
      cacheCost: '$0.20',
      isHero: true,
      deltaBadge: '-20% PRICE CUT',
    },
    {
      model: 'Claude Fable 5.1',
      provider: 'Anthropic (Previous Flagship)',
      inputCost: '$10.00',
      outputCost: '$50.00',
      cacheCost: '$0.25',
      isHero: false,
    },
    {
      model: 'OpenAI GPT-6 Astra',
      provider: 'OpenAI (Direct Rival)',
      inputCost: '$10.00',
      outputCost: '$50.00',
      cacheCost: '$1.25',
      isHero: false,
      deltaBadge: '+525% CACHE PREMIUM',
    },
    {
      model: 'Claude Opus 5.5',
      provider: 'Anthropic (Chat Daily Driver)',
      inputCost: '$4.00',
      outputCost: '$20.00',
      cacheCost: '$0.10',
      isHero: false,
    },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(5, 7, 13, 0.72)',
        backdropFilter: 'blur(16px)',
        transform: `scale(${subtleDrift})`,
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: 1540,
          background: 'rgba(12, 17, 29, 0.92)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 24,
          padding: '48px 56px',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.85)',
          opacity: containerSpring,
          transform: `translateY(${interpolate(containerSpring, [0, 1], [30, 0])}px)`,
        }}
      >
        {/* Header Badge & Title */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 36 }}>
          <div>
            <div
              style={{
                display: 'inline-block',
                background: 'rgba(217, 119, 87, 0.18)',
                border: '1px solid rgba(217, 119, 87, 0.45)',
                color: '#D97757',
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.12em',
                padding: '6px 16px',
                borderRadius: 8,
                textTransform: 'uppercase',
                marginBottom: 12,
              }}
            >
              PRICE DISRUPTION REPORT · 2026
            </div>
            <h1
              style={{
                fontSize: 44,
                fontWeight: 800,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                margin: '4px 0',
              }}
            >
              {title}
            </h1>
            <p
              style={{
                fontSize: 22,
                color: 'rgba(255, 255, 255, 0.65)',
                margin: 0,
                letterSpacing: '0.02em',
              }}
            >
              {subtitle}
            </p>
          </div>

          <div
            style={{
              textAlign: 'right',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.10)',
              borderRadius: 14,
              padding: '14px 22px',
            }}
          >
            <div style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.5)', textTransform: 'uppercase' }}>Token Unit</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF' }}>Per 1,000,000 Tokens</div>
          </div>
        </div>

        {/* Table Column Headers */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '420px 240px 240px 260px 1fr',
            padding: '14px 28px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: 12,
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: 16,
            fontSize: 18,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.55)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          <div>Model & Architecture</div>
          <div style={{ textAlign: 'right' }}>Input / 1M</div>
          <div style={{ textAlign: 'right' }}>Output / 1M</div>
          <div style={{ textAlign: 'right' }}>Cached Read</div>
          <div style={{ textAlign: 'right' }}>Market Delta</div>
        </div>

        {/* Table Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {rows.map((row, idx) => {
            const rowSpring = spring({
              frame: frame - idx * 4,
              fps,
              config: { damping: 15, stiffness: 110 },
            });

            return (
              <div
                key={row.model}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '420px 240px 240px 260px 1fr',
                  alignItems: 'center',
                  padding: '20px 28px',
                  borderRadius: 14,
                  background: row.isHero
                    ? 'linear-gradient(90deg, rgba(217, 119, 87, 0.22) 0%, rgba(16, 185, 129, 0.15) 100%)'
                    : 'rgba(255, 255, 255, 0.025)',
                  border: row.isHero
                    ? '1.5px solid rgba(217, 119, 87, 0.65)'
                    : '1px solid rgba(255, 255, 255, 0.07)',
                  boxShadow: row.isHero ? '0 10px 30px rgba(217, 119, 87, 0.20)' : 'none',
                  opacity: rowSpring,
                  transform: `translateX(${interpolate(rowSpring, [0, 1], [-20, 0])}px)`,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        fontSize: 26,
                        fontWeight: 800,
                        color: row.isHero ? '#FFFFFF' : 'rgba(255, 255, 255, 0.88)',
                      }}
                    >
                      {row.model}
                    </span>
                    {row.isHero && (
                      <span
                        style={{
                          background: '#10B981',
                          color: '#042F2E',
                          fontSize: 13,
                          fontWeight: 800,
                          padding: '3px 8px',
                          borderRadius: 6,
                          letterSpacing: '0.05em',
                        }}
                      >
                        HERO
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.50)', marginTop: 4 }}>
                    {row.provider}
                  </div>
                </div>

                <div
                  style={{
                    textAlign: 'right',
                    fontSize: row.isHero ? 32 : 26,
                    fontWeight: 800,
                    color: row.isHero ? '#10B981' : '#FFFFFF',
                  }}
                >
                  {row.inputCost}
                </div>

                <div
                  style={{
                    textAlign: 'right',
                    fontSize: row.isHero ? 32 : 26,
                    fontWeight: 800,
                    color: row.isHero ? '#38BDF8' : 'rgba(255, 255, 255, 0.85)',
                  }}
                >
                  {row.outputCost}
                </div>

                <div
                  style={{
                    textAlign: 'right',
                    fontSize: row.isHero ? 32 : 26,
                    fontWeight: 800,
                    color: row.isHero ? '#FBBF24' : 'rgba(255, 255, 255, 0.70)',
                  }}
                >
                  {row.cacheCost}
                </div>

                <div style={{ textAlign: 'right' }}>
                  {row.deltaBadge ? (
                    <span
                      style={{
                        display: 'inline-block',
                        background: row.isHero ? 'rgba(16, 185, 129, 0.20)' : 'rgba(239, 68, 68, 0.18)',
                        border: row.isHero ? '1px solid rgba(16, 185, 129, 0.5)' : '1px solid rgba(239, 68, 68, 0.45)',
                        color: row.isHero ? '#10B981' : '#EF4444',
                        fontSize: 15,
                        fontWeight: 700,
                        padding: '6px 14px',
                        borderRadius: 8,
                        letterSpacing: '0.06em',
                      }}
                    >
                      {row.deltaBadge}
                    </span>
                  ) : (
                    <span style={{ fontSize: 16, color: 'rgba(255, 255, 255, 0.35)' }}>Baseline</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
