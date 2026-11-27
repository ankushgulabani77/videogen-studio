import React from 'react';
import { 
  staticFile, 
  Img, 
  AbsoluteFill, 
  Sequence, 
  interpolate, 
  spring, 
  useCurrentFrame, 
  useVideoConfig 
} from 'remotion';

const theme = {
  bg: '#0B0E14',
  fg: '#FFFFFF',
  primary: '#388BFD',
  secondary: '#F0883E',
  cardBg: 'rgba(28, 28, 46, 0.85)',
  border: 'rgba(56, 139, 253, 0.3)',
};

const scenes = [
  {
    id: "scene_01",
    title: "EARTH'S ENERGY CRISIS",
    narration: "Artificial intelligence is consuming electricity at an unprecedented scale. By 2030, terrestrial data centers could drain more power than entire developed nations.",
    asset: "assets/screenshots/scene_01_en.png",
    durationSec: 15
  },
  {
    id: "scene_02",
    title: "THE ORBITAL ADVANTAGE",
    narration: "In Low Earth Orbit, solar panels capture uninterrupted sunlight 24 hours a day without atmospheric interference, providing infinite clean power.",
    asset: "assets/screenshots/scene_02_nasa.png",
    durationSec: 20
  },
  {
    id: "scene_03",
    title: "FASTER THAN FIBER",
    narration: "Laser communication in the vacuum of space travels nearly 50% faster than light moving through terrestrial fiber optic cables, enabling sub-30 millisecond global latency.",
    asset: "assets/screenshots/scene_03_technologyreview.png",
    durationSec: 25
  },
  {
    id: "scene_04",
    title: "SOLVING RADIATION & HEAT",
    narration: "While cosmic radiation poses a challenge, SpaceX's Starship has cut launch costs by 95%, making heavy radiation shielding and giant thermal radiators economically viable.",
    asset: "assets/screenshots/scene_04_spacex.png",
    durationSec: 25
  },
  {
    id: "scene_05",
    title: "THE FIRST SPACE SERVERS",
    narration: "Companies like Axiom Space and LEOcloud are already testing edge compute nodes on the International Space Station, laying the groundwork for off-world cloud infrastructure.",
    asset: "assets/screenshots/scene_05_axiomspace.png",
    durationSec: 20
  },
  {
    id: "scene_06",
    title: "THE OFF-WORLD FUTURE",
    narration: "Shifting heavy AI processing to space preserves Earth's natural resources while unlocking limitless compute capacity for humanity's future.",
    asset: "assets/screenshots/scene_02_nasa.png",
    durationSec: 15
  }
];

const SceneComponent = ({ title, narration, asset, durationFrames }: { title: string; narration: string; asset: string; durationFrames: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const scale = interpolate(frame, [0, durationFrames], [1, 1.08], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  
  const cardY = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 120 }
  });
  const cardTranslateY = interpolate(cardY, [0, 1], [60, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg, overflow: 'hidden' }}>
      {/* Background Screenshot with Ken Burns motion */}
      <Img 
        src={staticFile(asset)} 
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          opacity: 0.65
        }} 
      />

      {/* Vignette & Color Overlay */}
      <AbsoluteFill style={{
        background: `radial-gradient(circle at center, transparent 30%, ${theme.bg} 90%), linear-gradient(180deg, rgba(11,14,20,0.4) 0%, ${theme.bg} 100%)`
      }} />

      {/* Floating Glass Content Card */}
      <div style={{
        position: 'absolute',
        bottom: 80,
        left: 80,
        right: 80,
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.border}`,
        borderRadius: 20,
        padding: '40px 50px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6), 0 0 30px rgba(56, 139, 253, 0.2)',
        opacity,
        transform: `translateY(${cardTranslateY}px)`
      }}>
        <div style={{
          display: 'inline-block',
          backgroundColor: theme.primary,
          color: theme.fg,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: 2,
          padding: '6px 14px',
          borderRadius: 6,
          marginBottom: 16,
          textTransform: 'uppercase'
        }}>
          {title}
        </div>

        <div style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: 28,
          lineHeight: 1.4,
          color: theme.fg,
          fontWeight: 500
        }}>
          {narration}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Space_data_centersVideo = () => {
  const { fps } = useVideoConfig();

  let currentFrameAcc = 0;

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      {scenes.map((sc) => {
        const fromFrame = currentFrameAcc;
        const durFrames = sc.durationSec * fps;
        currentFrameAcc += durFrames;

        return (
          <Sequence key={sc.id} from={fromFrame} durationInFrames={durFrames}>
            <SceneComponent 
              title={sc.title} 
              narration={sc.narration} 
              asset={sc.asset} 
              durationFrames={durFrames} 
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};