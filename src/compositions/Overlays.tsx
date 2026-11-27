// src/compositions/Overlays.tsx
import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import { SECTIONS } from '../data/schedules';
import { KineticStaggeredTitle } from '../components/typography/KineticText';
import { FlowMap } from '../components/maps/FlowMap';
import { ParticleField } from '../components/particles/ParticleField';
import { ShaderCanvas } from '../components/shaders/ShaderCanvas';
import { SCANLINE_BLOOM, LIQUID_RIPPLE } from '../components/shaders/presets';
import { ProteinOrbit } from '../components/three/ProteinOrbit';

type OverlayItem = {
  id: number;     // section id anchor
  offset: number; // frames after section start
  duration: number;
  render: (s: (typeof SECTIONS)[number]) => React.ReactNode;
};

const get = (id: number) => SECTIONS.find((s) => s.id === id);

// ── All overlay beats across Parts 3, 4 & 5 ─────────────────────────────────
const OVERLAYS: OverlayItem[] = [

  // ── PART 3 — Kinetic Typography + Audio Reactivity ──────────────────────

  // Cold open "1969"
  {
    id: 1, offset: 12, duration: 80,
    render: (s) => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <KineticStaggeredTitle text="1969" audioSrc={s.audioFile} fontSize={92} showRibbon />
      </AbsoluteFill>
    ),
  },

  // "THE WALL" with liquid ripple tension
  {
    id: 11, offset: 8, duration: 90,
    render: (s) => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <ShaderCanvas frag={LIQUID_RIPPLE} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <KineticStaggeredTitle text="THE WALL" audioSrc={s.audioFile} fontSize={86} />
        </AbsoluteFill>
      </AbsoluteFill>
    ),
  },

  // AlphaFold — orbiting protein 3D + title
  {
    id: 17, offset: 10, duration: 180,
    render: (s) => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <ProteinOrbit color="#38d9c0" />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <KineticStaggeredTitle text="ALPHAFOLD" audioSrc={s.audioFile} fontSize={84} />
        </AbsoluteFill>
      </AbsoluteFill>
    ),
  },

  // Nobel — scanline bloom shimmer
  {
    id: 18, offset: 0, duration: 120,
    render: () => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <ShaderCanvas frag={SCANLINE_BLOOM} />
      </AbsoluteFill>
    ),
  },

  // 36 MONTHS EARLY
  {
    id: 33, offset: 0, duration: 150,
    render: (s) => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <KineticStaggeredTitle text="36 MONTHS EARLY" audioSrc={s.audioFile} fontSize={84} showRibbon />
      </AbsoluteFill>
    ),
  },

  // $52B
  {
    id: 38, offset: 10, duration: 150,
    render: (s) => (
      <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
        <KineticStaggeredTitle text="$52B" audioSrc={s.audioFile} fontSize={96} />
      </AbsoluteFill>
    ),
  },

  // Generative AI Wall — ripple + title
  {
    id: 42, offset: 10, duration: 150,
    render: (s) => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <ShaderCanvas frag={LIQUID_RIPPLE} />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <KineticStaggeredTitle text="THE GENERATIVE AI WALL" audioSrc={s.audioFile} fontSize={64} />
        </AbsoluteFill>
      </AbsoluteFill>
    ),
  },

  // ── PART 4 — Maps + Particles (Act III: India's Quiet Revolution) ────────

  // India data question — particle field foreshadows data shift
  {
    id: 22, offset: 0, duration: 120,
    render: () => (
      <ParticleField count={380} seed={909} speed={60} color="teal" opacity={0.35} />
    ),
  },

  // Mumbai → UP + Bihar: mobile radiography deployment routes
  {
    id: 24, offset: 10, duration: 160,
    render: () => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <FlowMap
          flows={[
            {
              from: { lat: 19.0760, lng: 72.8777 },
              to:   { lat: 26.8467, lng: 80.9462 },
              color: '#38d9c0', width: 3,
            }, // Mumbai → Lucknow (UP)
            {
              from: { lat: 19.0760, lng: 72.8777 },
              to:   { lat: 25.0961, lng: 85.3131 },
              color: '#38d9c0', width: 3,
            }, // Mumbai → Patna (Bihar)
          ]}
          nodes={[
            { at: { lat: 19.0760, lng: 72.8777 }, label: 'Mumbai',     color: '#38d9c0' },
            { at: { lat: 26.8467, lng: 80.9462 }, label: 'UP',         color: '#38d9c0' },
            { at: { lat: 25.0961, lng: 85.3131 }, label: 'Bihar',      color: '#38d9c0' },
          ]}
          width={1400}
          height={720}
          showGrid
        />
      </AbsoluteFill>
    ),
  },

  // Mobile vans rolling into sub-districts — regional legs + particle data swarm
  {
    id: 26, offset: 0, duration: 150,
    render: () => (
      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <FlowMap
          flows={[
            {
              from: { lat: 26.8467, lng: 80.9462 },
              to:   { lat: 27.1767, lng: 78.0081 },
              color: '#38d9c0', width: 3,
            }, // Lucknow → Agra
            {
              from: { lat: 25.0961, lng: 85.3131 },
              to:   { lat: 24.7914, lng: 85.0002 },
              color: '#38d9c0', width: 3,
            }, // Patna → Gaya
          ]}
          nodes={[
            { at: { lat: 26.8467, lng: 80.9462 }, label: 'UP',    color: '#38d9c0' },
            { at: { lat: 25.0961, lng: 85.3131 }, label: 'Bihar', color: '#38d9c0' },
          ]}
          width={1400}
          height={720}
          showGrid
        />
        <ParticleField count={320} seed={212} speed={70} color="teal" opacity={0.3} />
      </AbsoluteFill>
    ),
  },
];

// ── Overlay runner ───────────────────────────────────────────────────────────
export const Overlays: React.FC = () => (
  <>
    {OVERLAYS.map((ov, i) => {
      const sec = get(ov.id);
      if (!sec) return null;
      return (
        <Sequence
          key={i}
          from={sec.startFrame + ov.offset}
          durationInFrames={ov.duration}
          layout="none"
        >
          {ov.render(sec)}
        </Sequence>
      );
    })}
  </>
);
