/**
 * =============================================================================
 * DREAMS UNTOLD (@Dreamsuntoldyt) — MASTER 16:9 DOCUMENTARY TIMELINE
 * Title: The 17 Minutes That Saved Starship: Inside the Abort Override
 * Project: Starship Flight 14 — "Go For Orbit"
 * Duration: 20,700 frames @ 30fps (690.00 seconds / 11:30 runtime)
 * Standard: Fast-Decode CRF 18 Remotion 4 Standard
 * 
 * Master Features:
 * - Broadcast Feed Re-Sync & 5-Frame CRT Flare Transition FX System
 * - Dynamic Audio Spectrum Bus & Tactical Broadcast Header
 * - Clean Feed Layout: Zero Burned-In Subtitles (Preserving YouTube Native CC)
 * =============================================================================
 */

import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Video,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Import Custom Motion Components & Broadcast FX System
import {
  StarshipLaunchTelemetryHUD,
  RaptorEngineSixFailureVisualizer,
  SeventeenMinuteClockHUD,
  StarlinkV3PayloadMatrix,
  CryogenicBoilOffThermalDiagram,
  BroadcastFeedTransitionFX,
  BroadcastFeedHUD,
  BroadcastViewfinderReticles,
  getBroadcastCameraTransform,
  DreamsUntoldHookSubscribeBadge,
  DreamsUntoldEndScreen,
} from "./components";

// Import Assembly Manifest
import timelineData from "./timeline_assembly.json";

// Type definitions
interface TimelineItem {
  id: string;
  title: string;
  type: string; // "video_soundbite" | "video_broll" | "motion_vo" | "broll_vo"
  video?: string;
  audio?: string;
  vo_id?: string;
  frames: number;
  start_frame: number;
  end_frame: number;
  badge: string;
  is_unmuted?: boolean;
  speaker?: string;
  subtitle?: string;
  motion_component?: string;
  motion_frames?: number;
}

// Global Theme Palette
const PALETTE = {
  bg: "#07090E",
  panelBg: "rgba(10, 15, 25, 0.88)",
  cardBorder: "rgba(255, 255, 255, 0.12)",
  redAccent: "#EF4444",
  amberAccent: "#F59E0B",
  cyanAccent: "#38BDF8",
  greenAccent: "#10B981",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
};

/**
 * Scene Renderer
 */
const SceneContainer: React.FC<{ item: TimelineItem }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Motion graphics timing rule: 3.5s to 4.0s (105-120 frames) max reveal, then cut to authentic B-roll video
  const motionFrames = item.motion_frames || 115;
  const isShowingMotion = Boolean(item.motion_component && frame < motionFrames);
  const showVideo = !isShowingMotion && Boolean(item.video);

  const effectiveVideoFrame = item.motion_component
    ? Math.max(0, frame - motionFrames)
    : frame;
  const effectiveVideoDuration = item.motion_component
    ? Math.max(1, item.frames - motionFrames)
    : item.frames;

  // Smooth cinematic Ken Burns drift across scene lifespan
  const { scale } = getBroadcastCameraTransform(
    effectiveVideoFrame,
    effectiveVideoDuration
  );

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: "hidden" }}>
      {/* 1. Background Video (revealed after motion graphic or during whole pure-broll scene) */}
      {showVideo && item.video && (
        <div
          style={{
            width: "100%",
            height: "100%",
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <Video
            src={staticFile(`starship_orbit_override/assets/footage/${item.video}`)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      {/* 2. Motion Graphics Components (strictly 3.5s - 4.0s opening reveal) */}
      {isShowingMotion && item.motion_component && (
        <div style={{ width: "100%", height: "100%" }}>
          {item.motion_component === "StarshipLaunchTelemetryHUD" && (
            <StarshipLaunchTelemetryHUD />
          )}
          {item.motion_component === "RaptorEngineSixFailureVisualizer" && (
            <RaptorEngineSixFailureVisualizer />
          )}
          {item.motion_component === "SeventeenMinuteClockHUD" && (
            <SeventeenMinuteClockHUD />
          )}
          {item.motion_component === "StarlinkV3PayloadMatrix" && (
            <StarlinkV3PayloadMatrix />
          )}
          {item.motion_component === "CryogenicBoilOffThermalDiagram" && (
            <CryogenicBoilOffThermalDiagram />
          )}
        </div>
      )}

      {/* 3. Audio Tracks (continuous voiceover / soundbite across entire scene) */}
      {item.audio && (
        <Audio
          src={staticFile(`starship_orbit_override/assets/audio/${item.audio}`)}
          volume={1.0}
        />
      )}

      {item.vo_id && (
        <Audio
          src={staticFile(`starship_orbit_override/assets/audio/${item.vo_id}.mp3`)}
          volume={1.0}
        />
      )}

      {/* 4. Broadcast Transition FX & Tactical HUD Overlay
          (Active whenever video footage is shown; motion graphics have their own built-in 3-column header) */}
      {!isShowingMotion && (
        <>
          {/* Tactical Viewfinder & Corner Brackets */}
          <BroadcastViewfinderReticles />

          {/* 5-Frame Optical Flash, Laser Sync Beam & Chromatic Glitch Slices */}
          <BroadcastFeedTransitionFX
            sceneFrame={effectiveVideoFrame}
            sceneDuration={effectiveVideoDuration}
            isUnmuted={item.is_unmuted}
          />

          {/* Tactical Broadcast Feed HUD with Re-Sync State & Audio Activity Spectrum */}
          <BroadcastFeedHUD
            sceneFrame={effectiveVideoFrame}
            item={item}
          />
        </>
      )}

      {/* NOTE: Subtitles are intentionally omitted from burned-in video feed
          to allow YouTube's native CC player to render cleanly without overlap. */}
    </AbsoluteFill>
  );
};

/**
 * Master Composition: StarshipOrbitMaster
 */
export const StarshipOrbitMaster: React.FC = () => {
  const currentFrame = useCurrentFrame();
  const items: TimelineItem[] = timelineData.items as TimelineItem[];

  // Dynamic soundtrack ducking:
  // - 0.04 under unmuted speech
  // - 0.08 under voiceover narration
  // - 0.18 during initial rocket launch hook
  const soundtrackVolume = useMemo(() => {
    // Find active scene
    const activeItem = items.find(
      (it) => currentFrame >= it.start_frame && currentFrame < it.end_frame
    );

    if (!activeItem) return 0.08;

    if (activeItem.id === "hook_01" || activeItem.id === "hook_02") {
      return 0.18;
    }
    if (activeItem.is_unmuted) {
      return 0.04; // Ducked low to allow authentic broadcast audio to cut through
    }
    return 0.08; // Crisp ambient score underneath narrator voiceover
  }, [currentFrame, items]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg }}>
      {/* Continuous Master Tension Soundtrack */}
      <Audio
        src={staticFile("starship_orbit_override/assets/audio/soundtrack.mp3")}
        volume={soundtrackVolume}
        startFrom={0}
      />

      {/* Sequenced Scenes */}
      {items.map((item) => (
        <Sequence
          key={item.id}
          from={item.start_frame}
          durationInFrames={item.frames}
        >
          <SceneContainer item={item} />
        </Sequence>
      ))}

      {/* Tactical Hook Subscribe Reminder Overlay (Frames 450 to 630, Scene 002) */}
      <Sequence from={450} durationInFrames={180}>
        <DreamsUntoldHookSubscribeBadge durationInFrames={180} />
      </Sequence>

      {/* Master Dreams Untold Channel End Screen (Frames 20400 to 20700, Outro Scene 602) */}
      <Sequence from={20400} durationInFrames={300}>
        <DreamsUntoldEndScreen durationInFrames={300} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default StarshipOrbitMaster;
