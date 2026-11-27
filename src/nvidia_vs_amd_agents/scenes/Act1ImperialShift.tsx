import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  Img,
  staticFile,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from 'remotion';
import { Scene_ColdOpenHookUnmuted } from './Scene_ColdOpenHookUnmuted';
import {
  TIMINGS,
  VO_VOLUME,
  CORAL,
  PEACH,
  AMBER,
  OBSIDIAN,
  WHITE,
  MUTED_TEXT,
} from '../constants';

/**
 * Act 1: The Imperial Shift & Dynastic Hook
 * Duration: 1553 frames (51.77s)
 * 0–174: Cold Open Hook (Katie Tarasov CNBC Standup, unmuted @ 1.0)
 * 174–198 (24 frames): 808 Sub-Bass Blackout Silence + Kinetic Typography Slam
 * 198–1553 (1355 frames): vo_act1.mp3 narration with 4 verified broadcast cuts
 */
export const Act1ImperialShift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculated Narration Timeline Anchor
  const NARRATION_START = TIMINGS.ACT1_UNMUTED_HOOK + TIMINGS.ACT1_BLACKOUT_SILENCE; // 244
  const narrationFrame = frame - NARRATION_START;

  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      {/* 1. COLD OPEN: Katie Tarasov CNBC Unmuted Soundbite (Frames 0–220 / 7.33s complete sentence) */}
      <Sequence
        from={0}
        durationInFrames={TIMINGS.ACT1_UNMUTED_HOOK}
        name="ColdOpen_KatieTarasov_CNBC"
      >
        <Scene_ColdOpenHookUnmuted durationInFrames={TIMINGS.ACT1_UNMUTED_HOOK} />
      </Sequence>

      {/* 2. BLACKOUT SILENCE: 24 frames (0.8s) sensory reset & kinetic slam */}
      <Sequence
        from={TIMINGS.ACT1_UNMUTED_HOOK}
        durationInFrames={TIMINGS.ACT1_BLACKOUT_SILENCE}
        name="Blackout_KineticSlam"
      >
        <AbsoluteFill
          style={{
            backgroundColor: '#000000',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              padding: '0 60px',
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 26,
                letterSpacing: '0.3em',
                color: '#94A3B8',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}
            >
              INVESTIGATIVE DOSSIER
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 92,
                letterSpacing: '0.05em',
                color: '#FFFFFF',
                textTransform: 'uppercase',
                lineHeight: 1.0,
                textAlign: 'center',
              }}
            >
              A <span style={{ color: '#FACC15' }}>$3.5 TRILLION</span> DYNASTIC WAR
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 3. NARRATION AUDIO: vo_act1.mp3 (1207 frames) */}
      <Sequence
        from={NARRATION_START}
        durationInFrames={TIMINGS.ACT1_VO}
        name="Audio_VoAct1"
      >
        <Audio
          src={staticFile('nvidia_vs_amd_agents/assets/audio/vo_act1.mp3')}
          volume={VO_VOLUME}
        />
      </Sequence>

      {/* 4. VISUAL SEQUENCE UNDER NARRATION (Frames NARRATION_START to TIMINGS.ACT1_TOTAL) */}

      {/* SUBSCRIBE HOOK CARD: Appears 20 frames into narration (peak hook moment) */}
      <Sequence from={NARRATION_START + 20} durationInFrames={180} name="SubscribeHookCard">
        <SubscribeHookCard />
      </Sequence>

      {/* Cut A: Jensen Huang Computex Walkout (0–282 of narration, 282f) */}
      <Sequence
        from={NARRATION_START}
        durationInFrames={282}
        name="CutA_JensenComputexWalkout"
      >
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/jensen_huang_agentic_ai_walkout.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Editorial Lower-Third Identifier */}
          <div
            style={{
              position: 'absolute',
              top: 70,
              left: 80,
              padding: '16px 32px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: `6px solid ${CORAL}`,
              borderRadius: '0 8px 8px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 44,
                color: WHITE,
                letterSpacing: '0.05em',
                lineHeight: 1,
              }}
            >
              JENSEN HUANG · NVIDIA CEO
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Cut B: Dr. Lisa Su CES Stage Walkout (282–582 of narration, 300f) */}
      <Sequence
        from={NARRATION_START + 282}
        durationInFrames={300}
        name="CutB_LisaSuCesWalkout"
      >
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/lisa_su_ces2026_walkout.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Editorial Lower-Third Identifier */}
          <div
            style={{
              position: 'absolute',
              top: 70,
              left: 80,
              padding: '16px 32px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: '6px solid #ED1C24',
              borderRadius: '0 8px 8px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 44,
                color: WHITE,
                letterSpacing: '0.05em',
                lineHeight: 1,
              }}
            >
              DR. LISA SU · AMD CHAIR & CEO
            </div>
          </div>

          {/* Dynastic Connection Card: "FIRST COUSINS" */}
          <Sequence from={120} durationInFrames={180}>
            <DynasticPillBadge />
          </Sequence>
        </AbsoluteFill>
      </Sequence>

      {/* Cut C: Jensen Huang Liquid Supercomputer Racks (582–882 of narration, 300f) */}
      <Sequence
        from={NARRATION_START + 582}
        durationInFrames={300}
        name="CutC_JensenSupercomputerRacks"
      >
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/jensen_huang_supercomputer_rack.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Graphic Overlay: $3.5 Trillion Empire (Single-Punch Mobile Design) */}
          <div
            style={{
              position: 'absolute',
              bottom: 180,
              left: 80,
              padding: '18px 36px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: `6px solid ${AMBER}`,
              borderRadius: '0 12px 12px 0',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 56,
                color: WHITE,
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              $3.5 TRILLION GPU MONOPOLY
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Cut D1: NYC Billboard - Muse does reservations while you do you (882–1042 of narration, 160f) */}
      <Sequence
        from={NARRATION_START + 882}
        durationInFrames={160}
        name="CutD1_BillboardMuseNYC"
      >
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/clip1_anchor_muse_dots_hook.mp4'
            )}
            startFrom={180}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Cut D2: Bloomberg Broadcast - Meta Muse App Launch & Surge (1042–1207 of narration, 165f) */}
      <Sequence
        from={NARRATION_START + 1042}
        durationInFrames={165}
        name="CutD2_BloombergMuseSurge"
      >
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/muse_01_bloomberg_app_launch.mp4'
            )}
            startFrom={0}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Breaking Transition Card (Single-Punch Mobile Design) */}
      <Sequence from={NARRATION_START + 1207 - 120} durationInFrames={120} name="Act1TransitionCard">
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 80,
            padding: '18px 36px',
            backgroundColor: 'rgba(7, 11, 20, 0.95)',
            borderLeft: `6px solid ${CORAL}`,
            borderRadius: '0 12px 12px 0',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div
            style={{
              fontFamily: "'Bebas Neue', Impact, sans-serif",
              fontSize: 50,
              color: WHITE,
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}
          >
            "AI DIDN'T JUST TALK. IT ACTED."
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

/** Dynastic Callout Pill Badge (Single-Punch Mobile Design) */
const DynasticPillBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 180,
        left: 80,
        transform: `translateY(${(1 - entrance) * 20}px)`,
        opacity: entrance,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: '16px 32px',
        backgroundColor: 'rgba(7, 11, 20, 0.95)',
        borderLeft: `6px solid ${CORAL}`,
        borderRadius: '0 12px 12px 0',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          backgroundColor: AMBER,
          flexShrink: 0,
        }}
      />
      <div
        style={{
          fontFamily: "'Bebas Neue', Impact, sans-serif",
          fontSize: 44,
          color: WHITE,
          letterSpacing: '0.04em',
          lineHeight: 1,
        }}
      >
        FIRST COUSINS · SHARED GRANDFATHER
      </div>
    </div>
  );
};

/** Subscribe Hook Card — appears bottom-right during early hook section */
const SubscribeHookCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = 180;

  const entrance = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const exitProgress = interpolate(frame, [totalFrames - 20, totalFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(entrance, [0, 1], [0, 1]) * interpolate(exitProgress, [0, 1], [1, 0]);
  const translateY = interpolate(entrance, [0, 1], [30, 0]) + interpolate(exitProgress, [0, 1], [0, 20]);

  // Bell pulse animation
  const bellScale = 1 + 0.08 * Math.sin((frame / fps) * 2 * Math.PI * 1.5);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 185,
        right: 80,
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '14px 22px',
        backgroundColor: '#0D1627',
        border: '2px solid rgba(255, 107, 74, 0.5)',
        borderLeft: '4px solid #FF6B4A',
        borderRadius: 10,
        pointerEvents: 'none',
      }}
    >
      {/* Channel Logo */}
      <Img
        src={staticFile('images/channel_logo.png')}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          objectFit: 'cover',
          border: '2px solid #FACC15',
          flexShrink: 0,
        }}
      />

      {/* Channel Identity */}
      <div>
        <div
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 24,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1.1,
          }}
        >
          Dreams Untold
        </div>
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: 15,
            color: '#94A3B8',
            letterSpacing: '0.08em',
            marginTop: 4,
          }}
        >
          New investigation every week
        </div>
      </div>

      {/* Subscribe Button */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 22px',
          backgroundColor: '#FF0000',
          borderRadius: 6,
          transform: `scale(${bellScale})`,
          flexShrink: 0,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
          <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
        </svg>
        <div
          style={{
            fontFamily: "'Bebas Neue', Impact, sans-serif",
            fontSize: 22,
            color: '#FFFFFF',
            letterSpacing: '0.06em',
          }}
        >
          SUBSCRIBE
        </div>
      </div>
    </div>
  );
};

