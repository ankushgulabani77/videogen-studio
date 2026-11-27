import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { COLORS } from '../../lib/constants';
import { formatUSD, formatPct } from '../../lib/easing';
import type { Holding } from '../../lib/schema';

interface Props {
  holdings: Holding[];
  width:    number;
  height:   number;
  maxRows?: number;
}

const ACTION_COLOR: Record<string, string> = {
  new:  COLORS.buy,
  buy:  COLORS.buy,
  sell: COLORS.sell,
  exit: COLORS.sell,
  hold: COLORS.hold,
};

const ACTION_LABEL: Record<string, string> = {
  new: 'NEW',
  buy: 'ADDED',
  sell: 'REDUCED',
  exit: 'EXITED',
  hold: 'HELD',
};

export const DataTable: React.FC<Props> = ({ holdings, width, height, maxRows = 8 }) => {
  const frame   = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows    = holdings.slice(0, maxRows);
  const colW    = { rank: 30, name: 180, sector: 100, value: 90, chg: 90, action: 70 };
  const rowH    = Math.min(44, (height - 60) / rows.length);

  return (
    <div style={{
      width, height, fontFamily: 'JetBrains Mono, monospace',
      background: COLORS.bgCard, borderRadius: 12,
      border: `1px solid ${COLORS.border}`, overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', height: 40,
        background: 'rgba(0,0,0,0.3)', borderBottom: `1px solid ${COLORS.border}`,
        padding: '0 12px', gap: 4,
      }}>
        {['#','POSITION','SECTOR','VALUE','Δ SHARES','ACTION'].map((h, i) => (
          <div key={i} style={{
            flex: i === 1 ? '1 1 0' : '0 0 auto',
            width: i === 1 ? undefined : Object.values(colW)[i],
            fontSize: 9, fontWeight: 700, color: COLORS.textMuted,
            textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>{h}</div>
        ))}
      </div>

      {/* Rows */}
      {rows.map((h, i) => {
        const p     = spring({ frame: frame - i * 4, fps, config: { damping: 22, stiffness: 90 } });
        const slide = interpolate(p, [0, 1], [-20, 0]);
        const color = ACTION_COLOR[h.action] ?? COLORS.hold;
        const isAlt = i % 2 === 0;

        return (
          <div key={h.cusip || i} style={{
            display: 'flex', alignItems: 'center', height: rowH,
            padding: '0 12px', gap: 4,
            background: isAlt ? 'rgba(255,255,255,0.02)' : 'transparent',
            borderBottom: `1px solid rgba(26,51,88,0.5)`,
            opacity: p, transform: `translateX(${slide}px)`,
          }}>
            <div style={{ width: colW.rank, fontSize: 10, color: COLORS.textMuted }}>{i + 1}</div>

            <div style={{ flex: '1 1 0', display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: COLORS.text }}>{h.ticker || h.name.split(' ')[0]}</span>
              <span style={{ fontSize: 9, color: COLORS.textMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 170 }}>{h.name}</span>
            </div>

            <div style={{ width: colW.sector, fontSize: 9, color: COLORS.textMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {h.sector || '—'}
            </div>

            <div style={{ width: colW.value, fontSize: 11, fontWeight: 700, color: COLORS.text, textAlign: 'right' }}>
              {formatUSD(h.value_usd * 1000)}
            </div>

            <div style={{ width: colW.chg, fontSize: 10, fontWeight: 700, color: h.shares_chg_pct >= 0 ? COLORS.buy : COLORS.sell, textAlign: 'right' }}>
              {h.shares_chg_pct === 0 ? '—' : formatPct(h.shares_chg_pct)}
            </div>

            <div style={{ width: colW.action, display: 'flex', justifyContent: 'flex-end' }}>
              <span style={{
                fontSize: 8, fontWeight: 800, color, border: `1px solid ${color}`,
                borderRadius: 3, padding: '2px 5px', letterSpacing: '0.06em',
              }}>
                {ACTION_LABEL[h.action] ?? h.action.toUpperCase()}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
