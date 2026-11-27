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
import { DocumentaryBackground } from '../components/DocumentaryBackground';
import { BottomCard } from '../components/BottomCard';
import {
  COLOR_BORDER,
  COLOR_CARD,
  COLOR_CYAN,
  COLOR_EMERALD,
  COLOR_MUTED,
  COLOR_WHITE,
} from '../constants';

export const Scene9_Act3ForesightAgent: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle continuous scale drift
  const scale = interpolate(frame, [0, 751], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // HUD entrances
  const hudEntranceLeft = spring({
    frame: frame - 120,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const hudEntranceRight = spring({
    frame: frame - 380,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_07_act3_foresight.mp3')}
        volume={1.0}
      />

      <DocumentaryBackground accentColor="#38BDF8" intensity={0.16} />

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
              backgroundColor: COLOR_EMERALD,
              boxShadow: `0 0 10px ${COLOR_EMERALD}`,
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
            PROJECT FORESIGHT // AMBIENT ON-DEVICE AGENTIC PIPELINE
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
          TELEMETRY: AIR-GAPPED // ZERO CLOUD PACKETS
        </div>
      </div>

      {/* Dedicated Foresight Application Frame */}
      <div
        style={{
          position: 'absolute',
          top: '44%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${scale})`,
          width: 1300,
          height: 640,
          borderRadius: 24,
          overflow: 'hidden',
          border: `2px solid ${COLOR_BORDER}`,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(56, 189, 248, 0.15)',
          backgroundColor: '#000',
          zIndex: 20,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -400,
            top: -120,
            width: 1920,
            height: 1080,
          }}
        >
          <Video
            src={staticFile(
              'embedding_gemma/assets/footage/clip7_foresight_ambient_agent.mp4'
            )}
            style={{
              width: 1920,
              height: 1080,
            }}
            muted
          />
        </div>
      </div>

      {/* Left HUD: Ambient Audio Waveform (Frame 120+) */}
      {frame >= 120 && (
        <div
          style={{
            position: 'absolute',
            top: 100,
            left: 80,
            transform: `translateX(${interpolate(hudEntranceLeft, [0, 1], [-40, 0])}px)`,
            width: 340,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            opacity: hudEntranceLeft,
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
            LIVE AUDIO STREAM EMBEDDING
          </div>

          {/* Animated audio equalizer bars */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 28 }}>
            {[0.8, 1.4, 0.5, 1.8, 1.1, 0.6, 1.5, 0.9, 1.3, 0.7].map((factor, i) => {
              const h = Math.abs(Math.sin((frame + i * 15) * 0.15 * factor)) * 24 + 4;
              return (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: h,
                    backgroundColor: COLOR_CYAN,
                    borderRadius: 2,
                    boxShadow: `0 0 6px ${COLOR_CYAN}`,
                  }}
                />
              );
            })}
          </div>

          <div style={{ fontSize: 12, color: COLOR_WHITE, fontWeight: 600 }}>
            Query: "How does Foresight leverage Gemma 2?"
          </div>
          <div style={{ fontSize: 10, color: COLOR_MUTED, fontFamily: 'Space Mono, monospace' }}>
            AUDIO EMBED LATENCY: 34MS (ON-DEVICE)
          </div>
        </div>
      )}

      {/* Right HUD: Local File Retrieval (Frame 380+) */}
      {frame >= 380 && (
        <div
          style={{
            position: 'absolute',
            top: 100,
            right: 80,
            transform: `translateX(${interpolate(hudEntranceRight, [0, 1], [40, 0])}px)`,
            width: 340,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '18px 22px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            opacity: hudEntranceRight,
            boxShadow: '0 16px 40px rgba(0,0,0,0.6)',
            zIndex: 35,
          }}
        >
          <div
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 11,
              fontWeight: 700,
              color: COLOR_EMERALD,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}
          >
            LOCAL DISK RETRIEVAL
          </div>

          <div
            style={{
              padding: '8px 12px',
              borderRadius: 8,
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              fontSize: 13,
              fontWeight: 700,
              color: COLOR_WHITE,
            }}
          >
            📄 system_architecture.png
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11, color: COLOR_MUTED }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Local Search Speed:</span>
              <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_EMERALD, fontWeight: 700 }}>
                64 ms
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Cloud Telemetry:</span>
              <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_WHITE, fontWeight: 700 }}>
                0 BYTES (AIR-GAPPED)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Card 1: Ambient Local RAG (0 to 380) */}
      <BottomCard
        category="AMBIENT LOCAL RAG"
        headline="Paired With On-Device Generative Models"
        body="Foresight listens ambiently to spoken meetings, embedding live audio streams on the edge NPU in real time."
        metric="LOCAL"
        metricLabel="NPU Processing"
        accentColor={COLOR_CYAN}
        delay={15}
        exitFrame={380}
      />

      {/* Card 2: Air-Gapped Ambient Agent (400 to 751) */}
      <BottomCard
        category="AIR-GAPPED AMBIENT AGENT"
        headline="Foresight: Live Listening & Local Diagram Retrieval"
        body="Sensitive conversations and confidential files remain 100% on-device with zero cloud telemetry."
        metric="AIR-GAPPED"
        metricLabel="Zero Cloud Leaks"
        accentColor={COLOR_EMERALD}
        delay={400}
      />
    </AbsoluteFill>
  );
};
