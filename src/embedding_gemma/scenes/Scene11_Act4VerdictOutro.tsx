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
  COLOR_CORAL,
  COLOR_CYAN,
  COLOR_EMERALD,
  COLOR_MUTED,
  COLOR_WHITE,
} from '../constants';

export const Scene11_Act4VerdictOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEntrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.8 },
  });

  const cardOpacity = interpolate(cardEntrance, [0, 1], [0, 1]);
  const cardScale = interpolate(cardEntrance, [0, 1], [0.95, 1]);

  // Subtle continuous Ken Burns camera push on the repo card
  const videoScale = interpolate(frame, [0, 825], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Outro Channel Subscribe Callout (Frame 600+)
  const subscribeEntrance = spring({
    frame: frame - 600,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // Bell ring animation
  const bellRing = Math.sin((frame - 600) * 0.4) * (frame >= 600 && frame <= 680 ? 15 : 0);

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_08_act4_verdict_outro.mp3')}
        volume={1.0}
      />

      <DocumentaryBackground accentColor="#10B981" intensity={0.18} />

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
            OPEN ECOSYSTEM // GOOGLE GEMMA COOKBOOK & HUGGING FACE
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
          COMMERCIAL LICENSE: APACHE 2.0 // FULLY PERMISSIVE
        </div>
      </div>

      {/* Split presentation */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 80,
          right: 80,
          bottom: 340,
          display: 'flex',
          gap: 40,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Left: Open Source License & Specs Panel */}
        <div
          style={{
            flex: 1.2,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 20,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '36px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            opacity: cardOpacity,
            transform: `scale(${cardScale})`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
          }}
        >
          <div
            style={{
              fontFamily: 'Space Mono, monospace',
              fontSize: 13,
              fontWeight: 700,
              color: COLOR_EMERALD,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            PERMISSIVE OPEN WEIGHTS
          </div>

          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 32,
              fontWeight: 900,
              color: COLOR_WHITE,
              lineHeight: 1.15,
            }}
          >
            Apache 2.0 License
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              marginTop: 10,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                padding: '14px 18px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: COLOR_MUTED }}>
                Architecture Backbone
              </div>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: 18, fontWeight: 700, color: COLOR_CYAN, marginTop: 4 }}>
                Gemma 4 Core
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                padding: '14px 18px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: COLOR_MUTED }}>
                Public Weights
              </div>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: 18, fontWeight: 700, color: COLOR_WHITE, marginTop: 4 }}>
                Hugging Face
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                padding: '14px 18px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: COLOR_MUTED }}>
                Runtimes Supported
              </div>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: 18, fontWeight: 700, color: COLOR_CYAN, marginTop: 4 }}>
                LiteRT / Ollama / PyTorch
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                padding: '14px 18px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: COLOR_MUTED }}>
                Cloud Calls Required
              </div>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: 18, fontWeight: 700, color: COLOR_EMERALD, marginTop: 4 }}>
                0 (Zero)
              </div>
            </div>
          </div>
        </div>

        {/* Right: Authentic Hugging Face Repository & Model Card Video */}
        <div
          style={{
            flex: 1.1,
            height: '100%',
            backgroundColor: '#000',
            borderRadius: 24,
            overflow: 'hidden',
            border: `2px solid ${COLOR_BORDER}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
            position: 'relative',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `scale(${videoScale})`,
              transformOrigin: 'center center',
            }}
          >
            <Video
              src={staticFile(
                'embedding_gemma/assets/footage/clip12_huggingface_modelcard.mp4'
              )}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
              muted
            />
          </div>
        </div>
      </div>

      {/* Outro Subscribe & Follow Card (Frame 600+) */}
      {frame >= 600 && (
        <div
          style={{
            position: 'absolute',
            top: 28,
            right: 80,
            transform: `scale(${subscribeEntrance})`,
            opacity: subscribeEntrance,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            backgroundColor: 'rgba(6, 12, 26, 0.95)',
            border: '1.5px solid rgba(255, 107, 74, 0.6)',
            boxShadow: '0 12px 36px rgba(0,0,0,0.8), 0 0 25px rgba(255, 107, 74, 0.3)',
            borderRadius: 999,
            padding: '10px 24px',
            zIndex: 45,
          }}
        >
          {/* Avatar */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: COLOR_CORAL,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: 14,
              color: COLOR_WHITE,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            DU
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: COLOR_WHITE }}>
              Dreams Untold
            </span>
            <span style={{ fontSize: 10, color: COLOR_MUTED, fontFamily: 'Space Mono, monospace' }}>
              Investigative Tech Journal
            </span>
          </div>

          {/* Subscribe Pill */}
          <div
            style={{
              backgroundColor: '#D32F2F',
              borderRadius: 999,
              padding: '6px 16px',
              fontSize: 12,
              fontWeight: 800,
              color: COLOR_WHITE,
              letterSpacing: '0.5px',
            }}
          >
            SUBSCRIBE
          </div>

          {/* Bell Icon */}
          <div
            style={{
              transform: `rotate(${bellRing}deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#FACC15">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
            </svg>
          </div>
        </div>
      )}

      {/* Card 1: Open-Weight Ecosystem (0 to 420) */}
      <BottomCard
        category="OPEN-WEIGHT ECOSYSTEM"
        headline="Apache 2.0 Permissive License · Zero Royalties"
        body="Free for commercial and personal deployment. Fine-tune on custom legal, medical, or proprietary data."
        metric="APACHE 2.0"
        metricLabel="Commercial License"
        accentColor={COLOR_EMERALD}
        delay={10}
        exitFrame={420}
      />

      {/* Card 2: The Final Verdict (440 to 825) */}
      <BottomCard
        category="THE VERDICT"
        headline="The Era of Cloud Search Is Officially Over"
        body="Zero cloud costs. Zero privacy compromises. Pure on-device intelligence running right in your hand."
        metric="LOCAL"
        metricLabel="The New Paradigm"
        accentColor={COLOR_CORAL}
        delay={440}
      />
    </AbsoluteFill>
  );
};
