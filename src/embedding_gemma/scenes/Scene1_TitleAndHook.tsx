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
  COLOR_CYAN,
  COLOR_WHITE,
  COLOR_CORAL,
  COLOR_EMERALD,
  COLOR_MUTED,
  COLOR_BORDER,
  COLOR_CARD,
} from '../constants';

const MODALITIES = [
  { label: 'TEXT', spec: '270M Core', color: '#38BDF8', delay: 520 },
  { label: 'CODE', spec: '8K Context', color: '#38BDF8', delay: 550 },
  { label: 'VISION', spec: '170M Encoder', color: '#10B981', delay: 580 },
  { label: 'AUDIO', spec: '300M Encoder', color: '#FACC15', delay: 610 },
  { label: 'VIDEO', spec: 'Frame Vectors', color: '#FF6B4A', delay: 640 },
];

export const Scene1_TitleAndHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title slam animation (0 to 90 frames)
  const titleSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.8 },
  });

  const titleScale = interpolate(titleSpring, [0, 1], [1.18, 1]);
  const titleOpacity = interpolate(titleSpring, [0, 1], [0, 1]);

  // Fade out title slam into VO footage
  const titlePhaseExit = interpolate(frame, [75, 90], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Continuous subtle Ken Burns camera drift to eliminate frozen perception
  const videoScale = interpolate(frame, [85, 852], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const videoPanY = interpolate(frame, [85, 852], [-35, -45], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      {/* Voiceover audio starts at frame 90 */}
      {frame >= 90 && (
        <Audio
          src={staticFile('embedding_gemma/assets/audio/vo_01_cold_open_hook.mp3')}
          volume={1.0}
        />
      )}

      {/* PHASE 1: Editorial Title Slam (0 to 90f) */}
      {frame < 95 && (
        <AbsoluteFill
          style={{
            opacity: titlePhaseExit,
            zIndex: 30,
          }}
        >
          <DocumentaryBackground accentColor="#38BDF8" intensity={0.25} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${titleScale})`,
              opacity: titleOpacity,
              padding: '0 80px',
            }}
          >
            <div
              style={{
                fontFamily: 'Space Mono, monospace',
                fontSize: 14,
                fontWeight: 700,
                color: COLOR_CYAN,
                letterSpacing: '3px',
                textTransform: 'uppercase',
                marginBottom: 16,
              }}
            >
              AN INVESTIGATIVE BREAKDOWN · DREAMS UNTOLD
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 68,
                fontWeight: 900,
                color: COLOR_WHITE,
                letterSpacing: '-2px',
                textAlign: 'center',
                lineHeight: 1.05,
                maxWidth: 1100,
              }}
            >
              THE DEATH OF <span style={{ color: COLOR_CORAL }}>CLOUD SEARCH</span>
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 24,
                fontWeight: 500,
                color: COLOR_MUTED,
                marginTop: 20,
                letterSpacing: '1px',
              }}
            >
              Google DeepMind's On-Device Revolution: EmbeddingGemma 2
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PHASE 2: Official Multimodal Constellation Overview (frame 85 onwards) */}
      {frame >= 85 && (
        <AbsoluteFill style={{ opacity: interpolate(frame, [85, 95], [0, 1]) }}>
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
                DEEPMIND ARCHIVAL FEED // KEYNOTE REVEAL // 2026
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
              LATENCY: 80MS · ON-DEVICE NPU
            </div>
          </div>

          {/* Background Video with continuous Ken Burns camera push */}
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `translateY(${videoPanY}px) scale(${videoScale})`,
              transformOrigin: 'center center',
            }}
          >
            <Video
              src={staticFile(
                'embedding_gemma/assets/footage/clip11_constellation_overview.mp4'
              )}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
              muted
            />
          </div>

          {/* Kinetic Modality Tags (Frame 520+) */}
          {frame >= 500 && (
            <div
              style={{
                position: 'absolute',
                top: 90,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 16,
                zIndex: 36,
              }}
            >
              {MODALITIES.map((mod) => {
                if (frame < mod.delay) return null;
                const pop = spring({
                  frame: frame - mod.delay,
                  fps,
                  config: { damping: 14, stiffness: 200 },
                });
                return (
                  <div
                    key={mod.label}
                    style={{
                      transform: `scale(${pop})`,
                      opacity: pop,
                      backgroundColor: 'rgba(6, 12, 26, 0.88)',
                      backdropFilter: 'blur(12px)',
                      border: `1px solid ${mod.color}`,
                      borderRadius: 10,
                      padding: '8px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      boxShadow: `0 8px 24px rgba(0, 0, 0, 0.6), 0 0 15px ${mod.color}33`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 12,
                        fontWeight: 800,
                        color: mod.color,
                        letterSpacing: '1px',
                      }}
                    >
                      {mod.label}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 11,
                        color: COLOR_MUTED,
                      }}
                    >
                      {mod.spec}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Card 1: Old Paradigm (frames 95 - 460) */}
          <BottomCard
            category="THE HISTORICAL PARADIGM"
            headline="20 Years of Private Data Sent to Cloud Server Farms"
            body="Search engines historically required transmitting your photos, queries, and audio over the internet."
            metric="ZERO"
            metricLabel="Cloud Packets Required"
            accentColor={COLOR_CORAL}
            delay={95}
            exitFrame={460}
          />

          {/* Card 2: Native Multimodal (frames 480 - 852) */}
          <BottomCard
            category="NATIVE MULTIMODAL EMBEDDINGS"
            headline="5 Modalities · 1 Unified Geometric Universe"
            body="Text, source code, photos, video clips, and raw audio are compressed into identical coordinates."
            metric="768-D"
            metricLabel="Unified Vector Space"
            accentColor={COLOR_CYAN}
            delay={480}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
