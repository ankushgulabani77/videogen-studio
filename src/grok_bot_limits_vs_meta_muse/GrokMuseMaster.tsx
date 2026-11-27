import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from 'remotion';
import defaultManifest from './manifest.json';
import { ManifestData, GrokMuseMasterProps, TimelineSegment } from './types';

export const GROK_MUSE_MASTER_DURATION = (defaultManifest as unknown as ManifestData).total_duration_frames || 7383;

export const GrokMuseMaster: React.FC<GrokMuseMasterProps> = ({ manifest }) => {
  const activeManifest = (manifest && manifest.segments && manifest.segments.length > 0)
    ? manifest
    : (defaultManifest as unknown as ManifestData);

  const { fps } = useVideoConfig();
  const currentFrame = useCurrentFrame();

  // Find active shot to duck background music during unmuted soundbites
  const activeShot = activeManifest.segments.find(
    (s) => currentFrame >= s.start_frame && currentFrame < s.start_frame + s.duration_frames
  );
  const isUnmutedActive = activeShot?.is_unmuted_soundbite || false;

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070B', overflow: 'hidden' }}>
      {/* 0. Master Cinematic Soundtrack */}
      <Audio
        src={staticFile('grok_bot_limits_vs_meta_muse/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          const totalFrames = activeManifest.total_duration_frames || GROK_MUSE_MASTER_DURATION;
          const baseVolume = isUnmutedActive ? 0.04 : 0.08;
          if (f < 45) {
            return interpolate(f, [0, 45], [0, baseVolume], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          } else if (f > totalFrames - 90) {
            return interpolate(f, [totalFrames - 90, totalFrames], [baseVolume, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          }
          return baseVolume;
        }}
        loop
      />

      {/* 1. Master Timeline Sequences */}
      {activeManifest.segments.map((shot: TimelineSegment, index: number) => {
        return (
          <Sequence
            key={shot.id}
            from={shot.start_frame}
            durationInFrames={shot.duration_frames}
            name={`Shot ${index + 1}: ${shot.id}`}
          >
            <ShotRender shot={shot} fps={fps} />
          </Sequence>
        );
      })}

      {/* 2. Global Persistent Broadcast Telemetry */}
      <GlobalOverlay currentFrame={currentFrame} activeManifest={activeManifest} />
    </AbsoluteFill>
  );
};

// Component for rendering an individual shot
const ShotRender: React.FC<{ shot: TimelineSegment; fps: number }> = ({ shot, fps }) => {
  const frame = useCurrentFrame();

  // Continuous subtle Z-axis camera drift (1.0 -> 1.03) to eliminate static holds
  const scaleDrift = interpolate(frame, [0, shot.duration_frames], [1.0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Disney spring entrance for billboards and cards
  const entranceSpring = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  const isCrisis = shot.billboard_number === '03' || shot.billboard_number === 'CRISIS';
  const accentColor = isCrisis ? '#EF4444' : '#F59E0B';
  const badgeBorder = isCrisis ? 'rgba(239, 68, 68, 0.4)' : 'rgba(245, 158, 11, 0.4)';
  const badgeGlow = isCrisis ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)';

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Visual Layer */}
      {shot.video_file && (
        <AbsoluteFill style={{ transform: `scale(${scaleDrift})`, transformOrigin: 'center center' }}>
          <OffthreadVideo
            src={staticFile(shot.video_file)}
            muted={true}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
      )}

      {/* Subtle Bottom Vignette Gradient */}
      <AbsoluteFill
        style={{
          background: 'linear-gradient(to top, rgba(5,7,11,0.92) 0%, rgba(5,7,11,0.4) 35%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      {/* Audio Track: Voiceover or Unmuted Soundbite */}
      {shot.audio_file && (
        <Audio
          src={staticFile(shot.audio_file)}
          volume={1.0}
        />
      )}

      {/* TOP BILLBOARD (Visible on all shots with billboard metadata) */}
      {shot.billboard_title && (
        <div
          style={{
            position: 'absolute',
            top: 70,
            left: 80,
            opacity: entranceSpring,
            transform: `translateY(${(1 - entranceSpring) * -15}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            pointerEvents: 'none',
          }}
        >
          {/* Pill Badge */}
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(10, 15, 25, 0.90)',
              border: `1px solid ${badgeBorder}`,
              borderRadius: 6,
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: `0 8px 24px rgba(0, 0, 0, 0.8), 0 0 12px ${badgeGlow}`,
              backdropFilter: 'blur(16px)',
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: accentColor }} />
            <span
              style={{
                color: '#F8FAFC',
                fontFamily: 'ui-monospace, monospace',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              {shot.is_unmuted_soundbite
                ? 'AUTHENTIC RECORDING · UNMUTED SPEECH'
                : `FEATURE [${shot.billboard_number}] · ${shot.act_title}`}
            </span>
          </div>

          {/* Punch Title */}
          <h1
            style={{
              margin: 0,
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontSize: shot.is_unmuted_soundbite ? 42 : 46,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.9)',
            }}
          >
            {shot.billboard_title}
          </h1>

          {/* Subtitle */}
          {shot.billboard_subtitle && (
            <span
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 15,
                fontWeight: 600,
                color: accentColor,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textShadow: '0 2px 10px rgba(0,0,0,0.8)',
              }}
            >
              {shot.billboard_subtitle}
            </span>
          )}
        </div>
      )}

      {/* 3-POINT TACTILE SPEC CARD (Bottom Left) */}
      {shot.key_points && shot.key_points.length > 0 && (
        <div
          style={{
            position: 'absolute',
            bottom: 70,
            left: 80,
            width: 580,
            backgroundColor: 'rgba(10, 15, 25, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 12,
            padding: '20px 24px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(20px)',
            opacity: entranceSpring,
            transform: `translateY(${(1 - entranceSpring) * 15}px)`,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            pointerEvents: 'none',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
            <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, fontWeight: 800, color: '#94A3B8', letterSpacing: '0.12em' }}>
              KEY ARCHITECTURE POINTS
            </span>
            <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, fontWeight: 700, color: accentColor }}>
              03 SPECS
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {shot.key_points.map((pt, idx) => {
              // Staggered spring for each point (frames 10, 22, 34)
              const ptSpring = spring({
                frame: frame - (10 + idx * 12),
                fps,
                config: { damping: 14, mass: 0.7, stiffness: 140 },
              });

              return (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    opacity: ptSpring,
                    transform: `translateX(${(1 - ptSpring) * -12}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      border: `1px solid ${idx === 0 ? accentColor : 'rgba(255,255,255,0.14)'}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: idx === 0 ? accentColor : '#E2E8F0',
                      fontFamily: 'ui-monospace, monospace',
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    {idx + 1}
                  </div>
                  <span
                    style={{
                      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                      fontSize: 15,
                      fontWeight: 600,
                      color: '#F1F5F9',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {pt}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Global telemetry overlay (safe margins, timer, broadcast watermark)
const GlobalOverlay: React.FC<{ currentFrame: number; activeManifest: ManifestData }> = ({
  currentFrame,
  activeManifest,
}) => {
  const totalFrames = activeManifest.total_duration_frames || GROK_MUSE_MASTER_DURATION;
  const elapsedSec = Math.floor(currentFrame / 30);
  const totalSec = Math.floor(totalFrames / 30);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Top Left Header Telemetry */}
      <div
        style={{
          position: 'absolute',
          top: 35,
          left: 80,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#10B981' }} />
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: 12,
            fontWeight: 800,
            color: '#94A3B8',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          AI RELEASE INTELLIGENCE · NOVEMBER 2026
        </span>
      </div>

      {/* Top Right Timer & Audio Mode */}
      <div
        style={{
          position: 'absolute',
          top: 35,
          right: 80,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          backgroundColor: 'rgba(10, 15, 25, 0.7)',
          padding: '4px 12px',
          borderRadius: 4,
          border: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: 12,
            fontWeight: 700,
            color: '#CBD5E1',
            letterSpacing: '0.08em',
          }}
        >
          {formatTime(elapsedSec)} / {formatTime(totalSec)}
        </span>
        <div style={{ width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.15)' }} />
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: 11,
            fontWeight: 700,
            color: '#38BDF8',
            letterSpacing: '0.1em',
          }}
        >
          48kHz MASTER
        </span>
      </div>
    </AbsoluteFill>
  );
};
