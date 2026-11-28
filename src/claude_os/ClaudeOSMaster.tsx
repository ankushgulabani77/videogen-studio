import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { DirectFootageBadge } from '../gta6_master/DirectFootageBadge';
import { DirectFootageTitle } from '../gta6_master/DirectFootageTitle';
import { DreamsUntoldWatermarkCover } from '../gta6_master/DreamsUntoldChannelBug';
import { EntitySpotlight } from '../gta6_master/EntitySpotlight';
import { SoundbiteLowerThird } from '../gta6_master/SoundbiteLowerThird';
import { ClaudeChapterBanner } from './ClaudeChapterBanner';
import { ClaudeEndScreen } from './ClaudeEndScreen';
import { ClaudeFeatureCompare } from './ClaudeFeatureCompare';
import { ClaudeHeroHook } from './ClaudeHeroHook';
import { BrandLogoById, CompanyBrandId } from './CompanyLogos';
import { ACT1_CLAUDE_TIMELINE, ACT1_CLAUDE_TOTAL_FRAMES } from './act1_data';
import { ACT2_CLAUDE_TIMELINE, ACT2_CLAUDE_TOTAL_FRAMES } from './act2_data';
import { ACT3_CLAUDE_TIMELINE, ACT3_CLAUDE_TOTAL_FRAMES } from './act3_data';
import { ACT4_CLAUDE_TIMELINE, ACT4_CLAUDE_TOTAL_FRAMES } from './act4_data';
import { ACT5_CLAUDE_TIMELINE, ACT5_CLAUDE_TOTAL_FRAMES } from './act5_data';
import { ClaudeDesignShowcase } from './ClaudeDesignShowcase';
import { ClaudeEcosystemShowcase } from './ClaudeEcosystemShowcase';
import { ClaudeModelVerdictShowcase } from './ClaudeModelVerdictShowcase';
import { ClaudeProjectsShowcase } from './ClaudeProjectsShowcase';
import { ClaudeSheetsShowcase } from './ClaudeSheetsShowcase';
import { ClaudeSubscribeToast } from './ClaudeSubscribeToast';
import { ClaudeWhiteboardsShowcase } from './ClaudeWhiteboardsShowcase';
import { ClaudeSegment, ClaudeSubShot } from './types';

const XFADE_FRAMES = 9;

interface SubShotPlayerProps {
  shot: ClaudeSubShot;
  isFirstOverall?: boolean;
  renderDuration?: number;
}

const SubShotPlayer: React.FC<SubShotPlayerProps> = ({
  shot,
  isFirstOverall = false,
  renderDuration,
}) => {
  const frame = useCurrentFrame();
  const logicalDur = shot.duration_frames;
  const dur = renderDuration || logicalDur;

  const driftScale = interpolate(frame, [0, dur], [1.0, 1.032], {
    extrapolateRight: 'clamp',
  });

  const crossFadeIn = isFirstOverall
    ? 1
    : interpolate(frame, [0, XFADE_FRAMES], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

  const opticalSettle = isFirstOverall
    ? 1
    : interpolate(frame, [0, XFADE_FRAMES + 4], [1.014, 1.0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

  const hudOpacity = interpolate(
    frame,
    [2, 10, Math.max(12, logicalDur - 8), Math.max(14, logicalDur)],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#12131A', opacity: crossFadeIn }}>
      {shot.sfx_whoosh && (
        <Sequence from={0} durationInFrames={14}>
          <Audio
            src={staticFile('claude_os/assets/audio/sfx_whoosh_soft.wav')}
            volume={(f) =>
              interpolate(f, [0, 3, 10, 14], [0, 0.08, 0.048, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      {/* Primary Visual Surface: Self-Owned Interactive Remotion UI OR 1080p Face-Free Footage */}
      {shot.custom_ui === 'end_screen_portal' ? (
        <ClaudeEndScreen durationInFrames={dur} />
      ) : shot.custom_ui === 'hero_hook' || shot.custom_ui === 'hero_roadmap' ? (
        <ClaudeHeroHook mode={shot.custom_ui === 'hero_roadmap' ? 'roadmap' : 'opener'} />
      ) : shot.custom_ui === 'chapter_01' ? (
        <ClaudeChapterBanner
          chapterNum="01"
          title="Claude Whiteboards"
          problemSolved="Stop reading endless chat paragraphs. Sketch, auto-cluster notes, and export ready slides in 1 click."
          stepsPreview={['Drop rough ideas', 'Auto-cluster by theme', 'Export Deck or Docs']}
          accentColor="#D97757"
          brandIds={['claude', 'figma', 'notion', 'powerpoint']}
        />
      ) : shot.custom_ui === 'chapter_02' ? (
        <ClaudeChapterBanner
          chapterNum="02"
          title="Live Sheets & Data"
          problemSolved="No more download and re-upload loops. Pin single cells, edit formulas, and build live visual reports."
          stepsPreview={['Generate live .xlsx', 'Click cell -> Ask Claude', 'Export charts & report']}
          accentColor="#10B981"
          brandIds={['claude', 'excel', 'amplitude', 'microsoft']}
        />
      ) : shot.custom_ui === 'chapter_03' ? (
        <ClaudeChapterBanner
          chapterNum="03"
          title="Interactive Apps & UI"
          problemSolved="Stop copy-pasting between tabs. Open Notion, Figma, Asana, and Slack right inside your Claude thread."
          stepsPreview={['Connect partner apps', 'Edit Slack & Notion live', 'Find tools under Plugins']}
          accentColor="#3B82F6"
          brandIds={['notion', 'figma', 'asana', 'slack']}
        />
      ) : shot.custom_ui === 'chapter_04' ? (
        <ClaudeChapterBanner
          chapterNum="04"
          title="Built-In Design"
          problemSolved="Standalone claude.ai/design retires Dec 14. Keep reusable Brand Kits, decks, and ads inside your sidebar."
          stepsPreview={['Import before Dec 14', 'Lock colors & fonts', 'Export Canva or .PPTX']}
          accentColor="#EC4899"
          brandIds={['claude', 'canva', 'figma', 'powerpoint']}
        />
      ) : shot.custom_ui === 'chapter_05' ? (
        <ClaudeChapterBanner
          chapterNum="05"
          title="Projects & Model Rule"
          problemSolved="Run parallel sub-threads on shared Drive & GitHub folders — and pick Opus 5.5 to double your weekly limits."
          stepsPreview={['Projects vs Duet VM', 'Parallel sub-threads', '95% Opus / 5% Fable']}
          accentColor="#F59E0B"
          brandIds={['claude', 'drive', 'github', 'excel']}
        />
      ) : shot.custom_ui === 'compare_sheets' ? (
        <ClaudeFeatureCompare variant="sheets_old_vs_new" />
      ) : shot.custom_ui === 'compare_connectors' ? (
        <ClaudeFeatureCompare variant="connectors_matrix" />
      ) : shot.custom_ui === 'compare_nav_plugins' ? (
        <ClaudeFeatureCompare variant="nav_plugins_map" />
      ) : shot.custom_ui === 'compare_design_exports' ? (
        <ClaudeFeatureCompare variant="design_exports_hub" />
      ) : shot.custom_ui === 'compare_code_opus55' ? (
        <ClaudeFeatureCompare variant="claude_code_opus55" />
      ) : shot.custom_ui === 'model_teaser' || shot.custom_ui === 'model_matrix' ? (
        <ClaudeModelVerdictShowcase mode={shot.custom_ui === 'model_teaser' ? 'teaser' : 'matrix'} />
      ) : shot.custom_ui === 'design_migration' ? (
        <ClaudeDesignShowcase />
      ) : shot.custom_ui === 'projects_orchestrator' ? (
        <ClaudeProjectsShowcase />
      ) : shot.custom_ui === 'connectors_hub' || shot.custom_ui === 'plugins_and_mobile' ? (
        <ClaudeEcosystemShowcase mode={shot.custom_ui} />
      ) : shot.custom_ui === 'sheet_cell_ask' || shot.custom_ui === 'sheet_prompt_upgrade' ? (
        <ClaudeSheetsShowcase mode={shot.custom_ui === 'sheet_prompt_upgrade' ? 'prompt_upgrade' : 'cell_ask'} />
      ) : shot.custom_ui ? (
        <ClaudeWhiteboardsShowcase mode={shot.custom_ui === 'whiteboard_protip' ? 'protip' : 'brainstorm'} />
      ) : shot.video ? (
        <AbsoluteFill
          style={{
            transform: `scale(${driftScale * opticalSettle})`,
            transformOrigin: 'center center',
          }}
        >
          <OffthreadVideo
            src={staticFile(shot.video)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
      ) : null}

      {/* Clean Compact Matte Scrim strictly behind bottom-left text only (zero 330px frame fog!) */}
      {shot.title_punch && shot.title_punch.position !== 'top-left' && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 185,
            background:
              'linear-gradient(to top, rgba(10, 12, 18, 0.84) 0%, rgba(10, 12, 18, 0.44) 55%, rgba(10, 12, 18, 0.0) 100%)',
            pointerEvents: 'none',
            zIndex: 42,
          }}
        />
      )}

      {shot.title_punch && (
        <DirectFootageTitle
          white={shot.title_punch.white}
          accent={shot.title_punch.accent}
          subtitle={shot.title_punch.subtitle}
          accentColor={shot.title_punch.accent_color || '#EF4444'}
          position={shot.title_punch.position || 'bottom-left'}
        />
      )}

      {shot.entity_spotlight && (
        <EntitySpotlight
          durationInFrames={dur}
          data={{
            name: shot.entity_spotlight.name,
            role_or_ticker: shot.entity_spotlight.role,
            badge: shot.entity_spotlight.metric,
            logo_svg: shot.entity_spotlight.logo,
            accent_color: shot.entity_spotlight.accent_color || '#D97757',
            position: 'top-left',
          }}
        />
      )}

      {shot.badge && shot.custom_ui && (
        <div style={{ opacity: hudOpacity }}>
          <DirectFootageBadge
            label={shot.badge.label}
            sublabel={shot.badge.sublabel}
            position={shot.badge.position || 'bottom-right'}
            color={shot.badge.color || '#FFFFFF'}
          />
        </div>
      )}

      {shot.badge && !shot.custom_ui && (
        <div style={{ opacity: hudOpacity }}>
          <BrollBadgePill
            label={shot.badge.label}
            sublabel={shot.badge.sublabel}
            position={shot.badge.position || 'bottom-left'}
          />
        </div>
      )}

      {/* Official Company Vector Brand Lockup beside Channel Watermark (aligned at y=94..146, x left of circular bug) */}
      {shot.brand_ids && shot.brand_ids.length > 0 && (
        <div style={{ opacity: hudOpacity }}>
          <BrandLockupPill brandIds={shot.brand_ids} />
        </div>
      )}

      {shot.subscribe_toast && <ClaudeSubscribeToast />}
    </AbsoluteFill>
  );
};

interface SoundbitePlayerProps {
  seg: ClaudeSegment;
  isFirstOverall?: boolean;
  renderDuration?: number;
}

const SoundbitePlayer: React.FC<SoundbitePlayerProps> = ({
  seg,
  isFirstOverall = false,
  renderDuration,
}) => {
  const frame = useCurrentFrame();
  const logicalDur = seg.duration_frames;
  const dur = renderDuration || logicalDur;
  const audioFrames = seg.audio_frames || logicalDur;

  const driftScale = interpolate(frame, [0, dur], [1.0, 1.028], {
    extrapolateRight: 'clamp',
  });

  const crossFadeIn = isFirstOverall
    ? 1
    : interpolate(frame, [0, XFADE_FRAMES], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

  const opticalSettle = isFirstOverall
    ? 1
    : interpolate(frame, [0, XFADE_FRAMES + 4], [1.012, 1.0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

  const sbBadgeOpacity = interpolate(
    frame,
    [0, 8, Math.max(10, logicalDur - 8), Math.max(12, logicalDur)],
    [isFirstOverall ? 1 : 0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#0D0D12', opacity: crossFadeIn }}>
      <Sequence from={0} durationInFrames={audioFrames}>
        <Audio
          src={staticFile(seg.audio)}
          volume={(f) =>
            interpolate(
              f,
              [0, 3, Math.max(4, audioFrames - 4), audioFrames],
              [0, 1, 1, 0],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            )
          }
        />
      </Sequence>

      {seg.video && (
        <AbsoluteFill
          style={{
            transform: `scale(${driftScale * opticalSettle})`,
            transformOrigin: 'center 25%',
          }}
        >
          <OffthreadVideo
            src={staticFile(seg.video)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>
      )}

      {/* Subtle bottom left scrim only (zero full-frame dullness) */}
      {!seg.light_ui && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 220,
            background:
              'linear-gradient(to top, rgba(8,10,14,0.58) 0%, rgba(8,10,14,0.18) 52%, rgba(8,10,14,0) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      <div style={{ opacity: sbBadgeOpacity }}>
        {seg.light_ui ? (
          <BrollBadgePill
            label={seg.context || 'AUTHENTIC RECORDING · UNMUTED SPEECH'}
            sublabel={`UNMUTED SPEECH · ${seg.speaker || 'ANTHROPIC PRODUCT TEAM'}`}
            position="bottom-right"
          />
        ) : (
          <SoundbiteLowerThird
            speaker={seg.speaker || 'Alex Albert'}
            title={seg.speaker_title || 'Research Product Management · Anthropic'}
            context={seg.context || 'CLAUDE FABLE RELEASE'}
            position="bottom-left"
            accentColor="#D97757"
          />
        )}
      </div>
    </AbsoluteFill>
  );
};

const BRAND_LABEL_MAP: Record<CompanyBrandId, string> = {
  claude: 'Claude',
  anthropic: 'Anthropic',
  notion: 'Notion',
  figma: 'Figma',
  asana: 'Asana',
  slack: 'Slack',
  amplitude: 'Amplitude',
  canva: 'Canva',
  excel: 'Excel',
  powerpoint: 'PowerPoint',
  drive: 'Drive',
  github: 'GitHub',
  linear: 'Linear',
  microsoft: 'Microsoft',
};

const BrollBadgePill: React.FC<{
  label: string;
  sublabel?: string;
  position: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}> = ({ label, sublabel, position }) => {
  const pos: React.CSSProperties =
    position === 'bottom-right'
      ? { bottom: 44, right: 56 }
      : position === 'bottom-left'
      ? { bottom: 44, left: 56 }
      : position === 'top-right'
      ? { top: 196, right: 53 }
      : { top: 44, left: 56 };
  return (
    <div
      style={{
        position: 'absolute',
        ...pos,
        zIndex: 75,
        padding: '10px 18px',
        borderRadius: 12,
        backgroundColor: 'rgba(13, 14, 20, 0.90)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        boxShadow: '0 10px 26px rgba(0, 0, 0, 0.48)',
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
      }}
    >
      <span
        style={{
          fontFamily: "'Inter', system-ui, sans-serif",
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: '0.06em',
          color: '#FFFFFF',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
      {sublabel && (
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 13,
            fontWeight: 700,
            color: '#94A3B8',
            textTransform: 'uppercase',
          }}
        >
          {sublabel}
        </span>
      )}
    </div>
  );
};

const BrandLockupPill: React.FC<{ brandIds: CompanyBrandId[]; labelText?: string }> = ({
  brandIds,
  labelText,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 94,
      right: 202,
      height: 52,
      padding: '0 18px',
      borderRadius: 999,
      backgroundColor: 'rgba(14, 15, 22, 0.90)',
      border: '1px solid rgba(255, 255, 255, 0.16)',
      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.55)',
      zIndex: 80,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      pointerEvents: 'none',
    }}
  >
    {brandIds.map((id) => (
      <div key={id} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <BrandLogoById id={id} size={22} />
        <span
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.03em',
            color: '#F8FAFC',
          }}
        >
          {brandIds.length === 1 && labelText ? labelText : BRAND_LABEL_MAP[id]}
        </span>
      </div>
    ))}
  </div>
);

interface AudioInterval {
  type: 'vo_broll' | 'soundbite';
  start: number;
  end: number;
  isHook: boolean;
}

export const ClaudeOSComposition: React.FC<{
  timeline: ClaudeSegment[];
  totalFrames: number;
}> = ({ timeline, totalFrames }) => {
  const frame = useCurrentFrame();

  const layout = useMemo(() => {
    let cursor = 0;
    const placed: { seg: ClaudeSegment; start: number }[] = [];
    const intervals: AudioInterval[] = [];

    for (const seg of timeline) {
      const start = cursor;
      placed.push({ seg, start });
      if (seg.type === 'vo_broll') {
        const delay = seg.vo_delay_frames || 0;
        intervals.push({
          type: 'vo_broll',
          start: start + delay,
          end: start + seg.duration_frames - 8,
          isHook: seg.id.includes('hook'),
        });
      } else {
        intervals.push({
          type: 'soundbite',
          start,
          end: start + (seg.audio_frames || seg.duration_frames) - 10,
          isHook: false,
        });
      }
      cursor += seg.duration_frames;
    }
    return { placed, intervals };
  }, [timeline]);

  const startsWithSoundbite = timeline[0]?.type === 'soundbite';

  const rawTargetBgmVolume = (f: number): number => {
    if (f <= 16) return startsWithSoundbite ? 0.04 : 0.13;
    for (const iv of layout.intervals) {
      if (f >= iv.start && f < iv.end) {
        if (iv.type === 'soundbite') return 0.04;
        if (iv.isHook) return 0.08;
        return 0.068;
      }
    }
    // Natural breath gap / visual chapter punch
    if (f >= totalFrames - 110) return 0.125;
    return 0.125;
  };

  const bgmVolume = (f: number): number => {
    const preDuck = Math.min(rawTargetBgmVolume(f), rawTargetBgmVolume(f + 8));
    const smoothed = (rawTargetBgmVolume(f - 3) + preDuck + rawTargetBgmVolume(f + 3)) / 3;
    const fadeIn = interpolate(f, [0, 12], [0.4, 1.0], { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(f, [totalFrames - 30, totalFrames], [1.0, 0.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return smoothed * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0D0D12' }}>
      {/* Opening Sub Impact SFX (Frame 0, subtle if frame 0 is unmuted voice) */}
      <Sequence from={0} durationInFrames={24}>
        <Audio src={staticFile('claude_os/assets/audio/sfx_sub_impact.wav')} volume={startsWithSoundbite ? 0.11 : 0.34} />
      </Sequence>

      {/* Royalty-Free Karl Casey @ White Bat Audio — Obelisk Dynamic Music Bed */}
      <Audio
        src={staticFile('claude_os/assets/audio/claude_obelisk_bgm.wav')}
        volume={bgmVolume(frame)}
      />

      {/* Synchronized Segments with 9-frame Optical Cross-Dissolves (zero hard cuts / zero black flashes) */}
      {layout.placed.map(({ seg, start }, segIdx) => {
        const isLastSeg = segIdx === layout.placed.length - 1;
        const segVisualDur = seg.duration_frames + (isLastSeg ? 0 : XFADE_FRAMES);
        const voDur = seg.duration_frames - (seg.vo_delay_frames || 0);

        return (
          <Sequence key={seg.id} from={start} durationInFrames={segVisualDur}>
            {seg.type === 'soundbite' ? (
              <SoundbitePlayer
                seg={seg}
                isFirstOverall={segIdx === 0}
                renderDuration={segVisualDur}
              />
            ) : (
              <>
                <Sequence from={seg.vo_delay_frames || 0} durationInFrames={voDur}>
                  <Audio
                    src={staticFile(seg.audio)}
                    volume={(f) =>
                      interpolate(f, [0, 2, Math.max(4, voDur - 3), voDur], [0, 1, 1, 0], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                      })
                    }
                  />
                </Sequence>
                {(() => {
                  let sCur = 0;
                  const subs = seg.subshots || [];
                  return subs.map((sub, subIdx) => {
                    const sStart = sCur;
                    sCur += sub.duration_frames;
                    const isLastSubInSeg = subIdx === subs.length - 1;
                    const hasTailOverlap = !isLastSubInSeg || !isLastSeg;
                    const subVisualDur = sub.duration_frames + (hasTailOverlap ? XFADE_FRAMES : 0);
                    return (
                      <Sequence key={sub.id} from={sStart} durationInFrames={subVisualDur}>
                        <SubShotPlayer
                          shot={sub}
                          isFirstOverall={segIdx === 0 && subIdx === 0}
                          renderDuration={subVisualDur}
                        />
                      </Sequence>
                    );
                  });
                })()}
              </>
            )}
          </Sequence>
        );
      })}

      {/* Permanent Top-Right Circular Channel Watermark */}
      <DreamsUntoldWatermarkCover />
    </AbsoluteFill>
  );
};

export const ClaudeOSAct1Master: React.FC = () => (
  <ClaudeOSComposition timeline={ACT1_CLAUDE_TIMELINE} totalFrames={ACT1_CLAUDE_TOTAL_FRAMES} />
);

export const ClaudeOSAct2Master: React.FC = () => (
  <ClaudeOSComposition timeline={ACT2_CLAUDE_TIMELINE} totalFrames={ACT2_CLAUDE_TOTAL_FRAMES} />
);

export const ClaudeOSAct3Master: React.FC = () => (
  <ClaudeOSComposition timeline={ACT3_CLAUDE_TIMELINE} totalFrames={ACT3_CLAUDE_TOTAL_FRAMES} />
);

export const ClaudeOSAct4Master: React.FC = () => (
  <ClaudeOSComposition timeline={ACT4_CLAUDE_TIMELINE} totalFrames={ACT4_CLAUDE_TOTAL_FRAMES} />
);

export const ClaudeOSAct5Master: React.FC = () => (
  <ClaudeOSComposition timeline={ACT5_CLAUDE_TIMELINE} totalFrames={ACT5_CLAUDE_TOTAL_FRAMES} />
);

export const CLAUDE_OS_FULL_TIMELINE: ClaudeSegment[] = [
  ...ACT1_CLAUDE_TIMELINE,
  ...ACT2_CLAUDE_TIMELINE,
  ...ACT3_CLAUDE_TIMELINE,
  ...ACT4_CLAUDE_TIMELINE,
  ...ACT5_CLAUDE_TIMELINE,
];

export const CLAUDE_OS_FULL_TOTAL_FRAMES =
  ACT1_CLAUDE_TOTAL_FRAMES +
  ACT2_CLAUDE_TOTAL_FRAMES +
  ACT3_CLAUDE_TOTAL_FRAMES +
  ACT4_CLAUDE_TOTAL_FRAMES +
  ACT5_CLAUDE_TOTAL_FRAMES;

export const ClaudeOSFullMaster: React.FC = () => (
  <ClaudeOSComposition timeline={CLAUDE_OS_FULL_TIMELINE} totalFrames={CLAUDE_OS_FULL_TOTAL_FRAMES} />
);
