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
import { DynasticSplitScreen } from '../components/DynasticSplitScreen';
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
 * Act 5: The Silicon Dynasty & Climactic Verdict
 * Duration: 1274 frames (42.47s)
 * Objective: The Grand Epiphany; Accelerated Outro (No Exit Warning)
 * Narration Audio: vo_act5.mp3 (1154 frames)
 * Outro: Frames 1154–1274 (120 frames)
 * Cuts:
 * 0–400 (400f): amd_helios_tray_venice_architecture.mp4 (3D CAD schematic of AMD Helios compute tray)
 * 400–800 (400f): lisa_su_ces2026_helios_reveal.mp4 (Dr. Lisa Su center stage beside glowing physical Helios rack)
 * 800–1154 (354f): DynasticSplitScreen.tsx (Jensen Huang & Dr. Lisa Su cousin faceoff with "FIRST COUSINS · SHARED GRANDFATHER" badge)
 * 1154–1274 (120f): OutroEndScreen.tsx (Dreams Untold channel emblem & investigation wrap)
 */
export const Act5DynastyVerdict: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: OBSIDIAN }}>
      {/* 1. Narration Audio: vo_act5.mp3 (Frames 0–1154) */}
      <Sequence from={0} durationInFrames={TIMINGS.ACT5_VO} name="Audio_VoAct5">
        <Audio
          src={staticFile('nvidia_vs_amd_agents/assets/audio/vo_act5.mp3')}
          volume={VO_VOLUME}
        />
      </Sequence>

      {/* 2. Cut 1: AMD Helios Compute Tray Venice 3D Schematic (0–350, 350f) */}
      <Sequence from={0} durationInFrames={350} name="Cut1_HeliosVeniceSchematic">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/amd_helios_tray_venice_architecture.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Architectural Telemetry Badge (Single-Punch Mobile Design) */}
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
              AMD VENICE: DUAL HYPERSCALE SOCKETS
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 3. Cut 2: Dr. Lisa Su CES Stage Helios Physical Rack Showcase (350–720, 370f) */}
      <Sequence from={350} durationInFrames={370} name="Cut2_LisaSuHeliosRackShowcase">
        <AbsoluteFill>
          <Video
            src={staticFile(
              'nvidia_vs_amd_agents/assets/footage/lisa_su_ces2026_helios_reveal.mp4'
            )}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
          {/* Philosophical Epiphany Card (Single-Punch Mobile Design) */}
          <div
            style={{
              position: 'absolute',
              bottom: 180,
              left: 80,
              padding: '18px 36px',
              backgroundColor: 'rgba(7, 11, 20, 0.95)',
              borderLeft: `6px solid ${AMBER}`,
              borderRadius: '0 12px 12px 0',
            }}
          >
            <div
              style={{
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 52,
                color: WHITE,
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              "JENSEN GAVE AI ITS VOICE. LISA GAVE IT HANDS."
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 4. Cut 3: Dynastic Split Screen — Jensen Huang vs Dr. Lisa Su Live Faceoff (720–1051, 331f) */}
      <Sequence from={720} durationInFrames={331} name="Cut3_DynasticSplitScreenFaceoff">
        <DynasticSplitScreen
          durationInFrames={331}
          bottom={180}
        />
      </Sequence>

      {/* 5. Outro & Channel Emblem (1051–1171, 120f) */}
      <Sequence from={TIMINGS.ACT5_VO} durationInFrames={TIMINGS.ACT5_OUTRO} name="Cut4_OutroChannelEmblem">
        <OutroChannelEmblem />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Outro - Million-Subscriber Grade Documentary End Screen */
const OutroChannelEmblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cinematic Camera Push & Scale
  const entrance = spring({ frame, fps, config: { damping: 16, stiffness: 90 } });
  const cameraZoom = interpolate(frame, [0, 120], [1.0, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Emblem breathing and rotation
  const ringPulse = interpolate(frame % 60, [0, 30, 60], [1.0, 1.14, 1.0]);
  const ringOpacity = interpolate(frame % 60, [0, 30, 60], [0.6, 0.1, 0.6]);
  const outerRotation = frame * 0.4;

  // Staggered element springs
  const logoSpring = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 14, stiffness: 120 } });
  const textSpring = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 120 } });
  const ctaSpring = spring({ frame: Math.max(0, frame - 28), fps, config: { damping: 14, stiffness: 110 } });

  // Interactive Subscribe action at frame 48
  const isSubscribed = frame >= 52;
  const subBtnScale = frame >= 48 && frame <= 56
    ? interpolate(frame, [48, 52, 56], [1, 0.92, 1])
    : 1;

  // Interactive Bell ring at frame 68
  const isBellActive = frame >= 72;
  const bellRingAngle = frame >= 70
    ? Math.sin((frame - 70) * 1.8) * 18 * Math.exp(-(frame - 70) * 0.1)
    : 0;

  // Bell soundwave ripple
  const waveProgress = frame >= 70 ? (frame - 70) / 28 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [20, 65], { extrapolateRight: 'clamp' });
  const waveOpacity = interpolate(waveProgress, [0, 0.25, 1], [0, 0.85, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#060C1A',
        transform: `scale(${cameraZoom})`,
        transformOrigin: 'center center',
      }}
    >
      {/* 1. Atmospheric cinematic radial bloom */}
      <div
        style={{
          position: 'absolute',
          width: 1200,
          height: 1200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 107, 74, 0.14) 0%, rgba(11, 21, 40, 0.6) 45%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />

      {/* 2. Sleek Archival Corner Telemetry Marks */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          fontFamily: "'Space Mono', monospace",
          fontSize: 12,
          color: 'rgba(148, 163, 184, 0.6)',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        DREAMS UNTOLD · INVESTIGATIVE ARCHIVES
      </div>

      <div
        style={{
          position: 'absolute',
          top: 40,
          right: 60,
          fontFamily: "'Space Mono', monospace",
          fontSize: 12,
          color: 'rgba(148, 163, 184, 0.6)',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        ORIGINAL BROADCAST MASTER · 4K UHD
      </div>

      {/* 3. Centered Master Brand Architecture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 30,
        }}
      >
        {/* Emblem Container with Dual Glowing Concentric Rings */}
        <div
          style={{
            position: 'relative',
            width: 130,
            height: 130,
            marginBottom: 24,
            transform: `scale(${logoSpring})`,
            opacity: logoSpring,
          }}
        >
          {/* Outer Pulsing Aura Ring */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 130 * ringPulse,
              height: 130 * ringPulse,
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              border: '2px solid rgba(250, 204, 21, 0.6)',
              opacity: ringOpacity,
              pointerEvents: 'none',
            }}
          />

          {/* Rotating Subtle Tech Dashed Ring */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: 146,
              height: 146,
              transform: `translate(-50%, -50%) rotate(${outerRotation}deg)`,
              borderRadius: '50%',
              border: '1.5px dashed rgba(255, 107, 74, 0.5)',
              pointerEvents: 'none',
            }}
          />

          {/* Master Emblem Img */}
          <div
            style={{
              width: 130,
              height: 130,
              borderRadius: '50%',
              overflow: 'hidden',
              border: '3.5px solid #FACC15',
              boxShadow: '0 0 40px rgba(250, 204, 21, 0.35), 0 16px 36px rgba(0, 0, 0, 0.8)',
              backgroundColor: '#000000',
            }}
          >
            <Img
              src={staticFile('images/channel_logo.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
        </div>

        {/* Editorial Subtitle Pill */}
        <div
          style={{
            transform: `translateY(${(1 - textSpring) * 15}px)`,
            opacity: textSpring,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 14,
              color: '#FF6B4A',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              fontWeight: 700,
              backgroundColor: 'rgba(255, 107, 74, 0.1)',
              border: '1px solid rgba(255, 107, 74, 0.3)',
              padding: '6px 20px',
              borderRadius: 999,
            }}
          >
            AN INVESTIGATIVE DOCUMENTARY BY
          </div>

          {/* Master Channel Title with Verified Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: 68,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              DREAMS UNTOLD
            </div>
            {/* YouTube Verified Checkmark */}
            <svg width="32" height="32" viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>

          {/* Channel Creed / Mission */}
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 18,
              color: '#CBD5E1',
              letterSpacing: '0.08em',
              marginTop: 4,
              textAlign: 'center',
              maxWidth: 780,
            }}
          >
            STORIES THE ALGORITHM WAS NEVER MEANT TO TELL
          </div>
        </div>

        {/* Coral Divider Line */}
        <div
          style={{
            width: interpolate(textSpring, [0, 1], [0, 420]),
            height: 3,
            backgroundColor: '#FF6B4A',
            borderRadius: 2,
            margin: '22px 0',
          }}
        />

        {/* 4. Interactive High-Conversion Subscribe & Notification Unit */}
        <div
          style={{
            transform: `scale(${ctaSpring}) translateY(${(1 - ctaSpring) * 20}px)`,
            opacity: ctaSpring,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
          }}
        >
          {/* Glass Pill with Subscribe Button + Bell */}
          <div
            style={{
              position: 'relative',
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(20px)',
              border: '1.5px solid rgba(255, 255, 255, 0.18)',
              borderRadius: 999,
              padding: '10px 28px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.8), 0 0 30px rgba(255, 107, 74, 0.15)',
            }}
          >
            {/* Subscribe Button */}
            <div
              style={{
                transform: `scale(${subBtnScale})`,
                padding: '12px 32px',
                borderRadius: 999,
                backgroundColor: isSubscribed ? 'rgba(255, 255, 255, 0.15)' : '#DC2626',
                border: isSubscribed ? '1.5px solid rgba(255, 255, 255, 0.4)' : 'none',
                color: '#FFFFFF',
                fontFamily: "'Bebas Neue', Impact, sans-serif",
                fontSize: 26,
                letterSpacing: '0.08em',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              {isSubscribed ? (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#10B981">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                  SUBSCRIBED
                </>
              ) : (
                'SUBSCRIBE NOW'
              )}
            </div>

            {/* Notification Bell */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Soundwave ripple */}
              {waveProgress > 0 && waveProgress < 1 && (
                <div
                  style={{
                    position: 'absolute',
                    width: waveRadius * 2,
                    height: waveRadius * 2,
                    borderRadius: '50%',
                    border: '2px solid #FACC15',
                    opacity: waveOpacity,
                    pointerEvents: 'none',
                  }}
                />
              )}

              <div
                style={{
                  transform: `rotate(${bellRingAngle}deg)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill={isBellActive ? '#FACC15' : '#94A3B8'}>
                  <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Subtitle / Promise */}
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 16,
              color: '#94A3B8',
              letterSpacing: '0.06em',
            }}
          >
            NEW INVESTIGATIONS DROP WEEKLY · TURN NOTIFICATIONS ON
          </div>
        </div>
      </div>

      {/* 5. Sleek Bottom Editorial & Fair Use Legal Stamp */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: "'Space Mono', monospace",
          fontSize: 11,
          color: 'rgba(148, 163, 184, 0.45)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: 16,
          zIndex: 35,
        }}
      >
        <div>© DREAMS UNTOLD MEDIA GROUP · ALL RIGHTS RESERVED</div>
        <div>JOURNALISTIC COMMENTARY & ANALYSIS · 17 U.S.C. § 107</div>
      </div>
    </AbsoluteFill>
  );
};
