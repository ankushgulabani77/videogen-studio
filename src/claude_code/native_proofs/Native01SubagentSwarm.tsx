import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Native01SubagentSwarm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle continuous camera drift
  const scale = interpolate(frame, [0, 1800], [1.0, 1.03], { extrapolateRight: 'clamp' });
  const cameraRotateY = interpolate(frame, [0, 1800], [0.8, -0.4]);
  const cameraRotateX = interpolate(frame, [0, 1800], [-0.5, 0.3]);

  // Command typing animation (frames 15 to 140)
  const fullCommand = 'claude "do deep research on cryptocurrency, run 5 parallel sub agents"';
  const typeStart = 20;
  const typeEnd = 135;
  const typedCount = Math.floor(
    interpolate(frame, [typeStart, typeEnd], [0, fullCommand.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedCommand = fullCommand.slice(0, typedCount);
  const cursorBlink = Math.floor(frame / 15) % 2 === 0;

  // Swarm execution starts at frame 150
  const isExecuting = frame >= 150;

  // Token cost counter: $0.14 -> $0.82
  const tokenCost = interpolate(frame, [150, 1500], [0.14, 0.82], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tokensProcessed = Math.floor(
    interpolate(frame, [150, 1500], [18420, 112850], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const progressPercent = Math.min(
    100,
    Math.floor(
      interpolate(frame, [150, 1500], [0, 100], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    )
  );

  // Braille spinner character
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinner = brailleChars[Math.floor(frame / 4) % brailleChars.length];

  // Workers state definition
  const workers = [
    {
      id: 'worker-01',
      name: 'Worker 1: Market Cap & Liquidity',
      sub: 'BTC / ETH depth, 24h volume & exchange orderbooks',
      startFrame: 170,
      completeFrame: 560,
      color: '#38BDF8', // Cyan
      summary: 'BTC $91,420 (58.4% dom) · 24h Vol $48.2B · Liquidity deep',
    },
    {
      id: 'worker-02',
      name: 'Worker 2: Layer 1 & Consensus',
      sub: 'Solana vs Ethereum TPS, finality & validator stake',
      startFrame: 190,
      completeFrame: 1050,
      color: '#A855F7', // Purple
      summary: 'Solana TPS: 2,840 · ETH L2s: 142 TPS · Finality 400ms',
    },
    {
      id: 'worker-03',
      name: 'Worker 3: DeFi Yields',
      sub: 'Uniswap v4 & Aave v3 pool APRs, TVL net flow',
      startFrame: 210,
      completeFrame: 1250,
      color: '#10B981', // Emerald
      summary: 'DeFi TVL: $142.8B (+6.4%) · Aave v3 USDC: 5.8% APR',
    },
    {
      id: 'worker-04',
      name: 'Worker 4: ETF Inflows',
      sub: 'BlackRock IBIT & Fidelity FBTC daily institutional flows',
      startFrame: 230,
      completeFrame: 780,
      color: '#F59E0B', // Amber
      summary: 'IBIT: +$642M daily · FBTC: +$198M · Cumulative $34.2B',
    },
    {
      id: 'worker-05',
      name: 'Worker 5: MiCA Regulatory',
      sub: 'EU MiCA compliance, stablecoin reserve audits, CFTC status',
      startFrame: 250,
      completeFrame: 1450,
      color: '#EC4899', // Pink
      summary: 'MiCA Title III 94% compliant · Reserve audit PASSED',
    },
  ];

  // Spring entrances
  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 90, mass: 0.9 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0B0E',
        color: '#ECEBE4',
        fontFamily: '"JetBrains Mono", "SF Mono", Consolas, monospace',
        perspective: 1400,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        padding: 28,
        boxSizing: 'border-box',
      }}
    >
      {/* Background Radial Ambient Scrim */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '20%',
          width: 1200,
          height: 800,
          background: 'radial-gradient(circle, rgba(217, 119, 87, 0.12) 0%, rgba(10, 11, 14, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Container with Subtle Drift */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) rotateX(${cameraRotateX}deg) rotateY(${cameraRotateY}deg)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Top Master HUD Bar */}
        <div
          style={{
            height: 64,
            backgroundColor: 'rgba(18, 20, 26, 0.95)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: 14,
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6)',
            flexShrink: 0,
          }}
        >
          {/* Left Title & Status */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: isExecuting ? '#10B981' : '#F59E0B',
                boxShadow: `0 0 12px ${isExecuting ? '#10B981' : '#F59E0B'}`,
              }}
            />
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: '0.04em', color: '#FFFFFF' }}>
              CLAUDE CODE // MULTI-AGENT SWARM ORCHESTRATION
            </div>
            <div
              style={{
                fontSize: 12,
                backgroundColor: 'rgba(217, 119, 87, 0.18)',
                color: '#D97757',
                border: '1px solid rgba(217, 119, 87, 0.4)',
                padding: '3px 10px',
                borderRadius: 20,
                fontWeight: 600,
              }}
            >
              5 PARALLEL SUBAGENTS
            </div>
          </div>

          {/* Right Telemetry Counters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            {/* Tokens */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ fontSize: 10, color: '#8C8E96', letterSpacing: '0.08em' }}>TOKENS PROCESSED</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#E2E8F0' }}>
                {tokensProcessed.toLocaleString()}
              </div>
            </div>

            {/* Token Cost */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ fontSize: 10, color: '#8C8E96', letterSpacing: '0.08em' }}>ACTIVE TOKEN COST</div>
              <div style={{ fontSize: 19, fontWeight: 800, color: '#10B981' }}>
                ${tokenCost.toFixed(2)}
              </div>
            </div>

            {/* Progress */}
            <div style={{ width: 140, display: 'flex', flexDirection: 'column', gap: 4 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#8C8E96' }}>
                <span>SWARM SYNC</span>
                <span style={{ color: '#D97757', fontWeight: 700 }}>{progressPercent}%</span>
              </div>
              <div style={{ width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${progressPercent}%`,
                    height: '100%',
                    backgroundColor: progressPercent === 100 ? '#10B981' : '#D97757',
                    transition: 'width 0.1s linear',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Dual-Pane Core View */}
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '52% 48%', gap: 16, minHeight: 0 }}>
          {/* LEFT PANE: Terminal & Subagent Swarm Controller */}
          <div
            style={{
              backgroundColor: 'rgba(15, 17, 23, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
            }}
          >
            {/* Terminal Window Header */}
            <div
              style={{
                height: 42,
                backgroundColor: 'rgba(22, 25, 34, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#EF4444' }} />
                <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                <div style={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#10B981' }} />
                <span style={{ marginLeft: 12, fontSize: 12, color: '#94A3B8', fontWeight: 500 }}>
                  bash — claude-code-swarm-node-01 — 1920x1080
                </span>
              </div>
              <div style={{ fontSize: 11, color: '#64748B' }}>PID: 4088 · 8 CORES ACTIVE</div>
            </div>

            {/* Terminal Body */}
            <div
              style={{
                flex: 1,
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                overflow: 'hidden',
                fontSize: 13,
                lineHeight: 1.5,
              }}
            >
              {/* Command Prompt Line */}
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ color: '#D97757', fontWeight: 700 }}>workspace@claude-vm</span>
                <span style={{ color: '#64748B' }}>:~$</span>
                <span style={{ color: '#F8FAFC', fontWeight: 600 }}>{typedCommand}</span>
                {!isExecuting && cursorBlink && (
                  <span style={{ display: 'inline-block', width: 8, height: 16, backgroundColor: '#D97757' }} />
                )}
              </div>

              {/* Execution Acknowledgement */}
              {isExecuting && (
                <div style={{ color: '#38BDF8', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>⚡</span>
                  <span>Swarm Orchestrator: Dispatched 5 concurrent subagents into isolated sandbox threads</span>
                </div>
              )}

              {/* 5 Worker Status Cards / Interactive To-Do List */}
              {isExecuting && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                  {workers.map((w, idx) => {
                    const isStarted = frame >= w.startFrame;
                    const isDone = frame >= w.completeFrame;

                    if (!isStarted) return null;

                    return (
                      <div
                        key={w.id}
                        style={{
                          backgroundColor: isDone ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                          border: `1px solid ${isDone ? 'rgba(16, 185, 129, 0.35)' : 'rgba(255, 255, 255, 0.08)'}`,
                          borderRadius: 10,
                          padding: '10px 14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          {/* Status Icon */}
                          <div
                            style={{
                              width: 24,
                              height: 24,
                              borderRadius: 6,
                              backgroundColor: isDone ? '#10B981' : 'rgba(217, 119, 87, 0.2)',
                              color: isDone ? '#000000' : w.color,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 13,
                              fontWeight: 800,
                            }}
                          >
                            {isDone ? '✓' : spinner}
                          </div>

                          {/* Info */}
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <span style={{ fontWeight: 700, color: isDone ? '#FFFFFF' : w.color, fontSize: 13 }}>
                                {w.name}
                              </span>
                              <span
                                style={{
                                  fontSize: 10,
                                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                  padding: '1px 6px',
                                  borderRadius: 4,
                                  color: '#94A3B8',
                                }}
                              >
                                {isDone ? 'COMPLETED' : 'STREAMING'}
                              </span>
                            </div>
                            <span style={{ fontSize: 11, color: isDone ? '#10B981' : '#94A3B8' }}>
                              {isDone ? w.summary : w.sub}
                            </span>
                          </div>
                        </div>

                        {/* Right time indicator */}
                        <div style={{ fontSize: 11, color: '#64748B', fontFamily: 'monospace' }}>
                          {isDone ? `${((w.completeFrame - w.startFrame) / 60).toFixed(1)}s` : 'active'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bottom Console Status Log */}
              {isExecuting && (
                <div
                  style={{
                    marginTop: 'auto',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                    paddingTop: 10,
                    fontSize: 11,
                    color: '#64748B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ color: '#10B981' }}>
                    ● 5/5 Subagent Sandboxes Connected · Message Bus: Active (Zero Context Spill)
                  </span>
                  <span>Latency: 14ms</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PANE: Live Streaming Markdown Document Artifact */}
          <div
            style={{
              backgroundColor: 'rgba(16, 18, 24, 0.95)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: 16,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
              overflow: 'hidden',
            }}
          >
            {/* Artifact File Tab Bar */}
            <div
              style={{
                height: 42,
                backgroundColor: 'rgba(20, 23, 31, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 14 }}>📄</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#F1F5F9' }}>
                  crypto_market_deep_dive_2026.md
                </span>
                <span
                  style={{
                    fontSize: 10,
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    color: '#10B981',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    padding: '2px 8px',
                    borderRadius: 12,
                    fontWeight: 600,
                  }}
                >
                  ARTIFACT · LIVE SYNC
                </span>
              </div>
              <div style={{ fontSize: 11, color: '#64748B' }}>UTF-8 · MARKDOWN</div>
            </div>

            {/* Artifact Content Area */}
            <div
              style={{
                flex: 1,
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                overflow: 'hidden',
                fontSize: 12,
                color: '#CBD5E1',
              }}
            >
              {/* Document Header */}
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>
                  # Institutional Cryptocurrency Intelligence Report
                </div>
                <div style={{ fontSize: 11, color: '#94A3B8', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: 8 }}>
                  Compiled autonomously by 5 Claude Code Subagents · Date: November 2026
                </div>
              </div>

              {/* Section 1: Market Cap Table (appears after worker 1 finishes or starts) */}
              {frame >= 300 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ fontWeight: 700, color: '#38BDF8', fontSize: 13 }}>
                    ## 1. Global Liquidity & Market Dominance
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr 1fr',
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      padding: '8px 12px',
                      borderRadius: 6,
                      fontSize: 11,
                      fontWeight: 600,
                      color: '#94A3B8',
                    }}
                  >
                    <span>ASSET</span>
                    <span>PRICE</span>
                    <span>24H VOLUME</span>
                    <span>DOMINANCE</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr 1fr',
                      padding: '6px 12px',
                      fontSize: 11,
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <span style={{ fontWeight: 700, color: '#F8FAFC' }}>BTC</span>
                    <span style={{ color: '#10B981' }}>$91,420</span>
                    <span>$48.2 Billion</span>
                    <span style={{ color: '#F59E0B' }}>58.4%</span>
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr 1fr 1fr',
                      padding: '6px 12px',
                      fontSize: 11,
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    <span style={{ fontWeight: 700, color: '#F8FAFC' }}>ETH</span>
                    <span style={{ color: '#10B981' }}>$3,340</span>
                    <span>$22.1 Billion</span>
                    <span>14.8%</span>
                  </div>
                </div>
              )}

              {/* Section 2: ETF Inflows (Worker 4) */}
              {frame >= 600 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ fontWeight: 700, color: '#F59E0B', fontSize: 13 }}>
                    ## 2. Institutional ETF Flow Tracker (US Spot)
                  </div>
                  <div style={{ backgroundColor: 'rgba(245, 158, 11, 0.08)', borderLeft: '3px solid #F59E0B', padding: '8px 12px', borderRadius: 4 }}>
                    <div style={{ fontWeight: 600, color: '#FDE68A' }}>
                      BlackRock iShares Bitcoin Trust (IBIT): +$642.8M Net Day Inflow
                    </div>
                    <div style={{ color: '#D1D5DB', fontSize: 11, marginTop: 2 }}>
                      Total AUM surpasses $34.2B with zero redemption pressure across 14 consecutive trading sessions.
                    </div>
                  </div>
                </div>
              )}

              {/* Section 3: Layer 1 Throughput & DeFi Yields (Worker 2 & 3) */}
              {frame >= 950 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ fontWeight: 700, color: '#A855F7', fontSize: 13 }}>
                    ## 3. High-Throughput Layer 1 & DeFi Capital
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: 10, borderRadius: 6 }}>
                      <div style={{ color: '#94A3B8', fontSize: 10 }}>SOLANA NETWORK TPS</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#A855F7' }}>2,840 TPS</div>
                      <div style={{ fontSize: 10, color: '#10B981' }}>99.98% slot finality (400ms)</div>
                    </div>
                    <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: 10, borderRadius: 6 }}>
                      <div style={{ color: '#94A3B8', fontSize: 10 }}>TOTAL VALUE LOCKED (TVL)</div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#10B981' }}>$142.8 Billion</div>
                      <div style={{ fontSize: 10, color: '#94A3B8' }}>Aave v3 Lending APR: 5.8% USDC</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Section 4: MiCA Regulatory Synthesis (Worker 5) */}
              {frame >= 1350 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ fontWeight: 700, color: '#EC4899', fontSize: 13 }}>
                    ## 4. European Union MiCA Regulatory Assessment
                  </div>
                  <div style={{ fontSize: 11, color: '#CBD5E1', lineHeight: 1.4 }}>
                    Title III asset-referenced tokens fully backed by 1:1 segregated fiat reserves. Passed AML6 stress tests with 94.2% systemic compliance.
                  </div>
                </div>
              )}

              {/* Streaming Cursor at Document Bottom */}
              <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: '#10B981' }}>
                {frame < 1500 ? (
                  <>
                    <span>{spinner}</span>
                    <span>Live streaming document synthesis from 5 active workers...</span>
                  </>
                ) : (
                  <>
                    <span style={{ fontWeight: 800 }}>✓</span>
                    <span>Document finalized and saved to /workspace/crypto_market_deep_dive_2026.md</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
