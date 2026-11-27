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

export const Scene4_Act1CatVector: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Continuous subtle Ken Burns camera drift
  const scale = interpolate(frame, [0, 1037], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Entrance for Vector Coordinates HUD (frame 120+)
  const hudEntrance = spring({
    frame: frame - 120,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_03_act1_cat.mp3')}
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
            HIGH-DIMENSIONAL GEOMETRIC CLUSTERING // 768-D EMBEDDING SPACE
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
          DOT-PRODUCT SIMILARITY: REAL-TIME
        </div>
      </div>

      {/* Background Video with continuous Ken Burns camera push */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <Video
          src={staticFile(
            'embedding_gemma/assets/footage/clip4_cat_3d_vector_broll.mp4'
          )}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
          muted
        />
      </div>

      {/* Live Geometric Proximity HUD (Frames 120+) */}
      {frame >= 120 && (
        <div
          style={{
            position: 'absolute',
            top: 100,
            left: 80,
            width: 420,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            opacity: hudEntrance,
            transform: `translateX(${interpolate(hudEntrance, [0, 1], [-40, 0])}px)`,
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
            REAL-TIME VECTOR COORDINATES (768-D)
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Item 1: Cat Photo */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                padding: '8px 12px',
                borderRadius: 8,
                backgroundColor: 'rgba(56, 189, 248, 0.08)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLOR_WHITE }}>
                  📷 photo_of_cat.jpg
                </span>
                <span
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11,
                    color: COLOR_CYAN,
                  }}
                >
                  [+0.421, -0.884, ..., +0.912]
                </span>
              </div>
            </div>

            {/* Item 2: Written Word "Cat" */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                padding: '8px 12px',
                borderRadius: 8,
                backgroundColor: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLOR_WHITE }}>
                  🔤 text: "Cute Cat"
                </span>
                <span
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11,
                    color: COLOR_EMERALD,
                  }}
                >
                  [+0.438, -0.851, ..., +0.895]
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 2,
                }}
              >
                <span style={{ fontSize: 11, color: COLOR_MUTED }}>
                  sim(Photo, Text):
                </span>
                <span
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 12,
                    fontWeight: 800,
                    color: COLOR_EMERALD,
                  }}
                >
                  0.942 [HIGH MATCH]
                </span>
              </div>
            </div>

            {/* Item 3: Meow Audio */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                padding: '8px 12px',
                borderRadius: 8,
                backgroundColor: 'rgba(250, 204, 21, 0.08)',
                border: '1px solid rgba(250, 204, 21, 0.3)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: COLOR_WHITE }}>
                  🔊 audio: meow.wav
                </span>
                <span
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 11,
                    color: '#FACC15',
                  }}
                >
                  [+0.412, -0.873, ..., +0.904]
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 2,
                }}
              >
                <span style={{ fontSize: 11, color: COLOR_MUTED }}>
                  sim(Photo, Audio):
                </span>
                <span
                  style={{
                    fontFamily: 'Space Mono, monospace',
                    fontSize: 12,
                    fontWeight: 800,
                    color: '#FACC15',
                  }}
                >
                  0.938 [HIGH MATCH]
                </span>
              </div>
            </div>

            {/* Item 4: Unrelated Concept (Frame 700+) */}
            {frame >= 700 && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                  padding: '8px 12px',
                  borderRadius: 8,
                  backgroundColor: 'rgba(255, 107, 74, 0.08)',
                  border: '1px solid rgba(255, 107, 74, 0.3)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: COLOR_WHITE }}>
                    🏎️ text: "Sports Car"
                  </span>
                  <span
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 11,
                      color: COLOR_CORAL,
                    }}
                  >
                    [-0.781, +0.312, ..., -0.650]
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 2,
                  }}
                >
                  <span style={{ fontSize: 11, color: COLOR_MUTED }}>
                    sim(Photo, Car):
                  </span>
                  <span
                    style={{
                      fontFamily: 'Space Mono, monospace',
                      fontSize: 12,
                      fontWeight: 800,
                      color: COLOR_CORAL,
                    }}
                  >
                    0.041 [ORTHOGONAL / REJECTED]
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Card 1: Geometric Alignment (0 to 520) */}
      <BottomCard
        category="GEOMETRIC ALIGNMENT"
        headline="Cat Photo + Written 'Cat' + Meow Audio = Same Point"
        body="All three modalities map into the exact same 768-dimensional geometric cluster."
        metric="0.942"
        metricLabel="Cosine Proximity"
        accentColor={COLOR_EMERALD}
        delay={15}
        exitFrame={520}
      />

      {/* Card 2: Zero-Shot Retrieval (540 to 1037) */}
      <BottomCard
        category="CROSS-MODAL ZERO-SHOT RETRIEVAL"
        headline="Direct Geometric Search Without Captions or Labels"
        body="Queries match raw photos and audio files directly through vector dot-products in under 80 milliseconds."
        metric="80 ms"
        metricLabel="Edge Query Latency"
        accentColor={COLOR_CYAN}
        delay={540}
      />
    </AbsoluteFill>
  );
};
