import React from 'react';
import {
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { ASSETS, SOUNDBITES } from '../constants';
import { SoundbitePlayer } from '../components/SoundbitePlayer';
import { TransparentHeadlineHUD } from '../components/TransparentHeadlineHUD';
import { WordSubtitles } from '../components/WordSubtitles';
import vo00Words from '../subtitles/vo_00_trailer_hook.json';

export const TrailerHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dynamic Chained Timings for 100% sentence-complete soundbites
  const t0_teaser = 0;
  const d0_teaser = 60;

  const t1_sb_01a = t0_teaser + d0_teaser;
  const d1_sb_01a = SOUNDBITES.sb_01a.durationInFrames; // 392

  const t2_broll_paris = t1_sb_01a + d1_sb_01a;
  const d2_broll_paris = 60;

  const t3_sb_01b = t2_broll_paris + d2_broll_paris;
  const d3_sb_01b = SOUNDBITES.sb_01b.durationInFrames; // 195

  const t4_broll_crash = t3_sb_01b + d3_sb_01b;
  const d4_broll_crash = 60;

  const t5_sb_02 = t4_broll_crash + d4_broll_crash;
  const d5_sb_02 = SOUNDBITES.sb_02.durationInFrames; // 180

  const t6_sb_07a = t5_sb_02 + d5_sb_02;
  const d6_sb_07a = SOUNDBITES.sb_07a.durationInFrames; // 253

  const t7_broll_tsmc = t6_sb_07a + d6_sb_07a;
  const d7_broll_tsmc = 60;

  const t8_vo00 = t7_broll_tsmc + d7_broll_tsmc;
  const d8_vo00 = 1070;

  const t9_title = t8_vo00 + d8_vo00;
  const d9_title = 180;

  // Title Slam Spring at the end of trailer
  const titleFrame = Math.max(0, frame - t9_title);
  const titleSpring = spring({
    frame: titleFrame,
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#000000', overflow: 'hidden' }}>
      {/* ---------------------------------------------------------------- */}
      {/* BEAT 1: ARCHIVAL CLEANROOM OPENING (Frames 0 to 60)               */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t0_teaser} durationInFrames={d0_teaser}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_cleanroom_silicon)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(10,14,23,0.3) 0%, rgba(5,8,15,0.85) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 48,
              left: 48,
              backgroundColor: 'rgba(12, 17, 28, 0.65)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 8,
              padding: '10px 20px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              fontWeight: 800,
              color: '#1FD7E5',
              letterSpacing: '0.14em',
            }}
          >
            [CLASSIFIED // U.S. DEPT OF COMMERCE]
          </div>
        </div>
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* SOUNDBITE 1: BLOOMBERG OUST                                       */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t1_sb_01a} durationInFrames={d1_sb_01a}>
        <SoundbitePlayer
          soundbite={SOUNDBITES.sb_01a}
          durationInFrames={d1_sb_01a}
        />
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* RAPID CUT 1: PARIS ARRIVAL FLASHBULBS                             */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t2_broll_paris} durationInFrames={d2_broll_paris}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_paris_arrival)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)',
            }}
          />
        </div>
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* SOUNDBITE 2: EMILY CHANG SPY SMEAR                                */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t3_sb_01b} durationInFrames={d3_sb_01b}>
        <SoundbitePlayer
          soundbite={SOUNDBITES.sb_01b}
          durationInFrames={d3_sb_01b}
        />
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* RAPID CUT 2: BLOOMBERG -$312B CRASH                              */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t4_broll_crash} durationInFrames={d4_broll_crash}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_bloomberg_crash)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* SOUNDBITE 3: DONALD TRUMP ON AIR FORCE ONE                        */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t5_sb_02} durationInFrames={d5_sb_02}>
        <SoundbitePlayer
          soundbite={SOUNDBITES.sb_02}
          durationInFrames={d5_sb_02}
        />
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* SOUNDBITE 4: JENSEN "JUST AS I CAN BE FIRED"                     */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t6_sb_07a} durationInFrames={d6_sb_07a}>
        <SoundbitePlayer
          soundbite={SOUNDBITES.sb_07a}
          durationInFrames={d6_sb_07a}
        />
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* BEAT 3: ARCHIVAL TSMC CLEANROOM LITHOGRAPHY                       */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t7_broll_tsmc} durationInFrames={d7_broll_tsmc}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_cleanroom_silicon)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(10,14,23,0.2) 0%, rgba(5,8,15,0.75) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 48,
              left: 48,
              backgroundColor: 'rgba(12, 17, 28, 0.65)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 8,
              padding: '10px 20px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
              fontWeight: 800,
              color: '#DABB90',
              letterSpacing: '0.14em',
            }}
          >
            TSMC ADVANCED PACKAGING // CoWoS-L WAFER FABRICATION
          </div>
        </div>
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* BEAT 4: CORE VOICEOVER + FLOATING TRANSPARENT HUD                */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t8_vo00} durationInFrames={d8_vo00}>
        {/* Voiceover Master Audio */}
        <Audio src={staticFile(ASSETS.audio.vo_00_trailer_hook)} volume={1.0} />

        {/* Backdrop: 100% Crisp Visible 1080p Headquarters Footage */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_nvidia_hq)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Floating Translucent Glass Headline HUD (100% Background Video Visibility) */}
        <TransparentHeadlineHUD />

        {/* Word-by-Word Synced Subtitles */}
        <WordSubtitles words={vo00Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ---------------------------------------------------------------- */}
      {/* BEAT 5: THEATRICAL TITLE SLAM                                    */}
      {/* ---------------------------------------------------------------- */}
      <Sequence from={t9_title} durationInFrames={d9_title}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#0A0E17',
            background:
              'radial-gradient(circle at center, rgba(30, 40, 65, 0.6) 0%, rgba(5, 8, 15, 0.98) 100%)',
            zIndex: 60,
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 24,
              fontWeight: 800,
              color: '#FFD700',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginBottom: 16,
              opacity: titleSpring,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [-20, 0])}px)`,
            }}
          >
            DREAMS UNTOLD INVESTIGATIVE SPECIAL
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 76,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.04em',
              textAlign: 'center',
              lineHeight: 1.08,
              maxWidth: 1500,
              opacity: titleSpring,
              transform: `scale(${interpolate(titleSpring, [0, 1], [0.85, 1.0])})`,
            }}
          >
            THEY TRIED TO DESTROY NVIDIA'S FOUNDER.
            <br />
            <span style={{ color: '#FF3B30' }}>IT BACKFIRED.</span>
          </div>
        </div>
      </Sequence>
    </div>
  );
};
