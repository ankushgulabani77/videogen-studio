import React from 'react';
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const FONT = '"Inter", -apple-system, BlinkMacSystemFont, sans-serif';
const GOLD = '#FFB800';
const CYAN = '#00D9FF';
const RED = '#FF3A3A';
const WHITE = '#FFFFFF';
const MUTED = '#A3B4D1';

const ABSOLUTE_FULL: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  overflow: 'hidden',
};

const SCENE_DURATION = 225;

const BackgroundVideo: React.FC<{ src: string; opacity?: number }> = ({ src, opacity = 1 }) => (
  <OffthreadVideo
    src={staticFile(src)}
    style={{
      ...ABSOLUTE_FULL,
      objectFit: 'cover',
      opacity,
    }}
    muted
  />
);

const ScreenshotOverlay: React.FC<{ src: string; label: string; frame: number; delay?: number }> = ({ src, label, frame, delay = 120 }) => {
  const opacity = interpolate(frame, [delay, delay + 30], [0, 1], CLAMP);
  const translateY = interpolate(frame, [delay, delay + 30], [30, 0], CLAMP);
  if (opacity <= 0) return null;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 70,
        right: 70,
        width: 760,
        opacity,
        transform: `translateY(${translateY}px)`,
        borderRadius: 28,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.18)',
        boxShadow: '0 45px 120px rgba(0,0,0,0.45)',
        backgroundColor: 'rgba(5, 10, 20, 0.92)',
        zIndex: 10,
        backdropFilter: 'blur(18px)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 22px',
          gap: 12,
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.06), transparent)',
        }}
      >
        <div>
          <div style={{ fontFamily: FONT, fontSize: 18, fontWeight: 700, color: WHITE, letterSpacing: 0.5 }}>
            DATA SNAPSHOT
          </div>
          <div style={{ marginTop: 8, fontFamily: FONT, fontSize: 16, color: MUTED, lineHeight: 1.4, maxWidth: 620 }}>
            {label}
          </div>
        </div>
        <div
          style={{
            minWidth: 110,
            padding: '10px 16px',
            borderRadius: 999,
            background: 'rgba(0, 217, 255, 0.12)',
            color: CYAN,
            fontFamily: FONT,
            fontSize: 16,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          ZOOM IN
        </div>
      </div>
      <Img
        src={staticFile(src)}
        style={{ width: '100%', height: 440, objectFit: 'cover' }}
      />
    </div>
  );
};

const SceneFrameText: React.FC<{
  frame: number;
  primary: string;
  secondary?: string;
  accent?: string;
  background?: string;
  color?: string;
}> = ({ frame, primary, secondary, accent, background = 'rgba(3,6,16,0.84)', color = WHITE }) => {
  const primaryProgress = spring({ frame, fps: 30, config: { damping: 12, stiffness: 85 } });
  const secondaryProgress = spring({ frame: frame - 18, fps: 30, config: { damping: 12, stiffness: 75 } });
  const primaryTranslate = interpolate(primaryProgress, [0, 1], [50, 0], CLAMP);
  const secondaryTranslate = interpolate(secondaryProgress, [0, 1], [40, 0], CLAMP);

  return (
    <div
      style={{
        position: 'absolute',
        zIndex: 10,
        left: 80,
        top: 120,
        maxWidth: 960,
        background,
        borderRadius: 32,
        padding: '40px 46px',
        boxShadow: '0 50px 120px rgba(0,0,0,0.35)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 40,
          fontWeight: 800,
          lineHeight: 1.05,
          color,
          transform: `translateY(${primaryTranslate}px)`,
          opacity: primaryProgress,
          textShadow: '0 0 40px rgba(0,0,0,0.35)',
        }}
      >
        {primary}
      </div>
      {secondary ? (
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT,
            fontSize: 24,
            fontWeight: 500,
            color: MUTED,
            lineHeight: 1.35,
            transform: `translateY(${secondaryTranslate}px)`,
            opacity: secondaryProgress,
          }}
        >
          {secondary}
        </div>
      ) : null}
      {accent ? (
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 1.5,
            color: accent,
          }}
        >
          {accent}
        </div>
      ) : null}
    </div>
  );
};

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const glow = Math.sin(frame * 0.11) * 0.2 + 0.8;

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BackgroundVideo src="assets/broll/broll_datacenter_aerial.mp4" />
      <div
        style={{
          ...ABSOLUTE_FULL,
          background: 'linear-gradient(140deg, rgba(2,9,27,0.55) 0%, rgba(2,9,27,0.18) 40%, rgba(2,9,27,0.9) 100%)',
        }}
      />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 5, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 100,
            width: 1160,
            color: WHITE,
          }}
        >
          <div
            style={{
              fontFamily: FONT,
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: CYAN,
              marginBottom: 16,
            }}
          >
            THE CLOUD HAS AN ADDRESS
          </div>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 0.95,
              color: GOLD,
              textShadow: `0 0 120px rgba(255,184,0,${glow * 0.35})`,
            }}
          >
            90 GW
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT,
              fontSize: 28,
              fontWeight: 600,
              color: WHITE,
              lineHeight: 1.2,
              maxWidth: 840,
            }}
          >
            Projected AI data center demand in the US by the end of 2026. Equivalent to the entire power capacity of the UK or Spain.
          </div>
        </div>
      </div>
      <ScreenshotOverlay
        frame={frame}
        src="assets/screenshots/screenshot_ft_article.jpg"
        label="FT: Utilities warn AI boom threatens grid reliability"
        delay={90}
      />
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = spring({ frame, fps: 30, config: { damping: 11, stiffness: 90 } });
  const left = interpolate(progress, [0, 1], [100, 0], CLAMP);

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BackgroundVideo src="assets/broll/broll_money.mp4" opacity={0.9} />
      <div
        style={{
          ...ABSOLUTE_FULL,
          background: 'linear-gradient(125deg, rgba(3,7,21,0.85) 0%, rgba(3,7,21,0.35) 35%, rgba(3,7,21,0.9) 100%)',
        }}
      />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 6, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 110,
            maxWidth: 920,
            transform: `translateX(${left}px)`,
            opacity: progress,
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, letterSpacing: 3, marginBottom: 14 }}>
            THE BET
          </div>
          <div style={{ fontFamily: FONT, fontSize: 82, fontWeight: 900, color: WHITE, lineHeight: 0.95, marginBottom: 16 }}>
            $225B / Year AI Infrastructure Spend
          </div>
          <div style={{ fontFamily: FONT, fontSize: 26, color: MUTED, lineHeight: 1.4, maxWidth: 760 }}>
            Big Tech is spending vastly more on AI power and data centers than it is making from AI today.
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            right: 70,
            width: 420,
            padding: '28px 32px',
            borderRadius: 24,
            backgroundColor: 'rgba(3,10,21,0.88)',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 35px 90px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 20, fontWeight: 700, color: GOLD, marginBottom: 12 }}>$84B</div>
          <div style={{ fontFamily: FONT, fontSize: 16, color: WHITE, lineHeight: 1.5, marginBottom: 18 }}>
            Microsoft FY25 CapEx
          </div>
          <div style={{ fontFamily: FONT, fontSize: 20, fontWeight: 700, color: CYAN, marginBottom: 12 }}>$38B</div>
          <div style={{ fontFamily: FONT, fontSize: 16, color: WHITE, lineHeight: 1.5, marginBottom: 18 }}>
            Meta FY25 CapEx
          </div>
          <div style={{ fontFamily: FONT, fontSize: 20, fontWeight: 700, color: RED, marginBottom: 12 }}>$40B</div>
          <div style={{ fontFamily: FONT, fontSize: 16, color: WHITE, lineHeight: 1.5 }}>
            AI revenue today
          </div>
        </div>
      </div>
      <ScreenshotOverlay
        frame={frame}
        src="assets/screenshots/screenshot_capex_725b.jpg"
        label="WSJ-style CapEx vs Revenue visualization"
        delay={110}
      />
    </AbsoluteFill>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = spring({ frame, fps: 30, config: { damping: 11, stiffness: 85 } });
  const translateY = interpolate(progress, [0, 1], [30, 0], CLAMP);

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BackgroundVideo src="assets/broll/broll_power_plant.mp4" />
      <div style={{ ...ABSOLUTE_FULL, background: 'rgba(3,10,20,0.7)' }} />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 6, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 100,
            maxWidth: 860,
            transform: `translateY(${translateY}px)`,
            opacity: progress,
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, letterSpacing: 3, marginBottom: 14 }}>
            THE WATER WAR
          </div>
          <div style={{ fontFamily: FONT, fontSize: 82, fontWeight: 900, color: GOLD, lineHeight: 0.95, marginBottom: 16 }}>
            1.78B Gallons / Day
          </div>
          <div style={{ fontFamily: FONT, fontSize: 26, color: MUTED, lineHeight: 1.4, maxWidth: 760 }}>
            US data centers are projected to evaporate nearly two billion gallons each day by mid-2026.
          </div>
        </div>
      </div>
      <ScreenshotOverlay
        frame={frame}
        src="assets/screenshots/screenshot_water_arizona.jpg"
        label="Arizona water pressure and high-density cooling demand"
        delay={130}
      />
    </AbsoluteFill>
  );
};

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = spring({ frame, fps: 30, config: { damping: 12, stiffness: 95 } });
  const translateX = interpolate(progress, [0, 1], [100, 0], CLAMP);
  const stampOpacity = interpolate(frame, [40, 70], [0, 1], CLAMP);

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BackgroundVideo src="assets/broll/broll_protest.mp4" opacity={0.92} />
      <div style={{ ...ABSOLUTE_FULL, background: 'rgba(8,8,12,0.78)' }} />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 6, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 100,
            maxWidth: 880,
            transform: `translateX(${translateX}px)`,
            opacity: progress,
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, letterSpacing: 3, marginBottom: 14 }}>
            THE WALL
          </div>
          <div style={{ fontFamily: FONT, fontSize: 82, fontWeight: 900, color: RED, lineHeight: 0.95, marginBottom: 16 }}>
            $42B Cancelled
          </div>
          <div style={{ fontFamily: FONT, fontSize: 26, color: MUTED, lineHeight: 1.4, maxWidth: 760 }}>
            Projects are being paused, rejected, and redesigned because the grid, water, and permits are no longer keeping up.
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            top: 210,
            right: 100,
            width: 280,
            height: 120,
            borderRadius: 16,
            border: '4px solid rgba(255, 83, 83, 0.9)',
            opacity: stampOpacity,
            transform: 'rotate(-12deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(255,255,255,0.06)',
            color: '#FF4A4A',
            fontFamily: FONT,
            fontSize: 28,
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: 3,
            zIndex: 8,
          }}
        >
          DENIED
        </div>
      </div>
      <ScreenshotOverlay
        frame={frame}
        src="assets/screenshots/screenshot_heatmap_cancellations.jpg"
        label="Map of blocked and delayed AI data center projects"
        delay={100}
      />
    </AbsoluteFill>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = spring({ frame, fps: 30, config: { damping: 12, stiffness: 85 } });
  const translateY = interpolate(progress, [0, 1], [20, 0], CLAMP);

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BackgroundVideo src="assets/broll/broll_city_night.mp4" opacity={0.95} />
      <div style={{ ...ABSOLUTE_FULL, background: 'rgba(5,8,17,0.78)' }} />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 6, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 100,
            maxWidth: 860,
            opacity: progress,
            transform: `translateY(${translateY}px)`,
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, letterSpacing: 3, marginBottom: 14 }}>
            THE BILL
          </div>
          <div style={{ fontFamily: FONT, fontSize: 82, fontWeight: 900, color: WHITE, lineHeight: 0.95, marginBottom: 16 }}>
            +20% Utility Rates
          </div>
          <div style={{ fontFamily: FONT, fontSize: 24, color: MUTED, lineHeight: 1.5, maxWidth: 740 }}>
            Northern Virginia ratepayers are already paying for grid upgrades driven by new AI data center demand.
          </div>
        </div>
      </div>
      <ScreenshotOverlay
        frame={frame}
        src="assets/screenshots/screenshot_opposition_poll.jpg"
        label="Poll: 58% oppose data centers near home"
        delay={120}
      />
    </AbsoluteFill>
  );
};

const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = spring({ frame, fps: 30, config: { damping: 10, stiffness: 90 } });
  const x = interpolate(progress, [0, 1], [120, 0], CLAMP);
  const scale = interpolate(progress, [0, 1], [0.92, 1], CLAMP);

  return (
    <AbsoluteFill style={ABSOLUTE_FULL}>
      <BackgroundVideo src="assets/broll/broll_city_aerial.mp4" opacity={0.92} />
      <div style={{ ...ABSOLUTE_FULL, background: 'rgba(4,7,18,0.82)' }} />
      <div style={{ ...ABSOLUTE_FULL, zIndex: 6, pointerEvents: 'none' }}>
        <div
          style={{
            position: 'absolute',
            left: 80,
            top: 80,
            maxWidth: 920,
            transform: `translateX(${x}px) scale(${scale})`,
            opacity: progress,
          }}
        >
          <div style={{ fontFamily: FONT, fontSize: 26, color: CYAN, letterSpacing: 3, marginBottom: 14 }}>
            THE RECKONING
          </div>
          <div style={{ fontFamily: FONT, fontSize: 82, fontWeight: 900, color: GOLD, lineHeight: 0.95, marginBottom: 20 }}>
            $1.2T Announced vs $480B Built
          </div>
          <div style={{ fontFamily: FONT, fontSize: 24, color: MUTED, lineHeight: 1.5, maxWidth: 760 }}>
            The promise is far larger than the infrastructure reality. 2027 will decide whether the next AI wave runs on gas, nuclear, or breakthrough efficiency.
          </div>
          <div
            style={{
              marginTop: 30,
              padding: '16px 22px',
              display: 'inline-block',
              borderRadius: 14,
              background: 'rgba(204, 176, 35, 0.12)',
              color: GOLD,
              fontFamily: FONT,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 1.2,
            }}
          >
            SOURCES IN DESCRIPTION
          </div>
        </div>
      </div>
      <ScreenshotOverlay
        frame={frame}
        src="assets/screenshots/screenshot_eia_demand.jpg"
        label="EIA / IEA: data center electricity demand share"
        delay={140}
      />
    </AbsoluteFill>
  );
};

export const AIInfrastructureCrisis: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#02050F', width: 1920, height: 1080 }}>
      <Sequence from={0} durationInFrames={SCENE_DURATION}>
        <Scene1 />
      </Sequence>
      <Sequence from={SCENE_DURATION} durationInFrames={SCENE_DURATION}>
        <Scene2 />
      </Sequence>
      <Sequence from={SCENE_DURATION * 2} durationInFrames={SCENE_DURATION}>
        <Scene3 />
      </Sequence>
      <Sequence from={SCENE_DURATION * 3} durationInFrames={SCENE_DURATION}>
        <Scene4 />
      </Sequence>
      <Sequence from={SCENE_DURATION * 4} durationInFrames={SCENE_DURATION}>
        <Scene5 />
      </Sequence>
      <Sequence from={SCENE_DURATION * 5} durationInFrames={SCENE_DURATION}>
        <Scene6 />
      </Sequence>
    </AbsoluteFill>
  );
};
