import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Video,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { BottomCard } from '../components/BottomCard';
import {
  COLOR_BORDER,
  COLOR_CARD,
  COLOR_CORAL,
  COLOR_CYAN,
  COLOR_EMERALD,
  COLOR_MUTED,
  COLOR_WHITE,
} from '../constants';

export const Scene3_Act1Silos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous subtle Ken Burns camera drift
  const scale = interpolate(frame, [0, 863], [0.85, 0.93], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 863], [-200, -215], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrance for Modular Spec Breakdown on the right side (frame 450+)
  const stackEntrance = spring({
    frame: frame - 450,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_02_act1_silos.mp3')}
        volume={1.0}
      />

      {/* Top Telemetry Header with dark pill backdrop */}
      <div
        style={{
          position: 'absolute',
          top: 32,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 40,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            backdropFilter: 'blur(12px)',
            padding: '6px 16px',
            borderRadius: 20,
            border: '1px solid rgba(255, 255, 255, 0.12)',
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: frame < 420 ? COLOR_CORAL : COLOR_CYAN,
              boxShadow: `0 0 10px ${frame < 420 ? COLOR_CORAL : COLOR_CYAN}`,
            }}
          />
          <span
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 12,
              fontWeight: 700,
              color: COLOR_WHITE,
              letterSpacing: '2px',
            }}
          >
            {frame < 420
              ? 'LEGACY RETRIEVAL ARCHITECTURE // THREE DISCONNECTED SILOS'
              : 'MODULAR FOUNDATION // SINGLE UNIFIED SPACE'}
          </span>
        </div>
        <div
          style={{
            backgroundColor: 'rgba(6, 12, 26, 0.88)',
            backdropFilter: 'blur(12px)',
            padding: '6px 16px',
            borderRadius: 20,
            border: '1px solid rgba(255, 255, 255, 0.12)',
            fontFamily: 'Space Mono, monospace',
            fontSize: 11,
            color: COLOR_MUTED,
            letterSpacing: '1px',
          }}
        >
          {frame < 420 ? 'RAM PENALTY: HIGH' : 'MAX FOOTPRINT: 740M PARAMS'}
        </div>
      </div>

      {/* Background Video with continuous Ken Burns camera push */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `translateY(${translateY}px) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={staticFile(
            'embedding_gemma/assets/footage/clip3_separate_vs_unified_broll.mp4'
          )}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
          muted
        />
      </div>

      {/* Interactive Modular Parameter Stack (Appears in empty top-right zone at frame 450+) */}
      {frame >= 450 && (
        <div
          style={{
            position: 'absolute',
            top: 100,
            right: 50,
            width: 340,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '16px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            opacity: stackEntrance,
            transform: `translateX(${interpolate(stackEntrance, [0, 1], [40, 0])}px)`,
            boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
            zIndex: 35,
          }}
        >
          <div
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 11,
              fontWeight: 700,
              color: COLOR_CYAN,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            MODULAR STACK BREAKDOWN
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {/* Text Core */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '6px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: COLOR_WHITE }}>
                  Text Core (Base)
                </span>
                <span style={{ fontSize: 10, color: COLOR_MUTED }}>
                  Always Active · 8K Context
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 13,
                  fontWeight: 800,
                  color: COLOR_CYAN,
                }}
              >
                270M
              </span>
            </div>

            {/* Vision Encoder */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '6px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: COLOR_WHITE }}>
                  Vision Encoder
                </span>
                <span style={{ fontSize: 10, color: COLOR_MUTED }}>
                  Photos & Video Frames
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 13,
                  fontWeight: 800,
                  color: COLOR_EMERALD,
                }}
              >
                +170M
              </span>
            </div>

            {/* Audio Encoder */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '6px 10px',
                borderRadius: 8,
                backgroundColor: 'rgba(250, 204, 21, 0.08)',
                border: '1px solid rgba(250, 204, 21, 0.3)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: COLOR_WHITE }}>
                  Audio Encoder
                </span>
                <span style={{ fontSize: 10, color: COLOR_MUTED }}>
                  Speech & Sound Streams
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 13,
                  fontWeight: 800,
                  color: '#FACC15',
                }}
              >
                +300M
              </span>
            </div>

            {/* Total Divider */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 6,
                borderTop: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 12,
                  fontWeight: 800,
                  color: COLOR_WHITE,
                }}
              >
                Total Maximum Form Factor
              </span>
              <span
                style={{
                  fontFamily: 'Space Mono, monospace',
                  fontSize: 15,
                  fontWeight: 900,
                  color: COLOR_CYAN,
                }}
              >
                740M
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Card 1: Three Silos Bottleneck (0 to 400) */}
      <BottomCard
        category="THE HISTORICAL BOTTLENECK"
        headline="Three Disconnected Models · Massive RAM Penalty"
        body="Running separate networks for text, vision, and audio choked mobile processors and overheated batteries."
        metric="3.4 GB"
        metricLabel="Combined RAM Footprint"
        accentColor={COLOR_CORAL}
        delay={15}
        exitFrame={400}
      />

      {/* Card 2: Modular Architecture (420 to 863) */}
      <BottomCard
        category="MODULAR ARCHITECTURE"
        headline="270M Text Core + Optional Encoders = 740M Total"
        body="Phones only load optional encoders when an active query requires them, conserving hardware resources."
        metric="740M"
        metricLabel="Max Parameter Footprint"
        accentColor={COLOR_CYAN}
        delay={420}
      />
    </AbsoluteFill>
  );
};
