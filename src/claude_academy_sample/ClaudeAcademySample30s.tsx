import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// ==========================================
// SCENE 1: THE CLAUDE ACADEMY DISCOVERY
// ==========================================
const Scene1Discovery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle continuous camera drift
  const scale = interpolate(frame, [0, 195], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  // Entrance spring
  const windowSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Cursor animation
  const cursorX = interpolate(frame, [60, 120, 160], [1200, 520, 520], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [60, 120, 160], [800, 480, 480], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorClick = frame >= 135 && frame <= 145 ? 0.85 : 1.0;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 80px',
      }}
    >
      {/* Mac Browser Window */}
      <div
        style={{
          width: '100%',
          maxWidth: '1720px',
          height: '920px',
          background: 'rgba(18, 19, 26, 0.94)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 100px rgba(217, 119, 87, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: windowSpring,
          transform: `translateY(${(1 - windowSpring) * 40}px)`,
        }}
      >
        {/* Browser Top Bar */}
        <div
          style={{
            height: '64px',
            background: 'rgba(12, 13, 18, 0.98)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            gap: '16px',
          }}
        >
          {/* Traffic Lights */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#FF5F56' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#FFBD2E' }} />
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: '#27C93F' }} />
          </div>

          {/* URL Pill */}
          <div
            style={{
              flex: 1,
              maxWidth: '680px',
              margin: '0 auto',
              height: '38px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '10px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              color: '#A0A5B5',
              fontSize: '16px',
              fontFamily: 'Consolas, monospace',
            }}
          >
            <span style={{ color: '#27C93F', fontSize: '13px' }}>🔒</span>
            <span style={{ color: '#F0F2F8', fontWeight: 600 }}>academy.claude.com</span>
            <span style={{ color: '#6A7085' }}>/enterprise/curriculum</span>
          </div>

          <div
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              background: 'rgba(217, 119, 87, 0.15)',
              border: '1px solid rgba(217, 119, 87, 0.4)',
              color: '#D97757',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.08em',
            }}
          >
            OFFICIAL ANTHROPIC PORTAL
          </div>
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, padding: '50px 60px', display: 'flex', flexDirection: 'column' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
            <div>
              <div
                style={{
                  color: '#D97757',
                  fontSize: '16px',
                  fontWeight: 800,
                  letterSpacing: '0.12em',
                  marginBottom: '10px',
                  textTransform: 'uppercase',
                }}
              >
                Primary Developer Education
              </div>
              <h1
                style={{
                  color: '#FFFFFF',
                  fontSize: '48px',
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  margin: 0,
                  fontFamily: 'Segoe UI, system-ui, sans-serif',
                }}
              >
                Claude Academy Developer Tracks
              </h1>
            </div>
            <div style={{ color: '#8E94A8', fontSize: '18px', fontFamily: 'Consolas, monospace' }}>
              REPLACES $500 PROMPT COURSES · 100% FREE
            </div>
          </div>

          {/* 3 Curriculum Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px', flex: 1 }}>
            {[
              {
                track: 'TRACK 01',
                title: 'Model Context Protocol',
                desc: 'Universal tool connection pipe replacing custom API boilerplate. FastMCP & stdio/SSE.',
                badge: 'CORE AGENT BUS',
                accent: '#D97757',
                highlight: true,
              },
              {
                track: 'TRACK 02',
                title: 'Claude Code CLI Agent',
                desc: 'Autonomous terminal developer: repo indexing, automated git branches, and passing test suites.',
                badge: 'AUTONOMOUS WORKER',
                accent: '#38BDF8',
                highlight: false,
              },
              {
                track: 'TRACK 03',
                title: 'Prompt Caching Engine',
                desc: 'Ephemeral KV-cache breakpoints reducing production API token bills by up to 90%.',
                badge: '-90% TOKEN COST',
                accent: '#10B981',
                highlight: false,
              },
            ].map((c, idx) => {
              const cardSpring = spring({
                frame: frame - 15 - idx * 12,
                fps,
                config: { damping: 14, stiffness: 130 },
              });
              const isSelected = c.highlight && frame >= 135;

              return (
                <div
                  key={c.track}
                  style={{
                    background: isSelected
                      ? 'rgba(217, 119, 87, 0.12)'
                      : 'rgba(25, 27, 36, 0.85)',
                    borderRadius: '20px',
                    border: isSelected
                      ? '2px solid #D97757'
                      : '1px solid rgba(255, 255, 255, 0.1)',
                    padding: '36px 32px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transform: `translateY(${(1 - cardSpring) * 30}px) scale(${
                      isSelected ? 1.02 : 1.0
                    })`,
                    opacity: cardSpring,
                    boxShadow: isSelected
                      ? '0 15px 40px rgba(217, 119, 87, 0.25)'
                      : 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-block',
                        padding: '6px 14px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        color: c.accent,
                        fontSize: '13px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        marginBottom: '20px',
                      }}
                    >
                      {c.track} · {c.badge}
                    </div>
                    <h3
                      style={{
                        color: '#FFFFFF',
                        fontSize: '28px',
                        fontWeight: 700,
                        margin: '0 0 16px 0',
                        lineHeight: 1.25,
                      }}
                    >
                      {c.title}
                    </h3>
                    <p style={{ color: '#9DA3B4', fontSize: '16px', lineHeight: 1.5, margin: 0 }}>
                      {c.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '24px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <span style={{ color: '#6A7085', fontSize: '14px', fontFamily: 'Consolas, monospace' }}>
                      Jupyter Notebooks + Python SDK
                    </span>
                    <span style={{ color: c.accent, fontSize: '20px', fontWeight: 800 }}>→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Cursor */}
      <div
        style={{
          position: 'absolute',
          left: `${cursorX}px`,
          top: `${cursorY}px`,
          transform: `scale(${cursorClick})`,
          pointerEvents: 'none',
          zIndex: 9999,
          filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.6))',
          display: frame >= 60 ? 'block' : 'none',
        }}
      >
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <path
            d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.45 0 .67-.54.35-.85L6.35 2.85a.5.5 0 0 0-.85.36z"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 2: LIVING MCP ARCHITECTURE DIAGRAM
// ==========================================
const Scene2LivingMcpDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle continuous camera drift
  const scale = interpolate(frame, [0, 210], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Animated pulse offset for data flowing along the wire
  const flowOffset = (frame * 6) % 60;

  // Radar scan line
  const scanX = interpolate(frame, [20, 180], [100, 1820], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 80px',
      }}
    >
      {/* Title Card */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '40px',
          opacity: entrySpring,
          transform: `translateY(${(1 - entrySpring) * 30}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '6px 18px',
            borderRadius: '20px',
            background: 'rgba(217, 119, 87, 0.15)',
            border: '1px solid rgba(217, 119, 87, 0.4)',
            color: '#D97757',
            fontSize: '14px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            marginBottom: '14px',
          }}
        >
          CLAUDE ACADEMY LESSON 04 · LIVING SCHEMATIC
        </div>
        <h2
          style={{
            color: '#FFFFFF',
            fontSize: '46px',
            fontWeight: 800,
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          Model Context Protocol (FastMCP) Pipeline
        </h2>
      </div>

      {/* The 2.5D Animated Architecture Board */}
      <div
        style={{
          width: '100%',
          maxWidth: '1720px',
          height: '620px',
          background: 'rgba(16, 18, 24, 0.95)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 80px rgba(217, 119, 87, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '40px 70px',
          position: 'relative',
          overflow: 'hidden',
          opacity: entrySpring,
        }}
      >
        {/* Radar Scanner Line */}
        <div
          style={{
            position: 'absolute',
            left: `${scanX}px`,
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, transparent 0%, rgba(217, 119, 87, 0.8) 50%, transparent 100%)',
            boxShadow: '0 0 20px rgba(217, 119, 87, 0.9)',
            pointerEvents: 'none',
          }}
        />

        {/* NODE 1: CLAUDE CLIENT */}
        <div
          style={{
            width: '380px',
            height: '460px',
            background: 'rgba(24, 26, 36, 0.9)',
            borderRadius: '20px',
            border: '2px solid #D97757',
            boxShadow: '0 15px 40px rgba(217, 119, 87, 0.25)',
            padding: '36px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            zIndex: 2,
          }}
        >
          <div>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 800,
                color: '#D97757',
                letterSpacing: '0.12em',
                marginBottom: '10px',
              }}
            >
              MCP CLIENT HOST
            </div>
            <h3 style={{ color: '#FFFFFF', fontSize: '32px', margin: '0 0 16px 0', fontWeight: 800 }}>
              Claude Desktop / IDE
            </h3>
            <p style={{ color: '#9EA4B6', fontSize: '16px', lineHeight: 1.5, margin: 0 }}>
              Initiates session, handles user prompt, and requests tool executions over stdio / SSE.
            </p>
          </div>

          <div
            style={{
              padding: '16px',
              background: 'rgba(10, 11, 16, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              fontFamily: 'Consolas, monospace',
              fontSize: '14px',
              color: '#38BDF8',
            }}
          >
            <div>status: connected</div>
            <div style={{ color: '#10B981' }}>protocol: JSON-RPC 2.0</div>
            <div style={{ color: '#F0F2F8' }}>latency: 0.12ms (stdio)</div>
          </div>
        </div>

        {/* CENTER: ANIMATED FAST-MCP PROTOCOL BUS */}
        <div
          style={{
            flex: 1,
            height: '240px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            padding: '0 30px',
          }}
        >
          {/* Animated SVG Conduit Wire */}
          <svg
            width="100%"
            height="120"
            style={{ overflow: 'visible' }}
          >
            <line
              x1="0"
              y1="60"
              x2="100%"
              y2="60"
              stroke="rgba(255, 255, 255, 0.15)"
              strokeWidth="6"
            />
            <line
              x1="0"
              y1="60"
              x2="100%"
              y2="60"
              stroke="#D97757"
              strokeWidth="6"
              strokeDasharray="20 40"
              strokeDashoffset={-flowOffset}
            />
          </svg>

          {/* Central Chip */}
          <div
            style={{
              position: 'absolute',
              background: 'rgba(12, 13, 18, 0.98)',
              border: '1px solid #D97757',
              borderRadius: '14px',
              padding: '12px 28px',
              textAlign: 'center',
              boxShadow: '0 10px 30px rgba(0,0,0,0.8), 0 0 25px rgba(217, 119, 87, 0.3)',
            }}
          >
            <div style={{ color: '#D97757', fontWeight: 800, fontSize: '13px', letterSpacing: '0.1em' }}>
              UNIVERSAL PIPE
            </div>
            <div style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '20px' }}>FastMCP Server</div>
            <div style={{ color: '#6A7085', fontSize: '12px', fontFamily: 'Consolas, monospace' }}>
              Zero Custom API Wrappers
            </div>
          </div>
        </div>

        {/* NODE 2: THE 3 CORE PRIMITIVES */}
        <div
          style={{
            width: '460px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            zIndex: 2,
          }}
        >
          {[
            {
              type: 'TOOL',
              title: '@mcp.tool: query_postgres()',
              desc: 'Model-controlled executable SQL function',
              accent: '#10B981',
              active: true,
            },
            {
              type: 'RESOURCE',
              title: 'file:///workspace/handbook.md',
              desc: 'Application-controlled read-only company docs',
              accent: '#38BDF8',
              active: frame >= 60,
            },
            {
              type: 'PROMPT',
              title: 'template: @bug_triage_flow',
              desc: 'User-controlled workflow specification',
              accent: '#A855F7',
              active: frame >= 120,
            },
          ].map((prim) => (
            <div
              key={prim.type}
              style={{
                background: 'rgba(24, 26, 36, 0.9)',
                borderRadius: '16px',
                border: prim.active
                  ? `1px solid ${prim.accent}`
                  : '1px solid rgba(255, 255, 255, 0.08)',
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: '18px',
                boxShadow: prim.active
                  ? `0 8px 24px ${prim.accent}22`
                  : 'none',
              }}
            >
              <div
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  background: `${prim.accent}20`,
                  color: prim.accent,
                  fontSize: '12px',
                  fontWeight: 800,
                  fontFamily: 'Consolas, monospace',
                }}
              >
                {prim.type}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: '#FFFFFF', fontSize: '17px', fontWeight: 700, fontFamily: 'Consolas, monospace' }}>
                  {prim.title}
                </div>
                <div style={{ color: '#8E94A8', fontSize: '13px' }}>{prim.desc}</div>
              </div>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: prim.accent }} />
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 3: LIVING PROMPT CACHING (-90% COST)
// ==========================================
const Scene3PromptCaching: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, 225], [1.0, 1.04], {
    extrapolateRight: 'clamp',
  });

  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  // Dynamic savings odometer
  const savingsPct = Math.round(
    interpolate(frame, [30, 90], [0, 90], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Dynamic cost drop
  const costValue = interpolate(frame, [30, 90], [3.0, 0.3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }).toFixed(2);

  // Breakpoint blade slam
  const bladeDrop = spring({
    frame: frame - 25,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 80px',
      }}
    >
      {/* Title */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '35px',
          opacity: entrySpring,
          transform: `translateY(${(1 - entrySpring) * 30}px)`,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            padding: '6px 18px',
            borderRadius: '20px',
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            color: '#10B981',
            fontSize: '14px',
            fontWeight: 800,
            letterSpacing: '0.12em',
            marginBottom: '14px',
          }}
        >
          COST ARBITRAGE BLUEPRINT · 100K TOKEN CONTEXT
        </div>
        <h2
          style={{
            color: '#FFFFFF',
            fontSize: '46px',
            fontWeight: 800,
            margin: 0,
            letterSpacing: '-0.02em',
          }}
        >
          Official Anthropic Prompt Caching Architecture
        </h2>
      </div>

      {/* Main Container */}
      <div
        style={{
          width: '100%',
          maxWidth: '1720px',
          height: '620px',
          background: 'rgba(16, 18, 24, 0.95)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 100px rgba(16, 185, 129, 0.12)',
          padding: '40px 60px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          opacity: entrySpring,
          position: 'relative',
        }}
      >
        {/* Token Context Bar Visualizer */}
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '16px',
              fontFamily: 'Consolas, monospace',
              fontSize: '15px',
              color: '#8E94A8',
            }}
          >
            <span>TOTAL CONTEXT: 100,000 TOKENS (SYSTEM PROMPTS + TOOLS + SCHEMAS)</span>
            <span style={{ color: '#10B981', fontWeight: 700 }}>EPHEMERAL KV-CACHE ACTIVE</span>
          </div>

          <div
            style={{
              width: '100%',
              height: '80px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            {/* Uncached Dynamic Turn (10%) */}
            <div
              style={{
                width: '10%',
                background: 'linear-gradient(90deg, #EF4444 0%, #F59E0B 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '14px',
                letterSpacing: '0.05em',
              }}
            >
              NEW: 10K
            </div>

            {/* Breakpoint Divider Laser */}
            <div
              style={{
                width: '4px',
                height: '100%',
                background: '#FFFFFF',
                boxShadow: '0 0 20px #FFFFFF, 0 0 40px #10B981',
                zIndex: 3,
                transform: `scaleY(${bladeDrop})`,
              }}
            />

            {/* Cached Segment (90%) */}
            <div
              style={{
                flex: 1,
                background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.25) 0%, rgba(16, 185, 129, 0.45) 100%)',
                borderLeft: '1px solid #10B981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 30px',
                color: '#10B981',
                fontWeight: 800,
                fontSize: '18px',
                fontFamily: 'Consolas, monospace',
              }}
            >
              <span>90,000 TOKENS CACHED (cache_control: &#123;"type": "ephemeral"&#125;)</span>
              <span style={{ background: '#10B981', color: '#000000', padding: '4px 12px', borderRadius: '6px' }}>
                90% DISCOUNT APPLIED
              </span>
            </div>
          </div>
        </div>

        {/* Big Telemetry Numbers */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
          {/* Card 1: Token Cost */}
          <div
            style={{
              background: 'rgba(24, 26, 36, 0.85)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '30px',
            }}
          >
            <div style={{ color: '#8E94A8', fontSize: '15px', fontWeight: 700, marginBottom: '10px' }}>
              COST PER MILLION TOKENS
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ color: '#EF4444', fontSize: '32px', textDecoration: 'line-through' }}>$3.00</span>
              <span style={{ color: '#10B981', fontSize: '56px', fontWeight: 900 }}>${costValue}</span>
            </div>
            <div style={{ color: '#10B981', fontSize: '15px', fontFamily: 'Consolas, monospace' }}>
              Exact Anthropic Sonnet 3.5 cache read
            </div>
          </div>

          {/* Card 2: Total Savings */}
          <div
            style={{
              background: 'rgba(24, 26, 36, 0.85)',
              borderRadius: '20px',
              border: '2px solid #10B981',
              boxShadow: '0 10px 30px rgba(16, 185, 129, 0.2)',
              padding: '30px',
            }}
          >
            <div style={{ color: '#10B981', fontSize: '15px', fontWeight: 800, marginBottom: '10px' }}>
              BILL REDUCTION FACTOR
            </div>
            <div style={{ color: '#FFFFFF', fontSize: '56px', fontWeight: 900 }}>
              -{savingsPct}% OFF
            </div>
            <div style={{ color: '#8E94A8', fontSize: '15px', fontFamily: 'Consolas, monospace' }}>
              Saves $450 on every $500 monthly bill
            </div>
          </div>

          {/* Card 3: Latency Drop */}
          <div
            style={{
              background: 'rgba(24, 26, 36, 0.85)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '30px',
            }}
          >
            <div style={{ color: '#8E94A8', fontSize: '15px', fontWeight: 700, marginBottom: '10px' }}>
              TIME TO FIRST TOKEN
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
              <span style={{ color: '#EF4444', fontSize: '32px', textDecoration: 'line-through' }}>4.2s</span>
              <span style={{ color: '#38BDF8', fontSize: '56px', fontWeight: 900 }}>0.38s</span>
            </div>
            <div style={{ color: '#38BDF8', fontSize: '15px', fontFamily: 'Consolas, monospace' }}>
              11x faster response execution
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// SCENE 4: LIVE TERMINAL & BLUEPRINT OUTRO
// ==========================================
const Scene4TerminalOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, 210], [1.0, 1.03], {
    extrapolateRight: 'clamp',
  });

  const entrySpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const line1 = frame >= 10;
  const line2 = frame >= 30;
  const line3 = frame >= 50;
  const line4 = frame >= 75;
  const line5 = frame >= 100;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '50px 80px',
      }}
    >
      {/* 3D Cinematic Terminal */}
      <div
        style={{
          width: '100%',
          maxWidth: '1600px',
          height: '680px',
          background: 'rgba(12, 13, 18, 0.98)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.85), 0 0 80px rgba(217, 119, 87, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: entrySpring,
          transform: `translateY(${(1 - entrySpring) * 30}px)`,
        }}
      >
        {/* Terminal Header */}
        <div
          style={{
            height: '56px',
            background: 'rgba(20, 22, 30, 0.98)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 24px',
            gap: '12px',
          }}
        >
          <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#FF5F56' }} />
          <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#FFBD2E' }} />
          <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#27C93F' }} />
          <span
            style={{
              marginLeft: '20px',
              color: '#8E94A8',
              fontFamily: 'Consolas, monospace',
              fontSize: '14px',
            }}
          >
            zsh — claude-code @ autonomous-production-agent
          </span>
        </div>

        {/* Terminal Logs */}
        <div
          style={{
            flex: 1,
            padding: '40px',
            fontFamily: 'Consolas, monospace',
            fontSize: '22px',
            lineHeight: 1.8,
            color: '#F0F2F8',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          {line1 && (
            <div>
              <span style={{ color: '#D97757' }}>$</span> npx @anthropic-ai/claude-code --mcp ./fastmcp.config.json
            </div>
          )}
          {line2 && (
            <div style={{ color: '#10B981' }}>
              ✓ Mounted FastMCP server [3 tools, 2 resources, 1 prompt template]
            </div>
          )}
          {line3 && (
            <div style={{ color: '#38BDF8' }}>
              ✓ Ephemeral prompt cache established [92.4% hit rate · 380ms latency]
            </div>
          )}
          {line4 && (
            <div style={{ color: '#FCD34D' }}>
              ● Running autonomous test suite: git branch `agent/mcp-verified`
            </div>
          )}
          {line5 && (
            <div style={{ color: '#10B981', fontWeight: 700, marginTop: '20px' }}>
              PASS tests/mcp_production.test.ts (42 tests passed, 0 failures) [0.41s]
            </div>
          )}

          {/* Kinetic End Stamp */}
          {frame >= 120 && (
            <div
              style={{
                marginTop: '40px',
                padding: '20px 30px',
                background: 'rgba(217, 119, 87, 0.15)',
                border: '1px solid #D97757',
                borderRadius: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '20px',
                width: 'fit-content',
              }}
            >
              <span style={{ fontSize: '32px' }}>⚡</span>
              <div>
                <div style={{ color: '#D97757', fontWeight: 800, fontSize: '18px', letterSpacing: '0.08em' }}>
                  THE CLAUDE ACADEMY BLUEPRINT
                </div>
                <div style={{ color: '#FFFFFF', fontSize: '24px', fontWeight: 800 }}>
                  100% Code-Drawn Motion Graphics · Zero Guesswork
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ==========================================
// MASTER EXPORT: 30-SECOND COMPOSITION
// ==========================================
export const ClaudeAcademySample30s: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#08090D',
        color: '#FFFFFF',
        fontFamily: 'Segoe UI, system-ui, sans-serif',
      }}
    >
      {/* Dynamic Background Grid & Radial Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 40%, rgba(217, 119, 87, 0.12) 0%, rgba(8, 9, 13, 0.95) 75%)',
          pointerEvents: 'none',
        }}
      />

      {/* AUDIO TRACKS */}
      {/* Master Voiceover (Normalized to -14 LUFS) */}
      <Audio
        src={staticFile('claude_academy_sample/assets/audio/sample_voiceover_norm.wav')}
        volume={1.0}
      />

      {/* Ambient Documentary Soundtrack (Ducked under narration) */}
      <Audio
        src={staticFile('claude_academy_sample/assets/audio/soundtrack.mp3')}
        volume={(f) =>
          interpolate(f, [0, 780, 840], [0.08, 0.08, 0.22], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* SCENE SEQUENCES (Total: 840 frames = 28.0s) */}
      {/* Scene 1: Discovery & Academy Header (0s - 6.5s) */}
      <Sequence from={0} durationInFrames={195}>
        <Scene1Discovery />
      </Sequence>

      {/* Scene 2: Living MCP Diagram (6.5s - 13.5s) */}
      <Sequence from={195} durationInFrames={210}>
        <Scene2LivingMcpDiagram />
      </Sequence>

      {/* Scene 3: Living Prompt Caching Diagram (13.5s - 21.0s) */}
      <Sequence from={405} durationInFrames={225}>
        <Scene3PromptCaching />
      </Sequence>

      {/* Scene 4: Live Terminal & Blueprint Outro (21.0s - 28.0s) */}
      <Sequence from={630} durationInFrames={210}>
        <Scene4TerminalOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
