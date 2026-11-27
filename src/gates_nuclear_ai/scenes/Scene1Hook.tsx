import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Video,
} from 'remotion';
import { GATES_THEME } from '../types';
import { UnmutedSpeechOverlay } from '../components/UnmutedSpeechOverlay';
import { EditorialCard } from '../components/EditorialCard';
import { QuoteOfAuthorityCard } from '../../components/motion/library';
import { NetflixDocumentaryTitle } from '../components/NetflixDocumentaryTitle';
import { HookSubscribeCard } from '../components/HookSubscribeCard';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Act 1 exact relative frames: 0 to 2126 (Total 2126f)
  // Cut 1: Atomic Archive Blast Wave (0 to 340) -> VO 01 (0 to 328) + 12f pause
  // Cut 2: Gates Studio Wide Angle (340 to 669) -> VO 02 (340 to 657) + 12f pause
  // Cut 3: Gates Hook Speech UNMUTED (669 to 1344) -> Speech 1 (675f / 22.5s)
  // Cut 4: Senate AI Committee Hawley (1344 to 1609) -> 16f pause + VO 03 (1360 to 1597) + 12f pause
  // Cut 5: CSPAN Senate Blumenthal (1609 to 2126) -> VO 04 (1609 to 2106) + 20f pause

  // Verbatim Whisper subtitles for Gates Speech 1 (relative to speech start at frame 669, dur 675f)
  const speechSubtitles = [
    { start: 5, end: 165, text: "AI. And AI has crossed the threshold that its ability..." },
    { start: 165, end: 327, text: "...to empower a bioterrorist to kill hundreds of millions..." },
    { start: 327, end: 405, text: "...that exists today." },
    { start: 405, end: 525, text: "The ability to do a cyber attack that scrambles all the bank accounts..." },
    { start: 525, end: 670, text: "...shuts down the electric grid, that exists today." },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: GATES_THEME.bg }}>
      {/* ================================================================== */}
      {/* 100% CONTINUOUS AUTHENTIC 1080P BROADCAST FOOTAGE (ZERO REPEATS)    */}
      {/* ================================================================== */}

      {/* SEGMENT 1 FOOTAGE: Atomic Archive Blast Wave (Frames 0 to 340) -> Matches VO 01 */}
      <Sequence from={0} durationInFrames={340}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/atomic_archive_blast_wave.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${interpolate(frame, [0, 340], [1.0, 1.05], { extrapolateRight: 'clamp' })})`,
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 2 FOOTAGE: Gates Studio Wide Angle Intro (Frames 340 to 669) -> Matches VO 02 */}
      <Sequence from={340} durationInFrames={329}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/gates_studio_wide_intro.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 3 FOOTAGE: Gates Unmuted Speech 1 (Frames 669 to 1344 = 675 frames / 22.5s) */}
      <Sequence from={669} durationInFrames={675}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/gates_hook_speech.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={(f) => {
              if (f < 15) return interpolate(f, [0, 15], [0, 1]);
              if (f > 660) return interpolate(f, [660, 675], [1, 0]);
              return 1.0;
            }}
          />
        </div>
      </Sequence>

      {/* SEGMENT 4 FOOTAGE: Senator Hawley AI Committee Hearing (Frames 1344 to 1609) -> Matches VO 03 */}
      <Sequence from={1344} durationInFrames={265}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/senate_ai_committee_hawley.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* SEGMENT 5 FOOTAGE: C-SPAN Senate Blumenthal Hearing (Frames 1609 to 2126) -> Matches VO 04 */}
      <Sequence from={1609} durationInFrames={517}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Video
            src={staticFile('gates_nuclear_ai/assets/footage/cspan_senate_blumenthal.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            volume={0}
          />
        </div>
      </Sequence>

      {/* ================================================================== */}
      {/* SURGICAL MOTION GRAPHICS OVERLAYS (ZERO SHADOWS, CRISP FROSTED GLASS) */}
      {/* ================================================================== */}

      {/* OVERLAY 1: Netflix-Grade Cinematic Title (Frames 15 to 105 = 3.0s burst) */}
      <Sequence from={15} durationInFrames={90}>
        <NetflixDocumentaryTitle
          kicker="A DREAMS UNTOLD SPECIAL INVESTIGATION"
          title="THE MANHATTAN PARADOX"
          subtitle="Why Bill Gates Said AI Makes Nuclear Weapons Obsolete"
          durationInFrames={90}
        />
      </Sequence>

      {/* OVERLAY 2: White & Peach Liquid Glass Location Pill (Frames 355 to 425 = 70 frames) */}
      <Sequence from={355} durationInFrames={70}>
        {(() => {
          const pillSpring = spring({
            frame: frame - 355,
            fps,
            config: { damping: 15, stiffness: 120 },
          });
          const pillExit = interpolate(frame - 355, [55, 70], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              style={{
                position: 'absolute',
                top: 60,
                left: 60,
                zIndex: 40,
                opacity: pillExit * pillSpring,
                transform: `translateY(${(1 - pillSpring) * -15}px)`,
                backgroundColor: 'rgba(255, 255, 255, 0.22)',
                backdropFilter: 'blur(30px) saturate(190%)',
                WebkitBackdropFilter: 'blur(30px) saturate(190%)',
                border: '1.5px solid rgba(255, 255, 255, 0.55)',
                borderLeft: '5px solid #FF6B4A',
                borderRadius: 10,
                padding: '10px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: 'none',
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: '#FF6B4A',
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#FFFFFF',
                  fontFamily: GATES_THEME.fonts.cleanSans,
                  textShadow: 'none',
                }}
              >
                THE EZRA KLEIN SHOW · NEW YORK CITY
              </span>
            </div>
          );
        })()}
      </Sequence>

      {/* OVERLAY 2.5: Hook Subscribe Prompt (Frames 440 to 580 = 140 frames / ~4.6s) */}
      <Sequence from={440} durationInFrames={140}>
        <HookSubscribeCard durationInFrames={140} />
      </Sequence>

      {/* OVERLAY 3: Authentic Recording Unmuted Speech Overlay (Frames 669 to 1344 = 675 frames) */}
      <Sequence from={669} durationInFrames={675}>
        <UnmutedSpeechOverlay
          speakerName="BILL GATES"
          speakerTitle="Founder, Microsoft · Co-Chair, Gates Foundation"
          sourceEvent="The Ezra Klein Show · Sept 29, 2026"
          subtitles={speechSubtitles}
          durationInFrames={675}
        />
      </Sequence>

      {/* OVERLAY 4: Editorial Card on Capitol Hill Oversight (Frames 1370 to 1490 = 4.0s burst) */}
      <Sequence from={1370} durationInFrames={120}>
        <EditorialCard
          category="CAPITOL HILL OVERSIGHT"
          headline="Frontier AI Has Crossed The Catastrophic Threshold"
          subtext="Bill Gates warns that models now hold capabilities previously restricted to superpower states."
          statNumber="CRITICAL"
          statLabel="OFFICIAL THREAT RATING"
          source="Senate Judiciary Subcommittee Record"
          durationInFrames={120}
        />
      </Sequence>

      {/* OVERLAY 5: Authority Testimonial Card on Epidemic Warning (Frames 1650 to 1780 = 130 frames = 4.3s) */}
      <Sequence from={1650} durationInFrames={130}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <QuoteOfAuthorityCard
            frame={frame - 1650}
            fps={fps}
            width={width}
            height={height}
            quote="Biological pathogens, not missiles, are human civilization's greatest vulnerability. We are not ready."
            author="BILL GATES"
            credentials="Founder, Gates Foundation · 2015 Epidemic Preparedness Memorandum"
          />
        </div>
      </Sequence>

      {/* OVERLAY 6: Editorial Card on The Asymmetry (Frames 1950 to 2070 = 4.0s burst) */}
      <Sequence from={1950} durationInFrames={120}>
        <EditorialCard
          category="THE ASYMMETRY"
          headline="Why Nuclear Weapons Look Simple In Comparison"
          subtext="Fissile isotopes require massive industrial enrichment. Frontier model weights fit on a pocket SSD."
          source="Nuclear Threat Initiative Comparative Analysis"
          variant="glass"
          durationInFrames={120}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
