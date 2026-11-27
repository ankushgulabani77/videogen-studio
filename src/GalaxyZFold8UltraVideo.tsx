import React from 'react';
import { AbsoluteFill, Audio, Video, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';

const FPS = 60;

const PillCard: React.FC<{
  overlayText: string;
  statPill: string;
  frame: number;
  duration: number;
}> = ({ overlayText, statPill, frame, duration }) => {
  const progress = spring({ frame, fps: FPS, config: { damping: 12 } });
  const entrance = interpolate(progress, [0, 0.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(progress, [duration - 0.3, duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.min(entrance, exit);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: '120px',
        opacity,
        transform: `translateY(${interpolate(opacity, [0, 1], [40, 0])}px)`,
      }}
    >
      <div
        style={{
          background: 'rgba(0,0,0,0.7)',
          border: '1px solid rgba(56,139,253,0.3)',
          borderRadius: '16px',
          padding: '16px 32px',
          marginBottom: '16px',
          textAlign: 'center',
          backdropFilter: 'none',
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            fontWeight: 800,
            fontSize: '28px',
            lineHeight: 1.2,
            color: '#FFFFFF',
            letterSpacing: '0.5px',
          }}
        >
          {overlayText}
        </div>
      </div>
      <div
        style={{
          background: 'rgba(56,139,253,0.15)',
          border: '1px solid #388BFD',
          borderRadius: '100px',
          padding: '8px 24px',
        }}
      >
        <div
          style={{
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            fontWeight: 700,
            fontSize: '14px',
            lineHeight: 1,
            color: '#388BFD',
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}
        >
          {statPill}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{
  videoFile: string;
  audioFile: string;
  overlayText: string;
  statPill: string;
  durationFrames: number;
}> = ({ videoFile, audioFile, overlayText, statPill, durationFrames }) => {
  const frame = useCurrentFrame();
  const config = useVideoConfig();

  return (
    <>
      <Video
        src={staticFile(`assets/youtube/${videoFile}`)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />
      <Audio src={staticFile(audioFile)} />
      <PillCard
        overlayText={overlayText}
        statPill={statPill}
        frame={frame}
        duration={durationFrames}
      />
    </>
  );
};

export const GalaxyZFold8UltraVideo: React.FC = () => {
  const scenes = [
    {
      videoFile: 'yt_galaxy_z_fold8__-r1vXapNEls.mp4',
      audioFile: 'assets/audio/scene_01.mp3',
      overlayText: '239g → 215g → ???',
      statPill: 'LIGHTEST FOLDABLE EVER',
      durationSec: 12,
    },
    {
      videoFile: 'yt_Np0BJIh1wt4.mp4',
      audioFile: 'assets/audio/scene_02.mp3',
      overlayText: 'GALAXY Z FOLD8 ULTRA',
      statPill: '7.9" UNFOLDED • 4.2mm THIN',
      durationSec: 14,
    },
    {
      videoFile: 'yt_wd3h2z_609k.mp4',
      audioFile: 'assets/audio/scene_03.mp3',
      overlayText: 'TITANIUM • CARBON FIBER • GORILLA ARMOR 2',
      statPill: 'MIL-STD-810H CERTIFIED',
      durationSec: 13,
    },
    {
      videoFile: 'yt_galaxy_z_fold8__ISW41OTHlhc.mp4',
      audioFile: 'assets/audio/scene_04.mp3',
      overlayText: '3-APP MULTI-WINDOW • 3000 NITS PEAK',
      statPill: '120Hz LTPO 2.0 INNER',
      durationSec: 14,
    },
    {
      videoFile: 'yt_8Hx2yvWSgs0.mp4',
      audioFile: 'assets/audio/scene_05.mp3',
      overlayText: '200MP • 50MP 3X • 50MP UW',
      statPill: 'S25 ULTRA SENSOR PARITY',
      durationSec: 12,
    },
    {
      videoFile: 'yt_95ubctXZwZE.mp4',
      audioFile: 'assets/audio/scene_06.mp3',
      overlayText: '$1,899 • PRE-ORDER TOMORROW',
      statPill: 'REPLACES 3 DEVICES',
      durationSec: 13,
    },
  ];

  let fromFrame = 0;
  const sequences = scenes.map((scene) => {
    const durationFrames = scene.durationSec * FPS;
    const seq = (
      <Sequence key={scene.videoFile} from={fromFrame} durationInFrames={durationFrames}>
        <Scene
          videoFile={scene.videoFile}
          audioFile={scene.audioFile}
          overlayText={scene.overlayText}
          statPill={scene.statPill}
          durationFrames={durationFrames}
        />
      </Sequence>
    );
    fromFrame += durationFrames;
    return seq;
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#000000',
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {sequences}
    </div>
  );
};