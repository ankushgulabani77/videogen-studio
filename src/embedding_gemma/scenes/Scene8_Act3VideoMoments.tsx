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

export const Scene8_Act3VideoMoments: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle floating phone motion to keep the shot dynamic
  const phoneFloatY = Math.sin(frame / 24) * 8;

  // HUD card entrances
  const hudEntranceLeft = spring({
    frame: frame - 180,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  const hudEntranceRight = spring({
    frame: frame - 420,
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <Audio
        src={staticFile('embedding_gemma/assets/audio/vo_06_act3_gallery_video.mp3')}
        volume={1.0}
      />

      <DocumentaryBackground accentColor="#10B981" intensity={0.16} />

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
            GOOGLE AI EDGE GALLERY APP // VIDEO MOMENT FINDER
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
          CONTEXT: 8,000 TOKENS · 100% OFFLINE RETRIEVAL
        </div>
      </div>

      {/* Left HUD: Query Simulation (Frame 180+) */}
      {frame >= 180 && (
        <div
          style={{
            position: 'absolute',
            top: '38%',
            left: 120,
            transform: `translateY(-50%) translateX(${interpolate(hudEntranceLeft, [0, 1], [-40, 0])}px)`,
            width: 340,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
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
            NATURAL LANGUAGE QUERY
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: COLOR_WHITE,
              fontFamily: 'Inter, sans-serif',
              backgroundColor: 'rgba(56, 189, 248, 0.1)',
              padding: '10px 14px',
              borderRadius: 8,
              border: '1px solid rgba(56, 189, 248, 0.25)',
            }}
          >
            🔍 "blowing out candles"
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, color: COLOR_MUTED }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Target Match:</span>
              <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_EMERALD, fontWeight: 700 }}>
                Frame 01:24.08
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Confidence:</span>
              <span style={{ fontFamily: 'Space Mono, monospace', color: COLOR_WHITE, fontWeight: 700 }}>
                98.4%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Right HUD: Privacy Guarantee (Frame 420+) */}
      {frame >= 420 && (
        <div
          style={{
            position: 'absolute',
            top: '38%',
            right: 120,
            transform: `translateY(-50%) translateX(${interpolate(hudEntranceRight, [0, 1], [40, 0])}px)`,
            width: 340,
            backgroundColor: COLOR_CARD,
            backdropFilter: 'blur(20px)',
            borderRadius: 16,
            border: `1px solid ${COLOR_BORDER}`,
            padding: '20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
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
            EDGE PRIVACY GUARANTEE
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 13,
                color: COLOR_WHITE,
                fontWeight: 600,
              }}
            >
              <span style={{ color: COLOR_EMERALD }}>✓</span> Intermediate Transcripts: ZERO
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 13,
                color: COLOR_WHITE,
                fontWeight: 600,
              }}
            >
              <span style={{ color: COLOR_EMERALD }}>✓</span> External API Calls: NONE
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 13,
                color: COLOR_WHITE,
                fontWeight: 600,
              }}
            >
              <span style={{ color: COLOR_EMERALD }}>✓</span> Execution Mode: 100% OFFLINE
            </div>
          </div>
        </div>
      )}

      {/* Centered Phone Screen Mockup with breathing float */}
      <div
        style={{
          position: 'absolute',
          top: '40%',
          left: '50%',
          transform: `translate(-50%, -50%) translateY(${phoneFloatY}px)`,
          width: 360,
          height: 640,
          borderRadius: 32,
          overflow: 'hidden',
          border: '4px solid rgba(56, 189, 248, 0.45)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.85), 0 0 50px rgba(16, 185, 129, 0.25)',
          backgroundColor: '#000',
          zIndex: 30,
        }}
      >
        <Video
          src={staticFile(
            'embedding_gemma/assets/footage/clip6_gallery_instant_search_phone.mp4'
          )}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          muted
        />
      </div>

      {/* Card 1: Local Video Retrieval (0 to 410) */}
      <BottomCard
        category="LOCAL VIDEO RETRIEVAL"
        headline="Zero Manual Scrubbing · Zero Cloud Transcripts"
        body="Traditional video search required cloud transcription or tedious manual scrubbing through hours of footage."
        metric="0 sec"
        metricLabel="Cloud Upload Time"
        accentColor={COLOR_CYAN}
        delay={15}
        exitFrame={410}
      />

      {/* Card 2: Video Moment Finder (430 to 841) */}
      <BottomCard
        category="VIDEO MOMENT FINDER"
        headline="8K Token Context · Searches Video Frames Directly"
        body="Pinpoints exact seconds inside 4K phone video without speech-to-text or external server calls."
        metric="8,000"
        metricLabel="Context Window"
        accentColor={COLOR_EMERALD}
        delay={430}
      />
    </AbsoluteFill>
  );
};
