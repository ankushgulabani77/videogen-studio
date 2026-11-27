import React from 'react';
import { useCurrentFrame, Img, staticFile, Audio } from 'remotion';

const HOOK_FILES = [
  'hook_01_fink_davos.jpg',
  'hook_02_sec_10k.jpg',
  'hook_03_lehman_collapse.jpg',
  'hook_04_aladdin_matrix.jpg',
  'hook_05_paris_protest.jpg',
  'hook_06_modi_meeting.jpg',
  'hook_07_black_monday_1987.jpg',
  'hook_08_sp500_ownership.jpg',
  'hook_09_texas_boycott.jpg',
  'hook_10_airline_monopoly.jpg',
  'hook_11_us_capitol_hearing.jpg',
  'hook_12_power_grid_deal.jpg',
  'hook_13_fink_portrait_close.jpg',
  'hook_14_hudson_yards_sign.jpg',
  'hook_15_impact_title.jpg',
];

const FRAMES_PER_IMAGE = 8; // ~0.26s per cut for tick-tick-tick rapid sequence

export const RapidHookMontage: React.FC = () => {
  const frame = useCurrentFrame();
  const currentIndex = Math.min(
    HOOK_FILES.length - 1,
    Math.floor(frame / FRAMES_PER_IMAGE)
  );
  const currentFile = HOOK_FILES[currentIndex];
  const frameInSlice = frame % FRAMES_PER_IMAGE;
  const zoom = 1.0 + (frameInSlice / FRAMES_PER_IMAGE) * 0.05;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#000000',
        overflow: 'hidden',
      }}
    >
      {/* Play mechanical tick audio on every cut */}
      {frameInSlice === 0 && frame < HOOK_FILES.length * FRAMES_PER_IMAGE && (
        <Audio src={staticFile('blackrock/audio/camera_shutter_tick.wav')} volume={0.4} />
      )}

      {/* Flashing Image */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${zoom})`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(`blackrock/hook_images/${currentFile}`)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    </div>
  );
};
