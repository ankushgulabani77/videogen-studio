import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MetaInfinityLogo, TerminalCLIIcon } from './BrandLogos';

export interface MusePricingAndTierCardProps {
  durationInFrames?: number;
  totalDuration?: number;
  bottomOffset?: number;
  frame?: number;
}

const SUBSCRIPTION_TIERS = [
  { name: 'Everyday', price: '$5', quota: '1x Base', full: false },
  { name: 'High', price: '$15', quota: '5x Base', full: false },
  { name: 'Power', price: '$50', quota: '20x + Wonder Full', full: true },
  { name: 'Max', price: '$200', quota: '80x + 64 Agents', full: true },
];

const API_RATES = [
  { label: 'INPUT / 1M', price: '$4.00', tag: 'STANDARD', highlight: false },
  { label: 'CACHED / 1M', price: '$0.20', tag: '-95% OFF', highlight: true },
  { label: 'OUTPUT / 1M', price: '$20.00', tag: '1M WINDOW', highlight: false },
];

/**
 * MusePricingAndTierCard — Bespoke Act 5 Side-by-Side API & Subscription Breakdown
 * - Docked at bottom: 180px (strictly clearing 160px YouTube CC zone)
 * - Left Card: Muse Code Subscriptions ($5 Everyday · $15 High · $50 Power · $200 Max)
 * - Right Card: Meta Model API ($4.00 Input · $0.20 Cached [-95%] · $20.00 Output)
 * - Lifespan: strictly 105 frames (3.5s @ 30fps) with spring collision entrance & exit
 */
export const MusePricingAndTierCard: React.FC<MusePricingAndTierCardProps> = ({
  durationInFrames,
  totalDuration,
  bottomOffset = 180,
  frame: propFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = propFrame !== undefined ? propFrame : currentFrame;
  const duration = durationInFrames ?? totalDuration ?? 105;
  const { fps } = useVideoConfig();

  // 1. Spring Collision Entrance
  const enterSpring = spring({
    frame,
    fps,
    config: { stiffness: 240, damping: 19, mass: 0.82 },
  });

  const leftX = interpolate(enterSpring, [0, 1], [-120, 0]);
  const rightX = interpolate(enterSpring, [0, 1], [120, 0]);
  const enterOpacity = interpolate(frame, [0, 6], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // 2. Graceful Exit (last 15 frames)
  const exitStart = Math.max(0, duration - 15);
  const exitProgress = interpolate(frame, [exitStart, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const exitOpacity = 1 - exitProgress;
  const exitY = interpolate(exitProgress, [0, 1], [0, 28]);
  const exitScale = interpolate(exitProgress, [0, 1], [1.0, 0.95]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: bottomOffset,
        left: 0,
        right: 0,
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'center',
        gap: 24,
        pointerEvents: 'none',
        zIndex: 45,
        opacity: enterOpacity * exitOpacity,
        transform: `translateY(${exitY}px) scale(${exitScale})`,
      }}
    >
      {/* LEFT CARD: MUSE CODE CLI SUBSCRIPTIONS */}
      <div
        style={{
          width: 680,
          padding: '22px 28px',
          borderRadius: 24,
          background:
            'linear-gradient(145deg, rgba(10, 16, 32, 0.95) 0%, rgba(15, 23, 42, 0.93) 100%)',
          border: '1.5px solid rgba(139, 92, 246, 0.55)',
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.78), 0 0 28px rgba(139, 92, 246, 0.22)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateX(${leftX}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <TerminalCLIIcon size={32} color="#A78BFA" />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                fontSize: 28,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
              }}
            >
              MUSE CODE SUBSCRIPTIONS
            </span>
          </div>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 9999,
              backgroundColor: 'rgba(139, 92, 246, 0.22)',
              border: '1px solid rgba(167, 139, 250, 0.55)',
              fontFamily: '"JetBrains Mono", "SF Mono", monospace',
              fontSize: 18,
              fontWeight: 800,
              color: '#C4B5FD',
            }}
          >
            MONTHLY FLAT TIERS
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12,
          }}
        >
          {SUBSCRIPTION_TIERS.map((tier) => (
            <div
              key={tier.name}
              style={{
                padding: '12px 14px',
                borderRadius: 16,
                backgroundColor: tier.full
                  ? 'rgba(139, 92, 246, 0.18)'
                  : 'rgba(30, 41, 59, 0.65)',
                border: tier.full
                  ? '1.5px solid #A78BFA'
                  : '1px solid rgba(148, 163, 184, 0.24)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  fontSize: 20,
                  fontWeight: 800,
                  color: tier.full ? '#C4B5FD' : '#94A3B8',
                  textTransform: 'uppercase',
                }}
              >
                {tier.name}
              </span>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, "SF Pro Display", sans-serif',
                  fontSize: 40,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.05,
                  marginTop: 4,
                }}
              >
                {tier.price}
              </span>
              <span
                style={{
                  fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                  fontSize: 15,
                  fontWeight: 700,
                  color: tier.full ? '#38BDF8' : '#CBD5E1',
                  marginTop: 6,
                }}
              >
                {tier.quota}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT CARD: META MODEL API (MUSE WONDER 1.0) */}
      <div
        style={{
          width: 680,
          padding: '22px 28px',
          borderRadius: 24,
          background:
            'linear-gradient(145deg, rgba(8, 15, 32, 0.96) 0%, rgba(12, 22, 44, 0.94) 100%)',
          border: '2px solid #38BDF8',
          boxShadow: '0 18px 44px rgba(0, 0, 0, 0.80), 0 0 32px rgba(56, 189, 248, 0.32)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transform: `translateX(${rightX}px)`,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <MetaInfinityLogo size={36} />
            <span
              style={{
                fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
                fontSize: 28,
                fontWeight: 900,
                color: '#38BDF8',
                letterSpacing: '-0.01em',
              }}
            >
              META MODEL API
            </span>
          </div>
          <span
            style={{
              padding: '5px 14px',
              borderRadius: 9999,
              backgroundColor: 'rgba(16, 185, 129, 0.22)',
              border: '1px solid rgba(16, 185, 129, 0.65)',
              fontFamily: '"JetBrains Mono", "SF Mono", monospace',
              fontSize: 18,
              fontWeight: 800,
              color: '#10B981',
            }}
          >
            0% 1M CONTEXT SURCHARGE
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 14,
          }}
        >
          {API_RATES.map((rate) => (
            <div
              key={rate.label}
              style={{
                padding: '12px 16px',
                borderRadius: 16,
                backgroundColor: rate.highlight
                  ? 'rgba(16, 185, 129, 0.16)'
                  : 'rgba(30, 41, 59, 0.65)',
                border: rate.highlight
                  ? '1.5px solid #10B981'
                  : '1px solid rgba(56, 189, 248, 0.32)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <span
                style={{
                  fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                  fontSize: 18,
                  fontWeight: 800,
                  color: rate.highlight ? '#10B981' : '#94A3B8',
                }}
              >
                {rate.label}
              </span>
              <span
                style={{
                  fontFamily: 'system-ui, -apple-system, "SF Pro Display", sans-serif',
                  fontSize: 42,
                  fontWeight: 900,
                  color: rate.highlight ? '#10B981' : '#FFFFFF',
                  lineHeight: 1.05,
                  marginTop: 4,
                }}
              >
                {rate.price}
              </span>
              <span
                style={{
                  fontFamily: '"JetBrains Mono", "SF Mono", monospace',
                  fontSize: 16,
                  fontWeight: 800,
                  color: rate.highlight ? '#34D399' : '#38BDF8',
                  marginTop: 6,
                }}
              >
                {rate.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
