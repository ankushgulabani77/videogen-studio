/**
 * =============================================================================
 * DREAMS UNTOLD (@Dreamsuntoldyt) — MASTER 16:9 DOCUMENTARY TIMELINE
 * Title: The Jensen Trap: Why Silicon Valley Cannot Replace Him
 * Project: NVIDIA Investigative Documentary (1080p 30fps)
 * Duration: 19,359 frames @ 30fps (645.30s / 10:45 runtime)
 * Standard: Fast-Decode CRF 18 Remotion 4 Standard (SpaceX Starship Master Level)
 * 
 * Audio Engineering Architecture:
 * 1. ZERO ECHO GUARANTEE: All <OffthreadVideo> elements are strictly `muted`
 * 2. ZERO CUT VOICE-OVER: All 13 voiceover tracks play as dedicated continuous
 *    <Audio> sequences spanning full narrative acts without arbitrary frame cuts
 * 3. ZERO BLANK HOOK: Dynamic soundtrack envelope ensures pure B-roll moments
 *    in the hook swell to 0.50, and unmuted dialogue has a 0.18 driving tension bed
 * 4. 100% Unique B-Roll: All 61 sequence items use distinct, unique video files
 * =============================================================================
 */

import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Loop,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Import Custom Motion Components & Broadcast FX System
import {
  Dave2DTranslucentTable,
  TransparentHeadlineHUD,
  OfficialNvidiaStatementHUD,
  TactileDossier3D,
  FinancialFlowchartHUD,
  BroadcastFeedTransitionFX,
  BroadcastFeedHUD,
  BroadcastViewfinderReticles,
  getBroadcastCameraTransform,
  DreamsUntoldHookSubscribeBadge,
  DreamsUntoldEndScreen,
  JensenJourneyMilestoneCard,
} from "./components";

// Assembly Manifest
import timelineData from "./timeline_assembly.json";

// Master Timeline Constants
export const JENSEN_HUANG_MASTER_DURATION = timelineData.total_frames;
export const TRAILER_HOOK_FRAMES = 1201; // End of Title Slam

// Type definitions
export interface TimelineItem {
  id: string;
  title: string;
  type: string;
  video?: string;
  image?: string;
  soundbite_audio?: string;
  frames: number;
  start_frame: number;
  end_frame: number;
  badge: string;
  is_unmuted?: boolean;
  speaker?: string;
  subtitle?: string;
  motion_component?: string;
  motion_frames?: number;
  year?: string;
  milestone_index?: number;
  total_milestones?: number;
}

export interface VoTrack {
  audio: string;
  start_frame: number;
  frames: number;
  label?: string;
  title?: string;
}

// Global Theme Palette
const PALETTE = {
  bg: "#05070D",
  panelBg: "rgba(10, 15, 25, 0.88)",
  cardBorder: "rgba(255, 255, 255, 0.14)",
  redAccent: "#EF4444",
  amberAccent: "#F59E0B",
  cyanAccent: "#38BDF8",
  greenAccent: "#10B981",
  nvidiaGreen: "#76B900",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
};

/**
 * Visual Scene Container
 * Pure Visual Video & Motion Graphics (Strictly Muted Video - Zero Audio Clashing)
 */
const SceneVisualContainer: React.FC<{ item: TimelineItem }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Floating Motion Graphics: HUD overlays for specified lifespan over moving 1080p B-roll
  const motionFrames = item.motion_frames || (item.frames > 200 ? 140 : 115);
  const isShowingMotion = Boolean(item.motion_component && (item.motion_component === "DreamsUntoldEndScreen" ? true : frame < motionFrames));
  const showVideo = Boolean(item.video);
  const showImage = Boolean(item.image);

  const effectiveVideoFrame = frame;
  const effectiveVideoDuration = item.frames;

  // Smooth cinematic Ken Burns drift across scene lifespan
  const { scale } = getBroadcastCameraTransform(
    effectiveVideoFrame,
    effectiveVideoDuration
  );

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: "hidden" }}>
      {/* 1. Background Video (STRICTLY MUTED to guarantee zero echo with master audio track) */}
      {showVideo && item.video && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            transform: `scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <OffthreadVideo
            src={staticFile(`jensen_hit/assets/footage/${item.video}`)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            muted
          />
        </div>
      )}

      {/* 2. 33-Year Milestone Journey Photographs (Tick Tick Tick Mechanical Shutter Dynamics) */}
      {showImage && item.image && (
        <JensenJourneyMilestoneCard item={item} />
      )}

      {/* 3. Motion Graphics Components (Floating Translucent Glass Overlays - Zero Shadows) */}
      {isShowingMotion && item.motion_component && (
        <div style={{ position: "absolute", inset: 0, zIndex: 25 }}>
          {item.motion_component === "OfficialNvidiaStatementHUD" && (
            <OfficialNvidiaStatementHUD />
          )}
          {(item.motion_component === "TransparentHeadlineHUD" ||
            item.motion_component === "TactileDossier3D") && (
            <TransparentHeadlineHUD />
          )}
          {item.motion_component === "Dave2DTranslucentTable" && (
            <Dave2DTranslucentTable />
          )}
          {item.motion_component === "FinancialFlowchartHUD" && (
            <FinancialFlowchartHUD />
          )}
          {item.motion_component === "DreamsUntoldEndScreen" && (
            <DreamsUntoldEndScreen durationInFrames={item.frames} />
          )}
        </div>
      )}

      {/* 3. Broadcast Transition FX & Tactical HUD Overlay */}
      {!isShowingMotion && item.type !== "photo" && (
        <>
          {/* Tactical Viewfinder & Corner Brackets */}
          <BroadcastViewfinderReticles />

          {/* 3-Frame Subtle Optical Flash Blend */}
          <BroadcastFeedTransitionFX
            sceneFrame={effectiveVideoFrame}
            sceneDuration={effectiveVideoDuration}
            isUnmuted={item.is_unmuted}
          />

          {/* Tactical Broadcast Feed HUD with Re-Sync State & Audio Activity Spectrum */}
          <BroadcastFeedHUD sceneFrame={effectiveVideoFrame} item={item} />
        </>
      )}

      {/* Special Title Slam Visualizer for hook_10_title_slam */}
      {item.id === "hook_10_title_slam" && (
        <AbsoluteFill
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background:
              "radial-gradient(circle at center, rgba(5,7,13,0.7) 0%, rgba(5,7,13,0.95) 100%)",
            zIndex: 38,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              transform: `scale(${spring({
                frame,
                fps,
                config: { damping: 14, stiffness: 140 },
              })})`,
            }}
          >
            <div
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 22,
                fontWeight: 900,
                color: PALETTE.nvidiaGreen,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              DREAMS UNTOLD INVESTIGATIVE REPORT
            </div>
            <div
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 76,
                fontWeight: 950,
                color: "#FFFFFF",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}
            >
              THE JENSEN TRAP
            </div>
            <div
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 28,
                fontWeight: 600,
                color: "rgba(255, 255, 255, 0.75)",
                letterSpacing: "0.08em",
                marginTop: 18,
              }}
            >
              WHY SILICON VALLEY CANNOT REPLACE HIM
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Master Composition: JensenHuangMaster
 */
export const JensenHuangMaster: React.FC = () => {
  const currentFrame = useCurrentFrame();
  const items: TimelineItem[] = timelineData.items as TimelineItem[];
  const voTracks: VoTrack[] = timelineData.vo_tracks as VoTrack[];

  // Dynamic soundtrack volume curve:
  // - Hook Pure B-Roll (no dialogue): 0.68 (Driving, powerful cinematic tension — ZERO dead silence!)
  // - Hook Unmuted Speech: 0.32 (Rhythmic tension bed under dialogue, perfectly audible)
  // - Title Slam: 0.75 (Massive theatrical cinematic swell)
  // - Epilogue Peak Success Photos: 0.52 (Emotional swell under founder verdict)
  // - Documentary Voice-Over: 0.44 (Audible, driving tension bed — ZERO blank space in sound!)
  // - Documentary Unmuted Keynotes: 0.24 (Speech clarity with solid underlying tension pulse)
  // - Final Outro End Screen: 0.65
  const soundtrackVolume = useMemo(() => {
    const activeItem = items.find(
      (it) => currentFrame >= it.start_frame && currentFrame < it.end_frame
    );

    // 1. Title Slam Theatrical Impact (high-energy peak)
    if (activeItem?.id === "hook_10_title_slam") {
      return 0.75;
    }

    // 2. Final Channel End Screen Outro
    if (activeItem?.id === "epi_endscreen" || currentFrame >= JENSEN_HUANG_MASTER_DURATION - 360) {
      return 0.65;
    }

    // 3. Peak Success Epilogue Photos (The Founder's Verdict - deep emotional swell)
    if (activeItem?.type === "photo") {
      return 0.52;
    }

    // 4. Hook Section (before Title Slam ends, frames 0 to 1201)
    if (currentFrame < 1201) {
      if (activeItem?.is_unmuted) {
        return 0.32; // Crisp tension bed under breaking news, anchor, and Trump
      }
      return 0.68; // Bold cinematic swell between clips (tarmac) - ZERO silence!
    }

    // 5. Documentary Unmuted Keynotes / Soundbites (Jensen speaking)
    if (activeItem?.is_unmuted) {
      return 0.24; // Subtle, steady tension bed under soundbites — ZERO dead silence!
    }

    // 6. Default: Continuous Voice-Over Narration
    // Master ambient_score mean volume is -15.5 dB; at volume 0.44 it plays at ~ -22.6 dB.
    // Perfectly audible, rich tension bed under -14 LUFS voiceover. ZERO blank space!
    return 0.44;
  }, [currentFrame, items]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg }}>
      {/* 1. Continuous Master Tension Soundtrack with Dynamic Volume Curve & Seamless Looping */}
      <Loop durationInFrames={13230}>
        <Audio
          src={staticFile("jensen_hit/assets/audio/ambient_score.wav")}
          volume={soundtrackVolume}
          startFrom={0}
        />
      </Loop>

      {/* 2. Visual Sequences (61 Unique B-Roll & Keynote Clips, Strictly Muted) */}
      {items.map((item) => (
        <Sequence
          key={item.id}
          from={item.start_frame}
          durationInFrames={item.frames}
        >
          <SceneVisualContainer item={item} />
          {/* Unmuted Keynote Soundbite Audio (Played strictly from mastered WAV with volume 1.0) */}
          {item.soundbite_audio && (
            <Audio
              src={staticFile(`jensen_hit/assets/audio/${item.soundbite_audio}`)}
              volume={1.0}
            />
          )}
        </Sequence>
      ))}

      {/* 3. CONTINUOUS VOICE-OVER TRACKS (Zero Cutting in Between!)
          Each narration block spans its full act without arbitrary sequence chopping */}
      {voTracks.map((vo) => (
        <Sequence
          key={vo.audio}
          from={vo.start_frame}
          durationInFrames={vo.frames}
        >
          <Audio
            src={staticFile(`jensen_hit/assets/audio/${vo.audio}`)}
            volume={1.0}
          />
        </Sequence>
      ))}

      {/* 4. Tactical Subscribe Reminder Overlay (Frame 6200 to 6380, minute ~3:26, satisfying Cliff Law) */}
      <Sequence from={6200} durationInFrames={180}>
        <DreamsUntoldHookSubscribeBadge durationInFrames={180} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default JensenHuangMaster;
