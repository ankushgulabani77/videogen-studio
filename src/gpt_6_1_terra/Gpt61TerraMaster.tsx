import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
} from 'remotion';

// Import All Production Motion Graphics & Telemetry HUDs
import {
  ColdOpenTelemetry,
  SubscribePill,
  OpenRouterShiftCard,
  LegacyLockoutCard,
  CachingEconomicsCard,
  AgentsLastExamCard,
  CybersecurityCard,
  MasterSpecTable,
  EndScreenFunnel,
  KeynoteBroadcastBadge,
  ChannelWatermarkBug,
} from './components';
import defaultManifest from './manifest.json';

export interface TimelineSegment {
  id: string;
  type: 'voiceover' | 'soundbite';
  chapter: number;
  scene: string;
  audio_file: string;
  video_file: string;
  fallback_video?: string;
  mute_video: boolean;
  is_unmuted_primary: boolean;
  speaker: string;
  spoken_text: string;
  duration_sec: number;
  duration_frames: number;
  start_frame: number;
  end_frame: number;
  telemetry_component?: string | null;
}

export interface ManifestData {
  title: string;
  project: string;
  fps: number;
  width: number;
  height: number;
  total_duration_sec: number;
  total_duration_frames: number;
  total_duration_formatted: string;
  segments: TimelineSegment[];
}

// Fallback timeline structure in case manifest is loaded dynamically or statically
export interface Gpt61TerraMasterProps {
  manifest?: ManifestData;
}

const resolveAssetPath = (filePath: string) => {
  if (!filePath) return '';
  if (filePath.startsWith('gpt_6_1_terra/')) return filePath;
  return `gpt_6_1_terra/${filePath}`;
};

export const Gpt61TerraMaster: React.FC<Gpt61TerraMasterProps> = ({ manifest }) => {
  const activeManifest = (manifest && manifest.segments && manifest.segments.length > 0)
    ? manifest
    : (defaultManifest as unknown as ManifestData);

  if (!activeManifest || !activeManifest.segments || activeManifest.segments.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#05080F', color: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ fontSize: 40, fontFamily: 'sans-serif' }}>Loading Master Audio & Visual Manifest...</h2>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080F', overflow: 'hidden' }}>
      {/* =========================================================================
          MASTER DOCUMENTARY AMBIENT SOUNDTRACK (Propulsive Tech Bed with Dynamic Ducking)
          ========================================================================= */}
      <Audio
        src={staticFile('gpt_6_1_terra/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          // Check if current frame f falls within an unmuted keynote soundbite zone
          for (const seg of activeManifest.segments) {
            if (seg.is_unmuted_primary) {
              const duckIn = seg.start_frame - 6;
              const duckOut = seg.end_frame + 6;
              if (f >= duckIn && f <= duckOut) {
                if (f < seg.start_frame) {
                  return interpolate(f, [duckIn, seg.start_frame], [0.14, 0.03], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                }
                if (f > seg.end_frame) {
                  return interpolate(f, [seg.end_frame, duckOut], [0.03, 0.14], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                }
                return 0.03;
              }
            }
          }

          // Outro swell in the last 150 frames
          const totalFrames = activeManifest.total_duration_frames || 22260;
          if (f >= totalFrames - 150) {
            if (f >= totalFrames - 30) {
              return interpolate(f, [totalFrames - 30, totalFrames], [0.22, 0.0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
            }
            return interpolate(f, [totalFrames - 150, totalFrames - 90], [0.14, 0.22], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Base driving ambient score under host voiceover
          return 0.14;
        }}
      />

      {/* =========================================================================
          OFFICIAL CHANNEL BROADCAST WATERMARK BUG (Top-Right Persistent Branding)
          ========================================================================= */}
      <ChannelWatermarkBug startFrame={195} />

      {activeManifest.segments.map((seg, idx) => {
        // Render Telemetry HUD if specified (Lifespan discipline: 3.5s - 4.2s max, then exits cleanly)
        let telemetryNode: React.ReactNode = null;
        if (seg.telemetry_component === 'ColdOpenTelemetry') {
          telemetryNode = (
            <>
              <ColdOpenTelemetry durationInFrames={Math.min(120, seg.duration_frames)} />
              {/* Hook Subscribe Pill: appears at 18.0s (frame 540) during Beat 2 (Sydney 3D house) */}
              <SubscribePill startFrame={540} durationInFrames={90} />
            </>
          );
        } else if (seg.telemetry_component === 'SubscribePill') {
          // Trigger during host call-to-action in scene 1.2 (~24.7s / frame 740)
          telemetryNode = <SubscribePill startFrame={740} durationInFrames={90} />;
        } else if (seg.telemetry_component === 'OpenRouterShiftCard') {
          telemetryNode = <OpenRouterShiftCard durationInFrames={Math.min(120, seg.duration_frames)} />;
        } else if (seg.telemetry_component === 'LegacyLockoutCard') {
          telemetryNode = <LegacyLockoutCard durationInFrames={Math.min(120, seg.duration_frames)} />;
        } else if (seg.telemetry_component === 'CachingEconomicsCard') {
          telemetryNode = <CachingEconomicsCard durationInFrames={Math.min(125, seg.duration_frames)} />;
        } else if (seg.telemetry_component === 'AgentsLastExamCard') {
          telemetryNode = <AgentsLastExamCard durationInFrames={Math.min(120, seg.duration_frames)} />;
        } else if (seg.telemetry_component === 'CybersecurityCard') {
          telemetryNode = <CybersecurityCard durationInFrames={Math.min(120, seg.duration_frames)} />;
        } else if (seg.telemetry_component === 'MasterSpecTable') {
          telemetryNode = <MasterSpecTable durationInFrames={Math.min(240, seg.duration_frames)} />;
        } else if (seg.telemetry_component === 'EndScreenFunnel') {
          // Appears strictly in the last 150 frames of Scene 7.3 (leaving the first ~566 frames 100% visible)
          const funnelStart = Math.max(0, seg.duration_frames - 150);
          telemetryNode = <EndScreenFunnel startFrame={funnelStart} durationInFrames={150} />;
        }

        // Render Keynote Broadcast Badge for unmuted primary-source soundbites
        let keynoteBadgeNode: React.ReactNode = null;
        if (seg.is_unmuted_primary) {
          let sName = 'OPENAI KEYNOTE';
          let sTitle = 'OFFICIAL BROADCAST';
          if (seg.speaker.includes('Sam Altman')) {
            sName = 'SAM ALTMAN';
            sTitle = 'CEO, OPENAI';
          } else if (seg.speaker.includes('Ari Weinstein')) {
            sName = 'ARI WEINSTEIN';
            sTitle = 'HEAD OF DESKTOP';
          } else if (seg.speaker.includes('Desktop')) {
            sName = 'OPENAI DESKTOP TEAM';
            sTitle = 'PRODUCT LEAD';
          } else if (seg.speaker.includes('Workflow')) {
            sName = 'OPENAI WORKFLOWS';
            sTitle = 'ENGINEERING LEAD';
          } else if (seg.speaker.includes('Windows')) {
            sName = 'WINDOWS CODEX TEAM';
            sTitle = 'PLATFORM LEAD';
          }
          keynoteBadgeNode = (
            <KeynoteBroadcastBadge
              speakerName={sName}
              speakerTitle={sTitle}
              durationInFrames={Math.min(150, seg.duration_frames)}
            />
          );
        }

        return (
          <Sequence
            key={`${seg.id}_${idx}`}
            from={seg.start_frame}
            durationInFrames={seg.duration_frames}
          >
            {/* Visual B-Roll / Subclip: STRICTLY MUTED to prevent audio doubling / VO overlap */}
            <AbsoluteFill>
              {seg.id === 'scene_1_1' ? (
                <>
                  {/* Beat 1: Lisbon street tram photo -> 3D Blender geometry (0s - 15s) */}
                  <Sequence from={0} durationInFrames={450}>
                    <OffthreadVideo
                      src={staticFile('gpt_6_1_terra/assets/footage/subclips/clip1_1_lisbon_tram_blender.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Sydney floor plan -> 3D browser house in 56 seconds (15s - 28s) */}
                  <Sequence from={450} durationInFrames={390}>
                    <OffthreadVideo
                      src={staticFile('gpt_6_1_terra/assets/footage/subclips/clip1_1_sydney_house_3d.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 3: Autonomous ghost cursor clicking in UTM while typing (28s - 40.61s) */}
                  <Sequence from={840} durationInFrames={Math.max(1, seg.duration_frames - 840)}>
                    <OffthreadVideo
                      src={staticFile('gpt_6_1_terra/assets/footage/subclips/clip1_1_dual_cursor_utm.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                </>
              ) : (
                <OffthreadVideo
                  src={staticFile(resolveAssetPath(seg.video_file))}
                  muted={true}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              )}
            </AbsoluteFill>

            {/* Audio Track: Clean Soundbite or Host Voiceover */}
            <Audio
              src={staticFile(resolveAssetPath(seg.audio_file))}
              volume={1.0}
            />

            {/* Native Remotion Overlay: Zero blur on footage, clean Dave2D HUDs & Keynote Badges */}
            {(telemetryNode || keynoteBadgeNode) && (
              <AbsoluteFill style={{ pointerEvents: 'none' }}>
                {telemetryNode}
                {keynoteBadgeNode}
              </AbsoluteFill>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
