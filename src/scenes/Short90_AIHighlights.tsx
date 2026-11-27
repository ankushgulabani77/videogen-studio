import React from 'react';
import {
  AbsoluteFill,
  OffthreadVideo,
  Img,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
  staticFile,
  useVideoConfig,
  Composition,
} from 'remotion';

const FONT = '"Inter", -apple-system, BlinkMacSystemFont, sans-serif';
const WHITE = '#FFFFFF';
const MUTED = '#ACB9D6';
const CYAN = '#00D9FF';
const GOLD = '#FFB800';

const ABSOLUTE_FULL: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
};

const ScreenshotCard: React.FC<{ src: string; label?: string; frame: number; delay?: number }> = ({ src, label, frame, delay = 0 }) => {
  const progress = spring({ frame: frame - delay, fps: 30, config: { damping: 12, stiffness: 80 } });
  const scale = interpolate(progress, [0, 1], [0.96, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const translateY = interpolate(progress, [0, 1], [18, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        position: 'absolute',
        right: 80,
        bottom: 80,
        width: 760,
        borderRadius: 20,
        overflow: 'hidden',
        boxShadow: '0 50px 140px rgba(0,0,0,0.6)',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity: progress,
        backdropFilter: 'blur(10px)',
        background: 'rgba(6,10,20,0.85)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div style={{ padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontFamily: FONT, color: GOLD, fontSize: 14, fontWeight: 700 }}>DATA SNAPSHOT</div>
          {label ? <div style={{ fontFamily: FONT, color: MUTED, fontSize: 13, marginTop: 6 }}>{label}</div> : null}
        </div>
        <div style={{ padding: '8px 12px', borderRadius: 999, background: 'rgba(0,217,255,0.06)', color: CYAN, fontWeight: 700 }}>ZOOM</div>
      </div>
      <Img src={staticFile(src)} style={{ width: '100%', height: 420, objectFit: 'cover' }} />
    </div>
  );
};

const BrollClip: React.FC<{ src: string; opacity?: number }> = ({ src, opacity = 1 }) => (
  <OffthreadVideo src={staticFile(src)} style={{ ...ABSOLUTE_FULL, objectFit: 'cover', opacity }} muted />
);

const SceneTemplate: React.FC<{
  broll: string;
  screenshot: string;
  title: string;
  subtitle?: string;
  frameOffset: number;
}> = ({ broll, screenshot, title, subtitle, frameOffset }) => {
  const frame = useCurrentFrame();
  const local = frame - frameOffset;
  const p = spring({ frame: local, fps: 30, config: { damping: 12, stiffness: 90 } });
  const tx = interpolate(p, [0, 1], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BrollClip src={broll} opacity={0.95} />
      <div style={{ ...ABSOLUTE_FULL, background: 'linear-gradient(180deg, rgba(3,6,20,0.6), rgba(3,6,20,0.9))' }} />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 6, pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', left: 80, top: 120, maxWidth: 980, transform: `translateX(${tx}px)`, opacity: p }}>
          <div style={{ fontFamily: FONT, fontSize: 22, color: CYAN, letterSpacing: 2 }}>{title.toUpperCase()}</div>
          <div style={{ fontFamily: FONT, fontSize: 56, fontWeight: 900, color: WHITE, marginTop: 12 }}>{subtitle ?? ''}</div>
        </div>
      </div>
      <ScreenshotCard src={screenshot} label={title} frame={frame} delay={20} />
    </AbsoluteFill>
  );
};

export const Short90_AIHighlights: React.FC = () => {
  // 90 seconds @ 30fps = 2700 frames; we'll use 6 scenes x 450 frames (15s each)
  const SCENE = 450;

  return (
    <AbsoluteFill style={{ backgroundColor: '#02050F', width: 1920, height: 1080 }}>
      <Sequence from={0} durationInFrames={SCENE}>
        <SceneTemplate broll="assets/broll/broll_4.mp4" screenshot="assets/screenshots/screenshot_ft_article.jpg" title="The Cloud Has An Address" subtitle="90 GW projected demand" frameOffset={0} />
      </Sequence>

      <Sequence from={SCENE} durationInFrames={SCENE}>
        <SceneTemplate broll="assets/broll/broll_1.mp4" screenshot="assets/screenshots/screenshot_capex_725b.jpg" title="The Bet" subtitle="$225B / year spend" frameOffset={SCENE} />
      </Sequence>

      <Sequence from={SCENE * 2} durationInFrames={SCENE}>
        <SceneTemplate broll="assets/broll/broll_6.mp4" screenshot="assets/screenshots/screenshot_water_arizona.jpg" title="The Water War" subtitle="1.78B gallons/day" frameOffset={SCENE * 2} />
      </Sequence>

      <Sequence from={SCENE * 3} durationInFrames={SCENE}>
        <SceneTemplate broll="assets/broll/broll_2.mp4" screenshot="assets/screenshots/screenshot_heatmap_cancellations.jpg" title="The Wall" subtitle="$42B cancelled" frameOffset={SCENE * 3} />
      </Sequence>

      <Sequence from={SCENE * 4} durationInFrames={SCENE}>
        <SceneTemplate broll="assets/broll/broll_5.mp4" screenshot="assets/screenshots/screenshot_opposition_poll.jpg" title="The Bill" subtitle="+20% utility rates" frameOffset={SCENE * 4} />
      </Sequence>

      <Sequence from={SCENE * 5} durationInFrames={SCENE}>
        <SceneTemplate broll="assets/broll/broll_3.mp4" screenshot="assets/screenshots/screenshot_eia_demand.jpg" title="The Reckoning" subtitle="$1.2T announced vs $480B built" frameOffset={SCENE * 5} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default Short90_AIHighlights;
