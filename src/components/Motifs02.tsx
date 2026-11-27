import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Easing, Sequence } from 'remotion';
import { FONT_HEAD, FONT_BODY, VideoCut } from './Shared';

export const CHAPTER_ACCENT = '#3E8FB0';

type SideCut = { video: string; start: number; durationInFrames: number; direction: any; intensity: number };

export const SplitScreenDuel: React.FC<{
  leftVideoCuts: SideCut[];
  rightVideoCuts: SideCut[];
  leftLabel: string;
  rightLabel: string;
  leftTarget: number;
  rightTarget: number;
  leftGrowStart: number;
  leftGrowEnd: number;
  rightGrowStart: number;
  rightGrowEnd: number;
  snapAtFrame: number;
  snapToValue: number;
  durationInFrames: number;
}> = ({
  leftVideoCuts, rightVideoCuts, leftLabel, rightLabel,
  leftTarget, rightTarget, leftGrowStart, leftGrowEnd,
  rightGrowStart, rightGrowEnd, snapAtFrame, snapToValue, durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const settle = interpolate(frame, [0, 14], [1.04, 1], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const dividerHeight = interpolate(frame, [0, 14], [0, 100], { extrapolateRight: 'clamp' });

  const leftPct = interpolate(frame, [leftGrowStart, leftGrowEnd], [0, leftTarget], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const rightPreSnap = interpolate(frame, [rightGrowStart, rightGrowEnd], [0, rightTarget], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const isSnapped = frame >= snapAtFrame;
  const rightSnapped = interpolate(frame, [snapAtFrame, snapAtFrame + 4], [rightPreSnap, snapToValue], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const rightPct = isSnapped ? rightSnapped : rightPreSnap;

  const flash = interpolate(frame, [snapAtFrame, snapAtFrame + 3, snapAtFrame + 12], [0, 0.9, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ transform: `scale(${settle})`, display: 'flex', flexDirection: 'row' }}>
      {/* LEFT HALF — now cycles through leftVideoCuts */}
      <div style={{ position: 'relative', width: '50%', height: '100%', overflow: 'hidden' }}>
        {leftVideoCuts.map((cut, i) => (
          <Sequence key={i} from={cut.start} durationInFrames={cut.durationInFrames}>
            <VideoCut src={cut.video} durationInFrames={cut.durationInFrames} direction={cut.direction} intensity={cut.intensity} />
          </Sequence>
        ))}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '38%', background: 'linear-gradient(to top, rgba(0,0,0,0.78), transparent)' }} />
        <div style={{ position: 'absolute', bottom: 60, left: 60 }}>
          <div style={{ fontFamily: FONT_HEAD, fontSize: 64, color: '#3FA34D', textShadow: '0 3px 12px rgba(0,0,0,0.8)' }}>
            {Math.round(leftPct)}%
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 18, color: '#EEEEEE', marginTop: 4, maxWidth: 260 }}>{leftLabel}</div>
        </div>
      </div>

      {/* RIGHT HALF — now cycles through rightVideoCuts */}
      <div style={{ position: 'relative', width: '50%', height: '100%', overflow: 'hidden' }}>
        {rightVideoCuts.map((cut, i) => (
          <Sequence key={i} from={cut.start} durationInFrames={cut.durationInFrames}>
            <VideoCut src={cut.video} durationInFrames={cut.durationInFrames} direction={cut.direction} intensity={cut.intensity} />
          </Sequence>
        ))}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '38%', background: 'linear-gradient(to top, rgba(0,0,0,0.78), transparent)' }} />
        <div style={{ position: 'absolute', bottom: 60, right: 60, textAlign: 'right' }}>
          <div style={{ fontFamily: FONT_HEAD, fontSize: 64, color: isSnapped ? '#E63329' : CHAPTER_ACCENT, textShadow: '0 3px 12px rgba(0,0,0,0.8)' }}>
            {Math.round(rightPct)}%
          </div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 18, color: '#EEEEEE', marginTop: 4, maxWidth: 260 }}>{rightLabel}</div>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 0, left: '50%', width: 2, height: `${dividerHeight}%`, backgroundColor: 'rgba(255,255,255,0.5)', transform: 'translateX(-1px)' }} />
      <div style={{ position: 'absolute', top: 0, left: '50%', width: 2, height: '100%', backgroundColor: '#E63329', opacity: flash, boxShadow: `0 0 40px 10px rgba(230,51,41,${flash})`, transform: 'translateX(-1px)' }} />
    </AbsoluteFill>
  );
};

export const GlassRadarPanel: React.FC<{
  title: string;
  citation: string;
  startLabel: string;
  endLabel: string;
  panelHeightPct?: number;
}> = ({ title, citation, startLabel, endLabel, panelHeightPct = 46 }) => {
  const frame = useCurrentFrame();
  const panelOp = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const panelY = interpolate(frame, [0, 20], [40, 0], {
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const cycleFrame = frame % 50;
  const ring1 = interpolate(cycleFrame, [0, 50], [0, 1]);
  const ring2 = interpolate((cycleFrame + 17) % 50, [0, 50], [0, 1]);
  const ring3 = interpolate((cycleFrame + 34) % 50, [0, 50], [0, 1]);

  const sparkDraw = interpolate(frame, [20, 160], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const SPARK_LEN = 260;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: `${panelHeightPct}%`, opacity: panelOp,
          transform: `translateY(${panelY}px)`,
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          background: 'linear-gradient(to top, rgba(13,19,33,0.78), rgba(13,19,33,0.20))',
          borderTop: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ position: 'absolute', top: 30, left: '50%', transform: 'translateX(-50%)', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT_HEAD, fontSize: 24, color: '#FFFFFF', letterSpacing: 2 }}>{title}</div>
          <div style={{ fontFamily: FONT_BODY, fontSize: 12, color: '#8FA3B0', marginTop: 4, letterSpacing: 1 }}>
            {citation}
          </div>
        </div>

        <div style={{ position: 'absolute', left: '18%', top: '58%', transform: 'translate(-50%, -50%)' }}>
          {[ring1, ring2, ring3].map((r, i) => (
            <div
              key={i}
              style={{
                position: 'absolute', top: '50%', left: '50%',
                width: 140 * r, height: 140 * r,
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                border: `2px solid ${CHAPTER_ACCENT}`,
                opacity: 1 - r,
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute', top: '50%', left: '50%', width: 14, height: 14,
              transform: 'translate(-50%, -50%)', borderRadius: '50%', backgroundColor: '#E63329',
            }}
          />
        </div>

        <div style={{ position: 'absolute', right: '8%', top: '40%' }}>
          <svg width="280" height="130" viewBox="0 0 280 130">
            <line x1="0" y1="110" x2="260" y2="110" stroke="rgba(255,255,255,0.15)" strokeWidth={1} />
            <text x="0" y="128" fill="#8FA3B0" fontSize="13" fontFamily={FONT_BODY}>{startLabel}</text>
            <text x="225" y="128" fill="#8FA3B0" fontSize="13" fontFamily={FONT_BODY}>{endLabel}</text>
            <path
              d="M 5,100 C 70,95 140,60 200,30 C 220,20 240,14 258,10"
              fill="none"
              stroke="#E63329"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={SPARK_LEN}
              strokeDashoffset={SPARK_LEN * (1 - sparkDraw)}
            />
            <circle cx="258" cy="10" r="5" fill="#E63329" opacity={sparkDraw > 0.95 ? 1 : 0} />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const KineticTypeReveal: React.FC<{
  leadIn?: string;
  leadInAt?: number;
  question: string;
  questionAt: number;
  wordStagger?: number;
}> = ({ leadIn, leadInAt = 0, question, questionAt, wordStagger = 5 }) => {
  const frame = useCurrentFrame();
  const words = question.split(' ');

  const leadInOp = leadIn
    ? interpolate(frame, [leadInAt, leadInAt + 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;
  const leadInFadeOut = leadIn
    ? interpolate(frame, [questionAt - 20, questionAt - 4], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent 60%)' }} />

      {leadIn && (
        <div
          style={{
            position: 'absolute', top: '32%',
            opacity: leadInOp * leadInFadeOut,
            fontFamily: FONT_BODY, fontSize: 28, color: '#CCCCCC', textAlign: 'center',
          }}
        >
          {leadIn}
        </div>
      )}

      <div style={{ maxWidth: '78%', textAlign: 'center', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0 16px' }}>
        {words.map((word, i) => {
          const wStart = questionAt + i * wordStagger;
          const op = interpolate(frame, [wStart, wStart + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const y = interpolate(frame, [wStart, wStart + 10], [14, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <span
              key={i}
              style={{
                opacity: op,
                transform: `translateY(${y}px)`,
                fontFamily: FONT_HEAD,
                fontSize: 52,
                color: '#FFFFFF',
                letterSpacing: 0.5,
                textShadow: '0 3px 14px rgba(0,0,0,0.7)',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

type GridCell = {
  video: string;
  gridPos: 'tl' | 'tr' | 'bl' | 'br';
  direction?: 'zoom-in' | 'zoom-out' | 'pan-left' | 'pan-right' | 'static';
  intensity?: number;
};

export const MontageConvergence: React.FC<{
  cells: GridCell[];
  heroPos: 'tl' | 'tr' | 'bl' | 'br';
  durationInFrames: number;
  collapseStart: number;
  collapseEnd: number;
  counterValue: number;
  counterStart: number;
  counterDuration: number;
  labelStates: { triggerFrame: number; label: string; underline?: boolean }[];
  finalSnapFrame: number;
  finalValue: string;
  finalLabel: string;
  finalCitation: string;
}> = ({
  cells, heroPos, durationInFrames, collapseStart, collapseEnd,
  counterValue, counterStart, counterDuration, labelStates,
  finalSnapFrame, finalValue, finalLabel, finalCitation,
}) => {
  const frame = useCurrentFrame();
  const posMap: Record<string, { top: number; left: number }> = {
    tl: { top: 0, left: 0 }, tr: { top: 0, left: 50 }, bl: { top: 50, left: 0 }, br: { top: 50, left: 50 },
  };

  const collapseProgress = interpolate(frame, [collapseStart, collapseEnd], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic),
  });

  const counterVal = Math.round(
    interpolate(frame, [counterStart, counterStart + counterDuration], [0, counterValue], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
    })
  );

  const activeLabel = [...labelStates].reverse().find((s) => frame >= s.triggerFrame) ?? labelStates[0];
  const isFinal = frame >= finalSnapFrame;

  return (
    <AbsoluteFill style={{ backgroundColor: '#000' }}>
      {cells.map((cell, i) => {
        const isHero = cell.gridPos === heroPos;
        const base = posMap[cell.gridPos];
        const top = isHero ? base.top * (1 - collapseProgress) : base.top;
        const left = isHero ? base.left * (1 - collapseProgress) : base.left;
        const size = isHero ? 50 + 50 * collapseProgress : 50;
        const otherOpacity = isHero ? 1 : 1 - collapseProgress;

        return (
          <div key={i} style={{ position: 'absolute', top: `${top}%`, left: `${left}%`, width: `${size}%`, height: `${size}%`, opacity: otherOpacity, overflow: 'hidden', border: isHero ? 'none' : '1px solid rgba(255,255,255,0.15)' }}>
            <VideoCut
              src={cell.video}
              durationInFrames={durationInFrames}
              direction={cell.direction ?? 'static'}
              intensity={cell.intensity ?? 0.02}
            />
          </div>
        );
      })}

      <AbsoluteFill style={{ pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '46%', background: 'linear-gradient(to top, rgba(0,0,0,0.72), transparent 65%)' }} />
        <div style={{ position: 'absolute', bottom: 110, left: 0, right: 0, textAlign: 'center' }}>
          {!isFinal ? (
            <>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 110, color: '#FFFFFF', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>
                {counterVal.toLocaleString('en-US')}
              </div>
              <div style={{ position: 'relative', display: 'inline-block', fontFamily: FONT_BODY, fontSize: 24, color: '#EEEEEE', marginTop: 6 }}>
                {activeLabel.label}
                {activeLabel.underline && <div style={{ position: 'absolute', bottom: -2, left: 0, width: '100%', height: 2, backgroundColor: '#E63329' }} />}
              </div>
            </>
          ) : (
            <>
              <div style={{ fontFamily: FONT_HEAD, fontSize: 100, color: '#E63329', textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}>{finalValue}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 26, color: '#EEEEEE', marginTop: 8 }}>{finalLabel}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: '#999', marginTop: 6, letterSpacing: 1 }}>{finalCitation}</div>
            </>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ChapterWipe: React.FC<{ peakFrame: number }> = ({ peakFrame }) => {
  const frame = useCurrentFrame();
  const local = frame - peakFrame;
  if (local < -6 || local > 6) return null;
  const opacity = interpolate(local, [-6, 0, 6], [0, 0.85, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', backgroundColor: '#FFFFFF', opacity, mixBlendMode: 'overlay' }} />
  );
};
