import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import { NvidiaPerspectiveCanvas } from './NvidiaPerspectiveCanvas';
import { JensenHeroWindow } from './JensenHeroWindow';
import { KineticShortSubtitles } from './KineticShortSubtitles';
import subtitlesData from './subtitles_rant_chunks.json';

// Total frames: 1,681 frames = 56.04s @ 30fps CFR (strictly < 60s for YouTube Shorts)
export const JENSEN_JOB_RANT_TOTAL_FRAMES = 1681;

export const JensenJobRantShortMaster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentSec = frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: '#070A10', overflow: 'hidden' }}>
      {/* Authentic NVIDIA Engineering Perspective Canvas (Zero top clutter) */}
      <NvidiaPerspectiveCanvas showTopHeader={false}>
        {/* ========================================================
            AUDIO ENGINE: 100% ORIGINAL JENSEN HUANG SPEECH (NO VO)
            ======================================================== */}
        {/* Subtle Ambient Soundtrack ducked under keynote */}
        <Audio
          src={staticFile('rtx5070_vs_4090_short/assets/audio/soundtrack.mp3')}
          volume={0.04}
        />

        {/* Master Jensen Speech: Normalized to -14 LUFS Broadcast Quality */}
        <Audio
          src={staticFile('rtx5070_vs_4090_short/assets/audio/jensen_job_rant_master.wav')}
          volume={1.0}
        />

        {/* ========================================================
            HERO VIDEO: JENSEN HUANG OCCUPIES 73% OF SCREEN HEIGHT
            From Y: 70px to Y: 1470px (1400px height, centered, zero Mac UI)
            ======================================================== */}
        <JensenHeroWindow
          videoSrc="rtx5070_vs_4090_short/assets/footage/jensen_job_rant_master.mp4"
          height={1400}
          top={70}
        />

        {/* ========================================================
            HUMAN CREATOR SUBTITLES: NO AI BOX, ELECTRIC GREEN + WHITE
            Phrased 2-3 words per burst, floating cleanly below hands at Y: 1290px
            ======================================================== */}
        <KineticShortSubtitles
          chunks={subtitlesData.chunks}
          currentSec={currentSec}
          top={1290}
        />

        {/* Studio watermark footer (clean & non-intrusive in safe zone) */}
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: 13,
            fontWeight: 700,
            color: 'rgba(255, 255, 255, 0.35)',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            zIndex: 30,
          }}
        >
          dreamsuntold.media • COMPUTEX 2026 KEYNOTE
        </div>
      </NvidiaPerspectiveCanvas>
    </AbsoluteFill>
  );
};
