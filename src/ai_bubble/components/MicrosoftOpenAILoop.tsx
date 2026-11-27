import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  staticFile,
  Img,
  OffthreadVideo,
} from 'remotion';

interface MicrosoftOpenAILoopProps {
  phase: 1 | 2 | 3 | 4;
}

// Bloomberg / FT Editorial Palette
const FT_ORANGE  = '#FF6600';
const BP_BLUE    = '#00A3E0';
const SLATE_DARK = '#11161B';
const FT_CREAM   = '#FFF1E5';
const WHITE      = '#FFFFFF';

const phaseBgVideo = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return staticFile('ai_bubble/assets/footage/nadella_cnbc_stargate_openai.mp4');
  if (phase === 2) return staticFile('ai_bubble/assets/footage/msft_openai_devday_handshake.mp4');
  if (phase === 3) return staticFile('ai_bubble/assets/footage/msft_openai_circular_loop_animation.mp4');
  return staticFile('ai_bubble/assets/footage/msft_datacenter_servers.mp4');
};

const phaseLabel = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return 'PHASE 01';
  if (phase === 2) return 'PHASE 02';
  if (phase === 3) return 'PHASE 03';
  return 'PHASE 04';
};

const phaseHeadline = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return 'MICROSOFT CORP  \u00B7  $13B COMMITMENT TO OPENAI';
  if (phase === 2) return 'EXCLUSIVE COMPUTE CLAUSE  \u00B7  AZURE MANDATE';
  if (phase === 3) return 'ROUND-TRIP REVENUE  \u00B7  CAPITAL TURNS INTO CLOUD SALES';
  return 'EARNINGS CALL ACCELERATION  \u00B7  VALUATION MULTIPLIER';
};

const phaseCenterLabel = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return '$13 BILLION CAPITAL INJECTION';
  if (phase === 2) return '100% AZURE COMPUTE MANDATE';
  if (phase === 3) return 'THE REVENUE LOOP';
  return '+29% CLOUD  |  WALL STREET MULTIPLIER';
};

const phaseSubLabel = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return 'SEC 10-K DISCLOSURE  \u00B7  STRATEGIC PARTNERSHIP AGREEMENT';
  if (phase === 2) return 'EXCLUSIVE INFRASTRUCTURE CLAUSE  \u00B7  NON-TRANSFERABLE';
  if (phase === 3) return 'CIRCULAR VALUATION ENGINE  \u00B7  INVESTED FUNDS RECOGNIZED AS REVENUE';
  return 'QUARTERLY WALL STREET EARNINGS CALL  \u00B7  SURGING AZURE AI DEMAND';
};

const msftMetricLabel = (phase: 1 | 2 | 3 | 4): string =>
  phase === 1 ? 'CAPITAL COMMITMENT' : 'TOTAL CAPITAL INJECTED';

const msftBodyText = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return 'Multi-year capital infusion deployed primarily as Azure Cloud Computing Credits.';
  if (phase === 2) return 'Contract locks OpenAI as an exclusive Azure customer for all workloads.';
  return 'Invested funds flow directly back to Microsoft as commercial cloud revenue.';
};

const openaiMetricLabel = (phase: 1 | 2 | 3 | 4): string =>
  phase === 1 ? 'COMPUTE RESOURCE' : 'ANNUAL CLOUD BURNDOWN';

const openaiMetricValue = (phase: 1 | 2 | 3 | 4): string =>
  phase === 1 ? 'Azure Clusters' : '$5B+ Annual Burn';

const openaiBodyText = (phase: 1 | 2 | 3 | 4): string => {
  if (phase === 1) return 'Receives massive supercomputing clusters to train GPT-4, GPT-4o, and reasoning models.';
  if (phase === 2) return 'All training runs, inference APIs, and ChatGPT queries executed exclusively on Azure.';
  return 'Pays hundreds of millions monthly directly into Microsoft Azure infrastructure accounts.';
};

const ARROW_FWD  = 'rgba(255,255,255,0.75)';
const ARROW_BACK = 'rgba(0,163,224,0.80)';

export const MicrosoftOpenAILoop: React.FC<MicrosoftOpenAILoopProps> = ({ phase }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(frame, [0, 450], [1.0, 1.045], { extrapolateRight: 'clamp' });

  const nodeLeftSpring  = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });
  const nodeRightSpring = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 14, stiffness: 150 } });
  const pipeDraw        = interpolate(frame, [25, 75], [620, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeSpring     = spring({ frame: Math.max(0, frame - 45), fps, config: { damping: 12, stiffness: 170 } });
  const captionSpring   = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 14, stiffness: 140 } });

  // Animated dashes crawl — editorial pipe effect
  const dashOffset = (frame * 3.5) % 32;

  const flowT1       = (frame % 40) / 40;
  const flowT2       = ((frame + 20) % 40) / 40;
  const flowReturnT1 = (frame % 40) / 40;
  const flowReturnT2 = ((frame + 20) % 40) / 40;

  // pipe reveal opacity
  const pipeOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SLATE_DARK,
        overflow: 'hidden',
        fontFamily: "'Oswald', 'Arial Narrow', 'Impact', 'Franklin Gothic Medium', Arial, sans-serif",
      }}
    >
      {/* LAYER 0: Real footage background — clearly visible at 68% */}
      <OffthreadVideo
        src={phaseBgVideo(phase)}
        volume={0}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.68,
        }}
      />

      {/* LAYER 1: Minimal vignette — footage breathes through */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(17,22,27,0.30) 0%, rgba(17,22,27,0.10) 40%, rgba(17,22,27,0.10) 60%, rgba(17,22,27,0.35) 100%)',
        }}
      />

      {/* LAYER 2: Minimal grid — barely visible */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: `scale(${camScale})`,
          pointerEvents: 'none',
        }}
      />

      {/* TOP ORANGE RULE */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: FT_ORANGE }} />

      {/* HEADER BAR */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 72,
          right: 72,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          borderBottom: '1px solid rgba(255,255,255,0.15)',
          paddingBottom: 14,
          zIndex: 20,
        }}
      >
        {/* Phase badge — rectangular, FT orange border */}
        <div
          style={{
            border: '2px solid ' + FT_ORANGE,
            padding: '4px 14px',
            color: FT_ORANGE,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {phaseLabel(phase)}
        </div>

        <div style={{ width: 1, height: 24, backgroundColor: 'rgba(255,255,255,0.25)' }} />

        <span
          style={{
            color: WHITE,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            flex: 1,
          }}
        >
          {phaseHeadline(phase)}
        </span>

        <span
          style={{
            color: 'rgba(255,255,255,0.50)',
            fontSize: 12,
            fontWeight: 400,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          SEC Filings &amp; Corporate Partnership Disclosures
        </span>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            border: '1px solid rgba(255,255,255,0.22)',
            padding: '4px 11px',
            fontSize: 11,
            color: 'rgba(255,255,255,0.75)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: '#22C55E',
              display: 'inline-block',
            }}
          />
          AUDITED RECORD
        </div>
      </div>

      {/* MAIN STAGE — pushed to bottom 40% so it does not block background footage */}
      <div
        style={{
          position: 'absolute',
          top: 360,
          bottom: 195,
          left: 72,
          right: 72,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `scale(${camScale})`,
        }}
      >
        {/* SVG PIPELINES — thin white dashed editorial lines */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1776 800"
          style={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}
        >
          <defs>
            <marker id="arrowWhite" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
              <polygon points="0 0, 9 3.5, 0 7" fill={ARROW_FWD} />
            </marker>
            <marker id="arrowBlue" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
              <polygon points="0 0, 9 3.5, 0 7" fill={ARROW_BACK} />
            </marker>
          </defs>

          {/* Forward pipe rail — shallow arc */}
          <path
            d="M 450 340 Q 888 280 1326 340"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth={1}
            fill="none"
            opacity={pipeOpacity}
          />
          {/* Forward animated dashes */}
          <path
            d="M 450 340 Q 888 280 1326 340"
            stroke={ARROW_FWD}
            strokeWidth={2}
            fill="none"
            strokeDasharray="14 8"
            strokeDashoffset={-dashOffset}
            strokeLinecap="round"
            markerEnd="url(#arrowWhite)"
            opacity={pipeOpacity}
          />

          {/* Dot particles — forward */}
          {frame > 30 && (
            <>
              <circle
                cx={450 + (1326 - 450) * flowT1}
                cy={340 + Math.sin(flowT1 * Math.PI) * -60}
                r={5}
                fill={WHITE}
                opacity={0.9}
              />
              <circle
                cx={450 + (1326 - 450) * flowT2}
                cy={340 + Math.sin(flowT2 * Math.PI) * -60}
                r={3.5}
                fill="rgba(255,255,255,0.60)"
              />
            </>
          )}

          {/* Return pipeline (phases 2-4) — shallow arc */}
          {phase >= 2 && (
            <>
              <path
                d="M 1326 460 Q 888 520 450 460"
                stroke="rgba(0,163,224,0.12)"
                strokeWidth={1}
                fill="none"
                opacity={pipeOpacity}
              />
              <path
                d="M 1326 460 Q 888 520 450 460"
                stroke={ARROW_BACK}
                strokeWidth={2}
                fill="none"
                strokeDasharray="14 8"
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                markerEnd="url(#arrowBlue)"
                opacity={pipeOpacity}
              />

              {frame > 30 && (
                <>
                  <circle
                    cx={1326 - (1326 - 450) * flowReturnT1}
                    cy={460 + Math.sin(flowReturnT1 * Math.PI) * 60}
                    r={5}
                    fill={BP_BLUE}
                    opacity={0.9}
                  />
                  <circle
                    cx={1326 - (1326 - 450) * flowReturnT2}
                    cy={460 + Math.sin(flowReturnT2 * Math.PI) * 60}
                    r={3.5}
                    fill="rgba(0,163,224,0.65)"
                  />
                </>
              )}
            </>
          )}
        </svg>

        {/* NODE LEFT: MICROSOFT */}
        <div
          style={{
            width: 432,
            backgroundColor: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderLeft: '5px solid ' + BP_BLUE,
            padding: '14px 20px',
            transform: `translateX(${(1 - nodeLeftSpring) * -60}px)`,
            opacity: nodeLeftSpring,
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(255,255,255,0.18)',
                padding: '8px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 50,
                minWidth: 60,
              }}
            >
              <Img
                src={staticFile('ai_bubble/logos/microsoft_logo.svg')}
                style={{ height: 34, width: 'auto', maxWidth: 136, objectFit: 'contain' }}
              />
            </div>
            <div>
              <div
                style={{
                  color: WHITE,
                  fontSize: 23,
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                Microsoft
              </div>
              <div
                style={{
                  color: BP_BLUE,
                  fontSize: 13,
                  fontWeight: 600,
                  marginTop: 2,
                  letterSpacing: '0.05em',
                }}
              >
                REDMOND, WA  |  MKT CAP: $3.1T+
              </div>
            </div>
          </div>

          <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.12)', marginBottom: 16 }} />

          <div style={{ borderLeft: '3px solid ' + BP_BLUE, paddingLeft: 14, marginBottom: 14 }}>
            <div
              style={{
                color: 'rgba(255,255,255,0.55)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                marginBottom: 4,
              }}
            >
              {msftMetricLabel(phase)}
            </div>
            <div
              style={{
                color: WHITE,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.01em',
              }}
            >
              $13,000,000,000
            </div>
          </div>

          <div
            style={{
              color: 'rgba(255,255,255,0.80)',
              fontSize: 13,
              lineHeight: 1.5,
              fontFamily: "'Arial', sans-serif",
              fontWeight: 400,
            }}
          >
            {msftBodyText(phase)}
          </div>
        </div>

        {/* CENTER: Flat FT orange panel */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) scale(${badgeSpring})`,
            opacity: badgeSpring,
            zIndex: 15,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            width: 360,
          }}
        >
          <div
            style={{
              backgroundColor: FT_ORANGE,
              padding: '14px 28px',
              width: '100%',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: WHITE,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                lineHeight: 1.2,
              }}
            >
              {phaseCenterLabel(phase)}
            </div>
          </div>

          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '1px solid rgba(255,255,255,0.28)',
              padding: '9px 18px',
              width: '100%',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: FT_CREAM,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
              }}
            >
              {phaseSubLabel(phase)}
            </div>
          </div>
        </div>

        {/* NODE RIGHT: OPENAI */}
        <div
          style={{
            width: 432,
            backgroundColor: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.22)',
            borderLeft: '5px solid ' + FT_ORANGE,
            padding: '14px 20px',
            transform: `translateX(${(1 - nodeRightSpring) * 60}px)`,
            opacity: nodeRightSpring,
            zIndex: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <div
              style={{
                backgroundColor: 'rgba(255,255,255,0.10)',
                border: '1px solid rgba(255,255,255,0.18)',
                padding: '8px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 50,
                minWidth: 60,
              }}
            >
              <Img
                src={staticFile('ai_bubble/logos/openai_logo.svg')}
                style={{ height: 34, width: 'auto', maxWidth: 136, objectFit: 'contain' }}
              />
            </div>
            <div>
              <div
                style={{
                  color: WHITE,
                  fontSize: 23,
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                OpenAI
              </div>
              <div
                style={{
                  color: FT_ORANGE,
                  fontSize: 13,
                  fontWeight: 600,
                  marginTop: 2,
                  letterSpacing: '0.05em',
                }}
              >
                SAN FRANCISCO, CA  |  VAL: $80B+
              </div>
            </div>
          </div>

          <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.12)', marginBottom: 16 }} />

          <div style={{ borderLeft: '3px solid ' + FT_ORANGE, paddingLeft: 14, marginBottom: 14 }}>
            <div
              style={{
                color: 'rgba(255,255,255,0.55)',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.10em',
                textTransform: 'uppercase',
                marginBottom: 4,
              }}
            >
              {openaiMetricLabel(phase)}
            </div>
            <div
              style={{
                color: WHITE,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: '-0.01em',
              }}
            >
              {openaiMetricValue(phase)}
            </div>
          </div>

          <div
            style={{
              color: 'rgba(255,255,255,0.80)',
              fontSize: 13,
              lineHeight: 1.5,
              fontFamily: "'Arial', sans-serif",
              fontWeight: 400,
            }}
          >
            {openaiBodyText(phase)}
          </div>
        </div>
      </div>

      {/* BOTTOM CAPTION STRIP — editorial lower-third, bottom:185 safe */}
      <div
        style={{
          position: 'absolute',
          bottom: 185,
          left: 0,
          right: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.10)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderTop: '2px solid ' + FT_ORANGE,
          padding: '12px 72px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          transform: `translateY(${(1 - captionSpring) * 30}px)`,
          opacity: captionSpring,
          zIndex: 25,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            backgroundColor: FT_ORANGE,
            borderRadius: '50%',
            flexShrink: 0,
          }}
        />

        <span
          style={{
            color: WHITE,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            flex: 1,
          }}
        >
          {phase === 1 && 'Microsoft invested $13B in OpenAI. The money never truly left Microsoft. It was deployed as Azure credits.'}
          {phase === 2 && 'The partnership agreement mandates all OpenAI workloads run exclusively on Azure infrastructure.'}
          {phase === 3 && "OpenAI spending on Azure flows back to Microsoft as revenue. The same capital circles the loop."}
          {phase === 4 && "Azure AI cloud revenue surged +29%. Fueled in part by OpenAI's own compute payments to Microsoft."}
        </span>

        <span
          style={{
            color: 'rgba(255,255,255,0.45)',
            fontSize: 11,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          SOURCE: SEC FILING  |  MSFT 10-K
        </span>
      </div>
    </AbsoluteFill>
  );
};
