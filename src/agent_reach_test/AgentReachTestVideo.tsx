import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  Sequence,
  AbsoluteFill,
  Video,
  Audio,
  staticFile,
} from 'remotion';

// Design tokens
const PEACH = '#FF6B4A';
const PEACH_LIGHT = '#FF8A65';
const GLASS_BG = 'rgba(255, 255, 255, 0.22)';
const GLASS_BORDER = '1.5px solid rgba(255, 255, 255, 0.55)';
const GLASS_PILL = 'rgba(255, 255, 255, 0.35)';

// Audio ducking calculation
const getMusicVolume = (frame: number): number => {
  // Duck to 0.08 during Jensen Huang unmuted speech (frames 720 to 1080)
  if (frame >= 705 && frame < 720) {
    return interpolate(frame, [705, 720], [0.20, 0.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  }
  if (frame >= 720 && frame <= 1080) {
    return 0.08;
  }
  if (frame > 1080 && frame <= 1095) {
    return interpolate(frame, [1080, 1095], [0.08, 0.20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  }
  if (frame > 1580) {
    return 0.24;
  }
  return 0.20;
};

// Scene 1: Hook (0 - 220 frames)
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEntrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      {/* 0.0 - 0.9s: Substation macro cut */}
      <Sequence from={0} durationInFrames={28}>
        <Video
          src={staticFile('agent_reach_test/footage/substation.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* 0.9 - 3.0s: Jensen on stage */}
      <Sequence from={28} durationInFrames={62}>
        <Video
          src={staticFile('agent_reach_test/footage/jensen_stage.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* 3.0 - 7.3s: Server farm racks */}
      <Sequence from={90} durationInFrames={130}>
        <Video
          src={staticFile('agent_reach_test/footage/servers.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* Hook Card (White & Peach Liquid Glass) */}
      {frame >= 15 && (
        <div
          style={{
            position: 'absolute',
            top: 90,
            left: 90,
            width: 680,
            backgroundColor: GLASS_BG,
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            border: GLASS_BORDER,
            borderLeft: `6px solid ${PEACH}`,
            borderRadius: 16,
            padding: '24px 32px',
            transform: `translateY(${interpolate(cardEntrance, [0, 1], [30, 0])}px) scale(${interpolate(cardEntrance, [0, 1], [0.95, 1])})`,
            opacity: interpolate(cardEntrance, [0, 1], [0, 1]),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span
              style={{
                backgroundColor: PEACH,
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: '1.2px',
                padding: '4px 12px',
                borderRadius: 20,
                textTransform: 'uppercase',
              }}
            >
              Investigative Report
            </span>
            <span
              style={{
                backgroundColor: GLASS_PILL,
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.8px',
                padding: '4px 12px',
                borderRadius: 20,
                border: '1px solid rgba(255, 255, 255, 0.4)',
              }}
            >
              Energy Crisis 2026
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              color: '#FFFFFF',
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontSize: 44,
              fontWeight: 900,
              letterSpacing: '-0.5px',
              lineHeight: 1.1,
              textShadow: '0 2px 12px rgba(0,0,0,0.85)',
            }}
          >
            THE $500 BILLION WALL
          </h1>

          <p
            style={{
              margin: '10px 0 0 0',
              color: '#FFFFFF',
              fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
              fontSize: 20,
              fontWeight: 500,
              lineHeight: 1.4,
              textShadow: '0 2px 8px rgba(0,0,0,0.75)',
            }}
          >
            Silicon Valley built the world’s smartest AI models. Then they ran out of electricity.
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Scene 2: The Shock Stat (220 - 720 frames)
const Scene2Stat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardEntrance = spring({
    frame: frame - 15,
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  // Rolling counter for megawatts
  const counterVal = Math.round(
    interpolate(frame, [25, 75], [10, 150], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <AbsoluteFill>
      {/* 220 - 460 frames: AI Data Center Exterior */}
      <Sequence from={0} durationInFrames={240}>
        <Video
          src={staticFile('agent_reach_test/footage/datacenter_ext.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* 460 - 720 frames: City Power Grid Night */}
      <Sequence from={240} durationInFrames={260}>
        <Video
          src={staticFile('agent_reach_test/footage/grid_night.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* Stat Card */}
      {frame >= 15 && (
        <div
          style={{
            position: 'absolute',
            top: 90,
            left: 90,
            width: 660,
            backgroundColor: GLASS_BG,
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            border: GLASS_BORDER,
            borderLeft: `6px solid ${PEACH}`,
            borderRadius: 16,
            padding: '28px 34px',
            transform: `translateY(${interpolate(cardEntrance, [0, 1], [25, 0])}px)`,
            opacity: interpolate(cardEntrance, [0, 1], [0, 1]),
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <span
              style={{
                backgroundColor: PEACH,
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '1px',
                padding: '4px 10px',
                borderRadius: 20,
              }}
            >
              IEA Benchmark Data
            </span>
            <span
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.5px',
              }}
            >
              100,000 GPU Cluster Demand
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <div
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 68,
                fontWeight: 900,
                color: '#FFFFFF',
                lineHeight: 1,
                letterSpacing: '-1px',
                textShadow: '0 4px 20px rgba(0,0,0,0.85)',
              }}
            >
              {counterVal}
            </div>
            <div
              style={{
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: 28,
                fontWeight: 800,
                color: PEACH_LIGHT,
                letterSpacing: '1px',
              }}
            >
              MEGAWATTS
            </div>
          </div>

          <div
            style={{
              marginTop: 18,
              paddingTop: 16,
              borderTop: '1px solid rgba(255, 255, 255, 0.3)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="2.5">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <span style={{ color: '#FFFFFF', fontSize: 17, fontWeight: 700 }}>
                Equivalent to 120,000 American homes continuously
              </span>
            </div>
            <div style={{ color: 'rgba(255, 255, 255, 0.75)', fontSize: 14, fontWeight: 500 }}>
              Operating 24/7 on an electrical grid engineered in the 1970s
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Scene 3: Unmuted Authentic Proof (720 - 1080 frames)
const Scene3UnmutedProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      {/* Real broadcast interview footage unmuted at 1.0 */}
      <Video
        src={staticFile('agent_reach_test/footage/jensen_unmuted.mp4')}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        volume={1.0}
      />

      {/* Top Authentic Evidence Badge */}
      {frame >= 10 && (
        <div
          style={{
            position: 'absolute',
            top: 80,
            left: 90,
            backgroundColor: GLASS_BG,
            backdropFilter: 'blur(30px) saturate(190%)',
            WebkitBackdropFilter: 'blur(30px) saturate(190%)',
            border: GLASS_BORDER,
            borderLeft: `6px solid ${PEACH}`,
            borderRadius: 12,
            padding: '14px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            transform: `translateY(${interpolate(badgeSpring, [0, 1], [-20, 0])}px)`,
            opacity: interpolate(badgeSpring, [0, 1], [0, 1]),
          }}
        >
          {/* Pulsing recording dot */}
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              backgroundColor: PEACH,
              boxShadow: `0 0 ${interpolate(frame % 30, [0, 15, 30], [6, 18, 6])}px ${PEACH}`,
            }}
          />
          <div>
            <div
              style={{
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                textShadow: '0 2px 8px rgba(0,0,0,0.85)',
              }}
            >
              Authentic Recording · Unmuted Speech
            </div>
            <div style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: 13, fontWeight: 500 }}>
              Jensen Huang, CEO of Nvidia · On US Power Grid Bottlenecks
            </div>
          </div>
        </div>
      )}

      {/* Synchronized Kinetic Subtitle Bar (Above 160px safe zone) */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 120,
          right: 120,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(6, 12, 26, 0.82)',
            border: '1.5px solid rgba(255, 107, 74, 0.65)',
            borderRadius: 14,
            padding: '16px 36px',
            backdropFilter: 'blur(20px)',
            maxWidth: 1080,
            textAlign: 'center',
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 26,
              fontWeight: 800,
              fontFamily: 'Inter, system-ui, sans-serif',
              lineHeight: 1.35,
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            {frame < 180
              ? '\"It’s putting a lot of pressure on the grid to be able to...\"'
              : '\"...they’re gonna have to increase from their maximum. I just wanna use their excess.\"'}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 4: The Kinetic Data Chart (1080 - 1580 frames)
const Scene4Chart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Draw-in animation for lines
  const drawProgress = spring({
    frame: frame - 20,
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const cardEntrance = spring({
    frame: frame - 10,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      {/* Background: darkened server racks */}
      <Video
        src={staticFile('agent_reach_test/footage/servers.mp4')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.35) blur(4px)',
        }}
        muted
      />

      {/* Center Motion Graphics Chart Container */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 120,
          right: 120,
          backgroundColor: GLASS_BG,
          backdropFilter: 'blur(35px) saturate(190%)',
          WebkitBackdropFilter: 'blur(35px) saturate(190%)',
          border: GLASS_BORDER,
          borderLeft: `6px solid ${PEACH}`,
          borderRadius: 20,
          padding: '32px 48px',
          opacity: interpolate(cardEntrance, [0, 1], [0, 1]),
          transform: `scale(${interpolate(cardEntrance, [0, 1], [0.96, 1])})`,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <span
              style={{
                backgroundColor: PEACH,
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: '1px',
                padding: '4px 12px',
                borderRadius: 20,
                textTransform: 'uppercase',
              }}
            >
              Thermodynamic Bottleneck
            </span>
            <h2
              style={{
                margin: '8px 0 0 0',
                color: '#FFFFFF',
                fontSize: 32,
                fontWeight: 900,
                fontFamily: 'Inter, system-ui, sans-serif',
                textShadow: '0 2px 10px rgba(0,0,0,0.85)',
              }}
            >
              US GRID GROWTH vs. AI POWER DEMAND (2024–2030)
            </h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 13, fontWeight: 600 }}>
              ENERGY DEFICIT
            </div>
            <div style={{ color: PEACH, fontSize: 36, fontWeight: 900, fontFamily: 'Inter, sans-serif' }}>
              45 GIGAWATTS
            </div>
          </div>
        </div>

        {/* SVG Chart */}
        <div style={{ width: '100%', height: 360, position: 'relative' }}>
          <svg viewBox="0 0 900 360" style={{ width: '100%', height: '100%' }}>
            {/* Grid lines */}
            {[60, 140, 220, 300].map((y, i) => (
              <line
                key={i}
                x1="80"
                y1={y}
                x2="860"
                y2={y}
                stroke="rgba(255, 255, 255, 0.15)"
                strokeDasharray="4 4"
              />
            ))}

            {/* Baseline Grid Capacity Line (Flat growth ~0.5%/yr) */}
            <path
              d="M 80 280 L 860 260"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="4"
            />
            <text x="870" y="265" fill="#38BDF8" fontSize="14" fontWeight="800" fontFamily="Inter, sans-serif">
              Grid: +0.5%/yr
            </text>

            {/* AI Energy Demand Curve (Exponential spike +160%) */}
            <path
              d="M 80 280 Q 400 250, 860 70"
              fill="none"
              stroke={PEACH}
              strokeWidth="6"
              strokeDasharray="1000"
              strokeDashoffset={interpolate(drawProgress, [0, 1], [1000, 0])}
            />
            {drawProgress > 0.8 && (
              <g>
                <circle cx="860" cy="70" r="8" fill={PEACH} />
                <circle cx="860" cy="70" r="16" fill="none" stroke={PEACH} strokeWidth="2" opacity="0.6" />
                <text x="730" y="50" fill="#FFFFFF" fontSize="16" fontWeight="900" fontFamily="Inter, sans-serif">
                  AI Demand: +160%
                </text>
              </g>
            )}

            {/* Deficit Bracket */}
            {drawProgress > 0.6 && (
              <g opacity={interpolate(drawProgress, [0.6, 1], [0, 1])}>
                <line x1="860" y1="70" x2="860" y2="260" stroke="#FF8A65" strokeWidth="2" strokeDasharray="4 4" />
                <rect x="680" y="150" width="170" height="36" rx="8" fill="rgba(255, 107, 74, 0.35)" stroke="#FF6B4A" />
                <text x="695" y="174" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">
                  GRID CAPACITY GAP
                </text>
              </g>
            )}

            {/* X-Axis Labels */}
            <text x="80" y="335" fill="rgba(255,255,255,0.7)" fontSize="14" fontWeight="700">2024</text>
            <text x="340" y="335" fill="rgba(255,255,255,0.7)" fontSize="14" fontWeight="700">2026</text>
            <text x="600" y="335" fill="rgba(255,255,255,0.7)" fontSize="14" fontWeight="700">2028</text>
            <text x="840" y="335" fill="rgba(255,255,255,0.7)" fontSize="14" fontWeight="700">2030</text>
          </svg>
        </div>

        {/* Source citation */}
        <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', color: 'rgba(255, 255, 255, 0.65)', fontSize: 13, fontWeight: 500 }}>
          <span>Source: International Energy Agency (IEA) World Energy Outlook & Goldman Sachs Global Investment Research</span>
          <span style={{ color: PEACH_LIGHT, fontWeight: 700 }}>45 Gigawatts = 40+ Nuclear Reactors Required</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Scene 5: Climax & Outro (1580 - 1980 frames)
const Scene5Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroCardSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  return (
    <AbsoluteFill>
      {/* 0 - 80 frames: Rapid cut 1: substation */}
      <Sequence from={0} durationInFrames={80}>
        <Video
          src={staticFile('agent_reach_test/footage/substation.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* 80 - 160 frames: Rapid cut 2: Jensen on stage */}
      <Sequence from={80} durationInFrames={80}>
        <Video
          src={staticFile('agent_reach_test/footage/jensen_stage.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* 160 - 400 frames: Wide night city grid */}
      <Sequence from={160} durationInFrames={240}>
        <Video
          src={staticFile('agent_reach_test/footage/grid_night.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          muted
        />
      </Sequence>

      {/* Official Channel Outro Card */}
      {frame >= 40 && (
        <div
          style={{
            position: 'absolute',
            top: 100,
            left: 120,
            right: 120,
            backgroundColor: GLASS_BG,
            backdropFilter: 'blur(35px) saturate(190%)',
            WebkitBackdropFilter: 'blur(35px) saturate(190%)',
            border: GLASS_BORDER,
            borderLeft: `6px solid ${PEACH}`,
            borderRadius: 20,
            padding: '36px 48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transform: `translateY(${interpolate(outroCardSpring, [0, 1], [30, 0])}px)`,
            opacity: interpolate(outroCardSpring, [0, 1], [0, 1]),
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  border: `2px solid ${PEACH}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#060C1A',
                }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="10 8 16 12 10 16 10 8" fill="#FF6B4A" />
                </svg>
              </div>
              <div>
                <div style={{ color: '#FFFFFF', fontSize: 18, fontWeight: 900, letterSpacing: '1px' }}>
                  DREAMS UNTOLD
                </div>
                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: 12, fontWeight: 600 }}>
                  INVESTIGATIVE DOCUMENTARIES
                </div>
              </div>
            </div>

            <h2
              style={{
                margin: '8px 0',
                color: '#FFFFFF',
                fontSize: 34,
                fontWeight: 900,
                fontFamily: 'Inter, sans-serif',
                textShadow: '0 2px 12px rgba(0,0,0,0.85)',
              }}
            >
              Can Nuclear Energy Save the AI Boom?
            </h2>

            <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.85)', fontSize: 17, fontWeight: 500 }}>
              Next Episode: Inside Microsoft’s deal to restart Three Mile Island.
            </p>
          </div>

          {/* CTA Button */}
          <div
            style={{
              backgroundColor: PEACH,
              padding: '16px 32px',
              borderRadius: 30,
              boxShadow: '0 4px 20px rgba(255, 107, 74, 0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.5">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span style={{ color: '#FFFFFF', fontSize: 17, fontWeight: 800, letterSpacing: '0.8px' }}>
              SUBSCRIBE FOR PART 2
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Main Composition Export
export const AgentReachTestVideo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      {/* Background Soundtrack with dynamic ducking */}
      <Audio
        src={staticFile('agent_reach_test/audio/tension_bed.mp3')}
        volume={getMusicVolume(frame)}
      />

      {/* SFX Booms & Hits */}
      <Sequence from={0} durationInFrames={60}>
        <Audio src={staticFile('agent_reach_test/audio/sub_boom.wav')} volume={0.4} />
      </Sequence>
      <Sequence from={720} durationInFrames={60}>
        <Audio src={staticFile('agent_reach_test/audio/sub_boom.wav')} volume={0.35} />
      </Sequence>

      {/* ─── SCENE 1: HOOK (0 - 220 frames, 7.3s) ─── */}
      <Sequence from={0} durationInFrames={220}>
        <Scene1Hook />
        <Sequence from={15} durationInFrames={202}>
          <Audio src={staticFile('agent_reach_test/scene1_hook.mp3')} volume={1.0} />
        </Sequence>
      </Sequence>

      {/* ─── SCENE 2: SHOCK STAT (220 - 720 frames, 16.7s) ─── */}
      <Sequence from={220} durationInFrames={500}>
        <Scene2Stat />
        <Sequence from={10} durationInFrames={479}>
          <Audio src={staticFile('agent_reach_test/scene2_stat.mp3')} volume={1.0} />
        </Sequence>
      </Sequence>

      {/* ─── SCENE 3: UNMUTED RECORDING (720 - 1080 frames, 12.0s) ─── */}
      <Sequence from={720} durationInFrames={360}>
        <Scene3UnmutedProof />
      </Sequence>

      {/* ─── SCENE 4: KINETIC DATA CHART (1080 - 1580 frames, 16.7s) ─── */}
      <Sequence from={1080} durationInFrames={500}>
        <Scene4Chart />
        <Sequence from={10} durationInFrames={482}>
          <Audio src={staticFile('agent_reach_test/scene4_chart.mp3')} volume={1.0} />
        </Sequence>
      </Sequence>

      {/* ─── SCENE 5: CLIMAX & OUTRO (1580 - 1980 frames, 13.3s) ─── */}
      <Sequence from={1580} durationInFrames={400}>
        <Scene5Outro />
        <Sequence from={5} durationInFrames={395}>
          <Audio src={staticFile('agent_reach_test/scene5_outro.mp3')} volume={1.0} />
        </Sequence>
      </Sequence>
    </AbsoluteFill>
  );
};
