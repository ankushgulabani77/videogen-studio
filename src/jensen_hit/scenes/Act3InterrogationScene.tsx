import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { ASSETS, SOUNDBITES } from '../constants';
import { SoundbitePlayer } from '../components/SoundbitePlayer';
import { FinancialFlowchartHUD } from '../components/FinancialFlowchartHUD';
import { WordSubtitles } from '../components/WordSubtitles';
import vo06Words from '../subtitles/vo_06_china_math.json';
import vo07Words from '../subtitles/vo_07_rd_flywheel.json';
import vo08Words from '../subtitles/vo_08_smuggling_myth.json';

export const Act3InterrogationScene: React.FC = () => {
  const BROLL_FRAMES = 60;
  const SB04_FRAMES = SOUNDBITES.sb_04.durationInFrames; // 215
  const SB05_FRAMES = SOUNDBITES.sb_05.durationInFrames; // 308
  const VO06_FRAMES = 554;
  const VO07_FRAMES = 950;
  const VO08_FRAMES = 730;

  const p1 = 0;
  const p2 = p1 + BROLL_FRAMES;
  const p3 = p2 + SB04_FRAMES;
  const p4 = p3 + SB05_FRAMES;
  const p5 = p4 + VO06_FRAMES;
  const p6 = p5 + VO07_FRAMES;

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0E17', overflow: 'hidden' }}>
      {/* ------------------------------------------------------------- */}
      {/* PART 1: PARIS ARRIVAL B-ROLL INTRO (Frames 0 to 60)           */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p1} durationInFrames={BROLL_FRAMES}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_paris_arrival)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 2: UNMUTED INTERVIEW: EMILY CHANG ON CHINA (SB 04)       */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p2} durationInFrames={SB04_FRAMES}>
        <SoundbitePlayer soundbite={SOUNDBITES.sb_04} durationInFrames={SB04_FRAMES} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 3: UNMUTED ANSWER: JENSEN HUANG ON PROSPERITY (SB 05)    */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p3} durationInFrames={SB05_FRAMES}>
        <SoundbitePlayer soundbite={SOUNDBITES.sb_05} durationInFrames={SB05_FRAMES} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 4: THE CHINA MATH & HUAWEI ASCEND 910C (VO 06)           */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p4} durationInFrames={VO06_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_06_china_math)} volume={1.0} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background:
              'radial-gradient(circle at center, rgba(30, 20, 25, 0.7) 0%, rgba(5, 5, 10, 0.98) 100%)',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              color: '#FF3B30',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            THE WASHINGTON DELUSION
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 48,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 24,
            }}
          >
            HUAWEI ASCEND 910C vs NVIDIA H20
          </div>
          <div
            style={{
              backgroundColor: 'rgba(15, 15, 25, 0.9)',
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
            China already trains 50% of the world's top AI researchers.
            <br />
            Banning Nvidia doesn't stop Chinese AI.
            <br />
            <span style={{ color: '#FFD700', fontWeight: 800 }}>
              It hands the entire multi-billion dollar market to Huawei.
            </span>
          </div>
        </div>

        <WordSubtitles words={vo06Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 5: FINANCIAL FLOWCHART HUD: THE R&D FLYWHEEL (VO 07)     */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p5} durationInFrames={VO07_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_07_rd_flywheel)} volume={1.0} />

        {/* Authentic Background Video (TSMC Cleanroom Silicon Wafer) */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_cleanroom_silicon)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <FinancialFlowchartHUD />

        <WordSubtitles words={vo07Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 6: THE SMUGGLING MYTH DEBUNKED (VO 08)                   */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p6} durationInFrames={VO08_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_08_smuggling_myth)} volume={1.0} />

        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_blackwell_rack)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(5,8,15,0.4) 30%, rgba(5,8,15,0.95) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: 80,
              left: 80,
              backgroundColor: 'rgba(10, 15, 25, 0.92)',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeft: '6px solid #FFD700',
              borderRadius: '0 16px 16px 0',
              padding: '28px 40px',
              maxWidth: 850,
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                color: '#FFD700',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              PHYSICAL REALITY vs MEDIA SMEAR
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
              YOU CANNOT SMUGGLE A 3,000 LB RACK
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 20,
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.5,
              }}
            >
              A single NVL72 server rack weighs 3,000 lbs, consumes 120kW of electrical power, and requires custom closed-loop liquid coolant manifolds.
              <br />
              The spy allegation was a calculated character assassination.
            </div>
          </div>
        </div>

        <WordSubtitles words={vo08Words} startFrameOffset={0} fps={30} />
      </Sequence>
    </div>
  );
};
