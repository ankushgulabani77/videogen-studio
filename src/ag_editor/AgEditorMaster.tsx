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
import { DirectFootageTitle } from '../gta6_master/DirectFootageTitle';
import { DreamsUntoldWatermarkCover } from '../gta6_master/DreamsUntoldChannelBug';
import { SoundbiteLowerThird } from '../gta6_master/SoundbiteLowerThird';
import { AgMobileBadge } from './AgMobileBadge';
import { AgSubscribeToast } from './AgSubscribeToast';
import { AgSegment, AgSubShot } from './types';

const XFADE_FRAMES = 9;

interface SubShotPlayerProps {
  shot: AgSubShot;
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
    <AbsoluteFill style={{ backgroundColor: '#0E1015', opacity: crossFadeIn }}>
      {shot.sfx_whoosh && (
        <Sequence from={0} durationInFrames={14}>
          <Audio
            src={staticFile('ag_editor/assets/audio/sfx_whoosh_soft.wav')}
            volume={(f) =>
              interpolate(f, [0, 3, 10, 14], [0, 0.08, 0.048, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            }
          />
        </Sequence>
      )}

      <AbsoluteFill
        style={{
          transform: `scale(${driftScale * opticalSettle})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile(shot.video)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      {shot.title_punch && (
        <div style={{ opacity: hudOpacity }}>
          <DirectFootageTitle
            white={shot.title_punch.white}
            accent={shot.title_punch.accent}
            subtitle={shot.title_punch.subtitle}
            accentColor={shot.title_punch.accent_color || '#60A5FA'}
            position={shot.title_punch.position || 'bottom-left'}
          />
        </div>
      )}

      {shot.badge && (
        <div style={{ opacity: hudOpacity }}>
          <AgMobileBadge
            label={shot.badge.label}
            sublabel={shot.badge.sublabel}
            position={shot.badge.position || 'bottom-left'}
            color={shot.badge.color || '#FFFFFF'}
          />
        </div>
      )}

      {shot.subscribe_toast && (
        <Sequence
          from={shot.subscribe_toast_delay || 0}
          durationInFrames={Math.max(125, dur - (shot.subscribe_toast_delay || 0))}
        >
          <AgSubscribeToast />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

interface SoundbitePlayerProps {
  seg: AgSegment;
  isFirstOverall?: boolean;
  renderDuration?: number;
}

const SoundbitePlayer: React.FC<SoundbitePlayerProps> = ({
  seg,
  isFirstOverall = false,
  renderDuration,
}) => {
  const frame = useCurrentFrame();
  const dur = renderDuration || seg.duration_frames;

  const drift = interpolate(frame, [0, dur], [1.0, 1.022], {
    extrapolateRight: 'clamp',
  });

  const crossFadeIn = isFirstOverall
    ? 1
    : interpolate(frame, [0, XFADE_FRAMES], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.out(Easing.cubic),
      });

  return (
    <AbsoluteFill style={{ backgroundColor: '#0E1015', opacity: crossFadeIn }}>
      <Audio
        src={staticFile(seg.audio)}
        volume={(f) =>
          interpolate(
            f,
            [0, 3, Math.max(6, (seg.audio_frames || dur) - 4), seg.audio_frames || dur],
            [0, 1, 1, 0],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          )
        }
      />
      <AbsoluteFill style={{ transform: `scale(${drift})`, transformOrigin: 'center center' }}>
        <OffthreadVideo
          src={staticFile(seg.video!)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(11,13,17,0.72) 0%, rgba(11,13,17,0.0) 32%)',
          pointerEvents: 'none',
        }}
      />

      <SoundbiteLowerThird
        speaker={seg.speaker || 'Engineering Team'}
        title={seg.speaker_title || 'Official Keynote'}
        context={seg.context || 'GOOGLE ANTIGRAVITY'}
        accentColor="#60A5FA"
      />
    </AbsoluteFill>
  );
};

interface AudioInterval {
  type: 'vo_broll' | 'soundbite';
  start: number;
  end: number;
  isHook: boolean;
}

export const AgEditorComposition: React.FC<{
  timeline: AgSegment[];
  totalFrames: number;
}> = ({ timeline, totalFrames }) => {
  const frame = useCurrentFrame();

  const layout = useMemo(() => {
    let cursor = 0;
    const placed: { seg: AgSegment; start: number }[] = [];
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

  const rawTargetBgmVolume = (f: number): number => {
    if (f <= 14) return 0.145;
    for (const iv of layout.intervals) {
      if (f >= iv.start && f < iv.end) {
        if (iv.type === 'soundbite') return 0.05;
        if (iv.isHook) return 0.09;
        return 0.085;
      }
    }
    return 0.14;
  };

  const bgmVolume = (f: number): number => {
    const preDuck = Math.min(rawTargetBgmVolume(f), rawTargetBgmVolume(f + 8));
    const smoothed = (rawTargetBgmVolume(f - 3) + preDuck + rawTargetBgmVolume(f + 3)) / 3;
    const fadeIn = interpolate(f, [0, 12], [0.4, 1.0], { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(f, [totalFrames - 28, totalFrames], [1.0, 0.0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return smoothed * fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#0E1015' }}>
      {/* Royalty-Free Karl Casey @ White Bat Audio — Obelisk Dynamic Music Bed */}
      <Audio src={staticFile('ag_editor/assets/audio/ag_bgm_master.wav')} volume={bgmVolume(frame)} />

      {/* Synchronized Segments with 9-frame Optical Cross-Dissolves */}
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

import { ACT1_AG_TIMELINE, ACT1_AG_TOTAL_FRAMES } from './act1_data';
import { ACT2_AG_TIMELINE, ACT2_AG_TOTAL_FRAMES } from './act2_data';
import { ACT3_AG_TIMELINE, ACT3_AG_TOTAL_FRAMES } from './act3_data';
import { ACT4_AG_TIMELINE, ACT4_AG_TOTAL_FRAMES } from './act4_data';
import { ACT5_AG_TIMELINE, ACT5_AG_TOTAL_FRAMES } from './act5_data';

export const FULL_AG_TIMELINE: AgSegment[] = [
  ...ACT1_AG_TIMELINE,
  ...ACT2_AG_TIMELINE,
  ...ACT3_AG_TIMELINE,
  ...ACT4_AG_TIMELINE,
  ...ACT5_AG_TIMELINE,
];

export const FULL_AG_TOTAL_FRAMES = FULL_AG_TIMELINE.reduce(
  (sum, seg) => sum + seg.duration_frames,
  0
);

export const AgEditorFullMaster: React.FC = () => (
  <AgEditorComposition timeline={FULL_AG_TIMELINE} totalFrames={FULL_AG_TOTAL_FRAMES} />
);

export const AgEditorAct1Master: React.FC = () => (
  <AgEditorComposition timeline={ACT1_AG_TIMELINE} totalFrames={ACT1_AG_TOTAL_FRAMES} />
);

export const AgEditorAct2Master: React.FC = () => (
  <AgEditorComposition timeline={ACT2_AG_TIMELINE} totalFrames={ACT2_AG_TOTAL_FRAMES} />
);

export const AgEditorAct3Master: React.FC = () => (
  <AgEditorComposition timeline={ACT3_AG_TIMELINE} totalFrames={ACT3_AG_TOTAL_FRAMES} />
);

export const AgEditorAct4Master: React.FC = () => (
  <AgEditorComposition timeline={ACT4_AG_TIMELINE} totalFrames={ACT4_AG_TOTAL_FRAMES} />
);

export const AgEditorAct5Master: React.FC = () => (
  <AgEditorComposition timeline={ACT5_AG_TIMELINE} totalFrames={ACT5_AG_TOTAL_FRAMES} />
);
