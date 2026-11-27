import React from 'react';
import {
  Audio,
  OffthreadVideo,
  Sequence,
  staticFile,
} from 'remotion';
import { ASSETS } from '../constants';
import { Dave2DTranslucentTable } from '../components/Dave2DTranslucentTable';
import { WordSubtitles } from '../components/WordSubtitles';
import vo01Words from '../subtitles/vo_01_monopoly_scale.json';
import vo02Words from '../subtitles/vo_02_intel_boeing_warning.json';

export const Act1TrapScene: React.FC = () => {
  const VO01_FRAMES = 1601;
  const VO02_FRAMES = 792;

  const tableRows = [
    {
      label: 'Market Capitalization',
      nvidia: '$3.5 Trillion',
      rival: '$92B (Intel) / $220B (AMD)',
      verdict: '38X INTEL VALUATION',
    },
    {
      label: 'Global AI Training Share',
      nvidia: '92% Dominance',
      rival: '< 5% Total Combined',
      verdict: 'IRREVERSIBLE MOAT',
    },
    {
      label: 'Software Ecosystem',
      nvidia: 'CUDA (4.5M Devs)',
      rival: 'Fragmented APIs',
      verdict: '18-YEAR TECHNICAL LEAD',
    },
    {
      label: 'Management Hierarchy',
      nvidia: '50 Direct Reports',
      rival: 'Multi-layer Bureaucracy',
      verdict: 'FLAT FOUNDER EXECUTION',
    },
  ];

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0A0E17', overflow: 'hidden' }}>
      {/* ------------------------------------------------------------- */}
      {/* PART 1: THE $3.5T MONOPOLY WASHINGTON CANNOT CONTROL (VO 01)  */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={0} durationInFrames={VO01_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_01_monopoly_scale)} volume={1.0} />

        {/* First Half: Dave2D Translucent Spec Table over Authentic Cleanroom Video */}
        <Sequence from={0} durationInFrames={800}>
          <div style={{ position: 'absolute', inset: 0 }}>
            <OffthreadVideo
              src={staticFile(ASSETS.footage.broll_cleanroom_silicon)}
              volume={0}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <Dave2DTranslucentTable
            subtitle="THE SCALE WASHINGTON FEARS"
            title="GLOBAL AI INFRASTRUCTURE MARKET"
            rows={tableRows}
          />
        </Sequence>

        {/* Second Half: Nvidia Campus & DOJ Investigation Footage */}
        <Sequence from={800} durationInFrames={VO01_FRAMES - 800}>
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
                  'radial-gradient(circle at center, rgba(10,14,23,0.4) 30%, rgba(10,14,23,0.92) 100%)',
              }}
            />
            {/* DOJ Subpoena Alert Overlay */}
            <div
              style={{
                position: 'absolute',
                top: 56,
                right: 64,
                backgroundColor: 'rgba(139, 30, 30, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: 8,
                padding: '12px 24px',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div
                style={{
                  fontFamily: 'Courier New, monospace',
                  fontSize: 18,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  letterSpacing: '0.1em',
                }}
              >
                DOJ ANTITRUST INQUIRY // SUBPOENA SERVED
              </div>
            </div>
          </div>
        </Sequence>

        {/* Word-by-Word Subtitles */}
        <WordSubtitles words={vo01Words} startFrameOffset={0} fps={30} />
      </Sequence>

      {/* ------------------------------------------------------------- */}
      {/* PART 2: THE INTEL & BOEING CAUTIONARY TALE (VO 02)            */}
      {/* ------------------------------------------------------------- */}
      <Sequence from={VO01_FRAMES} durationInFrames={VO02_FRAMES}>
        <Audio src={staticFile(ASSETS.audio.vo_02_intel_boeing_warning)} volume={1.0} />

        <div style={{ position: 'absolute', inset: 0 }}>
          <OffthreadVideo
            src={staticFile(ASSETS.footage.broll_cleanroom)}
            volume={0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at center, rgba(5,8,15,0.4) 40%, rgba(5,8,15,0.95) 100%)',
            }}
          />

          {/* Warning Card: What Happens When You Oust Engineers */}
          <div
            style={{
              position: 'absolute',
              top: 80,
              left: 80,
              backgroundColor: 'rgba(10, 15, 25, 0.92)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderLeft: '6px solid #FF3B30',
              borderRadius: '0 16px 16px 0',
              padding: '24px 36px',
              maxWidth: 800,
            }}
          >
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: 800,
                color: '#FF3B30',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginBottom: 6,
              }}
            >
              HISTORICAL PRECEDENT
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 36,
                fontWeight: 900,
                color: '#FFFFFF',
                letterSpacing: '-0.02em',
                marginBottom: 8,
              }}
            >
              THE MBA DISASTER CYCLE
            </div>
            <div
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 20,
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.4,
              }}
            >
              Intel ousted engineers ➔ Lost mobile & fabs.
              <br />
              Boeing ousted engineers ➔ Planes failed mid-flight.
              <br />
              Ousting Jensen ➔ Guts America's only AI hardware flywheel.
            </div>
          </div>
        </div>

        {/* Word-by-Word Subtitles */}
        <WordSubtitles words={vo02Words} startFrameOffset={0} fps={30} />
      </Sequence>
    </div>
  );
};
