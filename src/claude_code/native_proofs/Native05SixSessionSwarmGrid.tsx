import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const Native05SixSessionSwarmGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle continuous camera drift
  const scale = interpolate(frame, [0, 1200], [1.0, 1.03], { extrapolateRight: 'clamp' });
  const cameraRotY = interpolate(frame, [0, 1200], [0.6, -0.4]);

  // Telemetry progression
  const elapsedSec = ((frame / 60) * 0.1).toFixed(2);
  const memoryMb = Math.floor(interpolate(frame, [0, 1200], [210, 418]));
  const networkRate = interpolate(frame, [0, 1200], [4.2, 14.8]).toFixed(1);

  // All 6 sessions synchronized progression
  const isStarted = frame >= 30;
  const isAllSynced = frame >= 920;

  // Braille spinner
  const brailleChars = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  const spinner = brailleChars[Math.floor(frame / 4) % brailleChars.length];

  // 6 Modules definition
  const modules = [
    {
      id: 'mod-1',
      num: '01',
      title: 'FRONTEND UI',
      stack: 'React 19 · Next.js Turbopack',
      startFrame: 30,
      completeFrame: 860,
      accent: '#38BDF8',
      logs: [
        'next build: compiling 28 client/server routes...',
        'optimizing chunks with Turbopack engine',
        'static asset bundle: 48.2 kB gzip (0 errors)',
        '✓ READY on http://localhost:3000',
      ],
      finalStatus: 'READY (PORT 3000)',
    },
    {
      id: 'mod-2',
      num: '02',
      title: 'BACKEND API',
      stack: 'FastAPI · Python 3.12 · Uvicorn',
      startFrame: 40,
      completeFrame: 890,
      accent: '#10B981',
      logs: [
        'uvicorn app.main:api --workers 8 --reload',
        'registered 34 REST & OpenAPI v3 endpoints',
        'async connection pool initialized (conn: 50)',
        '✓ LISTENING on http://localhost:8000',
      ],
      finalStatus: 'LISTENING (PORT 8000)',
    },
    {
      id: 'mod-3',
      num: '03',
      title: 'DATABASE MIGRATIONS',
      stack: 'PostgreSQL 17 · Prisma ORM',
      startFrame: 50,
      completeFrame: 820,
      accent: '#A855F7',
      logs: [
        'prisma migrate deploy --schema=./schema.prisma',
        'applying migration 20261106_enterprise_schema',
        'database indexed: 8 tables, 14 foreign keys',
        '✓ 100% UP TO DATE (0 pending migrations)',
      ],
      finalStatus: 'MIGRATED & INDEXED',
    },
    {
      id: 'mod-4',
      num: '04',
      title: 'UNIT & E2E TESTS',
      stack: 'Vitest · Playwright Headless',
      startFrame: 60,
      completeFrame: 910,
      accent: '#F59E0B',
      logs: [
        'vitest run --reporter=verbose --threads=4',
        'PASS tests/auth.spec.ts (14 tests)',
        'PASS tests/api.spec.ts (28 tests) · e2e passed',
        '✓ 42/42 TEST SUITES PASSING (1.18s)',
      ],
      finalStatus: '42/42 SUITES GREEN',
    },
    {
      id: 'mod-5',
      num: '05',
      title: 'DOCS & SDK GENERATOR',
      stack: 'TypeDoc · OpenAPI 3.1 · Swagger',
      startFrame: 70,
      completeFrame: 850,
      accent: '#EC4899',
      logs: [
        'typedoc --entryPoint src/index.ts --out docs',
        'parsed 1,840 AST symbols & docstrings',
        'compiled client SDK for TypeScript & Python',
        '✓ DOCS & SDK EXPORT COMPLETE',
      ],
      finalStatus: 'DOCS & SDK SYNCED',
    },
    {
      id: 'mod-6',
      num: '06',
      title: 'SECURITY & AST AUDIT',
      stack: 'OWASP Dependency · Semgrep AST',
      startFrame: 80,
      completeFrame: 880,
      accent: '#6366F1',
      logs: [
        'semgrep --config=p/security-audit --error',
        'scanned 1,420 dependencies across workspace',
        '0 critical / 0 high vulnerabilities found',
        '✓ SECURITY AUDIT SCORE: 100/100',
      ],
      finalStatus: 'SECURE (SCORE 100)',
    },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#090A0D',
        color: '#ECEBE4',
        fontFamily: '"JetBrains Mono", "SF Mono", Consolas, monospace',
        perspective: 1400,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        padding: 24,
        boxSizing: 'border-box',
      }}
    >
      {/* Background Ambience */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '25%',
          width: 1200,
          height: 700,
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, rgba(9, 10, 13, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* 3D Container */}
      <div
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${scale}) rotateY(${cameraRotY}deg)`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        {/* Top Swarm Controller HUD */}
        <div
          style={{
            height: 62,
            backgroundColor: 'rgba(18, 20, 27, 0.95)',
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
          {/* Left Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                backgroundColor: isAllSynced ? '#10B981' : '#38BDF8',
                boxShadow: `0 0 12px ${isAllSynced ? '#10B981' : '#38BDF8'}`,
              }}
            />
            <div style={{ fontSize: 16, fontWeight: 700, color: '#FFFFFF' }}>
              CLAUDE CODE // 6-SESSION SYNCHRONIZED SWARM GRID
            </div>
            <div
              style={{
                fontSize: 11,
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                color: '#10B981',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '3px 10px',
                borderRadius: 20,
                fontWeight: 600,
              }}
            >
              6 SESSIONS IN LOCKSTEP
            </div>
          </div>

          {/* Telemetry Numbers */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 12 }}>
            <div style={{ color: '#94A3B8' }}>
              MEMORY: <span style={{ color: '#E2E8F0', fontWeight: 600 }}>{memoryMb} MB</span>
            </div>
            <div style={{ color: '#94A3B8' }}>
              IO: <span style={{ color: '#38BDF8', fontWeight: 600 }}>{networkRate} MB/s</span>
            </div>
            <div
              style={{
                backgroundColor: isAllSynced ? 'rgba(16, 185, 129, 0.2)' : 'rgba(56, 189, 248, 0.15)',
                color: isAllSynced ? '#10B981' : '#38BDF8',
                border: `1px solid ${isAllSynced ? '#10B981' : 'rgba(56, 189, 248, 0.3)'}`,
                padding: '5px 14px',
                borderRadius: 8,
                fontWeight: 700,
              }}
            >
              {isAllSynced ? '✓ 6/6 MODULES READY & HEALTH CHECKED' : 'STREAMING 6 MODULES SIMULTANEOUSLY'}
            </div>
          </div>
        </div>

        {/* 6-Window Grid (2 rows x 3 columns) */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'repeat(2, 1fr)',
            gap: 14,
            minHeight: 0,
          }}
        >
          {modules.map((m) => {
            const isDone = frame >= m.completeFrame;

            return (
              <div
                key={m.id}
                style={{
                  backgroundColor: 'rgba(15, 17, 24, 0.95)',
                  border: `1px solid ${isDone ? 'rgba(16, 185, 129, 0.35)' : 'rgba(255, 255, 255, 0.1)'}`,
                  borderRadius: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  boxShadow: '0 12px 28px rgba(0, 0, 0, 0.6)',
                }}
              >
                {/* Window Header */}
                <div
                  style={{
                    height: 36,
                    backgroundColor: 'rgba(21, 24, 34, 0.95)',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '0 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexShrink: 0,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#EF4444' }} />
                    <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
                    <div style={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#10B981' }} />
                    <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 700, color: m.accent }}>
                      {m.num} // {m.title}
                    </span>
                  </div>
                  <div style={{ fontSize: 9.5, color: '#64748B' }}>{m.stack}</div>
                </div>

                {/* Window Terminal Body */}
                <div
                  style={{
                    flex: 1,
                    padding: '10px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    fontSize: 10.5,
                    lineHeight: 1.45,
                    overflow: 'hidden',
                  }}
                >
                  {m.logs.map((log, lIdx) => {
                    const logRevealFrame = m.startFrame + lIdx * 180;
                    if (frame < logRevealFrame) return null;
                    const isLast = lIdx === m.logs.length - 1;

                    return (
                      <div
                        key={lIdx}
                        style={{
                          color: isLast && isDone ? '#10B981' : isLast ? '#F1F5F9' : '#94A3B8',
                          fontWeight: isLast ? 600 : 400,
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 6,
                        }}
                      >
                        <span style={{ color: '#64748B' }}>›</span>
                        <span>{log}</span>
                      </div>
                    );
                  })}

                  {/* Bottom Module Status Badge */}
                  <div
                    style={{
                      marginTop: 'auto',
                      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                      paddingTop: 6,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 10,
                    }}
                  >
                    <span style={{ color: isDone ? '#10B981' : '#38BDF8', fontWeight: 600 }}>
                      {isDone ? `✓ ${m.finalStatus}` : `${spinner} PROCESSING...`}
                    </span>
                    <span style={{ color: '#64748B' }}>PID: {4100 + parseInt(m.num)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Master Orchestration Bar */}
        <div
          style={{
            height: 44,
            backgroundColor: isAllSynced ? 'rgba(16, 185, 129, 0.12)' : 'rgba(18, 20, 27, 0.95)',
            border: `1px solid ${isAllSynced ? 'rgba(16, 185, 129, 0.4)' : 'rgba(255, 255, 255, 0.12)'}`,
            borderRadius: 10,
            padding: '0 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: 12,
            boxShadow: '0 10px 24px rgba(0, 0, 0, 0.5)',
            flexShrink: 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: isAllSynced ? '#10B981' : '#CBD5E1', fontWeight: 600 }}>
            <span>{isAllSynced ? '✨' : spinner}</span>
            <span>
              {isAllSynced
                ? 'ALL 6 SERVICES COMPILED, TESTED & HEALTH CHECKED IN 1.84s · EXIT CODE 0'
                : 'Master Orchestrator: Coordinating multi-repo build across 6 isolated worker processes...'}
            </span>
          </div>
          <div style={{ color: '#94A3B8', fontSize: 11 }}>
            Zero Drift · 100% Deterministic Execution · Claude Code
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
