import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile } from 'remotion';

const CORAL = '#FF6B4A';
const EMERALD = '#10B981';
const WHITE = '#FFFFFF';

export const SentinelGatekeeperUI: React.FC<{
  delay?: number;
  duration?: number;
}> = ({ delay = 0, duration = 300 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(6, 12, 26, 0.92)',
        overflow: 'hidden',
        opacity: entrance,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 25,
      }}
    >
      {relFrame === 0 && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.5} />
      )}

      <div
        style={{
          width: 860,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(30px) saturate(190%)',
          border: '1.5px solid rgba(255, 255, 255, 0.3)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 16,
          padding: '36px 44px',
          boxShadow: '0 30px 80px rgba(0,0,0,0.9)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <span
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 13,
                color: '#EF4444',
                fontWeight: 800,
                letterSpacing: '0.1em',
              }}
            >
              SENTINEL AI // SECURITY GATEKEEPER INTERCEPT
            </span>
          </div>
          <span
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 11,
              color: 'rgba(255,255,255,0.6)',
            }}
          >
            INTERCEPT #SN-8921
          </span>
        </div>

        <div
          style={{
            fontFamily: '"Bebas Neue", Impact, sans-serif',
            fontSize: 36,
            color: WHITE,
            marginBottom: 12,
          }}
        >
          CRITICAL ACTION DETECTED: OUTBOUND FINANCIAL TRANSACTION
        </div>

        <div
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 15,
            color: 'rgba(255,255,255,0.85)',
            lineHeight: 1.6,
            marginBottom: 24,
          }}
        >
          Muse Agent #042 requests permission to execute flight reservation on{' '}
          <strong style={{ color: WHITE }}>Delta Air Lines</strong> using stored corporate
          credentials.
        </div>

        <div
          style={{
            backgroundColor: 'rgba(6, 12, 26, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: 10,
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 28,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              TRANSACTION AMOUNT
            </div>
            <div
              style={{
                fontFamily: '"Bebas Neue", Impact, sans-serif',
                fontSize: 32,
                color: EMERALD,
              }}
            >
              $412.50 USD
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              TARGET VENDOR
            </div>
            <div
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 16,
                fontWeight: 700,
                color: WHITE,
              }}
            >
              DELTA AIR LINES INC
            </div>
          </div>
          <div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.6)',
              }}
            >
              AUTHORIZATION LEVEL
            </div>
            <div
              style={{
                fontFamily: '"Space Mono", monospace',
                fontSize: 12,
                color: CORAL,
                fontWeight: 700,
              }}
            >
              TIER 3 (CREDENTIAL ACCESS)
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: EMERALD,
              color: '#060C1A',
              fontFamily: '"Bebas Neue", Impact, sans-serif',
              fontSize: 22,
              textAlign: 'center',
              padding: '12px 0',
              borderRadius: 8,
              letterSpacing: '0.06em',
            }}
          >
            APPROVE & EXECUTE
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid #EF4444',
              color: '#EF4444',
              fontFamily: '"Bebas Neue", Impact, sans-serif',
              fontSize: 22,
              textAlign: 'center',
              padding: '12px 0',
              borderRadius: 8,
              letterSpacing: '0.06em',
            }}
          >
            QUARANTINE ACTION
          </div>
        </div>
      </div>
    </div>
  );
};
