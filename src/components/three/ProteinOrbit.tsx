// src/components/three/ProteinOrbit.tsx
import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCurrentFrame, useVideoConfig } from 'remotion';

// ── Inner mesh with custom GLSL displacement + rim lighting ─────────────────
const ProteinMesh: React.FC<{ color?: string }> = ({ color = '#38d9c0' }) => {
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const { fps } = useVideoConfig();
  const frame   = useCurrentFrame();

  const geo = useMemo(() => new THREE.IcosahedronGeometry(1, 6), []);

  const uniforms = useMemo(
    () => ({
      u_time:   { value: 0 },
      u_colorA: { value: new THREE.Color(color) },
      u_colorB: { value: new THREE.Color('#0a1120') },
      u_glow:   { value: 0.9 },
    }),
    [color]
  );

  const vert = `
    varying vec3 vNormal;
    uniform float u_time;
    float snoise(vec3 p){ return sin(p.x)*sin(p.y)*sin(p.z); }
    void main() {
      vNormal = normal;
      float n = snoise(position * 2.0 + vec3(u_time * 0.8));
      vec3 displaced = position + normal * n * 0.12;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
    }
  `;

  const frag = `
    varying vec3 vNormal;
    uniform vec3 u_colorA;
    uniform vec3 u_colorB;
    uniform float u_glow;
    void main() {
      vec3 n     = normalize(vNormal);
      float shade = 0.5 + 0.5 * n.z;
      vec3 base   = mix(u_colorB, u_colorA, shade);
      float rim   = pow(1.0 - max(0.0, dot(n, vec3(0.0, 0.0, 1.0))), 2.0);
      vec3 col    = base + rim * u_glow * vec3(0.3, 1.0, 0.8);
      gl_FragColor = vec4(col, 0.94);
    }
  `;

  // Sync shader time to Remotion frame (deterministic, not requestAnimationFrame)
  useFrame(() => {
    if (matRef.current) {
      matRef.current.uniforms.u_time.value = frame / fps;
    }
  });

  return (
    <mesh geometry={geo} rotation={[0.6, 0.2, 0]}>
      <shaderMaterial
        ref={matRef}
        args={[{ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true }]}
      />
    </mesh>
  );
};

// ── Rotates the group deterministically from frame time ─────────────────────
const SceneRotator: React.FC<{
  target: React.RefObject<THREE.Group | null>;
  speed: number;
  time: number;
}> = ({ target, speed, time }) => {
  useFrame(() => {
    if (!target.current) return;
    target.current.rotation.y = time * speed * 2.0;
    target.current.rotation.x = 0.2 + 0.1 * Math.sin(time * speed * 1.2);
  });
  return null;
};

// ── Public export ────────────────────────────────────────────────────────────
export const ProteinOrbit: React.FC<{
  color?: string;
  style?: React.CSSProperties;
  speed?: number; // radians per second
}> = ({ color = '#38d9c0', style, speed = 0.35 }) => {
  const group   = useRef<THREE.Group>(null!);
  const { fps } = useVideoConfig();
  const frame   = useCurrentFrame();
  const t       = frame / fps;

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', ...style }}>
      <Canvas
        gl={{ antialias: true, alpha: true }}
        camera={{ fov: 45, near: 0.1, far: 100, position: [0, 0, 4.5] }}
        dpr={1.25}
      >
        <group ref={group}>
          <ProteinMesh color={color} />
          <pointLight position={[3, 3, 3]} intensity={1.2} color={color} />
          <ambientLight intensity={0.25} />
        </group>
        <SceneRotator target={group} speed={speed} time={t} />
      </Canvas>
    </div>
  );
};
