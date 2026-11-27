import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { ASSETS, SOUNDBITES } from '../constants';
import { SoundbitePlayer } from '../components/SoundbitePlayer';
import { WordSubtitles } from '../components/WordSubtitles';
import vo03Words from '../subtitles/vo_03_reform_school.json';
import vo04Words from '../subtitles/vo_04_cuda_bet.json';
import vo05Words from '../subtitles/vo_05_stock_crash_alexnet.json';

export const Act2DishwasherScene: React.FC = () => {
  const VO03_FRAMES = 797;
  const SB03_FRAMES = SOUNDBITES.sb_03.durationInFrames; // 632
  const VO04_FRAMES = 826;
  const VO05_FRAMES = 1675;

  const p1 = 0;
  const p2 = p1 + VO03_FRAMES;
  const p3 = p2 + SB03_FRAMES;
  const p4 = p3 + VO04_FRAMES;

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0E17', overflow: 'hidden' }}>
      {/* ------------------------------------------------------------- */}
      {/* PART 1: THE REFORM SCHOOL & DENNY'S DISHWASHER (VO 03)        */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p1} durationInFrames={VO03_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_03_reform_school)} volume={1.0} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background:
              'radial-gradient(circle at center, rgba(30, 25, 20, 0.8) 0%, rgba(5, 5, 8, 0.98) 100%)',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 20,
              fontWeight: 800,
              color: '#FFD700',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 12,
            }}
          >
            ORIGIN OF THE CHIP ARCHITECT
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              textAlign: 'center',
              maxWidth: 1100,
              lineHeight: 1.15,
              marginBottom: 32,
            }}
          >
            ONEIDA BAPTIST REFORM INSTITUTE & DENNY'S DINER
          </div>
          <div
            style={{
              display: 'flex',
              gap: 24,
            }}
          >
            <div
              style={{
                backgroundColor: 'rgba(20, 20, 30, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: 12,
                padding: '16px 28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 16, color: '#FFD700', fontWeight: 700 }}>AGE 10</div>
              <div style={{ fontSize: 22, color: '#FFFFFF', fontWeight: 800 }}>TOBACCO FIELD LABOR</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(20, 20, 30, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: 12,
                padding: '16px 28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 16, color: '#FFD700', fontWeight: 700 }}>AGE 15</div>
              <div style={{ fontSize: 22, color: '#FFFFFF', fontWeight: 800 }}>DENNY'S DISHWASHER</div>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(20, 20, 30, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: 12,
                padding: '16px 28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 16, color: '#FFD700', fontWeight: 700 }}>STANDARD</div>
              <div style={{ fontSize: 22, color: '#FFFFFF', fontWeight: 800 }}>CLEANED TOILETS</div>
            </div>
          </div>
        </div>

        <WordSubtitles words={vo03Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 2: UNMUTED SOUNDBITE: JENSEN ON CLEANING TOILETS (SB 03) */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p2} durationInFrames={SB03_FRAMES}>
        <SoundbitePlayer soundbite={SOUNDBITES.sb_03} durationInFrames={SB03_FRAMES} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 3: THE 2006 CUDA SUICIDE MISSION (VO 04)                 */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p3} durationInFrames={VO04_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_04_cuda_bet)} volume={1.0} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background:
              'radial-gradient(circle at center, rgba(15, 30, 25, 0.7) 0%, rgba(5, 10, 8, 0.98) 100%)',
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 18,
              fontWeight: 800,
              color: '#76B900',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}
          >
            THE $10 BILLION GAMBLE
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
            THE 2006 CUDA BET THAT NEARLY KILLED NVIDIA
          </div>
          <div
            style={{
              backgroundColor: 'rgba(10, 15, 20, 0.9)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: 16,
              padding: '24px 36px',
              maxWidth: 900,
              textAlign: 'center',
              lineHeight: 1.5,
              fontSize: 22,
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            Jensen mandated CUDA hardware in every gaming GPU manufactured.
            <br />
            Added <span style={{ color: '#FF3B30', fontWeight: 800 }}>+20% cost</span> per chip.
            Almost zero developers used it for 6 years.
          </div>
        </div>

        <WordSubtitles words={vo04Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 4: THE 82% STOCK CRASH & ALEXNET 2012 (VO 05)            */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p4} durationInFrames={VO05_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_05_stock_crash_alexnet)} volume={1.0} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background:
              'radial-gradient(circle at center, rgba(35, 15, 20, 0.7) 0%, rgba(8, 5, 8, 0.98) 100%)',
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
            WALL STREET DEMANDED HIS FIRING
          </div>
          <div
            style={{
              fontFamily: 'Inter, system-ui, sans-serif',
              fontSize: 52,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: 28,
            }}
          >
            STOCK COLLAPSED -82% ➔ ALEXNET BREAKTHROUGH (2012)
          </div>

          <div
            style={{
              display: 'flex',
              gap: 32,
              maxWidth: 1200,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(15, 10, 15, 0.9)',
                border: '1px solid rgba(255, 59, 48, 0.4)',
                borderRadius: 16,
                padding: 28,
              }}
            >
              <div style={{ color: '#FF3B30', fontWeight: 800, fontSize: 16 }}>2008 CRISIS</div>
              <div style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 36, margin: '8px 0' }}>-82% CRASH</div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 18, lineHeight: 1.4 }}>
                Shareholders demanded board oust Jensen and strip CUDA to save margins. Jensen refused to blink.
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: 'rgba(10, 20, 15, 0.9)',
                border: '1px solid rgba(118, 185, 0, 0.4)',
                borderRadius: 16,
                padding: 28,
              }}
            >
              <div style={{ color: '#76B900', fontWeight: 800, fontSize: 16 }}>OCTOBER 2012 BREAKTHROUGH</div>
              <div style={{ color: '#FFFFFF', fontWeight: 900, fontSize: 36, margin: '8px 0' }}>ALEXNET WINS</div>
              <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 18, lineHeight: 1.4 }}>
                Alex Krizhevsky trained neural net on 2 Nvidia GPUs. Deep learning was born on CUDA hardware.
              </div>
            </div>
          </div>
        </div>

        <WordSubtitles words={vo05Words} startFrameOffset={0} fps={30} />
      </Sequence>
    </div>
  );
};
