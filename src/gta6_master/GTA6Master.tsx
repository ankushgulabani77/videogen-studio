import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {
  ACT1_TIMELINE,
  ACT1_TOTAL_FRAMES,
} from './act1_data';
import {
  ACT2_TIMELINE,
  ACT2_TOTAL_FRAMES,
} from './act2_data';
import {
  ACT3_TIMELINE,
  ACT3_TOTAL_FRAMES,
} from './act3_data';
import {
  ACT4_TIMELINE,
  ACT4_TOTAL_FRAMES,
} from './act4_data';
import {
  ACT5_TIMELINE,
  ACT5_TOTAL_FRAMES,
} from './act5_data';
import {
  ACT6_TIMELINE,
  ACT6_TOTAL_FRAMES,
} from './act6_data';
import { TimelineSegment, SubShot } from './types';
import { DirectFootageTitle } from './DirectFootageTitle';
import { SoundbiteLowerThird } from './SoundbiteLowerThird';
import { DirectFootageBadge } from './DirectFootageBadge';
import { EntitySpotlight } from './EntitySpotlight';
import { DreamsUntoldWatermarkCover } from './DreamsUntoldChannelBug';
import { EditorialStatCallout } from './EditorialStatCallout';
import { SubscribeLogoOutro } from './SubscribeLogoOutro';
import { HookSubscribeToast } from './HookSubscribeToast';
import { EditorialHeadlineCard } from './EditorialHeadlineCard';
import { DiegeticDataSign } from './DiegeticDataSign';
import { FinancialTickerRail } from './FinancialTickerRail';
import { EditorialPaperClip } from './EditorialPaperClip';

export const GTA6GenericMaster: React.FC<{ timeline: TimelineSegment[] }> = ({ timeline }) => {
  const currentGlobalFrame = useCurrentFrame();

  // Compute segment start frames
  const timelineWithStarts = useMemo(() => {
    let running = 0;
    return timeline.map((seg) => {
      const start = running;
      running += seg.duration_frames;
      return {
        ...seg,
        start_frame: start,
      };
    });
  }, [timeline]);

  // Find active segment for audio ducking
  const activeSegment = useMemo(() => {
    return timelineWithStarts.find((seg) => {
      return (
        currentGlobalFrame >= seg.start_frame &&
        currentGlobalFrame < seg.start_frame + seg.duration_frames
      );
    });
  }, [currentGlobalFrame, timelineWithStarts]);

  // Precompute Act boundary start frames for subtle transition sub-impacts
  const actStartFrames = useMemo(() => {
    const starts: number[] = [];
    timelineWithStarts.forEach((seg, idx) => {
      if (idx === 0 || seg.act_id !== timelineWithStarts[idx - 1].act_id) {
        starts.push(seg.start_frame);
      }
    });
    return starts;
  }, [timelineWithStarts]);

  const totalFrames = useMemo(
    () => timeline.reduce((sum, seg) => sum + seg.duration_frames, 0),
    [timeline]
  );

  // Smoothed 9-frame Interactive Ducking Matrix:
  // Keeps Karl Casey synthwave groove clear & energetic under VO (0.17),
  // breathes smoothly into transition gaps (0.30) & final outro (0.32),
  // and ducks cleanly under unmuted interview clips (0.065).
  const bgmVolume = useMemo(() => {
    const targetAt = (f: number): number => {
      if (f < 12) return 0.28;
      if (totalFrames > 240 && f >= totalFrames - 180) return 0.32;
      const seg = timelineWithStarts.find(
        (s) => f >= s.start_frame && f < s.start_frame + s.duration_frames
      );
      if (!seg) return 0.24;
      if (seg.is_soundbite) return 0.065;
      const rel = f - seg.start_frame;
      if (seg.audio_frames && rel > seg.audio_frames) return 0.30;
      return 0.17;
    };
    let acc = 0;
    for (let k = -4; k <= 4; k++) {
      acc += targetAt(Math.max(0, currentGlobalFrame + k));
    }
    return Number((acc / 9).toFixed(4));
  }, [currentGlobalFrame, timelineWithStarts, totalFrames]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#090D15' }}>
      {/* 1. Continuous Interactive Synthwave Score */}
      <Audio
        src={staticFile('gta6/assets/audio/gta_synthwave_tension.wav')}
        volume={bgmVolume}
        loop
      />

      {/* 1b. Subtle Cinema Sub-Impact Hits at Act Transitions */}
      {actStartFrames.map((sf) => (
        <Sequence key={`act_sfx_${sf}`} from={sf} durationInFrames={26}>
          <Audio src={staticFile('gta6/assets/audio/sfx_sub_impact.wav')} volume={0.28} />
        </Sequence>
      ))}

      {/* 2. Timeline Segments */}
      {timelineWithStarts.map((segment) => (
        <Sequence
          key={segment.id}
          from={segment.start_frame}
          durationInFrames={segment.duration_frames}
        >
          <GTA6SegmentRenderer segment={segment} />
        </Sequence>
      ))}

      {/* 3. Permanent Broadcast Channel Watermark Bug */}
      <DreamsUntoldWatermarkCover />
    </AbsoluteFill>
  );
};

export const GTA6Act1Master: React.FC = () => {
  return <GTA6GenericMaster timeline={ACT1_TIMELINE} />;
};

export const GTA6Act2Master: React.FC = () => {
  return <GTA6GenericMaster timeline={ACT2_TIMELINE} />;
};

export const GTA6Act3Master: React.FC = () => {
  return <GTA6GenericMaster timeline={ACT3_TIMELINE} />;
};

export const GTA6Act4Master: React.FC = () => {
  return <GTA6GenericMaster timeline={ACT4_TIMELINE} />;
};

export const GTA6Act5Master: React.FC = () => {
  return <GTA6GenericMaster timeline={ACT5_TIMELINE} />;
};

export const GTA6Act6Master: React.FC = () => {
  return <GTA6GenericMaster timeline={ACT6_TIMELINE} />;
};

export const GTA6FullMaster: React.FC = () => {
  const fullTimeline = useMemo(() => {
    return [
      ...ACT1_TIMELINE,
      ...ACT2_TIMELINE,
      ...ACT3_TIMELINE,
      ...ACT4_TIMELINE,
      ...ACT5_TIMELINE,
      ...ACT6_TIMELINE,
    ];
  }, []);
  return <GTA6GenericMaster timeline={fullTimeline} />;
};

const GTA6SegmentRenderer: React.FC<{ segment: TimelineSegment & { start_frame: number } }> = ({
  segment,
}) => {
  const frame = useCurrentFrame();

  // Subtle continuous drift on soundbites
  const sbScale = interpolate(frame, [0, segment.duration_frames], [1.0, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (segment.is_soundbite && segment.video) {
    return (
      <AbsoluteFill style={{ overflow: 'hidden' }}>
        {/* Unmuted Primary Video with Subtle Z-Drift */}
        <div
          style={{
            width: '100%',
            height: '100%',
            transform: `scale(${sbScale})`,
            transformOrigin: 'center center',
          }}
        >
          <OffthreadVideo
            src={staticFile(segment.video)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Primary Soundbite Audio @ 1.0 Volume */}
        {segment.audio && (
          <Audio src={staticFile(segment.audio)} volume={1.0} />
        )}

        {/* Lower Third Badge */}
        {segment.speaker && (
          <SoundbiteLowerThird
            speaker={segment.speaker.name}
            title={segment.speaker.role}
            context={segment.speaker.topic}
          />
        )}
      </AbsoluteFill>
    );
  }

  // Voiceover Segment with Sequential Subshots
  let runningSubFrame = 0;
  const subshotsWithStart = (segment.sub_shots || []).map((sub) => {
    const start = runningSubFrame;
    runningSubFrame += sub.duration_frames;
    return { ...sub, start_frame: start };
  });

  return (
    <AbsoluteFill>
      {/* Voiceover Master Track */}
      {segment.audio && (
        <Audio src={staticFile(segment.audio)} volume={1.0} />
      )}

      {/* Sequential Subshots */}
      {subshotsWithStart.map((sub) => (
        <Sequence
          key={sub.id}
          from={sub.start_frame}
          durationInFrames={sub.duration_frames}
        >
          <GTA6SubShotRenderer subshot={sub} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const GTA6SubShotRenderer: React.FC<{ subshot: SubShot }> = ({ subshot }) => {
  const frame = useCurrentFrame();

  // Smooth subtle Ken Burns drift (1.0 -> 1.04)
  const scale = interpolate(frame, [0, subshot.duration_frames], [1.0, 1.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* 1. Muted Fastdecode 1080p B-roll Video with Z-Axis Drift */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <OffthreadVideo
          src={staticFile(subshot.video)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Subtle Cinema Vignette for Cohesive Broadcast Grade */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 56%, rgba(5, 8, 15, 0.52) 100%)',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />

      {/* Subtle Bottom or Top Scrim for Title Legibility */}
      {!subshot.headline_card && !subshot.diegetic_chart && (
        <div
          style={{
            position: 'absolute',
            top: subshot.title_punch?.position === 'top-left' ? 0 : undefined,
            bottom: subshot.title_punch?.position === 'top-left' ? undefined : 0,
            left: 0,
            right: 0,
            height: 380,
            background: subshot.title_punch?.position === 'top-left'
              ? 'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)'
              : 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      {/* 2. Direct-on-Footage Title Punch (suppressed when full-card modes take focus or during paper clip hold) */}
      {subshot.title_punch &&
        !subshot.subscribe_outro &&
        !subshot.headline_card &&
        !subshot.diegetic_chart &&
        !subshot.ticker_rail &&
        (!subshot.paper_highlight ||
          frame >= (subshot.paper_highlight.hold_frames ?? 48) + 2) && (
        <DirectFootageTitle
          white={subshot.title_punch.white}
          accent={subshot.title_punch.accent}
          subtitle={subshot.title_punch.subtitle}
          accentColor={subshot.title_punch.accent_color || '#EF4444'}
          useSunsetGradient={subshot.title_punch.use_sunset_gradient}
          position={subshot.title_punch.position}
        />
      )}

      {/* 2a. Bloomberg Full-Screen Centered Press Headline Card + Sub-Impact SFX */}
      {subshot.headline_card && (
        <>
          <Sequence from={0} durationInFrames={26}>
            <Audio src={staticFile('gta6/assets/audio/sfx_sub_impact.wav')} volume={0.26} />
          </Sequence>
          <Sequence from={0} durationInFrames={14}>
            <Audio src={staticFile('gta6/assets/audio/sfx_whoosh_soft.wav')} volume={0.18} />
          </Sequence>
          <EditorialHeadlineCard
            kicker={subshot.headline_card.kicker}
            white_line={subshot.headline_card.white_line}
            sunset_line={subshot.headline_card.sunset_line}
            byline={subshot.headline_card.byline}
            hold_frames={subshot.headline_card.hold_frames}
          />
        </>
      )}

      {/* 2b. Bloomberg Diegetic Physical Sign Bar Chart */}
      {subshot.diegetic_chart && (
        <DiegeticDataSign
          variant={subshot.diegetic_chart.variant}
          eyebrow={subshot.diegetic_chart.eyebrow}
          title={subshot.diegetic_chart.title}
          source={subshot.diegetic_chart.source}
          layout={subshot.diegetic_chart.layout}
          hold_frames={subshot.diegetic_chart.hold_frames}
          bars={subshot.diegetic_chart.bars}
        />
      )}

      {/* 2c. Bloomberg Markets Split-Screen Left Ticker Rail */}
      {subshot.ticker_rail && (
        <FinancialTickerRail
          tag={subshot.ticker_rail.tag}
          entity={subshot.ticker_rail.entity}
          primary_metric={subshot.ticker_rail.primary_metric}
          delta={subshot.ticker_rail.delta}
          delta_positive={subshot.ticker_rail.delta_positive}
          rows={subshot.ticker_rail.rows}
          footer_banner={subshot.ticker_rail.footer_banner}
        />
      )}

      {/* 2d. Tactile Paper Document Excerpt & Highlighter (max 48f hold) */}
      {subshot.paper_highlight && (
        <EditorialPaperClip
          publication={subshot.paper_highlight.publication}
          headline={subshot.paper_highlight.headline}
          quote={subshot.paper_highlight.quote}
          highlight_phrase={subshot.paper_highlight.highlight_phrase}
          hold_frames={subshot.paper_highlight.hold_frames ?? 48}
        />
      )}

      {/* 2e. Direct-on-Footage Editorial Stat Counter */}
      {subshot.stat_callout && (
        <EditorialStatCallout
          prefix={subshot.stat_callout.prefix}
          target={subshot.stat_callout.target}
          decimals={subshot.stat_callout.decimals}
          suffix={subshot.stat_callout.suffix}
          label={subshot.stat_callout.label}
        />
      )}

      {/* 2f. Official Channel Logo Subscribe Outro & Hook Toast */}
      {subshot.subscribe_outro && <SubscribeLogoOutro />}
      {subshot.subscribe_toast && <HookSubscribeToast />}

      {/* 3. Direct Footage Badge */}
      {subshot.badge && (
        <DirectFootageBadge
          label={subshot.badge.label}
          position={subshot.badge.position}
          color={subshot.badge.color}
        />
      )}

      {/* 3b. Soundbite Lower Third for Subshot Soundbites */}
      {subshot.soundbite_quote && (
        <SoundbiteLowerThird
          speaker={subshot.soundbite_quote.speaker}
          title={subshot.soundbite_quote.title}
          context={subshot.soundbite_quote.quote}
          position="bottom-left"
        />
      )}

      {/* 4. Entity Spotlight Card + Subtle Air Sweep SFX */}
      {subshot.spotlight && (
        <>
          <Sequence from={0} durationInFrames={14}>
            <Audio src={staticFile('gta6/assets/audio/sfx_whoosh_soft.wav')} volume={0.18} />
          </Sequence>
          <EntitySpotlight
            data={{
              name: subshot.spotlight.name,
              role_or_ticker: subshot.spotlight.role,
              tagline: subshot.spotlight.valuation,
              portrait_image: subshot.spotlight.portrait,
              logo_svg: subshot.spotlight.logo,
              position: 'top-right',
              accent_color: '#EF4444',
            }}
            durationInFrames={subshot.duration_frames}
          />
        </>
      )}
    </AbsoluteFill>
  );
};
