/**
 * UniversalComposition.tsx
 * ═════════════════════════
 * The universal Remotion composition that renders any video-config.json.
 * This replaces per-video TSX files — you NEVER write a new composition again.
 *
 * HOW TO USE FOR A NEW VIDEO:
 * 1. Create a new config file: src/my-new-video-config.json
 * 2. Change the import below to point to your new config
 * 3. Done — the engine handles rendering
 *
 * Or even better: use props to switch between configs dynamically.
 */

import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  staticFile,
  OffthreadVideo,
  interpolate,
  spring,
} from 'remotion';
import { UniversalScene, type SceneDef } from './UniversalScene';

// ─── Load the video config ────────────────────────────────────────────────────
import VIDEO_CONFIG from '../video-config.json';

const FONT = '"Inter", -apple-system, BlinkMacSystemFont, sans-serif';

// ─── Ticker Bar (always shown at the bottom) ──────────────────────────────────
function TickerBar({ frame }: { frame: number }) {
  const speed = 120; // pixels per second at 30fps
  const pxPerFrame = speed / 30;
  const xOffset = -(frame * pxPerFrame) % (VIDEO_CONFIG.ticker.length * 10);

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 44, background: '#FFB800',
      display: 'flex', alignItems: 'center', overflow: 'hidden',
      zIndex: 100,
    }}>
      <span style={{
        display: 'inline-block', whiteSpace: 'nowrap',
        transform: `translateX(${xOffset}px)`,
        fontSize: 14, fontWeight: 700, color: '#060A12',
        letterSpacing: '1.5px', fontFamily: FONT,
      }}>
        {VIDEO_CONFIG.ticker.repeat(6)}
      </span>
    </div>
  );
}

// ─── Film Grain (subtle texture) ─────────────────────────────────────────────
function FilmGrain() {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 512 512\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.035\'/%3E%3C/svg%3E")',
      pointerEvents: 'none', zIndex: 90,
    }} />
  );
}

// ─── Transition overlay (fade between scenes) ─────────────────────────────────
function SceneWrap({
  children,
  frame,
  from,
  to,
}: {
  children: React.ReactNode;
  frame: number;
  from: number;
  to: number;
}) {
  const fadeIn  = interpolate(frame, [from, from + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [to - 12, to],     [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity }}>
      {children}
    </div>
  );
}

// ─── Main Composition ─────────────────────────────────────────────────────────
export function UniversalComposition() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Build frame ranges from scene durations
  const sceneRanges: Array<{ from: number; to: number; scene: SceneDef }> = [];
  let cursor = 0;
  for (const scene of (VIDEO_CONFIG.scenes as unknown as SceneDef[])) {
    // Get duration from config if available, else default 5s
    const cfgScene = VIDEO_CONFIG.scenes.find((s: any) => s.id === scene.id) as any;
    const durationSeconds = cfgScene?.durationSeconds ?? 5;
    const durationFrames = Math.round(durationSeconds * fps);
    sceneRanges.push({ from: cursor, to: cursor + durationFrames, scene });
    cursor += durationFrames;
  }

  const totalFrames = cursor;

  return (
    <AbsoluteFill style={{ background: '#060A12' }}>
      {sceneRanges.map(({ from, to, scene }) => (
        <Sequence key={scene.id} from={from} durationInFrames={to - from}>
          <SceneWrap frame={frame} from={from} to={to}>
            <UniversalScene scene={scene} />
          </SceneWrap>
        </Sequence>
      ))}

      {/* ── Always on top ── */}
      <FilmGrain />
      <TickerBar frame={frame} />
    </AbsoluteFill>
  );
}

export default UniversalComposition;
