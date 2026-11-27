// Ultimate9x16First60Seconds.tsx
// MrBeast Documentary – YouTube Shorts / Reels / TikTok vertical version
// 1080×1920 | 30fps | 60 seconds | Real footage centre-cropped
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Sequence,
  spring,
  staticFile,
  Audio,
} from 'remotion';
import React from 'react';
import {
  VerticalLiquidTransition,
  MobileParticleUniverse,
  VerticalKineticText,
  VerticalStatCard,
  MobileLensFlare,
  VerticalLightLeak,
  MobileVideoBackground,
  MobileText,
} from './AdvancedComponents9x16';

// ─────────────────────────────────────────────
// SCENE 1  Cold Open  0–15s
// ─────────────────────────────────────────────
const VerticalScene1: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* 0–3s: Interview – MrBeast face on Joe Rogan, audio on */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <MobileVideoBackground src="footage/mrbeast/mb_bts_talk1.mp4" overlay="light" volume={0.7} />
        <VerticalLightLeak position="top" color="#4169E1" intensity={0.35} />
        {/* 🔊 badge */}
        <div style={{ position: 'absolute', top: '5%', right: '5%', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0,0,0,0.7)', padding: '10px 18px', borderRadius: 40, border: '2px solid rgba(255,255,255,0.3)' }}>
          <span style={{ fontSize: 20 }}>🔊</span>
          <span style={{ fontFamily: 'Arial,sans-serif', fontSize: 18, fontWeight: 700, color: '#fff' }}>MrBeast Speaking</span>
        </div>
        {/* Bottom text – doesn't block face */}
        <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)', width: '88%' }}>
          <MobileText size="large" effect="fade" delay={10}>He was just a kid in his bedroom...</MobileText>
        </div>
      </Sequence>
      {/* Transition */}
      <Sequence from={fps * 2.8} durationInFrames={fps * 0.4}>
        <VerticalLiquidTransition progress={interpolate(frame - fps * 2.8, [0, fps * 0.4], [0, 1])} direction="center-out" />
      </Sequence>
      {/* 3–6s: Young Jimmy footage + VHS effect */}
      <Sequence from={fps * 3} durationInFrames={fps * 3}>
        <MobileVideoBackground src="footage/mrbeast/mb_young_jimmy.mp4" overlay="warm" />
        <VerticalLightLeak position="bottom" color="#FF6B6B" intensity={0.5} />
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,transparent 0px,rgba(0,0,0,0.14) 3px,transparent 6px)', opacity: 0.28, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translateX(-50%)', width: '88%' }}>
          <MobileText size="large" effect="glow" delay={5}>Making videos no one watched...</MobileText>
        </div>
      </Sequence>
      {/* Transition */}
      <Sequence from={fps * 5.8} durationInFrames={fps * 0.4}>
        <VerticalLiquidTransition progress={interpolate(frame - fps * 5.8, [0, fps * 0.4], [0, 1])} direction="down" />
      </Sequence>
      {/* 6–9s: Interview + 4-year text + timeline – audio at 0.45 */}
      <Sequence from={fps * 6} durationInFrames={fps * 3}>
        <MobileVideoBackground src="footage/mrbeast/mb_interview.mp4" overlay="dark" volume={0.45} />
        <MobileParticleUniverse particleCount={60} type="data" speed={1.8} />
        {/* Audio badge */}
        <div style={{ position: 'absolute', top: '5%', right: '5%', display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(0,0,0,0.7)', padding: '10px 18px', borderRadius: 40, border: '2px solid rgba(255,255,255,0.3)' }}>
          <span style={{ fontSize: 20 }}>🔊</span>
          <span style={{ fontFamily: 'Arial,sans-serif', fontSize: 18, fontWeight: 700, color: '#fff' }}>MrBeast Speaking</span>
        </div>
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: 140, gap: 40 }}>
          <VerticalKineticText text="FOR FOUR YEARS STRAIGHT" size={68} color="#FFD700" assembleDelay={0} stacked />
          {/* Simple timeline bars */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, marginTop: 20 }}>
            {[2012, 2013, 2014, 2015, 2016].map((yr, i) => {
              const active = frame - fps * 6 > i * 10;
              return (
                <div key={yr} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                  <div style={{ width: active ? 28 : 16, height: active ? 28 : 16, borderRadius: '50%', background: active ? '#FFD700' : '#444', border: `4px solid ${active ? '#fff' : '#666'}`, boxShadow: active ? '0 0 25px #FFD700' : 'none', transition: 'all 0.3s' }} />
                  <div style={{ fontFamily: 'Impact, sans-serif', fontSize: 38, color: active ? '#FFD700' : '#555', textShadow: active ? '0 0 12px #FFD700' : 'none' }}>{yr}</div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </Sequence>
      {/* Transition */}
      <Sequence from={fps * 8.8} durationInFrames={fps * 0.4}>
        <VerticalLiquidTransition progress={interpolate(frame - fps * 8.8, [0, fps * 0.4], [0, 1])} direction="up" />
      </Sequence>
      {/* 9–15s: $100M reveal – real cash footage */}
      <Sequence
        from={fps * 9}
        durationInFrames={fps * 6}
      >
        <MobileVideoBackground src="footage/mrbeast/mb_million_cash.mp4" overlay="vibrant" />
        <MobileParticleUniverse particleCount={100} type="money" speed={1.2} />
        <MobileLensFlare x={0.5} y={0.25} intensity={1} color="#FFD700" />
        <VerticalLightLeak position="top" color="#FFD700" intensity={0.6} />
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 50, padding: '0 30px' }}>
          <MobileText size="medium" effect="fade" delay={0}>Today, he's given away over</MobileText>
          <div style={{
            background: 'linear-gradient(135deg,#FFD700 0%,#FFA500 100%)',
            padding: '55px 70px', borderRadius: 40,
            border: '6px solid #fff',
            boxShadow: '0 35px 90px rgba(255,215,0,0.7),0 0 120px rgba(255,215,0,0.5)',
            transform: `scale(${spring({ frame: frame - fps * 9.5, fps: 30, config: { damping: 80, stiffness: 150 } })})`,
          }}>
            <div style={{ fontFamily: 'Impact,sans-serif', fontSize: 160, fontWeight: 900, color: '#000', letterSpacing: 8, textAlign: 'center', lineHeight: 1 }}>$100M+</div>
          </div>
          <Sequence
            from={fps * 2}
            durationInFrames={fps * 4}
            layout="none"
          >
            <MobileText size="medium" effect="fade" delay={0}>to strangers.</MobileText>
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 2  Title Card + Rapid Cuts  15–25s
// ─────────────────────────────────────────────
const VerticalScene2: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  const cut1 = fps * 2, cut2 = fps * 4, cut3 = fps * 6, cut4 = fps * 8;
  const flashAt = (cf: number) => {
    const d = Math.abs(frame - cf);
    return d < 4 ? interpolate(d, [0, 4], [0.9, 0], { extrapolateRight: 'clamp' }) : 0;
  };
  const flash = Math.max(flashAt(cut1), flashAt(cut2), flashAt(cut3), flashAt(cut4));
  const activeClip = frame < cut1 ? 0 : frame < cut2 ? 1 : frame < cut3 ? 2 : frame < cut4 ? 3 : 4;

  return (
    <AbsoluteFill>
      {/* Rapid cuts */}
      <Sequence from={0} durationInFrames={cut1 + 4}>
        <MobileVideoBackground src="footage/mrbeast/mb_bts_talk1.mp4" overlay="light" volume={0.3} />
      </Sequence>
      <Sequence from={cut1} durationInFrames={fps * 2 + 4}>
        <MobileVideoBackground src="footage/mrbeast/mb_cut_reaction.mp4" overlay="warm" />
      </Sequence>
      <Sequence from={cut2} durationInFrames={fps * 2 + 4}>
        <MobileVideoBackground src="footage/mrbeast/mb_cut_hospital_walk.mp4" overlay="cold" />
      </Sequence>
      <Sequence from={cut3} durationInFrames={fps * 2 + 4}>
        <MobileVideoBackground src="footage/mrbeast/mb_cut_challenge.mp4" overlay="vibrant" />
      </Sequence>
      <Sequence from={cut4} durationInFrames={fps * 2 + 4}>
        <MobileVideoBackground src="footage/mrbeast/mb_bts_talk2.mp4" overlay="light" volume={0.3} />
      </Sequence>
      {/* Flash burst between cuts */}
      <AbsoluteFill style={{ background: '#fff', opacity: flash, pointerEvents: 'none' }} />
      {/* FX */}
      <MobileLensFlare x={0.5} y={0.2} intensity={0.7} color="#00FFFF" />
      <VerticalLightLeak position="top" color="#FF00FF" intensity={0.22} />
      <VerticalLightLeak position="bottom" color="#00FFFF" intensity={0.22} />
      {/* Vignette so text pops */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(0,0,0,0.6) 0%,rgba(0,0,0,0.12) 50%,rgba(0,0,0,0.6) 100%)', pointerEvents: 'none' }} />
      {/* Title text */}
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 40, padding: '0 40px' }}>
        <Sequence from={0} durationInFrames={fps * 10} layout="none">
          <VerticalKineticText text="FROM NOTHING" size={90} color="#ffffff" assembleDelay={0} />
        </Sequence>
        <Sequence
          from={fps * 1.5}
          durationInFrames={fps * 8.5}
          layout="none"
        >
          <div style={{ transform: `scale(${spring({ frame: frame - fps * 1.5, fps: 30, config: { damping: 100, stiffness: 200 } })})` }}>
            <div style={{ fontFamily: 'Impact,sans-serif', fontSize: 105, fontWeight: 900, background: 'linear-gradient(135deg,#FFD700 0%,#FF4444 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textAlign: 'center', letterSpacing: 6, filter: 'drop-shadow(0 0 40px rgba(255,215,0,0.8))', lineHeight: 1.1 }}>TO MILLIONS</div>
          </div>
        </Sequence>
        <Sequence
          from={fps * 3.5}
          durationInFrames={fps * 6.5}
          layout="none"
        >
          <div style={{ background: 'rgba(0,255,255,0.12)', padding: '22px 46px', borderRadius: 50, border: '4px solid rgba(0,255,255,0.55)', boxShadow: '0 0 50px rgba(0,255,255,0.4)', opacity: spring({ frame: frame - fps * 3.5, fps: 30, config: { damping: 100, stiffness: 200 } }) }}>
            <div style={{ fontFamily: 'Arial,sans-serif', fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: 2, textTransform: 'uppercase', textAlign: 'center', lineHeight: 1.5 }}>The Untold Story of<br />YouTube's Biggest Heart</div>
          </div>
        </Sequence>
      </AbsoluteFill>
      {/* Progress dots */}
      <div style={{ position: 'absolute', bottom: '6%', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 12 }}>
        {[0, 1, 2, 3, 4].map((dot) => (
          <div key={dot} style={{ width: 12, height: 12, borderRadius: '50%', background: dot === activeClip ? '#fff' : 'rgba(255,255,255,0.28)', boxShadow: dot === activeClip ? '0 0 14px #fff' : 'none' }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// SCENE 3  Chapter 1 – The Origin  25–60s
// ─────────────────────────────────────────────
const VerticalScene3: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      {/* 0–10s: SpaceX event scale moment */}
      <Sequence from={0} durationInFrames={fps * 10}>
        <MobileVideoBackground src="footage/mrbeast/mb_spacex_event.mp4" overlay="cold" />
        <MobileParticleUniverse particleCount={50} type="stars" speed={0.5} />
        {frame > fps * 7 && (
          <div style={{ position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)', width: '85%' }}>
            <div style={{ background: 'rgba(0,0,0,0.92)', padding: '25px 40px', borderRadius: 25, border: '4px solid #FF4444', boxShadow: '0 0 50px rgba(255,68,68,0.6)', opacity: spring({ frame: frame - fps * 7, fps, config: { damping: 100, stiffness: 200 } }) }}>
              <div style={{ fontFamily: 'Arial,sans-serif', fontSize: 38, fontWeight: 700, color: '#fff', textAlign: 'center' }}>📍 Greenville, NC</div>
            </div>
          </div>
        )}
      </Sequence>
      {/* Transition */}
      <Sequence from={fps * 9.7} durationInFrames={fps * 0.6}>
        <VerticalLiquidTransition progress={interpolate(frame - fps * 9.7, [0, fps * 0.6], [0, 1])} direction="down" />
      </Sequence>
      {/* 10–20s: Interview + 2012 overlay */}
      <Sequence from={fps * 10} durationInFrames={fps * 10}>
        <MobileVideoBackground src="footage/mrbeast/mb_interview.mp4" overlay="warm" volume={0.4} />
        <VerticalLightLeak position="top" color="#FFA500" intensity={0.6} />
        <div style={{ position: 'absolute', top: '18%', left: '50%', transform: 'translateX(-50%)' }}>
          <div style={{ background: 'rgba(0,0,0,0.9)', padding: '38px 85px', borderRadius: 35, border: '5px solid #FFD700', boxShadow: '0 0 70px rgba(255,215,0,0.7)', transform: `scale(${spring({ frame: frame - fps * 10, fps, config: { damping: 100, stiffness: 200 } })})` }}>
            <div style={{ fontFamily: '"Courier New",monospace', fontSize: 105, fontWeight: 900, color: '#FFD700', letterSpacing: 12, textShadow: '0 0 40px #FFD700' }}>2012</div>
          </div>
        </div>
        <div style={{ position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)', width: '88%' }}>
          <Sequence from={fps * 2} durationInFrames={fps * 8}>
            <div style={{ background: 'rgba(0,0,0,0.88)', padding: '38px 42px', borderRadius: 28, border: '3px solid rgba(255,255,255,0.22)' }}>
              <MobileText size="large" effect="glow" delay={0}>A 13-year-old Jimmy Donaldson uploads his first YouTube video.</MobileText>
            </div>
          </Sequence>
        </div>
      </Sequence>
      {/* Transition */}
      <Sequence from={fps * 19.7} durationInFrames={fps * 0.6}>
        <VerticalLiquidTransition progress={interpolate(frame - fps * 19.7, [0, fps * 0.6], [0, 1])} direction="center-out" />
      </Sequence>
      {/* 20–30s: Arctic – "never gave up" spirit */}
      <Sequence from={fps * 20} durationInFrames={fps * 10}>
        <MobileVideoBackground src="footage/mrbeast/mb_arctic.mp4" overlay="cold" />
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg,rgba(0,0,0,0.1) 0px,transparent 3px)', opacity: 0.3 }} />
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '85%' }}>
          <Sequence from={fps * 2} durationInFrames={fps * 8}>
            <div style={{ background: 'rgba(0,0,0,0.9)', padding: '42px 48px', borderRadius: 28, border: '3px solid rgba(255,255,255,0.3)', boxShadow: '0 10px 50px rgba(0,0,0,0.8)' }}>
              <MobileText size="medium" effect="glow" delay={0}>But something inside him refused to quit.</MobileText>
            </div>
          </Sequence>
        </div>
      </Sequence>
      {/* Transition */}
      <Sequence
        from={fps * 29.7}
        durationInFrames={fps * 0.6}
      >
        <VerticalLiquidTransition progress={interpolate(frame - fps * 29.7, [0, fps * 0.6], [0, 1])} direction="up" />
      </Sequence>
      {/* 30–35s: Cancer kids – stat cards */}
      <Sequence from={fps * 30} durationInFrames={fps * 5}>
        <MobileVideoBackground src="footage/mrbeast/mb_cancer_kids.mp4" overlay="dark" />
        <MobileParticleUniverse particleCount={40} type="data" speed={0.6} />
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-evenly', padding: '80px 0' }}>
          <Sequence from={0} durationInFrames={fps * 5} layout="none">
            <VerticalStatCard value="0" label="Subscribers" sublabel="But never gave up" color="#FF0000" icon="👥" delay={0} />
          </Sequence>
          <Sequence from={15} durationInFrames={fps * 5} layout="none">
            <VerticalStatCard value="0" label="Views" sublabel="Four years of dedication" color="#4285F4" icon="👁️" delay={0} />
          </Sequence>
          <Sequence from={30} durationInFrames={fps * 5} layout="none">
            <VerticalStatCard value="$0" label="Revenue" sublabel="Priceless determination" color="#34A853" icon="💰" delay={0} />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────
// MAIN COMPOSITION
// ─────────────────────────────────────────────
export const Ultimate9x16First60Seconds: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {/* GLOBAL VOICEOVER */}
      <Audio src={staticFile('mrbeast_full_vo.mp3')} volume={1} />
      
      {/* Scene 1: 0–15s */}
      <Sequence from={0} durationInFrames={fps * 15}>
        <VerticalScene1 />
      </Sequence>

      {/* Black flash between scenes */}
      <Sequence from={fps * 14.8} durationInFrames={fps * 0.4}>
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame - fps * 14.8, [0, fps * 0.2, fps * 0.4], [0, 1, 0]) }} />
      </Sequence>

      {/* Scene 2: 15–25s */}
      <Sequence from={fps * 15} durationInFrames={fps * 10}>
        <VerticalScene2 />
      </Sequence>

      {/* Black flash */}
      <Sequence from={fps * 24.8} durationInFrames={fps * 0.4}>
        <AbsoluteFill style={{ background: '#000', opacity: interpolate(frame - fps * 24.8, [0, fps * 0.2, fps * 0.4], [0, 1, 0]) }} />
      </Sequence>

      {/* Scene 3: 25–60s */}
      <Sequence from={fps * 25} durationInFrames={fps * 35}>
        <VerticalScene3 />
      </Sequence>
    </AbsoluteFill>
  );
};

export default Ultimate9x16First60Seconds;
