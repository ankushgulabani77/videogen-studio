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
  COLOR_CYAN,
  COLOR_EMERALD,
  COLOR_AMBER,
  COLOR_MUTED,
  COLOR_WHITE,
} from '../constants';

const DIMENSIONS = [
  { dims: '768-D', retention: '100.0%', ram: '1.54 GB', label: 'Full Baseline', color: '#38BDF8', delay: 400 },
  { dims: '512-D', retention: '99.8%', ram: '1.03 GB', label: '33% Slashed', color: '#38BDF8', delay: 460 },
  { dims: '256-D', retention: '98.9%', ram: '512 MB', label: '66% Slashed', color: '#FACC15', delay: 520 },
  { dims: '128-D', retention: '97.4%', ram: '256 MB', label: '83.3% SAVED', color: '#10B981', delay: 580 },
];

export const Scene6_Act2MatryoshkaMath: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous subtle Ken Burns camera drift
  const scale = interpolate(frame, [0, 917], [1.0, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(frame, [0, 917], [-120, -135], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_04_act2_matryoshka.mp3')}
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
            MATRYOSHKA REPRESENTATION LEARNING (MRL) // ELASTIC TRUNCATION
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
          RETRAINING REQUIRED: NONE (SLICED AT INFERENCE)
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
            'embedding_gemma/assets/footage/clip9_matryoshka_nesting_animation.mp4'
          )}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
          muted
        />
      </div>

      {/* Interactive Matryoshka Truncation Step Ladder HUD (Frame 380+) */}
      {frame >= 380 && (
        <div
          style={{
            position: 'absolute',
            top: 100,
            right: 80,
            width: 400,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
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
            MRL TRUNCATION EFFICIENCY LADDER
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {DIMENSIONS.map((item) => {
              if (frame < item.delay) return null;
              const pop = spring({
                frame: frame - item.delay,
                fps,
                config: { damping: 14, stiffness: 180 },
              });
              return (
                <div
                  key={item.dims}
                  style={{
                    transform: `scale(${pop})`,
                    opacity: pop,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '8px 12px',
                    borderRadius: 8,
                    backgroundColor: `${item.color}15`,
                    border: `1px solid ${item.color}44`,
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 13,
                        fontWeight: 800,
                        color: COLOR_WHITE,
                      }}
                    >
                      {item.dims}
                    </span>
                    <span style={{ fontSize: 10, color: COLOR_MUTED }}>
                      Accuracy: {item.retention}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span
                      style={{
                        fontFamily: 'Space Mono, monospace',
                        fontSize: 12,
                        fontWeight: 800,
                        color: item.color,
                      }}
                    >
                      {item.label}
                    </span>
                    <span style={{ fontSize: 10, color: COLOR_MUTED }}>
                      RAM: {item.ram}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Card 1: Memory Bottleneck (0 to 450) */}
      <BottomCard
        category="THE MEMORY BOTTLENECK"
        headline="Storing Millions of Vectors Chokes Edge Storage"
        body="Standard 768-dimensional floating-point vectors consume hundreds of megabytes per database."
        metric="768-D"
        metricLabel="Uncompressed Size"
        accentColor={COLOR_AMBER}
        delay={15}
        exitFrame={450}
      />

      {/* Card 2: Matryoshka Representation Learning (470 to 917) */}
      <BottomCard
        category="MATRYOSHKA REPRESENTATION LEARNING (MRL)"
        headline="Truncate to 128 Dimensions · 83.3% Memory Slashed"
        body="Leading dimensions contain the core semantics. Slice vectors at zero cost with zero retraining."
        metric="83.3%"
        metricLabel="RAM & Storage Saved"
        accentColor={COLOR_EMERALD}
        delay={470}
      />
    </AbsoluteFill>
  );
};
