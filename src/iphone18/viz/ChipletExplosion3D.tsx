import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { Box, Sphere } from '@react-three/drei';

const ChipletGroup = () => {
  const frame = useCurrentFrame();
  
  // Calculate values directly from current frame (declarative, perfectly synced)
  const rotationY = frame * 0.01;
  const explodeProgress = Math.min(frame / 60, 1);
  const spread = explodeProgress * 2;

  return (
    <group rotation={[0, rotationY, 0]}>
      <Box args={[1, 1, 1]} position={[-spread, 0, 0]}>
        <meshStandardMaterial color="#00FFA3" />
      </Box>
      <Box args={[1, 1, 1]} position={[spread, 0, 0]}>
        <meshStandardMaterial color="#00D4FF" />
      </Box>
      <Box args={[1, 1, 1]} position={[0, spread, 0]}>
        <meshStandardMaterial color="#FF6B00" />
      </Box>
      <Sphere args={[0.7, 32, 32]} position={[0, -spread, 0]}>
        <meshStandardMaterial color="#FF006E" />
      </Sphere>
    </group>
  );
};

export const ChipletExplosion3D: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0A0B' }}>
      <ThreeCanvas width={1080} height={1920} camera={{ position: [0, 0, 10], fov: 40 }} style={{ width: '1080px', height: '1920px' }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <ChipletGroup />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
