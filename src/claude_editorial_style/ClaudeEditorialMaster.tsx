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

export const ClaudeEditorialMaster: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ----------------------------------------------------
  // CINEMATIC CAMERA SYSTEM (PAN & PUNCH-IN ZOOM)
  // ----------------------------------------------------
  // Stage 1 (0s - 6s / f0-180): Full Workspace Overview
  // Stage 2 (6s - 13s / f180-390): Smooth Punch-In to Claude Panel (Right)
  // Stage 3 (13s - 20s / f390-600): Smooth Pan to Real Slide Canvas (Left)
  // Stage 4 (20s - 24s / f600-720): Pull Out to Hero Master View
  const cameraZoom = interpolate(
    frame,
    [0, 150, 210, 360, 420, 570, 630, 720],
    [1.0, 1.02, 1.34, 1.34, 1.30, 1.30, 1.04, 1.04],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanX = interpolate(
    frame,
    [150, 210, 360, 420, 570, 630, 720],
    [0, -280, -280, 260, 260, 0, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const cameraPanY = interpolate(
    frame,
    [150, 210, 360, 420, 570, 630, 720],
    [0, -110, -110, -40, -40, 0, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Natural Human Cursor Movement
  const cursorOpacity = frame >= 170 && frame <= 360 ? 1 : 0;
  const cursorX = interpolate(frame, [180, 240, 290], [1150, 1620, 1620], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [180, 240, 290], [700, 840, 840], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorClick = frame >= 245 && frame <= 255 ? 0.88 : 1.0;

  // Popups & Interactions in Claude Sidebar
  const connectorOpen = frame >= 250;
  const slideUpdated = frame >= 440;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#F5F5F7',
        color: '#111827',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Warm Ambient Canvas Lighting */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 30%, #FFFFFF 0%, #E9E9ED 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* AUDIO TRACKS */}
      {/* Master Human-Paced Voiceover */}
      <Audio
        src={staticFile('claude_editorial_style/assets/audio/vo_norm.wav')}
        volume={1.0}
      />

      {/* Ambient Acoustic Soundtrack (Ducked under narration) */}
      <Audio
        src={staticFile('claude_editorial_style/assets/audio/soundtrack.mp3')}
        volume={(f) =>
          interpolate(f, [0, 660, 720], [0.07, 0.07, 0.18], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        }
      />

      {/* CAMERA RIG CONTAINER */}
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${cameraZoom}) translate(${cameraPanX}px, ${cameraPanY}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        {/* DESKTOP APPLICATION WINDOW (1760 x 960) */}
        <div
          style={{
            width: '1760px',
            height: '960px',
            background: '#FFFFFF',
            borderRadius: '20px',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.09), 0 2px 4px rgba(0, 0, 0, 0.03)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
        >
          {/* WINDOW TOP BAR & RIBBON */}
          <div
            style={{
              height: '54px',
              background: '#F9FAFB',
              borderBottom: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              padding: '0 20px',
              gap: '16px',
            }}
          >
            {/* macOS Window Controls */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#FF5F56' }} />
              <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#FFBD2E' }} />
              <div style={{ width: '13px', height: '13px', borderRadius: '50%', background: '#27C93F' }} />
            </div>

            {/* Document Title */}
            <div
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span style={{ color: '#D97757' }}>●</span>
              Q3 Enterprise Strategy & Revenue Breakdown.pptx
              <span style={{ color: '#9CA3AF', fontWeight: 400 }}>— AutoSaved</span>
            </div>

            {/* Ribbon Tabs */}
            <div
              style={{
                marginLeft: 'auto',
                display: 'flex',
                gap: '20px',
                fontSize: '13px',
                color: '#6B7280',
                fontWeight: 500,
              }}
            >
              <span style={{ color: '#111827', fontWeight: 600 }}>Home</span>
              <span>Insert</span>
              <span>Draw</span>
              <span>Design</span>
              <span>Transitions</span>
              <span style={{ color: '#D97757', fontWeight: 700 }}>Claude Add-in Active</span>
            </div>
          </div>

          {/* MAIN 65/35 WORKSPACE SPLIT */}
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
            {/* ====================================================
                LEFT SIDE (65%): REAL POWERPOINT SLIDE WORKSPACE
                ==================================================== */}
            <div
              style={{
                flex: '0 0 65%',
                background: '#F3F4F6',
                display: 'flex',
                borderRight: '1px solid #E5E7EB',
                position: 'relative',
              }}
            >
              {/* Thumbnail Strip */}
              <div
                style={{
                  width: '180px',
                  background: '#FFFFFF',
                  borderRight: '1px solid #E5E7EB',
                  padding: '20px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                {[
                  { num: '1', title: 'Executive Summary', active: false },
                  { num: '2', title: 'Macro Headwinds', active: false },
                  { num: '3', title: 'Product Market Fit', active: false },
                  { num: '4', title: 'Revenue Expansion', active: true },
                ].map((th) => (
                  <div
                    key={th.num}
                    style={{
                      borderRadius: '8px',
                      border: th.active ? '2px solid #D97757' : '1px solid #E5E7EB',
                      padding: '8px 10px',
                      background: th.active ? '#FFF9F7' : '#FAFAFA',
                      boxShadow: th.active ? '0 2px 6px rgba(217, 119, 87, 0.15)' : 'none',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 600 }}>Slide {th.num}</div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#1F2937' }}>{th.title}</div>
                    <div
                      style={{
                        height: '42px',
                        background: '#FFFFFF',
                        borderRadius: '4px',
                        marginTop: '6px',
                        border: '1px solid #F3F4F6',
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Main Slide Canvas (The Big Active Slide) */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '30px',
                }}
              >
                {/* 16:9 PowerPoint Slide Page */}
                <div
                  style={{
                    width: '880px',
                    height: '495px',
                    background: '#FFFFFF',
                    borderRadius: '12px',
                    boxShadow: '0 12px 30px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.04)',
                    padding: '48px 56px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                  }}
                >
                  {/* Slide Header */}
                  <div>
                    <div
                      style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: '6px',
                        background: '#FFF3ED',
                        color: '#D97757',
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        marginBottom: '14px',
                        textTransform: 'uppercase',
                      }}
                    >
                      ENTERPRISE TRACTION · Q3 2026
                    </div>
                    <h1
                      style={{
                        fontSize: '34px',
                        fontWeight: 700,
                        color: '#111827',
                        margin: '0 0 12px 0',
                        letterSpacing: '-0.02em',
                        fontFamily: 'Georgia, Cambria, serif',
                      }}
                    >
                      Net Expansion Reached 142% Across Cloud Accounts
                    </h1>
                    <p style={{ fontSize: '15px', color: '#4B5563', margin: 0, lineHeight: 1.5 }}>
                      Multi-product adoption accelerated by autonomous background agents and MCP connectors.
                    </p>
                  </div>

                  {/* 3 KPI Metrics Cards on Slide */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '18px' }}>
                    {[
                      {
                        label: 'ANNUAL RUN RATE',
                        val: '$148.2M',
                        delta: '+38% YoY',
                        sub: 'Audited 10-Q filing data',
                      },
                      {
                        label: 'NET RETENTION (NDR)',
                        val: '142%',
                        delta: '+12 pts',
                        sub: 'Enterprise Tier accounts',
                      },
                      {
                        label: 'AGENT WORKFLOW VOL',
                        val: '18.4M',
                        delta: '3.4x faster',
                        sub: 'Automated background tasks',
                      },
                    ].map((m, idx) => (
                      <div
                        key={m.label}
                        style={{
                          background: '#F9FAFB',
                          borderRadius: '10px',
                          border: '1px solid #E5E7EB',
                          padding: '18px',
                          transform: slideUpdated ? 'scale(1)' : 'scale(0.98)',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        <div style={{ fontSize: '11px', color: '#6B7280', fontWeight: 600 }}>{m.label}</div>
                        <div style={{ fontSize: '30px', fontWeight: 800, color: '#111827', margin: '4px 0' }}>
                          {m.val}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 700, color: '#10B981' }}>{m.delta}</span>
                          <span style={{ fontSize: '11px', color: '#9CA3AF' }}>· {m.sub}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Slide Footer with Template Branding */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      paddingTop: '16px',
                      borderTop: '1px solid #F3F4F6',
                      fontSize: '11px',
                      color: '#9CA3AF',
                    }}
                  >
                    <span>ACME STRATEGY CORP · CONFIDENTIAL</span>
                    <span>Corporate Slide Master v4.2 · Slide 4</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ====================================================
                RIGHT SIDE (35%): REAL CLAUDE ADD-IN SIDEBAR
                ==================================================== */}
            <div
              style={{
                flex: '0 0 35%',
                background: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                padding: '24px 28px',
              }}
            >
              {/* Claude Sidebar Header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  paddingBottom: '18px',
                  borderBottom: '1px solid #F3F4F6',
                }}
              >
                {/* Official Claude Terracotta Sparkle Icon */}
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    background: '#D97757',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontSize: '18px',
                    fontWeight: 700,
                  }}
                >
                  ✦
                </div>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: '#111827' }}>Claude in PowerPoint</div>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>Connected to workspace & templates</div>
                </div>
              </div>

              {/* Chat Thread */}
              <div style={{ flex: 1, padding: '24px 0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {/* User Message */}
                <div
                  style={{
                    alignSelf: 'flex-end',
                    background: '#F3F4F6',
                    borderRadius: '16px 16px 4px 16px',
                    padding: '14px 18px',
                    maxWidth: '85%',
                    fontSize: '14px',
                    lineHeight: 1.5,
                    color: '#1F2937',
                  }}
                >
                  Synthesize the revenue metrics from our Q3 Audit into Slide 4. Match our serif typography and table layout.
                </div>

                {/* Claude Response */}
                <div
                  style={{
                    alignSelf: 'flex-start',
                    display: 'flex',
                    gap: '10px',
                    maxWidth: '92%',
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      background: '#D97757',
                      color: '#FFF',
                      fontSize: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    ✦
                  </div>
                  <div style={{ fontSize: '14px', lineHeight: 1.6, color: '#374151' }}>
                    <div style={{ fontWeight: 600, color: '#111827', marginBottom: '6px' }}>
                      Updating Slide 4 with Corporate Master styling:
                    </div>
                    <div style={{ fontSize: '13px', color: '#6B7280', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span>✓ Ingested 10-Q filing table from connected Notion base</span>
                      <span>✓ Applied serif headline font (Georgia Master)</span>
                      <span>✓ Formatted 3-card metric grid with verified YoY deltas</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Connectors Banner (Notion, Google Drive, Confluence) */}
              {connectorOpen && (
                <div
                  style={{
                    background: '#F9FAFB',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                    padding: '12px 16px',
                    marginBottom: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#374151' }}>CONNECTORS:</span>
                    <span
                      style={{
                        padding: '3px 8px',
                        background: '#FFFFFF',
                        border: '1px solid #D1D5DB',
                        borderRadius: '6px',
                        fontSize: '11px',
                        color: '#111827',
                        fontWeight: 600,
                      }}
                    >
                      Notion ✓
                    </span>
                    <span
                      style={{
                        padding: '3px 8px',
                        background: '#FFFFFF',
                        border: '1px solid #D1D5DB',
                        borderRadius: '6px',
                        fontSize: '11px',
                        color: '#111827',
                        fontWeight: 600,
                      }}
                    >
                      Google Drive ✓
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 600 }}>Sync Active</span>
                </div>
              )}

              {/* Real Input Box with + Button and Send Button */}
              <div
                style={{
                  border: '1px solid #D1D5DB',
                  borderRadius: '14px',
                  padding: '12px 16px',
                  background: '#FFFFFF',
                  boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)',
                }}
              >
                <div style={{ fontSize: '14px', color: '#9CA3AF', marginBottom: '14px' }}>
                  Ask Claude to edit, summarize, or format slides...
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {/* The Plus (+) Button */}
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: '#F3F4F6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#4B5563',
                      fontSize: '18px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    +
                  </div>

                  {/* Send Button */}
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '8px',
                      background: '#D97757',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFFFF',
                      fontSize: '16px',
                      fontWeight: 700,
                    }}
                  >
                    ↑
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HUMAN MOUSE CURSOR */}
        <div
          style={{
            position: 'absolute',
            left: `${cursorX}px`,
            top: `${cursorY}px`,
            transform: `scale(${cursorClick})`,
            pointerEvents: 'none',
            zIndex: 9999,
            opacity: cursorOpacity,
            filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))',
            transition: 'opacity 0.2s ease',
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
              d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87c.45 0 .67-.54.35-.85L6.35 2.85a.5.5 0 0 0-.85.36z"
              fill="#111827"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};
