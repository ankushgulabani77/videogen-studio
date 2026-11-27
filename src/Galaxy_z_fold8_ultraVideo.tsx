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
  bg: '#080B10',
  fg: '#FFFFFF',
  primary: '#00E5FF',
  secondary: '#FF0075',
  cardBg: 'rgba(15, 23, 42, 0.85)',
  border: 'rgba(0, 229, 255, 0.3)',
};

const scenes = [
  {
    id: "scene_01",
    title: "UNFOLDING INNOVATION",
    narration: "Meet the Galaxy Z Fold8 Ultra, boasting a 7.6-inch Dynamic AMOLED display. Its hinge, perfected over 5 generations, enables a 15% weight reduction from its predecessor.",
    asset: "assets/screenshots/scene_01_samsung.png",
    durationSec: 15
  },
  {
    id: "scene_02",
    title: "POWERING THE FUTURE",
    narration: "Powered by a 4400mAh dual-cell battery, it supports up to 25W wired and 15W wireless charging, with AI optimizing battery health through smart schedules.",
    asset: "assets/screenshots/scene_02_techcrunch.png",
    durationSec: 20
  },
  {
    id: "scene_03",
    title: "PHOTOGRAPHY REDEFINED",
    narration: "Capture life in detail with a 50MP primary camera featuring OIS, enhanced Super Steady video, and software-driven multi-camera synergy for exceptional low-light performance.",
    asset: "assets/screenshots/scene_03_cnet.png",
    durationSec: 25
  },
  {
    id: "scene_04",
    title: "BUILT TO LAST",
    narration: "With an IPX8 rating and enhanced hinge sealing, it's more durable than ever. The fold is tested for up to 200,000 opens and closes.",
    asset: "assets/screenshots/scene_04_bbc.png",
    durationSec: 25
  },
  {
    id: "scene_05",
    title: "SEAMLESS MULTITASKING",
    narration: "One UI 6.1 enhances productivity with floating split-screen apps, intuitive drag-and-drop workflow, and precision S-Pen support.",
    asset: "assets/screenshots/scene_05_androidauthority.png",
    durationSec: 20
  },
  {
    id: "scene_06",
    title: "THE FOLDABLE REVOLUTION",
    narration: "The Galaxy Z Fold8 Ultra redefines mobile computing, bringing desktop-class power into your pocket.",
    asset: "assets/screenshots/scene_01_samsung.png",
    durationSec: 15
  }
];

const SceneComponent = ({ title, narration, asset, durationFrames }: { title: string; narration: string; asset: string; durationFrames: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Motion effects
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
      {/* Background Proof Screenshot with Ken Burns Motion */}
      <Img 
        src={staticFile(asset)} 
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale})`,
          opacity: 0.70
        }} 
      />

      {/* Cyber Neon Gradient Overlay */}
      <AbsoluteFill style={{
        background: `radial-gradient(circle at center, transparent 25%, ${theme.bg} 85%), linear-gradient(180deg, rgba(8,11,16,0.3) 0%, ${theme.bg} 100%)`
      }} />

      {/* Floating Cyberpunk Glass Card */}
      <div style={{
        position: 'absolute',
        bottom: 80,
        left: 80,
        right: 80,
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.border}`,
        borderRadius: 20,
        padding: '40px 50px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.7), 0 0 35px rgba(0, 229, 255, 0.25)',
        opacity,
        transform: `translateY(${cardTranslateY}px)`
      }}>
        <div style={{
          display: 'inline-block',
          backgroundColor: theme.primary,
          color: '#000000',
          fontSize: 14,
          fontWeight: 800,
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

export const Galaxy_z_fold8_ultraVideo = () => {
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
