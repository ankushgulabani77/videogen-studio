import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { ASSETS, SOUNDBITES } from '../constants';
import { SoundbitePlayer } from '../components/SoundbitePlayer';
import { WordSubtitles } from '../components/WordSubtitles';
import vo09Words from '../subtitles/vo_09_fifty_reports.json';
import vo10Words from '../subtitles/vo_10_steve_jobs_warning.json';

export const Act4PalaceCoupScene: React.FC = () => {
  const VO09_FRAMES = 1431;
  const SB06_FRAMES = SOUNDBITES.sb_06.durationInFrames; // 1062
  const VO10_FRAMES = 600;

  const p1 = 0;
  const p2 = p1 + VO09_FRAMES;
  const p3 = p2 + SB06_FRAMES;

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0E17', overflow: 'hidden' }}>
      {/* ------------------------------------------------------------- */}
      {/* PART 1: THE RADICAL 50 DIRECT REPORTS SYSTEM (VO 09)          */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p1} durationInFrames={VO09_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_09_fifty_reports)} volume={1.0} />

        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_nvidia_hq)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(10,14,23,0.5) 30%, rgba(5,8,15,0.96) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: 72,
              left: 72,
              backgroundColor: 'rgba(10, 15, 25, 0.94)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #76B900',
              borderRadius: '0 16px 16px 0',
              padding: '28px 40px',
              maxWidth: 900,
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                color: '#76B900',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              RADICAL ORGANIZATIONAL ARCHITECTURE
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 38,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                marginBottom: 10,
              }}
            >
              50 DIRECT REPORTS · ZERO 1-ON-1S
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 20,
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.5,
              }}
            >
              • No executive suites or closed doors.
              <br />
              • Critical chip flaws debugged in the public cafeteria.
              <br />
              • All criticism delivered in front of the entire team so everyone learns together.
            </div>
          </div>
        </div>

        <WordSubtitles words={vo09Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 2: UNMUTED INTERVIEW: 50 DIRECT REPORTS DOCTRINE (SB 06) */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p2} durationInFrames={SB06_FRAMES}>
        <SoundbitePlayer soundbite={SOUNDBITES.sb_06} durationInFrames={SB06_FRAMES} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 3: THE STEVE JOBS 1985 WARNING (VO 10)                   */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p3} durationInFrames={VO10_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_10_steve_jobs_warning)} volume={1.0} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background:
              'radial-gradient(circle at center, rgba(30, 25, 40, 0.8) 0%, rgba(5, 5, 12, 0.98) 100%)',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              color: '#FFD700',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            THE LESSON WALL STREET FORGOT
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 24,
            }}
          >
            APPLE 1985 vs NVIDIA TODAY
          </div>
          <div
            style={{
              backgroundColor: 'rgba(15, 12, 22, 0.92)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 16,
              padding: '24px 36px',
              maxWidth: 960,
              textAlign: 'center',
              lineHeight: 1.5,
              fontSize: 22,
              color: 'rgba(255, 255, 255, 0.85)',
            }}
          >
            John Sculley replaced Steve Jobs with MBA spreadsheets. Apple nearly went bankrupt.
            <br />
            <span style={{ color: '#FF3B30', fontWeight: 800 }}>
              You cannot fire the soul of a company and expect the engineering to survive.
            </span>
          </div>
        </div>

        <WordSubtitles words={vo10Words} startFrameOffset={0} fps={30} />
      </Sequence>
    </div>
  );
};
