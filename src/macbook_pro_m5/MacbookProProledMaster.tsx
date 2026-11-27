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
  TandemOledTelemetry,
  DualTensionHingeTelemetry,
  ChassisThermalTeardown,
  SiliconDieMatrix,
  ApplePriceTrapMatrix,
  ApplePriceBadge,
  HistoricalTimelineHUD,
  SubscribePill,
  ChannelWatermarkBug,
  EndScreenFunnel,
} from './components';
import defaultManifest from './manifest.json';

export interface VideoCut {
  clip: string;
  startFrame: number;
  durationFrames: number;
}

export interface TelemetryConfig {
  component: string;
  startFrame: number;
  durationFrames: number;
}

export interface EndScreenConfig {
  startFrame: number;
  durationFrames: number;
}

export interface TimelineScene {
  id: string;
  act: number;
  actTitle: string;
  type: 'voiceover' | 'soundbite';
  speaker: string;
  audioFile: string;
  durationSec: number;
  durationFrames: number;
  globalStartFrame: number;
  globalEndFrame: number;
  isUnmuted: boolean;
  videoCuts: VideoCut[];
  telemetry?: TelemetryConfig | null;
  subscribeTriggerFrame?: number;
  endScreenFunnel?: EndScreenConfig;
}

export interface ManifestData {
  title: string;
  totalDurationSeconds: number;
  totalDurationFrames: number;
  fps: number;
  width: number;
  height: number;
  soundtrack: string;
  scenes: TimelineScene[];
}

export interface MacbookProProledMasterProps {
  manifest?: ManifestData;
}

export const MacbookProProledMaster: React.FC<MacbookProProledMasterProps> = ({ manifest }) => {
  const activeManifest = (manifest && manifest.scenes && manifest.scenes.length > 0)
    ? manifest
    : (defaultManifest as unknown as ManifestData);

  if (!activeManifest || !activeManifest.scenes || activeManifest.scenes.length === 0) {
    return (
      <AbsoluteFill style={{ backgroundColor: '#05080F', color: '#FFF', justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ fontSize: 40, fontFamily: 'sans-serif' }}>Loading Master Audio & Visual Manifest...</h2>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080F', overflow: 'hidden' }}>
      {/* =========================================================================
          1. MASTER DOCUMENTARY SOUNDTRACK (48kHz Ambient Bed with Dynamic Ducking)
          ========================================================================= */}
      <Audio
        src={staticFile(activeManifest.soundtrack)}
        volume={(f) => {
          // Check if current frame falls in final end screen zone (swell)
          const finalScene = activeManifest.scenes[activeManifest.scenes.length - 1];
          if (finalScene && finalScene.endScreenFunnel) {
            const endStart = finalScene.globalStartFrame + finalScene.endScreenFunnel.startFrame;
            if (f >= endStart) {
              return 0.22;
            }
          }

          // Check if current frame falls within an unmuted keynote soundbite zone
          for (const scene of activeManifest.scenes) {
            if (scene.isUnmuted) {
              const duckIn = Math.max(0, scene.globalStartFrame - 8);
              const duckOut = scene.globalEndFrame + 24; // Smooth 24-frame (0.8s) musical swell into Scene 01
              if (f >= duckIn && f <= duckOut) {
                if (f < scene.globalStartFrame) {
                  return interpolate(f, [duckIn, scene.globalStartFrame], [0.12, 0.04], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                }
                if (f > scene.globalEndFrame) {
                  return interpolate(f, [scene.globalEndFrame, duckOut], [0.04, 0.12], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                }
                return 0.04;
              }
            }
          }

          // Normal narrator bed volume
          return 0.12;
        }}
      />

      {/* =========================================================================
          2. SCENE SEQUENCES (Sequential Video Cuts, Audio Tracks & Overlays)
          ========================================================================= */}
      {activeManifest.scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.globalStartFrame}
          durationInFrames={scene.durationFrames}
          name={scene.id}
        >
          {/* A. Scene Audio Layer (Host VO & Keynote Soundbite with Studio Gain) */}
          {scene.audioFile && (
            <Audio
              src={staticFile(scene.audioFile)}
              volume={1.0}
            />
          )}

          {/* B. Video Cuts (Real 1080p B-roll Footage with Headroom - Video Always Muted to Prevent Double Audio) */}
          {scene.videoCuts.map((cut, cutIdx) => (
            <Sequence
              key={`${scene.id}_cut_${cutIdx}`}
              from={cut.startFrame}
              durationInFrames={cut.durationFrames}
              name={`Cut_${cutIdx}_${cut.clip}`}
            >
              <OffthreadVideo
                src={staticFile(cut.clip)}
                startFrom={0}
                muted={true}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </Sequence>
          ))}

          {/* C. Minimalist Dave2D-Style Lower-Third Telemetry HUDs */}
          {scene.telemetry && scene.telemetry.component === 'TandemOledTelemetry' && (
            <TandemOledTelemetry
              startFrame={scene.telemetry.startFrame}
              durationInFrames={scene.telemetry.durationFrames}
            />
          )}

          {scene.telemetry && scene.telemetry.component === 'DualTensionHingeTelemetry' && (
            <DualTensionHingeTelemetry
              startFrame={scene.telemetry.startFrame}
              durationInFrames={scene.telemetry.durationFrames}
            />
          )}

          {scene.telemetry && scene.telemetry.component === 'ChassisThermalTeardown' && (
            <ChassisThermalTeardown
              startFrame={scene.telemetry.startFrame}
              durationInFrames={scene.telemetry.durationFrames}
            />
          )}

          {scene.telemetry && scene.telemetry.component === 'SiliconDieMatrix' && (
            <SiliconDieMatrix
              startFrame={scene.telemetry.startFrame}
              durationInFrames={scene.telemetry.durationFrames}
            />
          )}

          {scene.telemetry && scene.telemetry.component === 'ApplePriceTrapMatrix' && (
            <ApplePriceTrapMatrix
              startFrame={scene.telemetry.startFrame}
              durationInFrames={scene.telemetry.durationFrames}
            />
          )}

          {scene.telemetry && scene.telemetry.component === 'ApplePriceBadge' && (
            <ApplePriceBadge
              startFrame={scene.telemetry.startFrame}
              durationInFrames={scene.telemetry.durationFrames}
            />
          )}

          {/* Archival Retrospective HUD: Explains 2016 Touch Bar & Glowing Logo History */}
          {scene.id === 'scene01' && (
            <HistoricalTimelineHUD
              startFrame={0}
              durationInFrames={1339}
            />
          )}

          {/* D. Subscribe Pill Trigger (at 00:42 in Cold Open) */}
          {scene.subscribeTriggerFrame && (
            <SubscribePill
              startFrame={scene.subscribeTriggerFrame}
              durationInFrames={105}
            />
          )}

          {/* E. End Screen Funnel (in Scene 13 Final 25s) */}
          {scene.endScreenFunnel && (
            <EndScreenFunnel
              startFrame={scene.endScreenFunnel.startFrame}
              durationInFrames={scene.endScreenFunnel.durationFrames}
            />
          )}
        </Sequence>
      ))}

      {/* =========================================================================
          3. PERSISTENT BRAND WATERMARK BUG (Top-Right Authority Mark)
          ========================================================================= */}
      <ChannelWatermarkBug />
    </AbsoluteFill>
  );
};
