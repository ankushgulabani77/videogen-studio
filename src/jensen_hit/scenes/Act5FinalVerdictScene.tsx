import React from 'react';
import { Audio, OffthreadVideo, Sequence, staticFile } from 'remotion';
import { ASSETS, SOUNDBITES } from '../constants';
import { SoundbitePlayer } from '../components/SoundbitePlayer';
import { WordSubtitles } from '../components/WordSubtitles';
import vo11Words from '../subtitles/vo_11_blackwell_engineering.json';
import vo12Words from '../subtitles/vo_12_final_verdict.json';

export const Act5FinalVerdictScene: React.FC = () => {
  const VO11_FRAMES = 1568;
  const SB08_FRAMES = SOUNDBITES.sb_08.durationInFrames; // 767
  const VO12_FRAMES = 672;

  const p1 = 0;
  const p2 = p1 + VO11_FRAMES;
  const p3 = p2 + SB08_FRAMES;

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0E17', overflow: 'hidden' }}>
      {/* ------------------------------------------------------------- */}
      {/* PART 1: THE BLACKWELL 208B TRANSISTOR MIRACLE (VO 11)         */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p1} durationInFrames={VO11_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_11_blackwell_engineering)} volume={1.0} />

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
                'radial-gradient(circle at center, rgba(10,14,23,0.4) 30%, rgba(5,8,15,0.96) 100%)',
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
              PHYSICAL SILICON MASTERY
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
              BLACKWELL B200 · 208 BILLION TRANSISTORS
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 20,
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.5,
              }}
            >
              • Dual-die silicon package fused via 10TB/sec NVLink interconnect.
              <br />
              • Cuts AI data center energy consumption by 25X.
              <br />
              • 30 years of engineering scar tissue that cannot be copied by MBAs.
            </div>
          </div>
        </div>

        <WordSubtitles words={vo11Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 2: UNMUTED COMMENCEMENT: CALTECH 2024 SUPERPOWER (SB 08) */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p2} durationInFrames={SB08_FRAMES}>
        <SoundbitePlayer soundbite={SOUNDBITES.sb_08} durationInFrames={SB08_FRAMES} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 3: THE FINAL VERDICT & TRIUMPHANT RESOLVE (VO 12)        */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={p3} durationInFrames={VO12_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_12_final_verdict)} volume={1.0} />

        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_crowd)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(10,14,23,0.3) 30%, rgba(5,8,15,0.92) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: 72,
              left: 72,
              backgroundColor: 'rgba(10, 15, 25, 0.94)',
              border: '1px solid rgba(255, 215, 0, 0.4)',
              borderLeft: '6px solid #FFD700',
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
                color: '#FFD700',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              FINAL VERDICT
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 42,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                marginBottom: 10,
              }}
            >
              YOU CANNOT CANCEL A FOUNDER WHO LOVES SUFFERING
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 22,
                color: 'rgba(255, 255, 255, 0.85)',
                lineHeight: 1.5,
              }}
            >
              Jensen Huang built Nvidia one clean plate at a time.
              <br />
              <span style={{ color: '#FFD700', fontWeight: 800 }}>
                And as long as he is breathing, the throne is his.
              </span>
            </div>
          </div>
        </div>

        <WordSubtitles words={vo12Words} startFrameOffset={0} fps={30} />
      </Sequence>
    </div>
  );
};
