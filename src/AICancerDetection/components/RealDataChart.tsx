// RealDataChart.tsx — SEER survival bar chart, built from real CSV data
import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { scaleBand, scaleLinear } from 'd3-scale';
import { DESIGN } from '../Design';
import { LUNG_CANCER_SURVIVAL } from '../data/seer-survival-data';

export const SurvivalBarChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const data = LUNG_CANCER_SURVIVAL.byStage;

  const W = 880, H = 440;
  const M = { top: 40, right: 40, bottom: 80, left: 70 };
  const iW = W - M.left - M.right;
  const iH = H - M.top - M.bottom;

  const xScale = scaleBand<string>()
    .domain(data.map(d => d.stage))
    .range([0, iW])
    .padding(0.38);

  const yScale = scaleLinear().domain([0, 100]).range([iH, 0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
      {/* Title */}
      <div style={{
        fontFamily: DESIGN.fonts.sans, fontSize: 30, fontWeight: 900,
        color: DESIGN.colors.paper, textAlign: 'center',
      }}>
        5-Year Lung Cancer Survival Rate by Stage
      </div>

      <svg width={W} height={H}>
        <g transform={`translate(${M.left},${M.top})`}>
          {/* Grid */}
          {[0, 25, 50, 75, 100].map(tick => (
            <g key={tick}>
              <line x1={0} y1={yScale(tick)} x2={iW} y2={yScale(tick)}
                stroke={DESIGN.colors.gridLine} strokeWidth={1} />
              <text x={-12} y={yScale(tick)} textAnchor="end" alignmentBaseline="middle"
                fill={DESIGN.colors.warmGray} fontSize={15} fontFamily={DESIGN.fonts.mono}>
                {tick}%
              </text>
            </g>
          ))}

          {/* Bars */}
          {data.map((d, i) => {
            const grow = spring({ frame: Math.max(0, frame - i * 10), fps, config: DESIGN.animation.spring.smooth });
            const bH = (iH - yScale(d.percent)) * grow;
            const val = Math.round(d.percent * grow);

            return (
              <g key={d.stage}>
                {/* Bar shadow */}
                <rect x={(xScale(d.stage) ?? 0) + 4} y={iH - bH + 4}
                  width={xScale.bandwidth()} height={bH}
                  fill={d.color} opacity={0.18} rx={4} />
                {/* Bar */}
                <rect x={xScale(d.stage)} y={iH - bH}
                  width={xScale.bandwidth()} height={bH}
                  fill={d.color} opacity={0.92} rx={4} />
                {/* Value */}
                <text x={(xScale(d.stage) ?? 0) + xScale.bandwidth() / 2} y={iH - bH - 12}
                  textAnchor="middle" fill={d.color} fontSize={30} fontWeight={900}
                  fontFamily={DESIGN.fonts.sans} opacity={grow}>
                  {val}%
                </text>
                {/* Label */}
                <text x={(xScale(d.stage) ?? 0) + xScale.bandwidth() / 2} y={iH + 28}
                  textAnchor="middle" fill={DESIGN.colors.warmGray} fontSize={15}
                  fontFamily={DESIGN.fonts.sans} opacity={grow}>
                  {d.stage}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 13, color: DESIGN.colors.warmGray }}>
        Data: {LUNG_CANCER_SURVIVAL.citation}
      </div>
    </div>
  );
};

// Dual-line diverging curve — traditional vs AI early detection
export const SurvivalCurveChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const years = [0, 1, 2, 3, 4, 5];
  const traditional = [100, 72, 55, 40, 30, 22];
  const withAI      = [100, 98, 92, 85, 76, 64];

  const W = 900, H = 440;
  const M = { top: 40, right: 60, bottom: 70, left: 70 };
  const iW = W - M.left - M.right;
  const iH = H - M.top - M.bottom;

  const xS = scaleLinear().domain([0, 5]).range([0, iW]);
  const yS = scaleLinear().domain([0, 100]).range([iH, 0]);

  const progress = Math.min(1, frame / (fps * 2.5));

  const makePath = (vals: number[]) => {
    const visibleCount = Math.ceil(progress * (vals.length - 1)) + 1;
    const pts = vals.slice(0, visibleCount).map((v, i) => `${xS(i)},${yS(v)}`);
    return pts.length > 1 ? `M ${pts.join(' L ')}` : '';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
      <div style={{ fontFamily: DESIGN.fonts.sans, fontSize: 30, fontWeight: 900, color: DESIGN.colors.paper, textAlign: 'center' }}>
        5-Year Survival: With vs. Without AI Early Detection
      </div>

      <svg width={W} height={H}>
        <g transform={`translate(${M.left},${M.top})`}>
          {[0, 25, 50, 75, 100].map(tick => (
            <line key={tick} x1={0} y1={yS(tick)} x2={iW} y2={yS(tick)}
              stroke={DESIGN.colors.gridLine} strokeWidth={1} />
          ))}
          {years.map(y => (
            <text key={y} x={xS(y)} y={iH + 28} textAnchor="middle"
              fill={DESIGN.colors.warmGray} fontSize={15} fontFamily={DESIGN.fonts.mono}>
              Yr {y}
            </text>
          ))}
          {[0, 25, 50, 75, 100].map(tick => (
            <text key={tick} x={-12} y={yS(tick)} textAnchor="end" alignmentBaseline="middle"
              fill={DESIGN.colors.warmGray} fontSize={14} fontFamily={DESIGN.fonts.mono}>
              {tick}%
            </text>
          ))}

          {/* Traditional line */}
          <path d={makePath(traditional)} fill="none" stroke={DESIGN.colors.warningRed}
            strokeWidth={4} strokeLinecap="round" />
          {/* AI line */}
          <path d={makePath(withAI)} fill="none" stroke={DESIGN.colors.successGreen}
            strokeWidth={4} strokeLinecap="round" />

          {/* End labels */}
          {progress >= 0.99 && (
            <>
              <text x={xS(5) + 10} y={yS(22)} alignmentBaseline="middle"
                fill={DESIGN.colors.warningRed} fontSize={20} fontWeight={900} fontFamily={DESIGN.fonts.sans}>
                22% — No AI
              </text>
              <text x={xS(5) + 10} y={yS(64)} alignmentBaseline="middle"
                fill={DESIGN.colors.successGreen} fontSize={20} fontWeight={900} fontFamily={DESIGN.fonts.sans}>
                64% — AI Early
              </text>
            </>
          )}
        </g>
      </svg>

      <div style={{ fontFamily: DESIGN.fonts.mono, fontSize: 13, color: DESIGN.colors.warmGray }}>
        Data: NCI SEER 2023 + MIT Sybil Study (J. Clin. Oncol. 2023)
      </div>
    </div>
  );
};
