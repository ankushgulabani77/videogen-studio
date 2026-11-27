// UltimateFirst60Seconds.tsx
// Real footage cuts from pro_edit_v1.mp4:
//   mb_interview.mp4        0:00-0:28  – MrBeast Joe Rogan interview
//   mb_young_jimmy.mp4      0:30-0:38  – Young Jimmy kid photo
//   mb_spacex_event.mp4     0:38-1:00  – SpaceX rocket + crowd
//   mb_cancer_kids.mp4      1:00-1:10  – Kids fighting cancer
//   mb_hospital.mp4         1:10-1:20  – Hospital visit
//   mb_hospital_celebration.mp4 1:20-1:30 – Family celebration
//   mb_million_cash.mp4     1:30-1:40  – $1M cash boxes
//   mb_youtube_era.mp4      1:40-2:00  – Early YouTube challenge
//   mb_cash_island.mp4      2:10-2:35  – $250K wall + island
//   mb_arctic.mp4           2:35-3:10  – Arctic survival
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Sequence,
  Audio,
  Video,
  Img,
  staticFile,
  spring,
} from 'remotion';
import React from 'react';
import {
  LiquidTransition,
  GlitchTransition,
  ParticleUniverse,
  KineticTypography,
  RotatingStatCard,
  TimelineVisualization,
  HeartbeatPulse,
  NeuralNetworkViz,
  DataStream,
  CinematicLensFlare,
  LightLeak,
  CharacterJourney,
} from './AdvancedComponents';

// ============================================
// BACKGROUND SYSTEM
// Uses real footage from /broll/ OR ai images
// ============================================
// BACKGROUND SYSTEM
// Uses real footage from /footage/ OR ai images
// ============================================
const UltraBackground: React.FC<{
  type: 'video' | 'ai-image' | 'gradient';
  src?: string;
  overlay?: 'dark' | 'warm' | 'cold' | 'vibrant' | 'light';
  particles?: boolean;
  dataStream?: boolean;
  neuralNet?: boolean;
  volume?: number;  // 0 = muted, 1 = full audio
}> = ({ type, src, overlay = 'dark', particles = false, dataStream = false, neuralNet = false, volume = 0 }) => {
  // Lighter overlays so footage stays visible
  const overlayColors: Record<string, string> = {
    dark:    'linear-gradient(135deg,rgba(0,5,15,0.4),rgba(0,0,0,0.5))',
    warm:    'linear-gradient(135deg,rgba(30,15,0,0.3),rgba(10,5,0,0.4))',
    cold:    'linear-gradient(135deg,rgba(0,15,35,0.3),rgba(0,8,25,0.4))',
    vibrant: 'linear-gradient(135deg,rgba(30,0,30,0.3),rgba(0,20,50,0.4))',
    light:   'linear-gradient(135deg,rgba(0,0,0,0.15),rgba(0,0,0,0.25))',
  };

  return (
    <AbsoluteFill>
      {/* Real footage video */}
      {type === 'video' && src && (
        <Video
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            // Much brighter - footage should be clearly visible
            filter: 'brightness(0.88) saturate(1.1) contrast(1.05)',
          }}
          volume={volume}
          muted={volume === 0}
        />
      )}
      {type === 'ai-image' && src && (
        <Img
          src={staticFile(src)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) saturate(1.1) contrast(1.05)' }}
        />
      )}
      {(type === 'gradient' || !src) && (
        <div style={{ width: '100%', height: '100%', background: 'radial-gradient(circle at 30% 40%, #1a1a2e 0%, #000 100%)' }} />
      )}

      {/* Colour Overlay - much lighter now */}
      <div style={{ position: 'absolute', inset: 0, background: overlayColors[overlay] }} />

      {/* Optional FX layers */}
      {particles && <ParticleUniverse particleCount={60} particleType="mixed" speed={0.5} />}
      {dataStream && <DataStream columnCount={25} speed={0.7} color="#00FF0060" />}
      {neuralNet && <NeuralNetworkViz nodeCount={35} color="#00FFFF" />}

      {/* Subtle film grain */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", opacity: 0.018, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

// ============================================
// PREMIUM NARRATION TEXT
// ============================================
const PremiumNarration: React.FC<{
  children: string;
  size?: 'small' | 'medium' | 'large' | 'huge';
  effect?: 'fade' | 'glow' | 'pulse';
  delay?: number;
  align?: 'left' | 'center' | 'right';
}> = ({ children, size = 'medium', effect = 'fade', delay = 0, align = 'center' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sizes: Record<string, number> = { small: 36, medium: 52, large: 66, huge: 100 };

  const opacity = spring({ frame: frame - delay, fps, config: { damping: 100, stiffness: 200 } });
  const y = interpolate(frame - delay, [0, 30], [40, 0], { extrapolateRight: 'clamp' });

  const content = (
    <div style={{
      fontFamily: '"Montserrat", "Inter", Arial, sans-serif',
      fontSize: sizes[size],
      fontWeight: 700,
      color: '#ffffff',
      textAlign: align,
      lineHeight: 1.4,
      maxWidth: '85%',
      margin: '0 auto',
      textShadow: effect === 'glow'
        ? '0 0 30px rgba(255,255,255,0.6), 0 4px 20px rgba(0,0,0,0.9)'
        : '0 4px 25px rgba(0,0,0,0.9)',
    }}>
      {children}
    </div>
  );

  if (effect === 'pulse') {
    return (
      <div style={{ opacity, transform: `translateY(${y}px)` }}>
        <HeartbeatPulse bpm={60} intensity={0.5}>{content}</HeartbeatPulse>
      </div>
    );
  }

  return <div style={{ opacity, transform: `translateY(${y}px)` }}>{content}</div>;
};

// ============================================
// SCENE 1 – COLD OPEN  (0s–15s)
// ============================================
const UltimateScene1: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* Part 1: "He was just a kid…" 0-3s – MrBeast Interview AUDIO ON */}
      <Sequence from={0} durationInFrames={fps * 3}>
        {/* Real cut: mb_interview.mp4 – Jimmy talking. Overlay=light so his face is clear */}
        <UltraBackground
          type="video"
          src="footage/mrbeast/mb_interview.mp4"
          overlay="light"
          particles
          volume={0.7}
        />
        <LightLeak position="top-right" color="#4169E1" intensity={0.2} />
        {/* Speaker badge - shows audio is playing */}
        <div style={{ position: 'absolute', top: '5%', right: '5%', display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', padding: '10px 20px', borderRadius: 40, border: '2px solid rgba(255,255,255,0.3)' }}>
          <div style={{ fontSize: 22 }}>🔊</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600, color: '#fff', letterSpacing: 1 }}>MrBeast Speaking</div>
        </div>
        {/* Text overlaid BELOW his face - not blocking */}
        <div style={{ position: 'absolute', bottom: '8%', left: '50%', transform: 'translateX(-50%)', width: '80%' }}>
          <PremiumNarration size="medium" effect="fade" delay={10}>He was just a kid in his bedroom...</PremiumNarration>
        </div>
      </Sequence>

      {/* Transition */}
      <Sequence from={fps * 2.7} durationInFrames={fps * 0.5}>
        <LiquidTransition progress={interpolate(frame - fps * 2.7, [0, fps * 0.5], [0, 1])} direction="radial" />
      </Sequence>

      {/* Part 2: "Making videos…" 3-6s – Young Jimmy childhood photo (VHS effect) */}
      <Sequence from={fps * 3} durationInFrames={fps * 3}>
        {/* Real cut: mb_young_jimmy.mp4 – nostalgic childhood footage */}
        <UltraBackground type="video" src="footage/mrbeast/mb_young_jimmy.mp4" overlay="warm" particles />
        <LightLeak position="bottom-left" color="#FF6B6B" intensity={0.4} />
        {/* VHS scanlines */}
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,transparent 0px,rgba(0,0,0,0.18) 2px,transparent 4px)', opacity: 0.35, pointerEvents: 'none' }} />
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PremiumNarration size="large" effect="glow" delay={5}>Making videos no one watched...</PremiumNarration>
        </AbsoluteFill>
      </Sequence>

      {/* Glitch transition */}
      <Sequence from={fps * 5.8} durationInFrames={fps * 0.4}>
        <GlitchTransition progress={interpolate(frame - fps * 5.8, [0, fps * 0.4], [0, 1])} intensity={2} />
      </Sequence>

      {/* Part 3: "For four years…" 6-9s – Interview AUDIO ON (Jimmy explaining journey) */}
      <Sequence from={fps * 6} durationInFrames={fps * 3}>
        {/* Real cut: mb_interview – Jimmy speaking candidly, audio at 0.5 volume under narration */}
        <UltraBackground
          type="video"
          src="footage/mrbeast/mb_interview.mp4"
          overlay="dark"
          volume={0.45}
        />
        <ParticleUniverse particleCount={80} particleType="data" speed={2} />
        {/* Speaker badge */}
        <div style={{ position: 'absolute', top: '5%', right: '5%', display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', padding: '10px 20px', borderRadius: 40, border: '2px solid rgba(255,255,255,0.3)' }}>
          <div style={{ fontSize: 22 }}>🔊</div>
          <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, fontWeight: 600, color: '#fff', letterSpacing: 1 }}>MrBeast Speaking</div>
        </div>
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <PremiumNarration size="huge" effect="glow" delay={0}>FOR FOUR YEARS STRAIGHT</PremiumNarration>
          <TimelineVisualization
            startYear={2012}
            endYear={2016}
            currentProgress={interpolate(frame - fps * 6, [0, fps * 3], [0, 1])}
            events={[
              { year: 2012, label: 'First Upload' },
              { year: 2013, label: 'Still Trying' },
              { year: 2014, label: 'No Views' },
              { year: 2015, label: 'Never Quit' },
              { year: 2016, label: 'Breakthrough' },
            ]}
          />
        </AbsoluteFill>
      </Sequence>

      {/* Liquid transition */}
      <Sequence from={fps * 8.8} durationInFrames={fps * 0.4}>
        <LiquidTransition progress={interpolate(frame - fps * 8.8, [0, fps * 0.4], [0, 1])} direction="down" />
      </Sequence>

      {/* Part 4: "$100M Hook" 9-15s – Real $1M cash boxes footage */}
      <Sequence from={fps * 9} durationInFrames={fps * 6}>
        {/* Real cut: mb_million_cash.mp4 – actual $1,000,000 boxes, Blood Connection team */}
        <UltraBackground type="video" src="footage/mrbeast/mb_million_cash.mp4" overlay="vibrant" />
        <ParticleUniverse particleCount={120} particleType="money" speed={1.5} />
        <CinematicLensFlare x={0.5} y={0.3} intensity={0.8} color="#FFD700" />
        <LightLeak position="top-left" color="#FFD700" intensity={0.5} />
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
          <PremiumNarration size="medium" effect="fade" delay={0}>Today, he's given away over</PremiumNarration>
          <Sequence from={fps * 0.5} durationInFrames={fps * 5.5}>
            <HeartbeatPulse bpm={80} intensity={1.2}>
              <div style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                padding: '40px 80px',
                borderRadius: 30,
                border: '5px solid #ffffff',
                boxShadow: '0 30px 80px rgba(255,215,0,0.6)',
                transform: `scale(${spring({ frame: frame - fps * 9.5, fps: 30, config: { damping: 80, stiffness: 150 } })})`,
              }}>
                <div style={{ fontFamily: 'Impact, sans-serif', fontSize: 140, fontWeight: 900, color: '#000', letterSpacing: 5, textShadow: '4px 4px 0 rgba(255,255,255,0.3)' }}>$100M+</div>
              </div>
            </HeartbeatPulse>
          </Sequence>
          <Sequence from={fps * 2} durationInFrames={fps * 4}>
            <PremiumNarration size="medium" effect="pulse" delay={0}>to strangers.</PremiumNarration>
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// ============================================
// SCENE 2 – TITLE CARD + RAPID CUTS (15s–25s)
// ============================================
const UltimateScene2: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  // Cut points every 2s
  const cut1 = fps * 2;
  const cut2 = fps * 4;
  const cut3 = fps * 6;
  const cut4 = fps * 8;

  // White flash on each cut
  const flashAt = (cutFrame: number) => {
    const dist = Math.abs(frame - cutFrame);
    return dist < 4 ? interpolate(dist, [0, 4], [0.9, 0], { extrapolateRight: 'clamp' }) : 0;
  };
  const flashOpacity = Math.max(flashAt(cut1), flashAt(cut2), flashAt(cut3), flashAt(cut4));

  // Which dot is active
  const activeClip = frame < cut1 ? 0 : frame < cut2 ? 1 : frame < cut3 ? 2 : frame < cut4 ? 3 : 4;

  return (
    <AbsoluteFill>
      {/* CLIP 1: BTS interview (0–2s) */}
      <Sequence from={0} durationInFrames={cut1 + 4}>
        <UltraBackground type="video" src="footage/mrbeast/mb_bts_talk1.mp4" overlay="light" volume={0.35} />
      </Sequence>
      {/* CLIP 2: Kids reaction moment (2–4s) */}
      <Sequence from={cut1} durationInFrames={fps * 2 + 4}>
        <UltraBackground type="video" src="footage/mrbeast/mb_cut_reaction.mp4" overlay="warm" />
      </Sequence>
      {/* CLIP 3: Hospital walk (4–6s) */}
      <Sequence from={cut2} durationInFrames={fps * 2 + 4}>
        <UltraBackground type="video" src="footage/mrbeast/mb_cut_hospital_walk.mp4" overlay="cold" />
      </Sequence>
      {/* CLIP 4: YouTubers challenge (6–8s) */}
      <Sequence from={cut3} durationInFrames={fps * 2 + 4}>
        <UltraBackground type="video" src="footage/mrbeast/mb_cut_challenge.mp4" overlay="vibrant" />
      </Sequence>
      {/* CLIP 5: BTS talk 2 (8s–end) */}
      <Sequence from={cut4} durationInFrames={fps * 2 + 4}>
        <UltraBackground type="video" src="footage/mrbeast/mb_bts_talk2.mp4" overlay="light" volume={0.35} />
      </Sequence>
      {/* Flash-cut white burst between clips */}
      <AbsoluteFill style={{ background: '#fff', opacity: flashOpacity, pointerEvents: 'none' }} />
      {/* Cinematic FX */}
      <CinematicLensFlare x={0.7} y={0.3} intensity={0.6} color="#00FFFF" />
      <LightLeak position="top-right" color="#FF00FF" intensity={0.2} />
      <LightLeak position="bottom-left" color="#00FFFF" intensity={0.2} />
      {/* Gradient vignette so text always reads clearly */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.55) 100%)', pointerEvents: 'none' }} />
      {/* TITLE TEXT */}
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 50 }}>
        <Sequence from={0} durationInFrames={fps * 10}>
          <KineticTypography text="FROM NOTHING" assembleDelay={0} />
        </Sequence>
        <Sequence
          from={fps * 1.5}
          durationInFrames={fps * 8.5}
          style={{
            translate: "1007.6px 734.2px"
          }}>
          <div style={{ transform: `scale(${spring({ frame: frame - fps * 1.5, fps, config: { damping: 100, stiffness: 200 } })})` }}>
            <div style={{ fontFamily: 'Impact, sans-serif', fontSize: 130, fontWeight: 900, background: 'linear-gradient(135deg,#FFD700 0%,#FF4444 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: 8, filter: 'drop-shadow(0 0 30px rgba(255,215,0,0.7))' }}>TO MILLIONS</div>
          </div>
        </Sequence>
        <Sequence
          from={fps * 3}
          durationInFrames={fps * 7}
          style={{
            translate: "-11.5px 739.9px"
          }}>
          <div style={{ background: 'rgba(0,255,255,0.12)', backdropFilter: 'blur(20px)', padding: '18px 50px', borderRadius: 60, border: '3px solid rgba(0,255,255,0.6)', boxShadow: '0 0 40px rgba(0,255,255,0.4)', opacity: spring({ frame: frame - fps * 3, fps, config: { damping: 100, stiffness: 200 } }) }}>
            <div style={{ fontFamily: '"Inter", Arial, sans-serif', fontSize: 26, fontWeight: 700, color: '#fff', letterSpacing: 4, textTransform: 'uppercase' }}>The Untold Story of YouTube's Biggest Heart</div>
          </div>
        </Sequence>
      </AbsoluteFill>
      {/* Clip progress dots – bottom centre */}
      <div style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 12 }}>
        {[0, 1, 2, 3, 4].map((dot) => (
          <div key={dot} style={{ width: 10, height: 10, borderRadius: '50%', background: dot === activeClip ? '#fff' : 'rgba(255,255,255,0.3)', boxShadow: dot === activeClip ? '0 0 12px #fff' : 'none', transition: 'all 0.1s' }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};


// ============================================
// SCENE 3 – CHAPTER 1  (25s–60s)
// ============================================
const UltimateScene3: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* Part 1: Map zoom (0-10s) */}
      <Sequence from={0} durationInFrames={fps * 10}>
        <UltraBackground type="ai-image" src="ai/usa-map-holographic.jpg" overlay="cold" />
        <NeuralNetworkViz nodeCount={25} color="#4169E1" />
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${interpolate(frame, [0, fps * 10], [1, 15])})`, transformOrigin: '65% 45%' }}>
            <Img src={staticFile('ai/usa-map-holographic.jpg')} style={{ width: '70%', height: '70%', objectFit: 'contain', filter: 'brightness(0.5) contrast(1.3) saturate(1.5)' }} />
          </div>
          {frame > fps * 7 && (
            <div style={{ position: 'absolute', top: '45%', left: '65%', transform: 'translate(-50%,-100%)', opacity: spring({ frame: frame - fps * 7, fps, config: { damping: 100, stiffness: 200 } }) }}>
              <div style={{ width: 36, height: 44, background: '#FF4444', borderRadius: '50% 50% 50% 0', transform: 'rotate(-45deg)', border: '5px solid white', boxShadow: '0 0 40px #FF4444' }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%) rotate(45deg)', width: 12, height: 12, background: 'white', borderRadius: '50%' }} />
              </div>
            </div>
          )}
          {frame > fps * 8 && (
            <div style={{ position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(15px)', padding: '16px 40px', borderRadius: 20, border: '3px solid #FF4444', boxShadow: '0 0 40px rgba(255,68,68,0.5)', opacity: spring({ frame: frame - fps * 8, fps, config: { damping: 100, stiffness: 200 } }) }}>
              <div style={{ fontFamily: '"Inter", Arial, sans-serif', fontSize: 36, fontWeight: 700, color: '#fff' }}>📍 Greenville, North Carolina</div>
            </div>
          )}
        </AbsoluteFill>
      </Sequence>

      {/* Transition */}
      <Sequence from={fps * 9.7} durationInFrames={fps * 0.6}>
        <LiquidTransition progress={interpolate(frame - fps * 9.7, [0, fps * 0.6], [0, 1])} direction="left" />
      </Sequence>

      {/* Part 2: Small town + 2012  (10-20s) – Young Jimmy + SpaceX scale cut */}
      <Sequence from={fps * 10} durationInFrames={fps * 10}>
        {/* Real cut: mb_spacex_event.mp4 – massive crowd, scale moment of MrBeast career */}
        <UltraBackground type="video" src="footage/mrbeast/mb_spacex_event.mp4" overlay="warm" />
        <LightLeak position="top-right" color="#FFA500" intensity={0.55} />
        {/* Year display */}
        <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)' }}>
          <HeartbeatPulse bpm={60} intensity={0.8}>
            <div style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(15px)', padding: '24px 70px', borderRadius: 25, border: '4px solid #FFD700', boxShadow: '0 0 60px rgba(255,215,0,0.6)', transform: `scale(${spring({ frame: frame - fps * 10, fps, config: { damping: 100, stiffness: 200 } })})` }}>
              <div style={{ fontFamily: '"Courier New", monospace', fontSize: 90, fontWeight: 900, color: '#FFD700', letterSpacing: 10, textShadow: '0 0 30px #FFD700' }}>2012</div>
            </div>
          </HeartbeatPulse>
        </div>
        <div style={{ position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)', width: '80%' }}>
          <Sequence from={fps * 2} durationInFrames={fps * 8}>
            <PremiumNarration size="large" effect="glow" delay={0}>A 13-year-old boy named Jimmy Donaldson uploads his first YouTube video.</PremiumNarration>
          </Sequence>
        </div>
      </Sequence>

      {/* Glitch transition */}
      <Sequence from={fps * 19.7} durationInFrames={fps * 0.6}>
        <GlitchTransition progress={interpolate(frame - fps * 19.7, [0, fps * 0.6], [0, 1])} intensity={1.5} />
      </Sequence>

      {/* Part 3: Dedication scene (20-30s) – Arctic footage shows never-give-up spirit */}
      <Sequence from={fps * 20} durationInFrames={fps * 10}>
        {/* Real cut: mb_arctic.mp4 – MrBeast in -60°F Arctic, shows extreme commitment */}
        <UltraBackground type="video" src="footage/mrbeast/mb_arctic.mp4" overlay="warm" dataStream />
        {/* Character journey */}
        <CharacterJourney progress={interpolate(frame - fps * 20, [0, fps * 10], [0, 1])} showPath />
        <div style={{ position: 'absolute', bottom: '20%', left: '50%', transform: 'translateX(-50%)', width: '80%' }}>
          <Sequence from={fps * 2} durationInFrames={fps * 8}>
            <div style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(20px)', padding: '32px 50px', borderRadius: 25, border: '2px solid rgba(255,255,255,0.15)' }}>
              <PremiumNarration size="medium" effect="fade" delay={0}>But something inside him refused to quit.</PremiumNarration>
            </div>
          </Sequence>
        </div>
      </Sequence>

      {/* Liquid transition */}
      <Sequence from={fps * 29.7} durationInFrames={fps * 0.6}>
        <LiquidTransition progress={interpolate(frame - fps * 29.7, [0, fps * 0.6], [0, 1])} direction="radial" />
      </Sequence>

      {/* Part 4: Statistics reveal (30-35s) – Cancer kids: 100 kids, human scale */}
      <Sequence from={fps * 30} durationInFrames={fps * 5}>
        {/* Real cut: mb_cancer_kids.mp4 – actual cancer kids charity, pure impact */}
        <UltraBackground type="video" src="footage/mrbeast/mb_cancer_kids.mp4" overlay="cold" neuralNet />
        <ParticleUniverse particleCount={40} particleType="data" speed={0.5} />
        <AbsoluteFill style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '0 5%' }}>
          <RotatingStatCard frontValue="0" frontLabel="Subscribers" backValue="Zero Views" backLabel="But Never Zero Hope" color="#FF0000" icon="👥" rotationDelay={0} />
          <RotatingStatCard frontValue="0" frontLabel="Views" backValue="Four Years" backLabel="Of Pure Dedication" color="#4285F4" icon="👁️" rotationDelay={15} />
          <RotatingStatCard frontValue="$0" frontLabel="Revenue" backValue="Priceless" backLabel="Determination" color="#34A853" icon="💰" rotationDelay={30} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// ============================================
// MASTER ROOT COMPONENT
// ============================================
export const UltimateFirst60Seconds: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* VO audio track */}
      <Audio src={staticFile('mrbeast_full_vo.mp3')} volume={1} />

      {/* === SCENES === */}
      <Sequence from={0} durationInFrames={fps * 15}>
        <UltimateScene1 />
      </Sequence>

      <Sequence from={fps * 15} durationInFrames={fps * 10}>
        <UltimateScene2 />
      </Sequence>

      <Sequence from={fps * 25} durationInFrames={fps * 35}>
        <UltimateScene3 />
      </Sequence>

      {/* Scene cross-fade blacks */}
      <Sequence from={fps * 14.8} durationInFrames={fps * 0.4}>
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame - fps * 14.8, [0, fps * 0.2, fps * 0.4], [0, 1, 0]) }} />
      </Sequence>
      <Sequence from={fps * 24.8} durationInFrames={fps * 0.4}>
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame - fps * 24.8, [0, fps * 0.2, fps * 0.4], [0, 1, 0]) }} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default UltimateFirst60Seconds;
