import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from 'remotion';

export type ColdOpenMode = 'altman_goes_wrong' | 'altman_threat' | 'altman_worst_fears' | 'hinton_no';

interface ColdOpenHookProps {
  mode?: ColdOpenMode;
  durationInFrames: number;
}

// ─────────────────────────────────────────────────────────────
// CONFIGURATION PER HOOK VARIATION (30 FPS)
// ─────────────────────────────────────────────────────────────
interface HookConfig {
  videoSrc: string;
  startFromFrame: number;
  badgeSpeaker: string;
  badgeRole: string;
  badgeSource: string;
  impactFrame: number; // when sub-bass drops
  blackoutStartFrame: number; // when transition montage begins
  subtitles: Array<{
    startFrame: number;
    endFrame: number;
    text: string;
    highlight?: boolean;
    emphasisWord?: string;
  }>;
}

const HOOK_CONFIGS: Record<ColdOpenMode, HookConfig> = {
  // Option 0: Sam Altman himself on camera — "If this technology goes wrong, it can go quite wrong"
  altman_goes_wrong: {
    videoSrc: 'ai_apocalypse/assets/footage/00_altman_cold_open.mp4',
    startFromFrame: 0,
    badgeSpeaker: 'SAM ALTMAN',
    badgeRole: 'CHIEF EXECUTIVE OFFICER, OPENAI',
    badgeSource: 'AUTHENTIC C-SPAN RECORDING · MAY 16, 2023',
    impactFrame: 65, // at "QUITE WRONG"
    blackoutStartFrame: 98,
    subtitles: [
      {
        startFrame: 0,
        endFrame: 18,
        text: 'I THINK IF THIS TECHNOLOGY...',
      },
      {
        startFrame: 18,
        endFrame: 54,
        text: '...GOES WRONG,',
        highlight: true,
      },
      {
        startFrame: 55,
        endFrame: 98,
        text: 'IT CAN GO QUITE WRONG.',
        highlight: true,
        emphasisWord: 'QUITE WRONG.',
      },
    ],
  },
  // Option 1: Senator Blumenthal quoting Altman's admission under Senate seal
  altman_threat: {
    videoSrc: 'ai_apocalypse/assets/footage/01_altman_senate_hook.mp4',
    startFromFrame: 405, // 13.5s in 30fps
    badgeSpeaker: 'U.S. SENATE JUDICIARY COMMITTEE',
    badgeRole: 'OVERSIGHT OF ARTIFICIAL INTELLIGENCE',
    badgeSource: 'AUTHENTIC C-SPAN RECORDING · MAY 16, 2023',
    impactFrame: 144, // at "GREATEST THREAT" (approx 4.8s)
    blackoutStartFrame: 205,
    subtitles: [
      {
        startFrame: 0,
        endFrame: 32,
        text: 'AND I AM GOING TO QUOTE:',
      },
      {
        startFrame: 33,
        endFrame: 74,
        text: 'DEVELOPMENT OF SUPERHUMAN MACHINE INTELLIGENCE...',
        highlight: true,
      },
      {
        startFrame: 75,
        endFrame: 107,
        text: 'IS PROBABLY THE...',
      },
      {
        startFrame: 108,
        endFrame: 164,
        text: 'GREATEST THREAT TO HUMANITY',
        highlight: true,
        emphasisWord: 'GREATEST THREAT',
      },
      {
        startFrame: 165,
        endFrame: 205,
        text: '...TO THE CONTINUED EXISTENCE OF HUMANITY.',
      },
    ],
  },

  // Option 2: Sam Altman himself testifying under oath
  altman_worst_fears: {
    videoSrc: 'ai_apocalypse/assets/footage/01_altman_senate_hook.mp4',
    startFromFrame: 12006, // 400.2s in 30fps
    badgeSpeaker: 'SAM ALTMAN',
    badgeRole: 'CHIEF EXECUTIVE OFFICER, OPENAI',
    badgeSource: 'SWORN SENATE TESTIMONY · C-SPAN',
    impactFrame: 140, // at "SIGNIFICANT HARM"
    blackoutStartFrame: 195,
    subtitles: [
      {
        startFrame: 0,
        endFrame: 65,
        text: 'MY WORST FEARS ARE THAT WE CAUSE SIGNIFICANT...',
      },
      {
        startFrame: 66,
        endFrame: 139,
        text: 'WE THE FIELD, THE TECHNOLOGY, THE INDUSTRY...',
      },
      {
        startFrame: 140,
        endFrame: 195,
        text: 'CAUSE SIGNIFICANT HARM TO THE WORLD',
        highlight: true,
        emphasisWord: 'SIGNIFICANT HARM',
      },
    ],
  },

  // Option 3: Geoffrey Hinton 60 Minutes chilling verdict
  hinton_no: {
    videoSrc: 'ai_apocalypse/assets/footage/03_hinton_60min.mp4',
    startFromFrame: 1425, // 47.5s in 30fps
    badgeSpeaker: 'DR. GEOFFREY HINTON',
    badgeRole: 'TURING LAUREATE · "GODFATHER OF AI"',
    badgeSource: 'CBS 60 MINUTES INVESTIGATION',
    impactFrame: 96, // at "NO."
    blackoutStartFrame: 125,
    subtitles: [
      {
        startFrame: 0,
        endFrame: 75,
        text: 'DOES HUMANITY KNOW WHAT IT IS DOING?',
      },
      {
        startFrame: 76,
        endFrame: 95,
        text: '...',
      },
      {
        startFrame: 96,
        endFrame: 125,
        text: 'NO.',
        highlight: true,
        emphasisWord: 'NO.',
      },
    ],
  },
};

// 14 Curated 16:9 Widescreen Documentary Stills for Rapid "Tick-Tick-Tick" Montage
const MONTAGE_TICK_PHOTOS = [
  'ai_apocalypse/assets/images/altman_senate_wide.jpg',
  'ai_apocalypse/assets/images/hinton_cbs_interview.jpg',
  'ai_apocalypse/assets/images/amodei_speaking_ai.jpg',
  'ai_apocalypse/assets/images/musk_economist_speech.jpg',
  'ai_apocalypse/assets/images/hinton_warning_gesture.jpg',
  'ai_apocalypse/assets/images/altman_fears_closeup.jpg',
  'ai_apocalypse/assets/images/lecun_keynote_stage.jpg',
  'ai_apocalypse/assets/images/ftc_doj_court_docket.jpg',
  'ai_apocalypse/assets/images/datacenter_cooling_towers.jpg',
  'ai_apocalypse/assets/images/wiki_nyse.jpg',
  'ai_apocalypse/assets/images/senate_committee_blumenthal.jpg',
  'ai_apocalypse/assets/images/openai_breach_terminal.jpg',
  'ai_apocalypse/assets/images/datacenter_megawatt_transformers.jpg',
  'ai_apocalypse/assets/images/wiki_electric_meter.jpg',
];

export const ColdOpenHook: React.FC<ColdOpenHookProps> = ({
  mode = 'altman_threat',
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config = HOOK_CONFIGS[mode];

  // Camera drift: subtle 1.0 -> 1.05 slow zoom to build tension
  const scale = interpolate(frame, [0, durationInFrames], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Audio volume easing out during montage/title slam
  const audioVolume = interpolate(
    frame,
    [0, 10, config.blackoutStartFrame, config.blackoutStartFrame + 10],
    [0.0, 1.0, 1.0, 0.0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Active subtitle
  const activeSub = config.subtitles.find(
    (s) => frame >= s.startFrame && frame <= s.endFrame
  );

  // Subtitle punch animation using spring
  const subSpring = activeSub
    ? spring({
        frame: frame - activeSub.startFrame,
        fps,
        config: { damping: 14, stiffness: 220, mass: 0.7 },
      })
    : 0;

  // Title slam entrance physics
  const titleSlamDelay = config.blackoutStartFrame + 6;
  const titleEntrance = spring({
    frame: Math.max(0, frame - titleSlamDelay),
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* 0. FOUNDATIONAL BASE PHOTO (Ensures ZERO pitch black frames under all circumstances) */}
      <AbsoluteFill>
        <Img
          src={staticFile('ai_apocalypse/assets/images/wiki_datacenter.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.60) contrast(1.15)',
          }}
        />
      </AbsoluteFill>

      {/* 1. BROADCAST FOOTAGE (Unmuted, 1080p, scale drift) */}
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>
        <Video
          src={staticFile(config.videoSrc)}
          startFrom={config.startFromFrame}
          muted={false}
          volume={() => audioVolume}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {/* Subtle vignette darkening around edges to focus attention on subject & typography */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(10,16,26,0.15) 0%, rgba(6,11,20,0.65) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* 2. SUB-BASS IMPACT SFX (Triggered at key impact word) */}
      {frame >= config.impactFrame && (
        <Audio
          src={staticFile('ai_apocalypse/assets/audio/sub_impact.wav')}
          volume={0.40}
          startFrom={0}
        />
      )}

      {/* 3. BROADCAST VERIFICATION BADGE (Top-Left Solid Newsprint Slate) */}
      {frame < config.blackoutStartFrame && (
        <div
          style={{
            position: 'absolute',
            top: 44,
            left: 56,
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            padding: '12px 22px 14px 18px',
            backgroundColor: '#121620',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            borderLeft: '5px solid #B91C1C',
            boxShadow: '0 14px 35px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#DC2626',
                boxShadow: '0 0 8px #DC2626',
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: 2.0,
                color: '#DC2626',
                textTransform: 'uppercase',
              }}
            >
              AUTHENTIC RECORDING · UNMUTED SPEECH
            </span>
          </div>
          <div
            style={{
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontSize: 22,
              fontWeight: 800,
              color: '#FAF7F0',
              letterSpacing: -0.2,
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.9)',
            }}
            dangerouslySetInnerHTML={{ __html: config.badgeSpeaker }}
          />
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              color: 'rgba(255, 255, 255, 0.75)',
              letterSpacing: 1.0,
              textTransform: 'uppercase',
            }}
          >
            {config.badgeSource}
          </div>
        </div>
      )}

      {/* 4. SYNCHRONIZED KINETIC SUBTITLE PUNCH (Bottom-Center, Safe from YouTube UI at bottom 180px) */}
      {activeSub && frame < config.blackoutStartFrame && (
        <div
          style={{
            position: 'absolute',
            bottom: 180, // strictly above YouTube 160px safe zone
            left: 80,
            right: 80,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              transform: `scale(${interpolate(subSpring, [0, 1], [0.88, 1.0])})`,
              opacity: interpolate(subSpring, [0, 1], [0, 1]),
              textAlign: 'center',
              backgroundColor: '#14171F',
              backdropFilter: 'blur(20px)',
              padding: '16px 36px',
              borderRadius: 3,
              border: activeSub.highlight
                ? '2px solid #D97706'
                : '1px solid rgba(255, 255, 255, 0.22)',
              borderLeft: activeSub.highlight ? '5px solid #D97706' : '1px solid rgba(255, 255, 255, 0.22)',
              boxShadow: activeSub.highlight
                ? '0 14px 40px rgba(217, 119, 6, 0.40), 0 2px 10px rgba(0, 0, 0, 0.8)'
                : '0 10px 30px rgba(0, 0, 0, 0.85)',
            }}
          >
            <span
              style={{
                fontFamily: "'Impact', 'Bebas Neue', 'Oswald', sans-serif",
                fontSize: activeSub.highlight ? 52 : 40,
                fontWeight: 900,
                letterSpacing: 2.5,
                lineHeight: 1.15,
                color: activeSub.highlight ? '#F59E0B' : '#FAF7F0',
                textShadow: activeSub.highlight
                  ? '0 0 25px rgba(217, 119, 6, 0.7), 0 4px 12px rgba(0,0,0,0.95)'
                  : '0 4px 16px rgba(0, 0, 0, 0.95)',
                textTransform: 'uppercase',
              }}
            >
              {activeSub.text}
            </span>
          </div>
        </div>
      )}

      {/* 5. RAPID "TICK-TICK-TICK" ARCHIVAL MONTAGE (ZERO BLACK BACKGROUND) */}
      {frame >= config.blackoutStartFrame && (
        <AbsoluteFill style={{ overflow: 'hidden', zIndex: 20 }}>
          {(() => {
            const titleMontageFrames = durationInFrames - config.blackoutStartFrame;
            const titleFrame = frame - config.blackoutStartFrame;
            // 7-8 frames per photo gives a visceral "tick tick tick" tempo (~4 cuts per second)
            const framesPerTick = Math.max(7, Math.floor(titleMontageFrames / MONTAGE_TICK_PHOTOS.length));
            const pIndex = Math.floor(titleFrame / framesPerTick) % MONTAGE_TICK_PHOTOS.length;
            const currentMontagePhoto = MONTAGE_TICK_PHOTOS[pIndex];
            const tickFrame = titleFrame % framesPerTick;
            const photoScale = interpolate(tickFrame, [0, framesPerTick], [1.02, 1.07]);
            // Flash on the first 2 frames of every photo cut
            const flashOpacity = interpolate(tickFrame, [0, 1, 3], [0.35, 0.15, 0], {
              extrapolateRight: 'clamp',
            });

            return (
              <>
                <Img
                  src={staticFile(currentMontagePhoto)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: `scale(${photoScale})`,
                    filter: 'brightness(0.68) contrast(1.15) saturate(0.95)',
                  }}
                />
                {/* Editorial Vignette & Warm Tint */}
                <AbsoluteFill
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(14, 20, 32, 0.35) 0%, rgba(6, 11, 22, 0.70) 100%)',
                  }}
                />
                {/* Camera Cut Flash */}
                {flashOpacity > 0 && (
                  <AbsoluteFill
                    style={{
                      backgroundColor: '#FFFFFF',
                      opacity: flashOpacity,
                      pointerEvents: 'none',
                    }}
                  />
                )}
                {/* Archival Case Number Ticker */}
                <div
                  style={{
                    position: 'absolute',
                    top: 40,
                    right: 60,
                    backgroundColor: 'rgba(14, 20, 32, 0.85)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRight: '3px solid #D97706',
                    padding: '4px 12px',
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '1.5px',
                    color: '#FAF7F0',
                    textTransform: 'uppercase',
                  }}
                >
                  EVIDENCE FILE #0{pIndex + 1} // 2026 ARCHIVE
                </div>
              </>
            );
          })()}
        </AbsoluteFill>
      )}

      {/* 6. HIGH-VOLTAGE TITLE SMASH (Over Authentic Imagery) */}
      {frame >= titleSlamDelay && (
        <AbsoluteFill
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 16,
            zIndex: 30,
            pointerEvents: 'none',
            transform: `scale(${interpolate(titleEntrance, [0, 1], [0.88, 1.0])})`,
            opacity: interpolate(titleEntrance, [0, 1], [0, 1]),
          }}
        >
          {/* Series Pill: Wall Street / FT Oxblood Red Seal */}
          <div
            style={{
              padding: '7px 22px',
              borderRadius: 2,
              backgroundColor: '#B91C1C',
              border: '1.5px solid rgba(255, 255, 255, 0.35)',
              boxShadow: '0 4px 25px rgba(185, 28, 28, 0.65)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: '#FAF7F0',
              }}
            />
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 12,
                fontWeight: 900,
                color: '#FAF7F0',
                letterSpacing: 2.8,
                textTransform: 'uppercase',
              }}
            >
              DREAMS UNTOLD SPECIAL INVESTIGATION
            </span>
          </div>

          {/* Main Title Slam in Impactful Grotesque */}
          <div
            style={{
              fontFamily: "'Impact', 'Bebas Neue', 'Oswald', sans-serif",
              fontSize: 96,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: 3.5,
              textAlign: 'center',
              textShadow: '0 0 45px rgba(185, 28, 28, 0.5), 0 4px 25px rgba(0,0,0,0.95)',
              lineHeight: 1.05,
              textTransform: 'uppercase',
            }}
          >
            THE AI APOCALYPSE LIE
          </div>

          {/* Subtitle Bar: Tabular Monospace Solid Plaque */}
          <div
            style={{
              backgroundColor: '#14171F',
              border: '1px solid rgba(255, 255, 255, 0.20)',
              borderLeft: '5px solid #D97706',
              borderRight: '5px solid #D97706',
              padding: '8px 26px',
              boxShadow: '0 12px 35px rgba(0, 0, 0, 0.85)',
            }}
          >
            <span
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 18,
                fontWeight: 800,
                color: '#F59E0B',
                letterSpacing: 2.5,
                textTransform: 'uppercase',
                textShadow: '0 2px 10px rgba(0,0,0,0.9)',
              }}
            >
              WHY BIG TECH WANTS YOU TERRIFIED
            </span>
          </div>

          {/* Dossier Code / Docket Footer */}
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11,
              fontWeight: 700,
              color: 'rgba(250, 247, 240, 0.75)',
              letterSpacing: 2.0,
              textTransform: 'uppercase',
              marginTop: 4,
            }}
          >
            OFFICIAL EVIDENCE DOSSIER · DOCKET #2026-FT-AI
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
