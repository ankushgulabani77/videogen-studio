import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
  Img,
} from 'remotion';
import { PhoneMockup } from './components/PhoneMockup';
import { KenBurnsImage } from './components/KenBurnsImage';
import { LabelCard } from './components/LabelCard';
import { AnimatedArrow } from './components/AnimatedArrow';
import { ComparisonRow } from './components/ComparisonRow';
import { SplitScreen } from './components/SplitScreen';

const FPS = 60;
const s = (seconds: number) => Math.round(seconds * FPS);

// ─── PERSISTENT BACKGROUND GRID ────────────────────────────────────────────
const BackgroundGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const offset = (frame * 0.4) % 40;
  return (
    <AbsoluteFill>
      <svg width="100%" height="100%" style={{ position: 'absolute', opacity: 0.07 }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform={`translate(0,${offset})`}>
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00F3FF" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      {/* Floating data particles */}
      {[...Array(12)].map((_, i) => {
        const x = ((i * 137.5) % 100);
        const y = ((frame * (0.2 + i * 0.05)) % 110) - 5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: 3,
              height: 3,
              borderRadius: '50%',
              background: i % 3 === 0 ? '#00F3FF' : i % 3 === 1 ? '#FFD700' : '#00FF88',
              opacity: 0.4,
              boxShadow: `0 0 6px currentColor`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ─── BLOCK 1: THE HOOK (0–5s) ───────────────────────────────────────────────
const HookBlock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // BG cross-dissolve at ~2.5s
  const bg1Opacity = interpolate(frame, [s(2), s(3)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bg2Opacity = interpolate(frame, [s(2), s(3)], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phone entry
  const phoneScale = spring({ frame, fps, config: { damping: 22, stiffness: 280 } });

  // Comparison bars entry
  const bar1Progress = spring({ frame: Math.max(0, frame - s(1.6)), fps, config: { damping: 30, stiffness: 100 } });
  const bar2Progress = spring({ frame: Math.max(0, frame - s(1.8)), fps, config: { damping: 14, stiffness: 300 } });

  // Split screen entry
  const splitReveal = spring({ frame: Math.max(0, frame - s(3)), fps, config: { damping: 14, stiffness: 200 } });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {/* Background layers */}
      <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="right" startScale={1} endScale={1.15} style={{ opacity: bg1Opacity }} />
      <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="left" startScale={1.15} endScale={1} style={{ opacity: bg2Opacity, position: 'absolute', top: 0, left: 0 }} />
      {/* Dark overlay */}
      <AbsoluteFill style={{ background: 'rgba(10,10,15,0.65)' }} />

      {/* 0–1.5s: Phone with RESUME OBSOLETE */}
      {frame < s(1.5) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          <div style={{ transform: `scale(${phoneScale}) rotateY(-15deg) rotateX(10deg)` }}>
            <PhoneMockup glowColor="#FF0033" width={260} height={500}>
              <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#0A0A0F' }}>
                <LabelCard text="RESUME OBSOLETE" textColor="#FF0033" bgColor="rgba(255,0,51,0.15)" style={{ border: '2px solid #FF0033', fontSize: '28px' }} />
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <AnimatedArrow startX={width * 0.75} startY={height * 0.2} endX={width * 0.25} endY={height * 0.75} color="#FF0033" strokeWidth={8} entryFrame={20} />
        </AbsoluteFill>
      )}

      {/* 1.5–3s: Comparison Rows */}
      {frame >= s(1.5) && frame < s(3) && (
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 40px', zIndex: 10 }}>
          <LabelCard text="COST: $4K/Mo vs $0.03/Task" textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ border: '1px solid #FFD700', marginBottom: 40, fontSize: '22px' }} />
          <ComparisonRow label="Human · Excel / Manual" color="#FF0033" fillPercentage={0.85} entryFrame={s(1.6)} isFast={false} />
          <ComparisonRow label="AI Autonomous Agents" color="#00FF88" fillPercentage={1} entryFrame={s(1.8)} isFast={true} />
        </AbsoluteFill>
      )}

      {/* 3–5s: Split Screen Replaced vs Architects */}
      {frame >= s(3) && (
        <AbsoluteFill style={{ zIndex: 10 }}>
          <SplitScreen
            entryFrame={s(3)}
            topComponent={
              <AbsoluteFill>
                <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="right" startScale={1} endScale={1.1} />
                <AbsoluteFill style={{ background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <LabelCard text="THE REPLACED (99%)" textColor="#FF0033" bgColor="rgba(255,0,51,0.15)" style={{ border: '1px solid #FF0033', fontSize: '22px' }} />
                </AbsoluteFill>
              </AbsoluteFill>
            }
            bottomComponent={
              <AbsoluteFill>
                <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="left" startScale={1.1} endScale={1} />
                <AbsoluteFill style={{ background: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <LabelCard text="THE ARCHITECTS (1%)" textColor="#00FF88" bgColor="rgba(0,255,136,0.15)" style={{ border: '1px solid #00FF88', fontSize: '22px' }} />
                </AbsoluteFill>
              </AbsoluteFill>
            }
          />
          {/* Gold upward arrow: ORCHESTRATE */}
          <AnimatedArrow
            startX={width / 2} startY={height * 0.74}
            endX={width / 2} endY={height * 0.28}
            color="#FFD700" strokeWidth={6} entryFrame={s(3.2)}
          />
          <div style={{
            position: 'absolute',
            left: width / 2 + 16,
            top: height * 0.5,
            transform: 'translateY(-50%)',
            opacity: interpolate(splitReveal, [0.6, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}>
            <LabelCard text="ORCHESTRATE" textColor="#FFD700" bgColor="rgba(255,215,0,0.15)" style={{ border: '1px solid #FFD700', fontSize: '18px' }} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── BLOCK 2: SKILL 1 — AGENT ORCHESTRATION (5–20s) ─────────────────────────
const Skill1Block: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 22, stiffness: 280 } });
  const orbitAngle = interpolate(frame, [s(3), s(7)], [0, 360], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: '#0A0A0F' }} />
      {/* Tron grid background */}
      <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="center" startScale={1} endScale={1.08} style={{ opacity: 0.12 }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,10,15,0.9) 0%, transparent 30%, rgba(10,10,15,0.9) 100%)' }} />

      {/* 0–0.8s: Title */}
      {frame < s(0.8) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 50 }}>
          <div style={{ transform: `scale(${titleScale})` }}>
            <LabelCard text="SKILL 1: AGENT ORCHESTRATION" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ fontSize: '32px', border: '2px solid #00F3FF', textAlign: 'center', padding: '20px 40px' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 0.5–3s: Terminal Phone + Arrow */}
      {frame >= s(0.5) && frame < s(3) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          <div style={{ transform: 'rotateY(-15deg) rotateX(10deg)', filter: 'drop-shadow(0 0 30px #00F3FF44)' }}>
            <PhoneMockup glowColor="#00F3FF" width={260} height={500}>
              <AbsoluteFill style={{ background: '#0D1117', padding: '48px 20px 20px', overflow: 'hidden' }}>
                <pre style={{ color: '#00FF88', fontFamily: 'monospace', fontSize: '11px', lineHeight: 1.8, margin: 0, whiteSpace: 'pre-wrap' }}>
                  {`[Agent:Negotiator] Initializing...\n[Agent:Coder] Compiling modules...\n[Agent:Logistics] Route planning...\n\n> Swarm Consensus Reached.\n> Execution Complete.\n> 14 Tasks | $12k Saved | 0 Errors`}
                </pre>
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <AnimatedArrow startX={width * 0.6} startY={height * 0.48} endX={width * 0.82} endY={height * 0.3} color="#00F3FF" strokeWidth={3} entryFrame={s(0.8)} />
          <div style={{ position: 'absolute', right: 20, top: height * 0.22 }}>
            <LabelCard text="SPECIALIZED AGENTS" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ border: '1px solid #00F3FF', fontSize: '18px' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 3–7s: Orbit Carousel */}
      {frame >= s(3) && frame < s(7) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          {/* Orchestrator center */}
          <div style={{ position: 'absolute', zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'radial-gradient(circle, #00F3FF55, #0A0A0F)', border: '2px solid #00F3FF', boxShadow: '0 0 40px #00F3FF55', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ color: '#00F3FF', fontSize: '11px', fontWeight: 700, textAlign: 'center', fontFamily: 'monospace' }}>YOU</span>
            </div>
            <LabelCard text="ORCHESTRATOR" textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ border: '1px solid #FFD700', fontSize: '14px', marginTop: 8 }} />
          </div>

          {/* Dashed orbit ring */}
          <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
            <circle cx={width / 2} cy={height / 2} r={220} fill="none" stroke="#FFD70033" strokeWidth={1} strokeDasharray="8,6" />
            {([
              { label: 'NEGOTIATOR', icon: '🤝', offset: 0 },
              { label: 'CODER', icon: '</>', offset: 120 },
              { label: 'LOGISTICS', icon: '📦', offset: 240 },
            ] as { label: string; icon: string; offset: number }[]).map(({ label, icon, offset }) => {
              const angle = ((orbitAngle + offset) * Math.PI) / 180;
              const cx = width / 2 + Math.cos(angle) * 220;
              const cy = height / 2 + Math.sin(angle) * 220;
              return (
                <g key={label}>
                  <line x1={width / 2} y1={height / 2} x2={cx} y2={cy} stroke="#FFD70066" strokeWidth={1.5} strokeDasharray="5,5" />
                  <circle cx={cx} cy={cy} r={48} fill="#0A0A0F" stroke="#00F3FF" strokeWidth={2} />
                  <text x={cx} y={cy - 8} textAnchor="middle" fill="#00F3FF" fontSize="18">{icon}</text>
                  <text x={cx} y={cy + 10} textAnchor="middle" fill="#00F3FF" fontSize="9" fontWeight="700" fontFamily="monospace">{label}</text>
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      )}

      {/* 7–10s: City Timelapse */}
      {frame >= s(7) && frame < s(10) && (
        <AbsoluteFill style={{ zIndex: 10 }}>
          <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="left" startScale={1} endScale={1.2} />
          <AbsoluteFill style={{ background: 'rgba(10,10,15,0.5)' }} />
          <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '100px' }}>
            <LabelCard text="WORKS WHILE YOU SLEEP" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ fontSize: '36px', border: '2px solid #00F3FF', textShadow: '0 0 20px #00F3FF', padding: '20px 40px' }} />
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* 10–15s: SplitScreen Prompt → Result */}
      {frame >= s(10) && (
        <AbsoluteFill style={{ zIndex: 10 }}>
          <SplitScreen
            entryFrame={s(10)}
            topComponent={
              <AbsoluteFill style={{ background: '#0D1117', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
                <div style={{ color: '#8B949E', fontSize: '14px', fontFamily: 'monospace', marginBottom: '12px' }}>YOUR PROMPT:</div>
                <div style={{ background: '#161B22', border: '1px solid #30363D', borderRadius: '8px', padding: '16px 24px', color: '#E6EDF3', fontFamily: 'monospace', fontSize: '18px', textAlign: 'center' }}>
                  Deploy Supply Chain Swarm
                </div>
              </AbsoluteFill>
            }
            bottomComponent={
              <AbsoluteFill style={{ background: '#050F05', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <PhoneMockup glowColor="#00FF88" width={280} height={240}>
                  <AbsoluteFill style={{ background: '#0D1117', padding: '40px 24px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '16px' }}>
                    <div style={{ color: '#00FF88', fontSize: '16px', fontFamily: 'monospace' }}>✓ 14 Tasks Executed</div>
                    <div style={{ color: '#FFD700', fontSize: '16px', fontFamily: 'monospace' }}>✓ $12k Saved</div>
                    <div style={{ color: '#00F3FF', fontSize: '16px', fontFamily: 'monospace' }}>✓ 0 Errors</div>
                  </AbsoluteFill>
                </PhoneMockup>
              </AbsoluteFill>
            }
          />
          <AnimatedArrow startX={width / 2} startY={height * 0.46} endX={width / 2} endY={height * 0.54} color="#00FF88" strokeWidth={5} entryFrame={s(10.5)} />
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
            <LabelCard text="ARCHITECT, NOT OPERATOR" textColor="#00FF88" bgColor="rgba(0,255,136,0.1)" style={{ border: '1px solid #00FF88', fontSize: '20px', whiteSpace: 'nowrap' }} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── BLOCK 3: SKILL 2 — SYNTHETIC DATA (20–35s) ──────────────────────────────
const Skill2Block: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 22, stiffness: 280 } });

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: '#0A0A0F' }} />
      <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="right" startScale={1} endScale={1.1} style={{ opacity: 0.15 }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(10,10,15,0.85) 0%, transparent 40%, rgba(10,10,15,0.85) 100%)' }} />

      {/* 0–0.8s: Title */}
      {frame < s(0.8) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 50 }}>
          <div style={{ transform: `scale(${titleScale})` }}>
            <LabelCard text="SKILL 2: SYNTHETIC DATA ARCHITECTURE" textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ fontSize: '28px', border: '2px solid #FFD700', textAlign: 'center', padding: '20px 40px' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 0.5–4s: Comparison Rows */}
      {frame >= s(0.5) && frame < s(4) && (
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '0 40px', zIndex: 10, gap: '16px' }}>
          {/* REAL DATA — barely fills */}
          <div style={{ width: '100%' }}>
            <div style={{ color: '#FF0033', fontFamily: 'monospace', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>❌ REAL DATA</div>
            <div style={{ color: '#888', fontSize: '14px', marginBottom: '12px' }}>$$$ Expensive · 🔒 Regulated · 🐢 Slow</div>
            <ComparisonRow label="" color="#FF0033" fillPercentage={0.25} entryFrame={s(0.6)} isFast={false} />
          </div>
          <div style={{ width: '100%', marginTop: '16px' }}>
            <div style={{ color: '#00FF88', fontFamily: 'monospace', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>✅ SYNTHETIC DATA</div>
            <div style={{ color: '#888', fontSize: '14px', marginBottom: '12px' }}>∞ Infinite · ✅ Compliant · ⚡ Instant</div>
            <ComparisonRow label="" color="#00FF88" fillPercentage={1} entryFrame={s(0.9)} isFast={true} />
          </div>
        </AbsoluteFill>
      )}

      {/* 4–8s: Generating Phone */}
      {frame >= s(4) && frame < s(8) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          <div style={{ transform: 'rotateY(-15deg) rotateX(10deg)', filter: 'drop-shadow(0 0 30px #FFD70044)' }}>
            <PhoneMockup glowColor="#FFD700" width={260} height={500}>
              <AbsoluteFill style={{ background: '#0D1117', padding: '48px 20px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ color: '#8B949E', fontSize: '12px', fontFamily: 'monospace' }}>Gretel / SDV Dashboard</div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
                  <div style={{ color: '#FFD700', fontSize: '14px', fontFamily: 'monospace', animation: 'none' }}>
                    {`GENERATING ROWS: ${Math.min(99999, frame * 1200 - s(4) * 1200 + 100)}`}
                  </div>
                  <div style={{ width: '100%', height: '4px', background: '#1a1a2e', borderRadius: '2px' }}>
                    <div style={{ height: '100%', background: '#FFD700', borderRadius: '2px', width: `${Math.min(100, (frame - s(4)) / s(4) * 100)}%`, boxShadow: '0 0 8px #FFD700' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <LabelCard text="Perfectly Labeled" textColor="#00FF88" bgColor="rgba(0,255,136,0.1)" style={{ fontSize: '11px', border: '1px solid #00FF88', padding: '4px 10px' }} />
                  <LabelCard text="HIPAA Compliant" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ fontSize: '11px', border: '1px solid #00F3FF', padding: '4px 10px' }} />
                </div>
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <div style={{ position: 'absolute', right: 20, top: height * 0.3 }}>
            <LabelCard text="PERFECTLY LABELED" textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ border: '1px solid #FFD700', fontSize: '18px' }} />
          </div>
          <AnimatedArrow startX={width * 0.62} startY={height * 0.4} endX={width * 0.85} endY={height * 0.32} color="#FFD700" strokeWidth={3} entryFrame={s(4.5)} />
        </AbsoluteFill>
      )}

      {/* 8–12s: Split Screen Competitor vs You */}
      {frame >= s(8) && frame < s(12) && (
        <AbsoluteFill style={{ zIndex: 10 }}>
          <SplitScreen
            entryFrame={s(8)}
            topComponent={
              <AbsoluteFill>
                <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="right" startScale={1} endScale={1.1} />
                <AbsoluteFill style={{ background: 'rgba(255,0,51,0.3)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                  <LabelCard text="COMPETITOR: MESSY DATA → HALLUCINATIONS" textColor="#FF0033" bgColor="rgba(255,0,51,0.1)" style={{ fontSize: '18px', border: '1px solid #FF0033', textAlign: 'center' }} />
                </AbsoluteFill>
              </AbsoluteFill>
            }
            bottomComponent={
              <AbsoluteFill>
                <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="left" startScale={1.1} endScale={1} />
                <AbsoluteFill style={{ background: 'rgba(0,255,136,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
                  <LabelCard text="YOUR MODEL: SYNTHETIC GOLD → SOTA ACCURACY" textColor="#00FF88" bgColor="rgba(0,255,136,0.1)" style={{ fontSize: '18px', border: '1px solid #00FF88', textAlign: 'center' }} />
                </AbsoluteFill>
              </AbsoluteFill>
            }
          />
          <AnimatedArrow startX={width / 2} startY={height * 0.74} endX={width / 2} endY={height * 0.28} color="#FFD700" strokeWidth={5} entryFrame={s(8.5)} />
          <div style={{ position: 'absolute', left: width / 2 + 16, top: height * 0.48, transform: 'translateY(-50%)' }}>
            <LabelCard text="PROPRIETARY MOAT" textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ border: '1px solid #FFD700', fontSize: '16px' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 12–15s: Stripe Dashboard Phone */}
      {frame >= s(12) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          <div style={{ transform: 'rotateY(-20deg) rotateX(15deg)', filter: 'drop-shadow(0 0 40px #FFD70077)' }}>
            <PhoneMockup glowColor="#FFD700" width={280} height={480}>
              <AbsoluteFill style={{ background: '#0D1117', padding: '48px 20px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
                <div style={{ color: '#8B949E', fontSize: '12px', fontFamily: 'monospace' }}>stripe.com/dashboard</div>
                <div style={{ fontSize: '42px', fontWeight: 800, color: '#FFD700', fontFamily: 'monospace', textShadow: '0 0 20px #FFD700' }}>$48,000</div>
                <div style={{ color: '#8B949E', fontSize: '12px', fontFamily: 'monospace' }}>MRR</div>
                <div style={{ color: '#666', fontSize: '11px', textAlign: 'center' }}>Product: Synthetic Medical Datasets</div>
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', paddingBottom: '60px' }}>
            <LabelCard text="SELL THE SHOVELS" textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ fontSize: '32px', border: '2px solid #FFD700', letterSpacing: '4px', padding: '16px 40px' }} />
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── BLOCK 4: SKILL 3 — PRODUCTIZATION (35–45s) ──────────────────────────────
const Skill3Block: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 22, stiffness: 280 } });

  // Rapid fire niches: 3 niches over ~4s (s(6) to s(10))
  const niches = [
    { name: 'TaxGPT Pro', niche: 'TAX COMPLIANCE', price: '$299/Mo/Seat', color: '#00F3FF' },
    { name: 'LeadSniper AI', niche: 'B2B QUALIFICATION', price: '$499/Mo', color: '#FFD700' },
    { name: 'MediCode Auto', niche: 'MEDICAL CODING', price: '$1,200/Mo', color: '#00FF88' },
  ];
  const activeNiche = Math.floor(Math.min(2, (frame - s(6)) / s(1.33)));

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: '#050F0A' }} />
      <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="right" startScale={1} endScale={1.08} style={{ opacity: 0.1 }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,15,10,0.9) 0%, transparent 40%, rgba(5,15,10,0.9) 100%)' }} />

      {/* 0–0.5s: Title */}
      {frame < s(0.5) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 50 }}>
          <div style={{ transform: `scale(${titleScale})` }}>
            <LabelCard text="SKILL 3: AI-NATIVE PRODUCTIZATION" textColor="#00FF88" bgColor="rgba(0,255,136,0.1)" style={{ fontSize: '28px', border: '2px solid #00FF88', textAlign: 'center', padding: '20px 40px', fontFamily: 'monospace' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 0.5–3s: ChatGPT Wrapper death */}
      {frame >= s(0.5) && frame < s(3) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          <div style={{ transform: 'rotateY(-15deg) rotateX(10deg)' }}>
            <PhoneMockup glowColor="#FF0033" width={260} height={500}>
              <AbsoluteFill style={{ background: '#fff', padding: '48px 20px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
                <div style={{ color: '#000', fontSize: '18px', fontWeight: 700 }}>ChatGPT Wrapper v1.0</div>
                <div style={{ background: '#f0f0f0', borderRadius: '24px', padding: '12px 24px', color: '#333', fontSize: '14px', width: '80%', textAlign: 'center' }}>
                  Ask me anything...
                </div>
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <AnimatedArrow startX={width * 0.3} startY={height * 0.25} endX={width * 0.7} endY={height * 0.75} color="#FF0033" strokeWidth={10} entryFrame={s(1)} />
          <div style={{ position: 'absolute', left: '24px', top: height * 0.2 }}>
            <LabelCard text="WRAPPER = COMMODITY" textColor="#FF0033" bgColor="rgba(255,0,51,0.1)" style={{ border: '2px solid #FF0033', fontSize: '22px' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 3–6s: Reasoning Loop 3-panel */}
      {frame >= s(3) && frame < s(6) && (
        <AbsoluteFill style={{ zIndex: 10, display: 'flex', flexDirection: 'column', padding: '20px' }}>
          {/* Panel 1 */}
          <div style={{ flex: 1, background: '#0D1117', border: '1px solid #30363D', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '16px', marginBottom: '8px' }}>
            <LabelCard text="1. INPUT" textColor="#888" bgColor="transparent" style={{ fontSize: '14px', padding: '4px 12px', border: '1px solid #333' }} />
            <div style={{ color: '#E6EDF3', fontFamily: 'monospace', marginTop: '12px', fontSize: '14px' }}>📄 Raw Invoice PDF</div>
          </div>
          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '40px' }}>
            <div style={{ width: '2px', height: '30px', background: '#00F3FF', boxShadow: '0 0 6px #00F3FF' }} />
          </div>
          {/* Panel 2 */}
          <div style={{ flex: 1.5, background: '#0D1117', border: '2px solid #00F3FF', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '16px', marginBottom: '8px' }}>
            <LabelCard text="2. REASONING LOOP" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ fontSize: '14px', padding: '4px 12px', border: '1px solid #00F3FF', marginBottom: '12px' }} />
            <pre style={{ color: '#E6EDF3', fontFamily: 'monospace', fontSize: '12px', lineHeight: 2, margin: 0 }}>
              {`► OCR Extract Text\n► Agent: Validate Vendor DB\n► Logic: Match Tax Code\n► Check: Anomaly Detection\n► Structured JSON Output`}
            </pre>
          </div>
          {/* Arrow */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '40px' }}>
            <div style={{ width: '2px', height: '30px', background: '#00FF88', boxShadow: '0 0 6px #00FF88' }} />
          </div>
          {/* Panel 3 */}
          <div style={{ flex: 1, background: '#0D1117', border: '1px solid #00FF88', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '16px' }}>
            <LabelCard text="3. OUTPUT" textColor="#00FF88" bgColor="rgba(0,255,136,0.1)" style={{ fontSize: '14px', padding: '4px 12px', border: '1px solid #00FF88', marginBottom: '12px' }} />
            <div style={{ color: '#00FF88', fontFamily: 'monospace', fontSize: '11px', textAlign: 'left', width: '100%' }}>
              {`{ "vendor": "Acme", "amount": 1200, "tax_code": "GST-10", "anomaly": false }`}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* 6–10s: Rapid Fire Niches */}
      {frame >= s(6) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          {niches.map((niche, i) => {
            const start = s(6) + i * s(1.33);
            if (frame < start || frame >= start + s(1.33)) return null;
            const nf = frame - start;
            const scl = spring({ frame: nf, fps, config: { damping: 22, stiffness: 280 } });
            const fadeOut = interpolate(nf, [s(1), s(1.33)], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <AbsoluteFill key={i} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: fadeOut }}>
                <div style={{ transform: `scale(${scl}) rotateY(-15deg) rotateX(10deg)` }}>
                  <PhoneMockup glowColor={niche.color} width={260} height={460}>
                    <AbsoluteFill style={{ background: '#0D1117', padding: '48px 20px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '12px' }}>
                      <div style={{ color: niche.color, fontSize: '20px', fontWeight: 700, fontFamily: 'monospace' }}>{niche.name}</div>
                      <div style={{ color: '#666', fontSize: '12px' }}>Enterprise SaaS Dashboard</div>
                    </AbsoluteFill>
                  </PhoneMockup>
                </div>
                <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <LabelCard text={niche.niche} textColor={niche.color} bgColor={`${niche.color}18`} style={{ fontSize: '24px', border: `1px solid ${niche.color}` }} />
                  <LabelCard text={niche.price} textColor="#FFD700" bgColor="rgba(255,215,0,0.1)" style={{ fontSize: '32px', border: '2px solid #FFD700', fontWeight: 800 }} />
                </div>
              </AbsoluteFill>
            );
          })}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── BLOCK 5: CLIMAX / CTA (45–60s) ─────────────────────────────────────────
const CTABlock: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const monthsLeft = Math.max(0, 18 - Math.floor((frame / s(3)) * 18));
  const subsScale = spring({ frame: Math.max(0, frame - s(11)), fps, config: { damping: 14, stiffness: 200 } });
  const pulse = 1 + 0.04 * Math.sin(frame * 0.12);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ background: '#0A0A0F' }} />
      <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="up" startScale={1} endScale={0.85} style={{ opacity: 0.2 }} />
      <AbsoluteFill style={{ background: 'rgba(10,10,15,0.6)' }} />

      {/* 0–3s: Countdown */}
      {frame < s(3) && (
        <AbsoluteFill style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10 }}>
          <div style={{ border: '2px solid #FF0033', borderRadius: '16px', padding: '30px 50px', background: 'rgba(255,0,51,0.08)', boxShadow: '0 0 60px rgba(255,0,51,0.3)', textAlign: 'center' }}>
            <div style={{ color: '#888', fontFamily: 'monospace', fontSize: '16px', marginBottom: '12px', letterSpacing: '4px' }}>WINDOW CLOSES</div>
            <div style={{ color: '#FF0033', fontFamily: 'monospace', fontSize: '52px', fontWeight: 900, letterSpacing: '6px', textShadow: '0 0 20px #FF0033' }}>
              {String(monthsLeft).padStart(2, '0')} MONTHS
            </div>
          </div>
          {/* Corner pulse arrows */}
          <svg style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
            {([
              { x1: 0, y1: 0, x2: 120, y2: 120 },
              { x1: width, y1: 0, x2: width - 120, y2: 120 },
              { x1: 0, y1: height, x2: 120, y2: height - 120 },
              { x1: width, y1: height, x2: width - 120, y2: height - 120 },
            ] as { x1: number; y1: number; x2: number; y2: number }[]).map((l, i) => (
              <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#FF0033" strokeWidth={2} opacity={0.4 + 0.4 * Math.sin(frame * 0.15 + i)} />
            ))}
          </svg>
        </AbsoluteFill>
      )}

      {/* 3–7s: Blueprint Phone */}
      {frame >= s(3) && frame < s(7) && (
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10, gap: '24px' }}>
          <div style={{ transform: 'rotateY(-10deg) rotateX(5deg)', filter: 'drop-shadow(0 0 50px #00F3FF55)' }}>
            <PhoneMockup glowColor="#00F3FF" width={300} height={540}>
              <AbsoluteFill style={{ background: '#0D1117', padding: '48px 20px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ color: '#8B949E', fontSize: '12px', fontFamily: 'monospace', borderBottom: '1px solid #30363D', paddingBottom: '8px' }}>BLUEPRINT_v1.0.md</div>
                <div style={{ color: '#E6EDF3', fontFamily: 'monospace', fontSize: '13px', lineHeight: 2 }}>
                  <div>{'>'} STACK: AutoGen / CrewAI / LangGraph</div>
                  <div>{'>'} ZERO CODE: n8n / Flowise</div>
                  <div>{'>'} DEPLOY: Docker / Serverless</div>
                  <div style={{ color: '#00FF88', marginTop: '8px' }}>$ git push origin main</div>
                </div>
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <LabelCard text="THE BLUEPRINT · DROPS TUESDAY" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ fontSize: '22px', border: '2px solid #00F3FF', fontFamily: 'monospace', padding: '16px 32px' }} />
        </AbsoluteFill>
      )}

      {/* 7–11s: Split Screen Pressure */}
      {frame >= s(7) && frame < s(11) && (
        <AbsoluteFill style={{ zIndex: 10 }}>
          <SplitScreen
            entryFrame={s(7)}
            topComponent={
              <AbsoluteFill>
                <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="center" startScale={1} endScale={1.05} />
                <AbsoluteFill style={{ background: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <LabelCard text="KEEP SCROLLING" textColor="#555" bgColor="transparent" style={{ fontSize: '32px', opacity: 0.8 }} />
                </AbsoluteFill>
              </AbsoluteFill>
            }
            bottomComponent={
              <AbsoluteFill>
                <KenBurnsImage src={staticFile('placeholder.jpg')} panDirection="center" startScale={1.05} endScale={1} />
                <AbsoluteFill style={{ background: 'rgba(0,20,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <div style={{ textAlign: 'center', color: '#00FF88', fontFamily: 'monospace', fontSize: '18px', lineHeight: 2 }}>
                    <div>$ git push origin main</div>
                    <div style={{ color: '#00FF88' }}>✓ DEPLOY SUCCESS · MOAT BUILT</div>
                  </div>
                </AbsoluteFill>
              </AbsoluteFill>
            }
          />
          <AnimatedArrow startX={width / 2} startY={height * 0.18} endX={width / 2} endY={height * 0.82} color="#FF0033" strokeWidth={8} entryFrame={s(7.5)} />
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', textAlign: 'center' }}>
            <LabelCard text="YOUR REPLACEMENT" textColor="#FF0033" bgColor="rgba(255,0,51,0.15)" style={{ border: '2px solid #FF0033', fontSize: '26px', whiteSpace: 'nowrap', marginBottom: '12px' }} />
            <LabelCard text="ALREADY TRAINING." textColor="#FF0033" bgColor="rgba(255,0,51,0.2)" style={{ border: '3px solid #FF0033', fontSize: '36px', fontWeight: 900, textShadow: '0 0 20px #FF0033', padding: '16px 32px' }} />
          </div>
        </AbsoluteFill>
      )}

      {/* 11–15s: End Slate Subscribe */}
      {frame >= s(11) && (
        <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10, gap: '28px' }}>
          <div style={{ transform: `scale(${subsScale})`, filter: 'drop-shadow(0 0 60px rgba(0,243,255,0.5))' }}>
            <PhoneMockup glowColor="#00F3FF" width={280} height={480}>
              <AbsoluteFill style={{ background: '#0A0A0F', padding: '48px 30px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '24px' }}>
                <div style={{
                  width: '100%', height: '60px',
                  background: 'linear-gradient(90deg, #00F3FF, #00FF88)',
                  borderRadius: '30px',
                  display: 'flex', justifyContent: 'center', alignItems: 'center',
                  boxShadow: '0 0 30px #00F3FF',
                  transform: `scale(${pulse})`,
                }}>
                  <span style={{ color: '#000', fontWeight: 900, fontSize: '20px', letterSpacing: '2px' }}>SUBSCRIBE</span>
                </div>
                <div style={{ color: '#555', fontSize: '12px', fontFamily: 'monospace' }}>🔔 Never miss the blueprint.</div>
              </AbsoluteFill>
            </PhoneMockup>
          </div>
          <LabelCard text="SUBSCRIBE FOR THE BLUEPRINT" textColor="#00F3FF" bgColor="rgba(0,243,255,0.1)" style={{ fontSize: '20px', border: '2px solid #00F3FF', padding: '14px 28px' }} />
          <AnimatedArrow startX={width / 2} startY={height * 0.62} endX={width / 2} endY={height * 0.5} color="#00F3FF" strokeWidth={4} entryFrame={s(11.5)} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ─── MAIN COMPOSITION ────────────────────────────────────────────────────────
export const AISkillsShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#0A0A0F', overflow: 'hidden' }}>
      {/* Persistent background grid + particles */}
      <BackgroundGrid />

      {/* Block 1: Hook (0–5s) */}
      <Sequence from={0} durationInFrames={s(5)}>
        <HookBlock />
      </Sequence>

      {/* Block 2: Skill 1 — Agent Orchestration (5–20s) */}
      <Sequence from={s(5)} durationInFrames={s(15)}>
        <Skill1Block />
      </Sequence>

      {/* Block 3: Skill 2 — Synthetic Data (20–35s) */}
      <Sequence from={s(20)} durationInFrames={s(15)}>
        <Skill2Block />
      </Sequence>

      {/* Block 4: Skill 3 — AI-Native Productization (35–45s) */}
      <Sequence from={s(35)} durationInFrames={s(10)}>
        <Skill3Block />
      </Sequence>

      {/* Block 5: CTA / Climax (45–60s) */}
      <Sequence from={s(45)} durationInFrames={s(15)}>
        <CTABlock />
      </Sequence>
    </AbsoluteFill>
  );
};
