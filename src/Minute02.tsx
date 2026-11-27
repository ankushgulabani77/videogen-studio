import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, interpolate } from 'remotion';
import { Grade, VideoCut, Grain, Vignette, Captions } from './components/Shared';
import { ProofInsert } from './components/ProofInsert';
import { ChapterTitle } from './components/ChapterTitle';
import {
  SplitScreenDuel,
  GlassRadarPanel,
  KineticTypeReveal,
  MontageConvergence,
  ChapterWipe,
} from './components/Motifs02';
import { EndCard } from './components/EndCard';
import edl from './data/segment02.edl.json';
import captionLines from './data/segment02.captions.json';

const OverlayForBeat: React.FC<{ overlay: any }> = ({ overlay }) => {
  switch (overlay.type) {
    case 'splitScreenDuel':
      return <SplitScreenDuel {...overlay} />;
    case 'glassRadar':
      return (
        <GlassRadarPanel
          title={overlay.title}
          citation={overlay.citation}
          startLabel={overlay.startLabel}
          endLabel={overlay.endLabel}
          panelHeightPct={overlay.panelHeightPct}
        />
      );
    case 'kineticType':
      return (
        <KineticTypeReveal
          leadIn={overlay.leadIn}
          leadInAt={overlay.leadInAt}
          question={overlay.question}
          questionAt={overlay.questionAt}
          wordStagger={overlay.wordStagger}
        />
      );
    case 'montageConvergence':
      return <MontageConvergence {...overlay} />;
    default:
      return null;
  }
};

// Smooth piecewise-linear volume envelope
const musicVolumeAt = (frame: number) =>
  interpolate(
    frame,
    [0, 15, 580, 610, 1190, 1220, 1850, 1882, 2152, 2182],
    [0, 0.07, 0.085, 0.10, 0.11, 0.11, 0.05, 0.15, 0.15, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

export const Minute02: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      <Audio src={staticFile(edl.voFile)} volume={1} />
      <Audio src={staticFile(edl.musicFile)} volume={(f) => musicVolumeAt(f)} />

      {edl.beats.map((beat: any) => (
        <React.Fragment key={beat.id}>
          {beat.videoCuts && (
            <Grade extraFilter={beat.gradeFilter}>
              {beat.videoCuts.map((cut: any) => (
                <Sequence key={cut.id} from={cut.start} durationInFrames={cut.durationInFrames}>
                  <VideoCut src={cut.video} durationInFrames={cut.durationInFrames} direction={cut.direction} intensity={cut.intensity} />
                </Sequence>
              ))}
            </Grade>
          )}

          <Sequence from={beat.start} durationInFrames={beat.durationInFrames}>
            {beat.videoCuts ? (
              <OverlayForBeat overlay={beat.overlay} />
            ) : (
              <Grade extraFilter={beat.gradeFilter}>
                <OverlayForBeat overlay={beat.overlay} />
              </Grade>
            )}

            {beat.chapterTitle && (
              <ChapterTitle number={beat.chapterTitle.number} title={beat.chapterTitle.title} />
            )}

            {beat.proof && (
              <ProofInsert
                imgPath={beat.proof.imgPath}
                citation={beat.proof.citation}
                highlightTopPct={beat.proof.highlightTopPct}
                showAt={beat.proof.showAt}
                holdFrames={beat.proof.holdFrames}
                side={beat.proof.side}
              />
            )}
          </Sequence>
        </React.Fragment>
      ))}

      {edl.beats.slice(1).map((beat: any) => (
        <ChapterWipe key={`wipe-${beat.id}`} peakFrame={beat.start} />
      ))}
      
      <Sequence from={1882} durationInFrames={300}>
        <EndCard />
      </Sequence>

      <Captions lines={captionLines as any} />
      <Vignette />
      <Grain />
    </AbsoluteFill>
  );
};
