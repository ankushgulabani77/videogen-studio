import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

const CORAL = '#FF6B4A';
const CYAN = '#38BDF8';
const EMERALD = '#10B981';
const WHITE = '#FFFFFF';

export const PermitBotUI: React.FC<{
  delay?: number;
  duration?: number;
}> = ({ delay = 0, duration = 420 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Polling attempts count up
  const attempts = Math.floor(
    interpolate(relFrame, [0, 80], [12400, 14892], { extrapolateRight: 'clamp' })
  );
  const isAcquired = relFrame >= 70;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
        opacity: entrance,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {relFrame === 70 && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.5} />
      )}

      {/* Background Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Main Government Portal Window */}
      <div
        style={{
          width: 1040,
          backgroundColor: 'rgba(255, 255, 255, 0.09)',
          backdropFilter: 'blur(30px) saturate(190%)',
          WebkitBackdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          borderRadius: 16,
          boxShadow: '0 30px 70px rgba(0,0,0,0.8)',
          overflow: 'hidden',
        }}
      >
        {/* Browser Top Bar */}
        <div
          style={{
            backgroundColor: 'rgba(6, 12, 26, 0.95)',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#10B981' }} />
            <span
              style={{
                marginLeft: 16,
                fontFamily: '"Space Mono", monospace',
                fontSize: 12,
                color: 'rgba(255,255,255,0.7)',
              }}
            >
              https://recreation.gov/permits/inyo/mt-whitney/gateway
            </span>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(56, 189, 248, 0.2)',
              border: `1px solid ${CYAN}`,
              borderRadius: 20,
              padding: '4px 14px',
              fontFamily: '"Space Mono", monospace',
              fontSize: 11,
              color: CYAN,
              fontWeight: 700,
            }}
          >
            MUSE AUTONOMOUS SCRAPER: ACTIVE
          </div>
        </div>

        {/* Portal Body */}
        <div style={{ padding: '36px 44px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 28,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: '"Montserrat", sans-serif',
                  fontSize: 12,
                  fontWeight: 800,
                  color: CORAL,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}
              >
                US FOREST SERVICE // INYO NATIONAL FOREST
              </div>
              <div
                style={{
                  fontFamily: '"Bebas Neue", Impact, sans-serif',
                  fontSize: 42,
                  color: WHITE,
                  letterSpacing: '0.04em',
                  lineHeight: 1.1,
                }}
              >
                MT. WHITNEY TRAILHEAD PERMIT ALLOCATION
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                ATTEMPTS LOGGED
              </div>
              <div style={{ fontFamily: '"Space Mono", monospace', fontSize: 32, fontWeight: 700, color: CYAN }}>
                {attempts.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Status Box */}
          <div
            style={{
              backgroundColor: isAcquired ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.12)',
              border: isAcquired ? `2px solid ${EMERALD}` : '1.5px solid rgba(239, 68, 68, 0.5)',
              borderRadius: 12,
              padding: '24px 32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.3s ease',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: '"Space Mono", monospace',
                  fontSize: 12,
                  fontWeight: 700,
                  color: isAcquired ? EMERALD : '#EF4444',
                  letterSpacing: '0.08em',
                  marginBottom: 4,
                }}
              >
                {isAcquired ? '✓ SLOT ACQUIRED · RESERVATION CONFIRMED' : '● SCANNING CANCELLATIONS (INTERVAL: 250ms)'}
              </div>
              <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 18, fontWeight: 700, color: WHITE }}>
                {isAcquired
                  ? 'Permit #94821-W: Day Use Trailhead (Party of 2) · Thursday 06:00 AM'
                  : 'Zero public permits available. Camping on endpoint until cancellation detected...'}
              </div>
            </div>

            {isAcquired && (
              <div
                style={{
                  backgroundColor: EMERALD,
                  color: '#060C1A',
                  fontFamily: '"Bebas Neue", Impact, sans-serif',
                  fontSize: 22,
                  letterSpacing: '0.06em',
                  padding: '10px 24px',
                  borderRadius: 8,
                }}
              >
                CONFIRMED
              </div>
            )}
          </div>

          {/* Calendar Auto-Sync Card (pops in after acquisition) */}
          {isAcquired && (
            <div
              style={{
                marginTop: 20,
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                borderLeft: `5px solid ${CYAN}`,
                borderRadius: 10,
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 14, color: CYAN, fontWeight: 700 }}>
                  [CALENDAR AUTO-SYNC]
                </span>
                <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 14, color: WHITE, fontWeight: 600 }}>
                  Blocked out: "Climb Mt. Whitney with Daughter" · Thursday 06:00 AM - 05:00 PM
                </span>
              </div>
              <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 12, color: EMERALD }}>
                NOTIFICATION SENT TO IPHONE
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
