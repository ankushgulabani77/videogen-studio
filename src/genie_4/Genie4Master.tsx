import React from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  Img,
} from 'remotion';

// Import All Production Motion Graphics & Telemetry HUDs
import {
  SubscribeHookPill,
  EndScreenSubscribeCard,
  WorldModelTelemetryHUD,
  DualBrainArchitectureCard,
  NetcodeVsDiffusionCard,
  SimToRealApolloCard,
  MasterSpecTable,
  ChannelWatermarkBug,
  KeynoteBroadcastBadge,
} from './components';
import defaultManifest from './manifest.json';
import { ManifestData, Genie4MasterProps } from './types';

const resolveAssetPath = (filePath: string) => {
  if (!filePath) return '';
  if (filePath.startsWith('genie4/')) return filePath;
  if (filePath.startsWith('public/genie4/')) return filePath.replace('public/', '');
  if (filePath.startsWith('assets/')) return `genie4/${filePath}`;
  return `genie4/${filePath}`;
};

export const Genie4Master: React.FC<Genie4MasterProps> = ({ manifest }) => {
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

  // Find start of Scene 1.1 (when unmuted launch hook ends)
  const hookEndFrame = activeManifest.segments.find((s) => s.id === 'scene_1_1')?.start_frame || 687;

  // Precompute unmuted soundbite intervals for instantaneous O(1) ducking
  const unmutedIntervals = React.useMemo(() => {
    return activeManifest.segments
      .filter((s) => s.is_unmuted_primary)
      .map((s) => ({
        start: s.start_frame,
        end: s.end_frame,
      }));
  }, [activeManifest]);

  const totalFrames = activeManifest.total_duration_frames || 15383;

  return (
    <AbsoluteFill style={{ backgroundColor: '#05080F', overflow: 'hidden' }}>
      {/* =========================================================================
          MASTER DOCUMENTARY AMBIENT SOUNDTRACK (Propulsive Tech Bed with Dynamic Ducking)
          - Base Level under VO: 0.38 (Energetic, clearly audible driving beat)
          - Keynote Soundbites (is_unmuted_primary): Ducked smoothly to 0.03 (-30dB below VO)
          - Outro swell in final 150 frames: Rises smoothly to 0.55
          ========================================================================= */}
      <Audio
        src={staticFile('genie4/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          // Check unmuted keynote soundbite intervals
          for (const interval of unmutedIntervals) {
            const duckIn = interval.start - 24;
            const duckOut = interval.end + 24;
            if (f >= duckIn && f <= duckOut) {
              if (f < interval.start) {
                return interpolate(f, [duckIn, interval.start], [0.38, 0.04], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
              }
              if (f > interval.end) {
                return interpolate(f, [interval.end, duckOut], [0.04, 0.38], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
              }
              return 0.04;
            }
          }

          // Outro swell in the last 150 frames
          if (f >= totalFrames - 150) {
            if (f >= totalFrames - 30) {
              return interpolate(f, [totalFrames - 30, totalFrames], [0.55, 0.0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
            }
            return interpolate(f, [totalFrames - 150, totalFrames - 90], [0.38, 0.55], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }

          // Base driving ambient score under host voiceover (active, audible support)
          return 0.38;
        }}
      />

      {/* =========================================================================
          OFFICIAL CHANNEL BROADCAST WATERMARK BUG (Top-Right Persistent Branding)
          - Enters smoothly right after opening launch hook soundbite
          ========================================================================= */}
      <ChannelWatermarkBug startFrame={hookEndFrame} />

      {/* =========================================================================
          MASTER TIMELINE SEQUENCES (20 Verified Scenes - ZERO Talking Heads on Mute, ZERO Frozen Frames)
          ========================================================================= */}
      {activeManifest.segments.map((seg, idx) => {
        // Resolve Telemetry Component Node
        let telemetryNode: React.ReactNode = null;
        if (seg.telemetry_component === 'Strike1_Dragon_Overlay') {
          telemetryNode = (
            <div
              style={{
                position: 'absolute',
                top: 48,
                left: 60,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                zIndex: 40,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: 'rgba(10, 15, 25, 0.85)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: 8,
                  padding: '8px 16px',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#FF3344' }} />
                <span
                  style={{
                    color: '#FFFFFF',
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    fontFamily: 'Inter, system-ui, sans-serif',
                  }}
                >
                  LIVE NEURAL SIMULATION · NOT UNREAL ENGINE
                </span>
              </div>
              <span
                style={{
                  color: 'rgba(255, 255, 255, 0.65)',
                  fontSize: 14,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  marginLeft: 4,
                }}
              >
                GENIE 4 DRAGON FLIGHT · 24 FPS LATENT INFERENCE
              </span>
            </div>
          );
        } else if (seg.telemetry_component === 'SubscribeHookPill_Scene1_0d') {
          telemetryNode = (
            <SubscribeHookPill startFrame={20} durationInFrames={Math.min(130, seg.duration_frames - 20)} />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene1_1') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="LATENT PIXEL PREDICTION · WASD ACTIVE"
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene1_2') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="41.6MS AUTONOMOUS TICK RATE"
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene2_1') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="JOINT MULTIMODAL AUDIO WEIGHTS"
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene2_3') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="TIME-FREEZE & PROMPT STEERING"
            />
          );
        } else if (seg.telemetry_component === 'MasterSpecTable') {
          telemetryNode = (
            <MasterSpecTable
              startFrame={0}
              durationInFrames={Math.min(240, seg.duration_frames)}
            />
          );
        } else if (seg.telemetry_component === 'DualBrainArchitectureCard') {
          telemetryNode = (
            <DualBrainArchitectureCard
              startFrame={0}
              durationInFrames={Math.min(240, seg.duration_frames)}
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene3_2') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="SPATIAL REASONING ANOMALY · THE MIRROR TEST"
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene3_3') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="INFINITE NEURAL RECURSION · DOOM TEST"
            />
          );
        } else if (seg.telemetry_component === 'NetcodeVsDiffusionCard') {
          telemetryNode = (
            <NetcodeVsDiffusionCard
              startFrame={0}
              durationInFrames={Math.min(240, seg.duration_frames)}
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene4_2') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="SIMA AUTONOMOUS EXPLORER · GLITCH HUNTING"
            />
          );
        } else if (seg.telemetry_component === 'SimToRealApolloCard') {
          telemetryNode = (
            <SimToRealApolloCard
              startFrame={0}
              durationInFrames={Math.min(240, seg.duration_frames)}
            />
          );
        } else if (seg.telemetry_component === 'WorldModelTelemetryHUD_Scene5_1') {
          telemetryNode = (
            <WorldModelTelemetryHUD
              startFrame={0}
              durationInFrames={Math.min(150, seg.duration_frames)}
              fpsValue={24.0}
              latencyMs={41.6}
              statusText="VIDEO-TO-SIM-TO-REAL HARDWARE TRANSFER"
            />
          );
        } else if (seg.telemetry_component === 'EndScreenSubscribeCard') {
          const funnelStart = Math.max(0, seg.duration_frames - 180);
          telemetryNode = (
            <EndScreenSubscribeCard
              startFrame={funnelStart}
              durationInFrames={180}
            />
          );
        }

        // Render Keynote Broadcast Badge for unmuted primary-source soundbites
        let keynoteBadgeNode: React.ReactNode = null;
        if (seg.is_unmuted_primary) {
          let sName = 'GOOGLE DEEPMIND';
          let sTitle = 'OFFICIAL KEYNOTE BROADCAST';
          let evLabel = 'OFFICIAL GOOGLE DEEPMIND KEYNOTE · LIVE REVEAL';

          if (seg.speaker.includes('Diego Rivas') && seg.id === 'scene_2_2') {
            sName = 'DIEGO RIVAS & NPC BARISTA';
            sTitle = 'DYNAMIC COLLISION & DIALOGUE';
            evLabel = 'LIVE NEURAL MULTIMODAL SIMULATION';
          } else if (seg.speaker.includes('Diego Rivas')) {
            sName = 'DIEGO RIVAS';
            sTitle = 'GENIE RESEARCH LEAD';
            evLabel = 'OFFICIAL GOOGLE DEEPMIND KEYNOTE · LIVE REVEAL';
          } else if (seg.speaker.includes('Raia Hadsell')) {
            sName = 'RAIA HADSELL';
            sTitle = 'VP OF RESEARCH, GOOGLE DEEPMIND';
            evLabel = 'OFFICIAL GOOGLE DEEPMIND KEYNOTE · LIVE REVEAL';
          }

          keynoteBadgeNode = (
            <KeynoteBroadcastBadge
              speakerName={sName}
              speakerTitle={sTitle}
              eventLabel={evLabel}
              durationInFrames={Math.min(180, seg.duration_frames)}
            />
          );
        }

        const isImage = seg.video_file.endsWith('.webp') || seg.video_file.endsWith('.png') || seg.video_file.endsWith('.jpg');

        return (
          <Sequence
            key={`${seg.id}_${idx}`}
            from={seg.start_frame}
            durationInFrames={seg.duration_frames}
          >
            {/* Visual Footage Layer: ZERO muted talking heads, ZERO static slides, ZERO frozen frames */}
            <AbsoluteFill>
              {seg.id === 'scene_1_2' ? (
                <>
                  {/* Beat 1: Rain Japanese Train Station (0 to 450f / 15s) */}
                  <Sequence from={0} durationInFrames={Math.min(450, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_japanese_train_station_UI_with_disclaimer_16x9_final.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Cathedral Stained Glass World (450f to end) */}
                  {seg.duration_frames > 450 && (
                    <Sequence from={450} durationInFrames={seg.duration_frames - 450}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_stained_glass_world_UI_with_disclaimer_16x9_final_Stitched_Clip.mp4')}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_2_1' ? (
                /* Superpower 1: 100% pure jazz band simulation from official hero film (0 to 794f) */
                <OffthreadVideo
                  src={staticFile('genie4/assets/footage/genie4_official_hero_film_2m27s.mp4')}
                  startFrom={0}
                  muted={true}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : seg.id === 'scene_2_3' ? (
                <>
                  {/* Superpower 2: Prompt Steering Dragon Flight (0 to 600f) */}
                  <Sequence from={0} durationInFrames={Math.min(600, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_dragon_flight_UI_with_disclaimer_16x9_final.mp4')}
                      startFrom={200}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Weather shift to heavy rainstorm puddles (600f to end) */}
                  {seg.duration_frames > 600 && (
                    <Sequence from={600} durationInFrames={seg.duration_frames - 600}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_japanese_train_station_UI_with_disclaimer_16x9_final.mp4')}
                        startFrom={0}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_3_1' ? (
                <>
                  {/* Beat 1: Maple seed aerodynamics simulation (0 to 450f) */}
                  <Sequence from={0} durationInFrames={Math.min(450, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/genie4_demo_maple-seed_UI_with-disclaimer_16x9_final.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Watermelon physical slicing simulation (450 to 710f) */}
                  {seg.duration_frames > 450 && (
                    <Sequence from={450} durationInFrames={Math.min(260, seg.duration_frames - 450)}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/genie4_demo_watermelon_UI_with-disclaimer_16x9_final.mp4')}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                  {/* Beat 3: Ocean Island Piano Duet Real-Time Generation (710f to end / 631 frames) */}
                  {seg.duration_frames > 710 && (
                    <Sequence from={710} durationInFrames={seg.duration_frames - 710}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_island_piano_duet_UI_with_disclaimer_16x9_final.mp4')}
                        startFrom={150}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_3_2' ? (
                <>
                  {/* Beat 1: Hot air balloon simulation (0 to 420f) */}
                  <Sequence from={0} durationInFrames={Math.min(420, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/genie4_demo_hot-air-balloon_UI_with-disclaimer_16x9_final.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Silk scarf fluid cloth dynamics (420 to 880f) */}
                  {seg.duration_frames > 420 && (
                    <Sequence from={420} durationInFrames={Math.min(460, seg.duration_frames - 420)}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/genie4_demo_silk-scarf_UI_with-disclaimer_16x9_final.mp4')}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                  {/* Beat 3: Stained glass cathedral reflections (880f to end) */}
                  {seg.duration_frames > 880 && (
                    <Sequence from={880} durationInFrames={seg.duration_frames - 880}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_stained_glass_world_UI_with_disclaimer_16x9_final_Stitched_Clip.mp4')}
                        startFrom={400}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_3_3' ? (
                <>
                  {/* Beat 1: Cathedral Stained Glass World exploration (0 to 450f) */}
                  <Sequence from={0} durationInFrames={Math.min(450, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_stained_glass_world_UI_with_disclaimer_16x9_final_Stitched_Clip.mp4')}
                      startFrom={0}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: High speed dusk motorcycle ride (450f to end) */}
                  {seg.duration_frames > 450 && (
                    <Sequence from={450} durationInFrames={seg.duration_frames - 450}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_motorcycle_hero_UI_with_disclaimer_16x9_final.mp4')}
                        startFrom={200}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_4_1' ? (
                <>
                  {/* ZERO STATIC SLIDES: High-Octane DeepMind Simulation Environments */}
                  {/* Beat 1: First-Person Magician Wand Simulation (0 to 488f) */}
                  <Sequence from={0} durationInFrames={Math.min(488, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_1p_magician_UI_with_disclaimer_16x9_final.mp4')}
                      startFrom={0}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Ocean Island Piano Duet Real-Time Generation (488f to end / 488 frames) */}
                  {seg.duration_frames > 488 && (
                    <Sequence from={488} durationInFrames={seg.duration_frames - 488}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_island_piano_duet_UI_with_disclaimer_16x9_final.mp4')}
                        startFrom={450}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_4_2' ? (
                <>
                  {/* ZERO TALKING HEADS: 100% pure DeepMind interactive simulation worlds */}
                  {/* Beat 1: Origami crane garden exploration (0 to 650f) */}
                  <Sequence from={0} durationInFrames={Math.min(650, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_crane_UI_with_disclaimer_16x9_final.mp4')}
                      startFrom={0}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Alpine dragon flight terrain navigation (650f to end) */}
                  {seg.duration_frames > 650 && (
                    <Sequence from={650} durationInFrames={seg.duration_frames - 650}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_dragon_flight_UI_with_disclaimer_16x9_final.mp4')}
                        startFrom={350}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_5_0' ? (
                /* The Real Mission: 16-way robotic lab grid manipulating pipettes and checkers */
                <OffthreadVideo
                  src={staticFile('genie4/assets/footage/genie4_official_hero_film_2m27s.mp4')}
                  startFrom={2550}
                  muted={true}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : seg.id === 'scene_5_1' ? (
                <>
                  {/* Beat 1: Robotics UI physical simulation (0 to 450f) */}
                  <Sequence from={0} durationInFrames={Math.min(450, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_robotics_UI_with_disclaimer_16x9_final.mp4')}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Cleanroom robotic dexterity dark (450 to 690f) */}
                  {seg.duration_frames > 450 && (
                    <Sequence from={450} durationInFrames={Math.min(240, seg.duration_frames - 450)}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/Genie-4_Robotics-demo_dark.mp4')}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                  {/* Beat 3: Cleanroom robotic dexterity light (690f to end) */}
                  {seg.duration_frames > 690 && (
                    <Sequence from={690} durationInFrames={seg.duration_frames - 690}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/Genie-4_Robotics-demo_light.mp4')}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : seg.id === 'scene_5_2' ? (
                <>
                  {/* Beat 1: Backstage theater walk comparison (0 to 550f) */}
                  <Sequence from={0} durationInFrames={Math.min(550, seg.duration_frames)}>
                    <OffthreadVideo
                      src={staticFile('genie4/assets/footage/wm_genie4_demo_backstage_genie3-v-genie_4_compare_with-disclaimer_16x9_final.mp4')}
                      startFrom={100}
                      muted={true}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Sequence>
                  {/* Beat 2: Dusk high-speed motorcycle simulation (550f to end / 549 frames) */}
                  {seg.duration_frames > 550 && (
                    <Sequence from={550} durationInFrames={seg.duration_frames - 550}>
                      <OffthreadVideo
                        src={staticFile('genie4/assets/footage/wm_genie4_demo_motorcycle_hero_UI_with_disclaimer_16x9_final.mp4')}
                        startFrom={150}
                        muted={true}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </Sequence>
                  )}
                </>
              ) : isImage ? (
                <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#05080F' }}>
                  <Img
                    src={staticFile(resolveAssetPath(seg.video_file))}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                </AbsoluteFill>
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

            {/* Audio Track: Primary Soundbite or Host Voiceover */}
            <Audio
              src={staticFile(resolveAssetPath(seg.audio_file))}
              volume={1.0}
            />

            {/* Optional Foley / SFX Audio (Ducked at -16dB to -18dB) */}
            {seg.foley_file && (
              <Audio
                src={staticFile(resolveAssetPath(seg.foley_file))}
                volume={0.16}
              />
            )}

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
