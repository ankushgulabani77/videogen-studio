import React, { useMemo } from 'react';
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
import { ManifestData, ClaudeCodeMasterProps, TimelineSegment } from './types';
import { TactileTickSequence } from './TactileTickSequence';

export const CLAUDE_CODE_MASTER_DURATION = (defaultManifest as unknown as ManifestData).total_duration_frames || 7391;

export const ClaudeCodeMaster: React.FC<ClaudeCodeMasterProps> = ({ manifest }) => {
  const activeManifest = (manifest && manifest.segments && manifest.segments.length > 0)
    ? manifest
    : (defaultManifest as unknown as ManifestData);

  const { fps } = useVideoConfig();
  const currentFrame = useCurrentFrame();

  // Precompute unmuted soundbite intervals for instantaneous audio ducking
  const unmutedIntervals = useMemo(() => {
    return (activeManifest.segments || [])
      .filter((s) => s.is_unmuted_primary)
      .map((s) => ({ start: s.start_frame, end: s.end_frame }));
  }, [activeManifest]);

  if (!activeManifest.segments || activeManifest.segments.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#0A0D14', justifyContent: 'center', alignItems: 'center' }}>
        <h1 style={{ color: '#FFFFFF', fontFamily: 'system-ui, sans-serif', fontSize: 44, fontWeight: 700 }}>
          Building Master Manifest for Claude Code Deep Dive...
        </h1>
        <p style={{ color: '#94A3B8', fontFamily: 'system-ui, sans-serif', fontSize: 24, marginTop: 16 }}>
          Loading 25 distinct shots with zero clip repeats...
        </p>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#05070B', overflow: 'hidden' }}>
      {/* 0. Ambient Cinematic Tension Soundtrack (ducked to 0.08 under narration, 0.04 under keynote) */}
      <Audio
        src={staticFile('claude_code/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          const totalFrames = activeManifest.total_duration_frames || CLAUDE_CODE_MASTER_DURATION;
          let baseVolume = 0.08;
          if (f < 45) {
            baseVolume = interpolate(f, [0, 45], [0, 0.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          } else if (f > totalFrames - 90) {
            baseVolume = interpolate(f, [totalFrames - 90, totalFrames], [0.08, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          }

          for (const interval of unmutedIntervals) {
            const duckIn = interval.start - 24;
            const duckOut = interval.end + 24;
            if (f >= duckIn && f <= duckOut) {
              if (f < interval.start) {
                return interpolate(f, [duckIn, interval.start], [baseVolume, 0.04], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
              }
              if (f > interval.end) {
                return interpolate(f, [interval.end, duckOut], [0.04, baseVolume], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
              }
              return 0.04;
            }
          }

          return baseVolume;
        }}
        loop
      />

      {/* 1. Master Audio & Visual Shot Sequences */}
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

      {/* 2. Global Persistent Broadcast Telemetry & Brand Watermark */}
      <GlobalOverlay currentFrame={currentFrame} activeManifest={activeManifest} />
    </AbsoluteFill>
  );
};

// Component for rendering an individual shot - ROCK-SOLID (ZERO SCALE DRIFT / ZERO MUDDY VIGNETTE)
const ShotRender: React.FC<{ shot: TimelineSegment; fps: number }> = ({ shot, fps }) => {
  const frame = useCurrentFrame();

  // Entrance spring for overlay labels
  const labelEntrance = spring({
    frame,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 120 },
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* 1. Tactile Tick Image Sequence OR Rock-Solid Video Track (ZERO MUTED TALKING HEADS) */}
      {shot.tick_images && shot.tick_images.length > 0 ? (
        <TactileTickSequence
          items={shot.tick_images}
          totalDurationFrames={shot.duration_frames}
        />
      ) : shot.video_file ? (
        <AbsoluteFill>
          <OffthreadVideo
            src={staticFile(shot.video_file)}
            startFrom={shot.video_start_offset_frames || 0}
            muted={true}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
      ) : null}

      {/* 2. Voiceover or Primary Soundbite Audio */}
      {shot.audio_file && (
        <Audio
          src={staticFile(shot.audio_file)}
          volume={1.0}
        />
      )}

      {/* 3. Unmuted Keynote Authentic Broadcast Banner */}
      {shot.is_unmuted_primary && (
        <AbsoluteFill style={{ justifyContent: 'flex-start', alignItems: 'center', paddingTop: 60, pointerEvents: 'none' }}>
          <div
            style={{
              opacity: labelEntrance,
              transform: `translateY(${(1 - labelEntrance) * -20}px)`,
              backgroundColor: 'rgba(10, 15, 25, 0.92)',
              border: '1px solid rgba(217, 119, 6, 0.5)',
              borderRadius: 30,
              padding: '12px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              boxShadow: '0 12px 40px rgba(0,0,0,0.8)',
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: '#F59E0B',
                boxShadow: '0 0 10px #F59E0B',
              }}
            />
            <span
              style={{
                color: '#FDE68A',
                fontFamily: 'system-ui, -apple-system, sans-serif',
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* 4. Bottom Corner Chapter, Feature & Pattern Step Chyron */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: 70,
          opacity: labelEntrance,
          transform: `translateY(${(1 - labelEntrance) * 15}px)`,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {/* Pattern Step Badge */}
        {shot.pattern_step && !shot.is_unmuted_primary && (
          <div
            style={{
              alignSelf: 'flex-start',
              backgroundColor: 'rgba(10, 15, 25, 0.92)',
              border: '1px solid rgba(217, 119, 6, 0.5)',
              borderRadius: 8,
              padding: '6px 14px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.7)',
            }}
          >
            <div style={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <span
              style={{
                color: '#FDE68A',
                fontFamily: 'ui-monospace, monospace',
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              {shot.pattern_step}
            </span>
          </div>
        )}

        {/* Main Chyron Card */}
        <div
          style={{
            backgroundColor: 'rgba(9, 12, 19, 0.92)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: 14,
            padding: '16px 26px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            maxWidth: 820,
          }}
        >
          <span
            style={{
              color: '#38BDF8',
              fontFamily: 'ui-monospace, monospace',
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
            }}
          >
            {shot.chapter_title ? `ACT ${shot.chapter} · ${shot.chapter_title}` : `ACT ${shot.chapter}`}
          </span>
          <span
            style={{
              color: '#F8FAFC',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            {shot.is_unmuted_primary ? shot.speaker : (shot.chyron_subtitle || shot.chapter_title)}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Global telemetry overlay (Top-left branding bug, chapter progress)
const GlobalOverlay: React.FC<{ currentFrame: number; activeManifest: ManifestData }> = ({
  currentFrame,
  activeManifest,
}) => {
  const totalFrames = activeManifest.total_duration_frames || 1;
  const progress = Math.min(1, currentFrame / totalFrames);

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Top Left Channel & Topic Badge */}
      <div
        style={{
          position: 'absolute',
          top: 50,
          left: 70,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(10, 15, 25, 0.85)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 10,
            padding: '8px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#D97706' }} />
          <span
            style={{
              color: '#FFFFFF',
              fontFamily: 'system-ui, sans-serif',
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            CLAUDE CODE · DEEP DIVE
          </span>
        </div>
      </div>

      {/* Subtle Top-Edge Timeline Progress Bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            backgroundColor: '#D97706',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
