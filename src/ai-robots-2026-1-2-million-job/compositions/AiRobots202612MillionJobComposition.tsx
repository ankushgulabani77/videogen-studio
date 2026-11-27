import React from 'react';
import { Img, AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
const transcript = [
  { id: 1, text: "AI Robots will take over by 2026", startFrame: 0, endFrame: 600 },
  { id: 2, text: "Millions of jobs are at stake", startFrame: 600, endFrame: 1200 },
  { id: 3, text: "But humans will adapt and thrive", startFrame: 1200, endFrame: 1800 }
];

const BackgroundPlateSequence: React.FC = () => {
  return <Img src={require("../assets/robot_sample.jpg")} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />;
};

const SceneContent: React.FC = () => {
  const frame = useCurrentFrame();
  const facts = transcript as Array<{id:number; text:string; startFrame:number; endFrame:number}>;
  const currentFact = facts.find(f => frame >= f.startFrame && frame < f.endFrame) || facts[0];
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: '#fff',
      fontSize: 24,
      textAlign: 'center',
      padding: 20,
      maxWidth: '80%',
    }}>
      {currentFact.text}
    </div>
  );
};

const FlashWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const facts = transcript as Array<{id:number; text:string; startFrame:number; endFrame:number}>;
  const transitions = facts.map(f => f.startFrame);
  let opacity = 0;
  transitions.forEach(t => {
    const diff = Math.abs(frame - t);
    if (diff < 10) {
      const flash = interpolate(frame, [t, t + 10], [1, 0]);
      opacity = Math.max(opacity, flash);
    }
  });
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: '#fff',
      opacity,
      pointerEvents: 'none',
    }} />
  );
};

const CaptionLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const facts = transcript as Array<{id:number; text:string; startFrame:number; endFrame:number}>;
  const currentFact = facts.find(f => frame >= f.startFrame && frame < f.endFrame) || facts[0];
  const { startFrame, endFrame, text } = currentFact;
  const progress = frame < startFrame ? 0 : frame > endFrame ? 1 : (frame - startFrame) / (endFrame - startFrame);
  const words = text.split(' ');
  const wordIndex = Math.floor(progress * words.length);
  const currentWord = words[wordIndex] || '';
  return (
    <div style={{
      position: 'absolute',
      top: '60%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: '#0ff',
      fontSize: 28,
      fontWeight: 'bold',
      textAlign: 'center',
    }}>
      {currentWord}
    </div>
  );
};

const SafeAreaOverlay: React.FC = () => (
  <div style={{
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    color: '#0ff',
    padding: '8px 12px',
    borderRadius: 4,
    fontSize: 16,
  }}>
    AI Robots 2026
  </div>
);

export const AiRobots202612MillionJobComposition: React.FC = () => {
  const { width, height } = useVideoConfig();
  return (
    <>
      <BackgroundPlateSequence />
      <Sequence>
        <SceneContent />
      </Sequence>
      <FlashWipe />
      <CaptionLayer />
      <SafeAreaOverlay />
    </>
  );
}