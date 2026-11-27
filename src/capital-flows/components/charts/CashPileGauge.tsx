import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { COLORS } from '../../lib/constants';
import { formatUSD } from '../../lib/easing';

interface Props {
  cashBillions: number; // e.g. 277 for $277B
  yieldPct:     number; // T-Bill yield e.g. 5.27
  label?:       string;
  width:        number;
  height:       number;
}

function AnimatedCounter({ target, prefix = '', suffix = '' }: { target: number; prefix?: string; suffix?: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame, fps, config: { damping: 25, stiffness: 60 } });
  const current = interpolate(progress, [0, 1], [0, target]);
  return (
    <span>{prefix}{current.toFixed(target < 10 ? 2 : 0)}{suffix}</span>
  );
}

export const CashPileGauge: React.FC<Props> = ({ cashBillions, yieldPct, label = 'CASH + T-BILLS', width, height }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Arc gauge
  const radius    = Math.min(width, height) * 0.32;
  const cx        = width / 2;
  const cy        = height * 0.52;
  const startAngle = -220;
  const endAngle   = 40;
  const maxCash    = 300; // billions for 100%
  const fillPct    = Math.min(1, cashBillions / maxCash);

  const progress = spring({ frame, fps, config: { damping: 30, stiffness: 50 } });
  const sweepAngle = interpolate(progress, [0, 1], [0, (endAngle - startAngle) * fillPct]);

  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const arc   = (cx: number, cy: number, r: number, a1: number, a2: number) => {
    const x1 = cx + r * Math.cos(toRad(a1));
    const y1 = cy + r * Math.sin(toRad(a1));
    const x2 = cx + r * Math.cos(toRad(a2));
    const y2 = cy + r * Math.sin(toRad(a2));
    const large = a2 - a1 > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
  };

  const textOpacity = spring({ frame: frame - 15, fps, config: { damping: 20, stiffness: 80 } });

  return (
    <svg width={width} height={height} style={{ fontFamily: 'Space Grotesk, sans-serif', overflow: 'visible' }}>
      {/* Background arc */}
      <path d={arc(cx, cy, radius, startAngle, endAngle)} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={18} strokeLinecap="round" />

      {/* Glow effect */}
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={COLORS.gold} />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Fill arc */}
      {sweepAngle > 0 && (
        <path
          d={arc(cx, cy, radius, startAngle, startAngle + sweepAngle)}
          fill="none"
          stroke="url(#gaugeGrad)"
          strokeWidth={18}
          strokeLinecap="round"
          filter="url(#glow)"
        />
      )}

      {/* Tick marks */}
      {[0, 25, 50, 75, 100].map((pct) => {
        const angle = startAngle + (endAngle - startAngle) * pct / 100;
        const ir = radius - 14;
        const or = radius + 14;
        return (
          <line key={pct}
            x1={cx + ir * Math.cos(toRad(angle))} y1={cy + ir * Math.sin(toRad(angle))}
            x2={cx + or * Math.cos(toRad(angle))} y2={cy + or * Math.sin(toRad(angle))}
            stroke="rgba(255,255,255,0.3)" strokeWidth={1.5}
          />
        );
      })}

      {/* Center label */}
      <text x={cx} y={cy - 18} textAnchor="middle" fill={COLORS.textMuted} fontSize={11} fontWeight={600} letterSpacing="0.1em" opacity={textOpacity}>
        {label}
      </text>
      <text x={cx} y={cy + 28} textAnchor="middle" fill={COLORS.gold} fontSize={44} fontWeight={800} opacity={textOpacity}>
        $<AnimatedCounter target={cashBillions} /><tspan fontSize={22}>B</tspan>
      </text>

      {/* Yield badge */}
      <rect x={cx - 56} y={cy + 50} width={112} height={30} rx={6} fill="rgba(251,191,36,0.12)" stroke={COLORS.gold} strokeWidth={1} opacity={textOpacity} />
      <text x={cx} y={cy + 70} textAnchor="middle" fill={COLORS.gold} fontSize={13} fontWeight={700} opacity={textOpacity}>
        T-BILL YIELD: <AnimatedCounter target={yieldPct} suffix="%" />
      </text>

      {/* Min/Max labels */}
      <text x={cx + (radius + 20) * Math.cos(toRad(endAngle))} y={cy + (radius + 20) * Math.sin(toRad(endAngle)) + 4}
        fill={COLORS.textMuted} fontSize={9} textAnchor="middle">${maxCash}B</text>
      <text x={cx + (radius + 20) * Math.cos(toRad(startAngle))} y={cy + (radius + 20) * Math.sin(toRad(startAngle)) + 4}
        fill={COLORS.textMuted} fontSize={9} textAnchor="middle">$0</text>
    </svg>
  );
};
