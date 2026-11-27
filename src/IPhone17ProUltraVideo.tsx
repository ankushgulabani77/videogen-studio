import React from 'react';
import { AbsoluteFill, Audio, Video, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from 'remotion';

const FPS = 60;

// Dynamic Counter Component for Apple-style numeric readouts
const AppleCounter: React.FC<{
  target: number;
  prefix?: string;
  suffix?: string;
  frame: number;
  decimals?: number;
}> = ({ target, prefix = '', suffix = '', frame, decimals = 0 }) => {
  const spr = spring({ frame, fps: FPS, config: { damping: 20, stiffness: 100 } });
  const val = interpolate(spr, [0, 1], [0, target]) as number;
  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString();

  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
      <span style={{ fontSize: '72px', fontWeight: 800, color: '#FFFFFF', letterSpacing: '-1px' }}>
        {prefix}{formatted}
      </span>
      <span style={{ fontSize: '28px', fontWeight: 600, color: '#0A84FF', letterSpacing: '0.5px' }}>
        {suffix}
      </span>
    </div>
  );
};

// Apple-Style Glassmorphic Spec Card
const AppleGlassCard: React.FC<{
  title: string;
  statPill: string;
  counterTarget: number;
  counterPrefix?: string;
  counterSuffix?: string;
  decimals?: number;
  frame: number;
  duration: number;
}> = ({ title, statPill, counterTarget, counterPrefix, counterSuffix, decimals = 0, frame, duration }) => {
  const spr = spring({ frame, fps: FPS, config: { damping: 14 } });
  const entrance = interpolate(spr, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [duration - 20, duration], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.min(entrance, exit);
  const translateY = interpolate(opacity, [0, 1], [30, 0]);

  return (
    <AbsoluteFill
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'flex-start',
        paddingLeft: '100px',
        paddingBottom: '100px',
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: 'none',
      }}
    >
      {/* Dynamic Numeric Counter */}
      <div style={{ marginBottom: '16px' }}>
        <AppleCounter
          target={counterTarget}
          prefix={counterPrefix}
          suffix={counterSuffix}
          frame={frame}
          decimals={decimals}
        />
      </div>

      {/* Main Glass Card */}
      <div
        style={{
          background: 'rgba(0, 0, 0, 0.45)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '20px',
          padding: '24px 36px',
          boxShadow: '0 0 24px rgba(10, 132, 255, 0.3)',
          maxWidth: '800px',
        }}
      >
        <div
          style={{
            fontSize: '36px',
            fontWeight: 700,
            color: '#FFFFFF',
            marginBottom: '12px',
            letterSpacing: '-0.5px',
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: 'inline-block',
            background: 'rgba(10, 134, 255, 0.2)',
            border: '1px solid #0A84FF',
            borderRadius: '100px',
            padding: '6px 18px',
            fontSize: '15px',
            fontWeight: 600,
            color: '#0A84FF',
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
          }}
        >
          {statPill}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene Wrapper
const Scene: React.FC<{
  videoFile: string;
  audioFile: string;
  title: string;
  statPill: string;
  counterTarget: number;
  counterPrefix?: string;
  counterSuffix?: string;
  decimals?: number;
  durationFrames: number;
}> = ({ videoFile, audioFile, title, statPill, counterTarget, counterPrefix, counterSuffix, decimals = 0, durationFrames }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#000000' }}>
      {/* 100% CLEAN & CRISP BACKGROUND VIDEO (NO BLUR, NO DARK OVERLAY) */}
      <Video
        src={staticFile(`assets/youtube/${videoFile}`)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        muted
      />

      {/* Voiceover Audio */}
      <Audio src={staticFile(audioFile)} />

      {/* Apple-style Glassmorphism HUD Overlay */}
      <AppleGlassCard
        title={title}
        statPill={statPill}
        counterTarget={counterTarget}
        counterPrefix={counterPrefix}
        counterSuffix={counterSuffix}
        decimals={decimals}
        frame={frame}
        duration={durationFrames}
      />
    </AbsoluteFill>
  );
};

export const IPhone17ProUltraVideo: React.FC = () => {
  const scenes = [
    {
      videoFile: 'yt_titanium_reveal.mp4',
      audioFile: 'assets/audio/scene_01.mp3',
      title: 'Liquid Titanium Unibody',
      statPill: 'Grade-5 Titanium • 6.9" LTPO • 120Hz ProMotion',
      counterTarget: 6.9,
      counterSuffix: 'inch Display',
      decimals: 1,
      durationSec: 10,
    },
    {
      videoFile: 'yt_chip_bionic.mp4',
      audioFile: 'assets/audio/scene_02.mp3',
      title: 'A19 Pro Bionic & Quantum NPU',
      statPill: '6-Core CPU • 10-Core GPU • 3nm Silicon',
      counterTarget: 35,
      counterSuffix: 'TOPS Neural Engine',
      decimals: 0,
      durationSec: 10,
    },
    {
      videoFile: 'yt_camera_periscope.mp4',
      audioFile: 'assets/audio/scene_03.mp3',
      title: 'Periscope Telephoto System',
      statPill: '5x Optical Zoom • f/2.8 • 8K Spatial Video',
      counterTarget: 5,
      counterSuffix: 'x Optical Zoom',
      decimals: 0,
      durationSec: 10,
    },
    {
      videoFile: 'yt_battery_magsafe.mp4',
      audioFile: 'assets/audio/scene_04.mp3',
      title: 'iPhone 17 Pro Ultra',
      statPill: '5000 mAh Si-C • 30W MagSafe • Available Nov 2025',
      counterTarget: 1399,
      counterPrefix: '$',
      counterSuffix: 'Starting Price',
      decimals: 0,
      durationSec: 10,
    },
  ];

  let fromFrame = 0;
  const sequences = scenes.map((s, idx) => {
    const durationFrames = s.durationSec * FPS;
    const seq = (
      <Sequence key={idx} from={fromFrame} durationInFrames={durationFrames}>
        <Scene
          videoFile={s.videoFile}
          audioFile={s.audioFile}
          title={s.title}
          statPill={s.statPill}
          counterTarget={s.counterTarget}
          counterPrefix={s.counterPrefix}
          counterSuffix={s.counterSuffix}
          decimals={s.decimals}
          durationFrames={durationFrames}
        />
      </Sequence>
    );
    fromFrame += durationFrames;
    return seq;
  });

  return (
    <div style={{ width: '100%', height: '100%', background: '#000000', fontFamily: "'Inter', sans-serif" }}>
      {sequences}
    </div>
  );
};
