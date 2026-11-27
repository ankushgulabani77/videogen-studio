/**
 * =============================================================================
 * DREAMS UNTOLD (@Dreamsuntoldyt) — MASTER 16:9 DOCUMENTARY TIMELINE
 * Title: Claude Fable 5.2: What It Can Actually Do & The Exact Cost Calculation
 * Standard: Fast-Decode CRF 18 Remotion 4 Standard (SpaceX Master Production Baseline)
 * 
 * Master Features:
 * - 100% en-US-AndrewMultilingualNeural Voiceover (-14.0 LUFS Normalized)
 * - 2 Authentic Primary-Source Unmuted Soundbites (Matthias & Rabbany)
 * - Dynamic Audio Ducking (0.04 under unmuted speech, 0.08 under VO, 0.14 on hook)
 * - Multi-Cut Subclip Pipeline: cuts every 3.5s - 12s, ZERO frozen frames (+149% to +658% headroom)
 * - Official Anthropic API Pricing & 69-Cent Real-World Project Calculations
 * - Higgsfield MCP Media Studio & Real-World 3D CAD / Hardware Verification
 * - Grounded Matte Physical Drop Shadows (0 30px 90px rgba(0,0,0,0.90)), Frosted Glass & Hairline Dividers
 * =============================================================================
 */

import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Import Custom Motion Components & Broadcast FX System
import {
  ClaudeBroadcastTransitionFX,
  ClaudeBroadcastFeedHUD,
  ClaudeBroadcastViewfinderReticles,
  getClaudeCameraTransform,
  DreamsUntoldHookSubscribeBadge,
  BroadcastEndScreen,
  OfficialAnthropicPriceCard,
  HiggsfieldMcpCostBadge,
  HardwareCostBadge,
  ClaudeProVsApiCard,
  PALETTE,
} from './components';

// Import Assembly Manifest
import timelineData from './timeline_assembly.json';

// Type definitions matching timeline_assembly.json
export interface SubclipItem {
  video: string;
  start_frame: number;
  frames: number;
}

export interface TimelineItem {
  id: string;
  title: string;
  type: string; // "video_soundbite" | "video_broll"
  video?: string;
  subclips?: SubclipItem[];
  audio?: string;
  frames: number;
  start_frame: number;
  end_frame: number;
  badge: string;
  speaker?: string;
  is_unmuted?: boolean;
  subtitle?: string;
  show_price_card?: boolean;
  show_higgsfield_price?: boolean;
  show_hardware_price?: boolean;
  show_comparison_card?: boolean;
}

export const CLAUDE_FABLE_MASTER_DURATION = timelineData.total_frames; // 8,051 frames @ 30fps (4m 28s)

/**
 * Individual Subclip Renderer with subtle Ken Burns drift & cut transition
 */
const SubclipRenderer: React.FC<{ sub: SubclipItem }> = ({ sub }) => {
  const frame = useCurrentFrame();
  const { scale } = getClaudeCameraTransform(frame, sub.frames);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile(`claude_fable_hardware/assets/footage/${sub.video}`)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Grounded cinematic vignette for documentary depth */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(0,0,0,0) 45%, rgba(4,6,12,0.70) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3-Frame Optical Exposure Flash Blend on Subclip Cut */}
      <ClaudeBroadcastTransitionFX
        sceneFrame={frame}
        sceneDuration={sub.frames}
        isUnmuted={false}
      />
    </div>
  );
};

/**
 * Scene Renderer
 */
const SceneContainer: React.FC<{ item: TimelineItem }> = ({ item }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Single video Ken Burns drift (for unmuted soundbites)
  const { scale } = getClaudeCameraTransform(frame, item.frames);
  const hasSubclips = Boolean(item.subclips && item.subclips.length > 0);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg, overflow: 'hidden' }}>
      {/* 1. Multi-Cut Subclips (for dynamic narrator B-roll scenes) */}
      {hasSubclips &&
        item.subclips!.map((sub, idx) => (
          <Sequence
            key={`${item.id}_sub_${idx}`}
            from={sub.start_frame}
            durationInFrames={sub.frames}
          >
            <SubclipRenderer sub={sub} />
          </Sequence>
        ))}

      {/* 2. Single Video Track (for unmuted engineer soundbites) */}
      {!hasSubclips && item.video && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              transform: `scale(${scale})`,
              transformOrigin: 'center center',
            }}
          >
            <OffthreadVideo
              src={staticFile(`claude_fable_hardware/assets/footage/${item.video}`)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          {/* Grounded cinematic vignette for documentary depth */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(0,0,0,0) 45%, rgba(4,6,12,0.70) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Optical transition for single video */}
          <ClaudeBroadcastTransitionFX
            sceneFrame={frame}
            sceneDuration={item.frames}
            isUnmuted={item.is_unmuted}
          />
        </div>
      )}

      {/* 3. Official Anthropic Pricing & Cost Calculation Cards */}
      {item.show_price_card && frame < 450 && (
        <OfficialAnthropicPriceCard />
      )}

      {item.show_higgsfield_price && (
        <HiggsfieldMcpCostBadge />
      )}

      {item.show_hardware_price && (
        <HardwareCostBadge />
      )}

      {item.show_comparison_card && (
        <ClaudeProVsApiCard />
      )}

      {/* 4. Audio Tracks (continuous voiceover / soundbite across entire scene) */}
      {item.audio && (
        <Audio
          src={staticFile(`claude_fable_hardware/assets/audio/${item.audio}`)}
          volume={1.0}
        />
      )}

      {/* 5. Tactical Broadcast Feed HUD with Spectrum Bus & Speaker Badges */}
      <ClaudeBroadcastViewfinderReticles />
      <ClaudeBroadcastFeedHUD sceneFrame={frame} item={item} />
    </AbsoluteFill>
  );
};

/**
 * Master Composition: ClaudeFableMaster
 */
export const ClaudeFableMaster: React.FC = () => {
  const currentFrame = useCurrentFrame();
  const items: TimelineItem[] = timelineData.items as TimelineItem[];

  // Dynamic soundtrack ducking matching SpaceX master standard:
  // - 0.04 under unmuted speech (Matthias / Rabbany)
  // - 0.08 under voiceover narration (Andrew)
  // - 0.14 during initial opening hook (frames 0 to 90)
  const soundtrackVolume = useMemo(() => {
    if (currentFrame < 90) return 0.14;

    const activeItem = items.find(
      (it) => currentFrame >= it.start_frame && currentFrame < it.end_frame
    );

    if (!activeItem) return 0.08;

    if (activeItem.is_unmuted) {
      return 0.04; // Ducked low so authentic speech cuts through with zero muddiness
    }
    return 0.08; // Ambient tension underneath narrator voiceover
  }, [currentFrame, items]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.bg }}>
      {/* Continuous Master Tension Soundtrack */}
      <Audio
        src={staticFile('claude_fable_hardware/assets/audio/soundtrack.mp3')}
        volume={soundtrackVolume}
        startFrom={0}
      />

      {/* Sequenced Scenes from timeline_assembly.json */}
      {items.map((item) => (
        <Sequence
          key={item.id}
          from={item.start_frame}
          durationInFrames={item.frames}
        >
          <SceneContainer item={item} />
        </Sequence>
      ))}

      {/* Tactical Hook Subscribe Reminder Overlay (Frames 360 to 510, Scene 01) */}
      <Sequence from={360} durationInFrames={150}>
        <DreamsUntoldHookSubscribeBadge durationInFrames={150} />
      </Sequence>

      {/* Master Dreams Untold Channel End Screen (Last 240 frames: 7,811 to 8,051) */}
      <Sequence from={CLAUDE_FABLE_MASTER_DURATION - 240} durationInFrames={240}>
        <BroadcastEndScreen />
      </Sequence>
    </AbsoluteFill>
  );
};

export default ClaudeFableMaster;
