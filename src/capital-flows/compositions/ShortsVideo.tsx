import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig, interpolate, useCurrentFrame, spring } from 'remotion';
import { COLORS } from '../lib/constants';
import { ProgressBar }   from '../components/ui/ProgressBar';
import { SectionTitle }  from '../components/ui/SectionTitle';
import { SourceCitation }from '../components/ui/SourceCitation';
import { DataTable }     from '../components/charts/DataTable';
import { CashPileGauge } from '../components/charts/CashPileGauge';
import type { Script, Scene } from '../lib/schema';
import scriptData from '../scripts/brk_q2_2024.script.json';

// ─── Shorts Scene Renderer (9:16 vertical) ────────────────────────────────────
const ShortsScene: React.FC<{ scene: Scene; width: number; height: number }> = ({ scene, width, height }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cfg = (scene.visual.config ?? {}) as any;


  const renderChart = () => {
    // Shorts: Only render chart-friendly visuals; text-heavy → simplified
    switch (scene.visual.type) {
      case 'DataTable':
        return <DataTable holdings={cfg.holdings ?? []} width={width - 32} height={height * 0.45} maxRows={5} />;
      case 'CashPileGauge':
        return <CashPileGauge cashBillions={cfg.cashBillions ?? 277} yieldPct={cfg.yieldPct ?? 5.27} label={cfg.label} width={width - 32} height={height * 0.42} />;
      default:
        return (
          <div style={{
            width: width - 32, height: height * 0.38,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `${COLORS.accent}10`, border: `1px solid ${COLORS.border}`,
            borderRadius: 12,
          }}>
            <span style={{ color: COLORS.textMuted, fontFamily: 'JetBrains Mono', fontSize: 11 }}>
              {scene.visual.type}
            </span>
          </div>
        );
    }
  };

  // Word-by-word caption (simplified — shows narration in chunks)
  const words = scene.narration.split(' ');
  const chunkSize = 5;
  const dur = scene.endFrame - scene.startFrame;
  const chunkIdx = Math.floor((frame / dur) * (words.length / chunkSize));
  const visibleWords = words.slice(chunkIdx * chunkSize, chunkIdx * chunkSize + chunkSize).join(' ');

  const captionP = spring({ frame: frame % 20, fps, config: { damping: 18, stiffness: 120 } });

  const sceneTitles: Record<string, string> = {
    hook: 'BUFFETT SOLD APPLE',
    holdings_table: '13F HOLDINGS',
    cash_pile: '$277B CASH PILE',
    conviction_radar: 'CONVICTION MAP',
    sector_rotation: 'SECTOR ROTATION',
    macro_context: 'FED PLUMBING',
    outro: 'FOLLOW THE MONEY',
  };

  return (
    <AbsoluteFill style={{ background: COLORS.bg, flexDirection: 'column' }}>
      {/* Chart area — top 55% */}
      <div style={{
        flex: '0 0 55%', display: 'flex',
        flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '16px 16px 0',
        gap: 12,
      }}>
        <div style={{ width: '100%' }}>
          <SectionTitle title={sceneTitles[scene.id] ?? scene.id} delay={0} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {renderChart()}
        </div>
      </div>

      {/* Caption area — bottom 45% */}
      <div style={{
        flex: '0 0 45%',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'flex-start',
        padding: '24px 24px 0',
        background: 'linear-gradient(to bottom, transparent, rgba(5,13,26,0.95))',
        gap: 16,
      }}>
        {/* Big caption text */}
        <div style={{
          fontSize: 28, fontWeight: 800, color: COLORS.text,
          fontFamily: 'Space Grotesk, sans-serif', textAlign: 'center',
          lineHeight: 1.25, opacity: captionP,
          textShadow: `0 0 30px ${COLORS.accent}40`,
        }}>
          {visibleWords}
        </div>

        {/* Source */}
        <SourceCitation citations={scene.citations ?? []} delay={0} />
      </div>

      {/* Channel tag */}
      <div style={{
        position: 'absolute', top: 20, right: 16,
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: 10, color: COLORS.accent, letterSpacing: '0.1em',
        background: `${COLORS.accent}18`, border: `1px solid ${COLORS.accent}40`,
        borderRadius: 4, padding: '3px 7px',
      }}>
        CAPITAL FLOWS
      </div>
    </AbsoluteFill>
  );
};

// ─── Shorts Composition ────────────────────────────────────────────────────────
export interface ShortsVideoProps {
  script:    Script;
  clipIndex?: number; // Which scene(s) to render; undefined = all
}

export const CapitalFlowsShortsVideo: React.FC<ShortsVideoProps> = ({ script, clipIndex }) => {
  const { width, height } = useVideoConfig();
  const scenes = clipIndex != null ? [script.scenes[clipIndex]].filter(Boolean) : script.scenes;

  // Re-map frames to start from 0 when rendering single clip
  let offset = clipIndex != null ? (script.scenes[clipIndex]?.startFrame ?? 0) : 0;

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      <ProgressBar totalFrames={script.metadata.durationFrames} />

      {scenes.map((scene) => (
        <Sequence
          key={scene.id}
          from={scene.startFrame - offset}
          durationInFrames={scene.endFrame - scene.startFrame}
        >
          <ShortsScene scene={scene} width={width} height={height} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

// Default export with mock script
export const CapitalFlowsShortsDefault: React.FC = () => {
  return <CapitalFlowsShortsVideo script={scriptData as unknown as Script} />;
};
