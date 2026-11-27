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
  useVideoConfig
} from 'remotion';

import {
  KeynoteBroadcastBadge,
  TelemetryHUD,
  Dave2DSpecsTable,
  RivalrySplitScreenFaceoff,
  SubscribePill,
  WatermarkBug
} from './components';

import defaultManifest from './manifest.json';
import { ManifestData, TimelineSegment, WordTimestamp } from './types';

export interface GptImage26MasterProps {
  manifest?: ManifestData;
}

// Kinetic word-by-word subtitle display for maximum retention
const SubtitleBar: React.FC<{
  spokenText: string;
  words?: WordTimestamp[];
  durationInFrames: number;
}> = ({ spokenText, words, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeSec = frame / fps;

  // If word timings are available, show kinetic active-word karaoke highlight
  if (words && words.length > 0) {
    // Find active word
    const activeIndex = words.findIndex(
      (w) => currentTimeSec >= w.start && currentTimeSec <= w.end
    );
    const currentIndex = activeIndex !== -1 ? activeIndex : words.findLastIndex((w) => currentTimeSec >= w.end);

    // Show a sliding window of words (max 7-9 words visible at once)
    const windowSize = 8;
    const startIndex = Math.max(0, Math.min(currentIndex - 3, words.length - windowSize));
    const visibleWords = words.slice(startIndex, startIndex + windowSize);

    return (
      <div
        style={{
          position: 'absolute',
          bottom: 42,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(8, 12, 22, 0.88)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          borderRadius: 16,
          padding: '10px 28px',
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '85%',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          zIndex: 60
        }}
      >
        {visibleWords.map((w, idx) => {
          const globalIdx = startIndex + idx;
          const isCurrent = globalIdx === activeIndex;
          const isPast = globalIdx < currentIndex;
          return (
            <span
              key={`${w.word}_${idx}`}
              style={{
                fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                fontSize: 28,
                fontWeight: isCurrent ? 800 : 600,
                color: isCurrent ? '#FACC15' : isPast ? '#FFFFFF' : '#9CA3AF',
                transform: isCurrent ? 'scale(1.06)' : 'scale(1.0)',
                transition: 'all 0.08s ease-out',
                letterSpacing: '-0.02em'
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    );
  }

  // Fallback clean static subtitle line
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 42,
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(8, 12, 22, 0.88)',
        backdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderRadius: 16,
        padding: '10px 32px',
        textAlign: 'center',
        maxWidth: '85%',
        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        zIndex: 60
      }}
    >
      <span
        style={{
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: 28,
          fontWeight: 700,
          color: '#FFFFFF',
          letterSpacing: '-0.02em'
        }}
      >
        {spokenText}
      </span>
    </div>
  );
};

export const GptImage26Master: React.FC<GptImage26MasterProps> = ({ manifest }) => {
  const activeManifest = (manifest && manifest.segments && manifest.segments.length > 0)
    ? manifest
    : (defaultManifest as unknown as ManifestData);

  if (!activeManifest || !activeManifest.segments || activeManifest.segments.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#05080F', color: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ fontSize: 40, fontFamily: 'Inter, sans-serif' }}>Loading Master Audio & Visual Manifest...</h2>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080F', overflow: 'hidden' }}>
      {/* =========================================================================
          MASTER DOCUMENTARY AMBIENT SOUNDTRACK (Propulsive Tech Bed with Dynamic Ducking)
          ========================================================================= */}
      <Audio
        src={staticFile('gpt_image_26/assets/audio/soundtrack.mp3')}
        volume={(f) => {
          // Check if current frame f falls within an unmuted keynote soundbite zone
          for (const seg of activeManifest.segments) {
            if (seg.is_unmuted_primary) {
              const duckIn = seg.start_frame - 8;
              const duckOut = seg.end_frame + 8;
              if (f >= duckIn && f <= duckOut) {
                if (f < seg.start_frame) {
                  return interpolate(f, [duckIn, seg.start_frame], [0.12, 0.03], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                }
                if (f > seg.end_frame) {
                  return interpolate(f, [seg.end_frame, duckOut], [0.03, 0.12], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                }
                return 0.03;
              }
            }
          }

          // Outro swell in the last 150 frames
          const totalFrames = activeManifest.total_duration_frames || 9000;
          if (f >= totalFrames - 150) {
            if (f >= totalFrames - 30) {
              return interpolate(f, [totalFrames - 30, totalFrames], [0.22, 0.0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
            }
            return interpolate(f, [totalFrames - 150, totalFrames - 90], [0.12, 0.22], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Base driving ambient score under host voiceover
          return 0.12;
        }}
      />

      {/* Persistent Channel Branding Bug */}
      <WatermarkBug />

      {/* Render all timeline segments */}
      {activeManifest.segments.map((seg, idx) => {
        return (
          <Sequence
            key={`${seg.id}_${idx}`}
            from={seg.start_frame}
            durationInFrames={seg.duration_frames}
          >
            {/* Visual 1080p B-roll with continuous subtle Ken Burns drift */}
            <AbsoluteFill style={{ overflow: 'hidden' }}>
              <OffthreadVideo
                src={staticFile(seg.video_file)}
                muted={true}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </AbsoluteFill>

            {/* Audio Track: Dedicated VO or Soundbite stem */}
            <Audio
              src={staticFile(seg.audio_file)}
              volume={1.0}
            />

            {/* Unmuted Keynote Soundbite Badge */}
            {seg.is_unmuted_primary && (
              <KeynoteBroadcastBadge
                speakerName={seg.speaker.toUpperCase()}
                speakerTitle={
                  seg.speaker.includes('OpenAI')
                    ? 'OPENAI DEVELOPER KEYNOTE'
                    : 'GOOGLE CLOUD VERTEX AI'
                }
                durationInFrames={Math.min(180, seg.duration_frames)}
              />
            )}

            {/* Telemetry HUD & Spec Overlays (Discipline: Lifespan 3.5s - 4.5s max, never frozen) */}
            {seg.telemetry_component === 'TelemetryHUD' && (
              <TelemetryHUD durationInFrames={Math.min(130, seg.duration_frames)} />
            )}
            {seg.telemetry_component === 'Dave2DSpecsTable' && (
              <Dave2DSpecsTable durationInFrames={Math.min(150, seg.duration_frames)} />
            )}
            {seg.telemetry_component === 'RivalrySplitScreenFaceoff' && (
              <RivalrySplitScreenFaceoff durationInFrames={Math.min(140, seg.duration_frames)} />
            )}
            {seg.telemetry_component === 'SubscribePill' && (
              <SubscribePill startFrame={30} durationInFrames={100} />
            )}

            {/* Subtitle karaoke bar */}
            <SubtitleBar
              spokenText={seg.spoken_text}
              words={seg.words}
              durationInFrames={seg.duration_frames}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
