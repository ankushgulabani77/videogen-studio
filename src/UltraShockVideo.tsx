import React, { useMemo } from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { Box, Stars } from '@react-three/drei';
import * as THREE from 'three';

// A simple component to render a title
const Title: React.FC<{titleText: string}> = ({titleText}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scale = spring({
    frame: frame - 10,
    fps,
    config: {
      damping: 200,
    }
  });

  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <h1 style={{
    fontFamily: 'Arial, Helvetica, sans-serif',
    fontSize: '100px',
    color: 'white',
    textAlign: 'center',
    opacity: opacity,
    transform: `scale(${scale})`,
    textShadow: '0 0 20px #fff, 0 0 30px #0ff, 0 0 40px #0ff',
  }}>{titleText}</h1>;
}

// Scene 1: Glitching Text
const GlitchTextScene: React.FC = () => {
    const frame = useCurrentFrame();
    const text = "ULTRASHOCK";

    const glitch1 = Math.max(0, Math.sin(frame * 1.1) * 10 - 8);
    const glitch2 = Math.max(0, Math.sin(frame * 1.5 + 1) * 10 - 8);

    const textStyle: React.CSSProperties = {
        fontFamily: "'Arial Black', Gadget, sans-serif",
        fontSize: '120px',
        fontWeight: 900,
        color: 'white',
        textAlign: 'center',
        position: 'absolute',
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    };

    return (
        <AbsoluteFill style={{ backgroundColor: 'black' }}>
            <div style={{ ...textStyle, opacity: 0.5,
                transform: `translateX(${interpolate(frame, [0, 40], [-10, 10])}px)
                            translateY(${interpolate(frame, [0, 40], [5, -5])}px)`,
                textShadow: '0 0 20px #f0f, 0 0 40px #f0f',
                clipPath: `inset(${glitch1}% 0 ${glitch2}% 0)`,
            }}>
                {text}
            </div>
            <div style={{ ...textStyle, opacity: 0.5,
                transform: `translateX(${interpolate(frame, [0, 40], [10, -10])}px)
                            translateY(${interpolate(frame, [0, 40], [-5, 5])}px)`,
                textShadow: '0 0 20px #0ff, 0 0 40px #0ff',
                clipPath: `inset(${glitch2}% 0 ${glitch1}% 0)`,
             }}>
                {text}
            </div>
            <div style={{...textStyle, textShadow: '0 0 5px #fff' }}>
                {text}
            </div>
        </AbsoluteFill>
    )
}

// Scene 2: 3D Cube
const CubeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const anim = spring({
    frame,
    fps,
    config: {
      damping: 200,
    }
  });

  return (
    <AbsoluteFill style={{backgroundColor: 'black'}}>
       <ThreeCanvas width={width} height={height} gl={{ alpha: true }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <Stars />
        <Box args={[anim * 2, anim * 2, anim * 2]} rotation-x={frame*0.01} rotation-y={frame*0.02}>
          <meshStandardMaterial color="hotpink" />
        </Box>
      </ThreeCanvas>
    </AbsoluteFill>
  );
}


export const UltraShockVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#111' }}>
      <Sequence from={0} durationInFrames={60}>
        <GlitchTextScene />
      </Sequence>
      <Sequence from={60} durationInFrames={120}>
        <CubeScene />
      </Sequence>
       <Sequence from={180} durationInFrames={60}>
        <AbsoluteFill style={{backgroundColor: 'black', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <Title titleText="REMOTION ROCKS" />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
