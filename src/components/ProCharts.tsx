import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';
import React from 'react';
import { PRO_STYLE } from '../utils/StyleMigrator';

// 1. ANIMATED STOCK/LINE CHART
export const StockChart: React.FC<{
  data: number[];
  label: string;
  change: number;
  color?: string;
}> = ({ data, label, change, color = PRO_STYLE.colors.growth }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [0, fps * 2], [0, 1], { extrapolateRight: 'clamp' });

  const width = 900;
  const height = 400;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((val, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - ((val - min) / range) * height,
  }));

  const visibleCount = Math.floor(points.length * progress);
  const visiblePoints = points.slice(0, visibleCount + 1);
  const pathD = visiblePoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  const isPositive = change >= 0;
  const accentColor = isPositive ? PRO_STYLE.colors.growth : PRO_STYLE.colors.loss;

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg, padding: 60 }}>
      {/* Header */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 32, color: PRO_STYLE.colors.muted, fontWeight: 600 }}>
          {label}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 12 }}>
          <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 100, color: PRO_STYLE.colors.text }}>
            {interpolate(frame, [0, fps * 1.5], [0, data[data.length - 1]], { extrapolateRight: 'clamp' }).toFixed(2)}
          </div>
          <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 50, color: accentColor }}>
            {isPositive ? '▲' : '▼'} {Math.abs(change).toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Chart */}
      <svg width={width} height={height} style={{ overflow: 'visible' }}>
        {/* Grid lines */}
        {[0.25, 0.5, 0.75].map((y) => (
          <line key={y} x1={0} y1={height * y} x2={width} y2={height * y}
            stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
        ))}
        {/* Area fill */}
        {visiblePoints.length > 0 && (
          <path
            d={`${pathD} L ${visiblePoints[visiblePoints.length - 1]?.x || 0} ${height} L 0 ${height} Z`}
            fill={`${accentColor}22`}
          />
        )}
        {/* Line */}
        <path d={pathD} stroke={accentColor} strokeWidth={4} fill="none"
          strokeLinecap="round" strokeLinejoin="round" />
        {/* End dot */}
        {visiblePoints.length > 0 && (
          <circle cx={visiblePoints[visiblePoints.length - 1].x} cy={visiblePoints[visiblePoints.length - 1].y}
            r={12} fill={accentColor} style={{ filter: `drop-shadow(0 0 12px ${accentColor})` }} />
        )}
      </svg>
    </AbsoluteFill>
  );
};

// 2. WORLD/COUNTRY MAP WITH HOTSPOTS
export const WorldMap: React.FC<{
  hotspots: Array<{ name: string; x: number; y: number; intensity?: number }>;
  title?: string;
  accent?: string;
}> = ({ hotspots, title, accent = PRO_STYLE.colors.tech }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg }}>
      {title && (
        <div style={{ position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)',
          fontFamily: PRO_STYLE.fonts.display, fontSize: 60, color: PRO_STYLE.colors.text,
          letterSpacing: PRO_STYLE.spacing.wide, textAlign: 'center' }}>
          {title}
        </div>
      )}

      <svg viewBox="0 0 1000 500" style={{ position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)', width: '90%', opacity: 0.3 }}>
        <rect x={0} y={0} width={1000} height={500} fill="none" stroke={PRO_STYLE.colors.muted} strokeWidth={0.5} />
      </svg>

      {hotspots.map((spot, i) => {
        const appear = spring({ frame: frame - i * 8, fps, config: { damping: 90, stiffness: 150 } });
        const pulse = 1 + Math.sin(frame / 15) * 0.15;
        return (
          <div key={i} style={{ position: 'absolute', left: `${spot.x}%`, top: `${spot.y}%`,
            transform: `translate(-50%, -50%) scale(${appear})` }}>
            <div style={{ width: 30 * pulse, height: 30 * pulse, borderRadius: '50%',
              background: accent, boxShadow: `0 0 40px ${accent}` }} />
            <div style={{ position: 'absolute', top: 40, left: '50%', transform: 'translateX(-50%)',
              fontFamily: PRO_STYLE.fonts.body, fontSize: 22, fontWeight: 700,
              color: PRO_STYLE.colors.text, whiteSpace: 'nowrap',
              background: 'rgba(13,14,18,0.85)', padding: '4px 12px', borderRadius: 4 }}>
              {spot.name}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 3. HORIZONTAL TIMELINE
export const Timeline: React.FC<{
  events: Array<{ year: string; title: string; description?: string }>;
  accent?: string;
}> = ({ events, accent = PRO_STYLE.colors.tech }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineProgress = interpolate(frame, [0, fps * 2], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg, padding: '60px 40px' }}>
      <div style={{ position: 'absolute', top: '50%', left: 60, right: 60, height: 4,
        background: 'rgba(255,255,255,0.1)', transform: 'translateY(-50%)' }}>
        <div style={{ width: `${lineProgress * 100}%`, height: '100%', background: accent,
          boxShadow: `0 0 20px ${accent}` }} />
      </div>

      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
        {events.map((event, i) => {
          const delay = (i / events.length) * fps * 2;
          const appear = spring({ frame: frame - delay, fps, config: { damping: 90, stiffness: 120 } });
          const isTop = i % 2 === 0;

          return (
            <div key={i} style={{ position: 'relative', transform: `scale(${appear})`, opacity: appear }}>
              {/* Dot */}
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: accent,
                boxShadow: `0 0 30px ${accent}`, margin: '0 auto' }} />
              {/* Card */}
              <div style={{ position: 'absolute', [isTop ? 'bottom' : 'top']: 50,
                left: '50%', transform: 'translateX(-50%)', minWidth: 200,
                background: 'rgba(13,14,18,0.95)', border: `1px solid ${accent}44`,
                padding: '16px 20px', borderRadius: 12, textAlign: 'center' }}>
                <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 32, color: accent }}>
                  {event.year}
                </div>
                <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 20,
                  color: PRO_STYLE.colors.text, fontWeight: 700, marginTop: 6 }}>
                  {event.title}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// 4. PULL QUOTE (Editorial Style)
export const PullQuote: React.FC<{
  quote: string;
  author: string;
  role?: string;
  accent?: string;
}> = ({ quote, author, role, accent = PRO_STYLE.colors.money }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, fps * 0.5], [0, 1], { extrapolateRight: 'clamp' });
  const slide = interpolate(frame, [0, fps * 0.6], [30, 0], { extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg, display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: 80 }}>
      <div style={{ maxWidth: 900, opacity, transform: `translateY(${slide}px)` }}>
        <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 180, color: accent,
          lineHeight: 0.5, marginBottom: 20 }}>"</div>
        <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 48, color: PRO_STYLE.colors.text,
          fontWeight: 500, lineHeight: 1.3, fontStyle: 'italic' }}>
          {quote}
        </div>
        <div style={{ marginTop: 32, borderLeft: `3px solid ${accent}`, paddingLeft: 20 }}>
          <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 26,
            color: PRO_STYLE.colors.text, fontWeight: 700 }}>{author}</div>
          {role && <div style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 20,
            color: PRO_STYLE.colors.muted, marginTop: 4 }}>{role}</div>}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 5. NEWSPAPER HEADLINE FLASH
export const HeadlineFlash: React.FC<{
  headline: string;
  publication: string;
  date: string;
}> = ({ headline, publication, date }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame, fps, config: { damping: 100, stiffness: 200 } });
  const rotate = interpolate(scale, [0, 1], [-3, -1]);

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg, display: 'flex',
      alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ background: '#F5F1E8', padding: 60, maxWidth: 900,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        boxShadow: '0 20px 60px rgba(0,0,0,0.8)', border: '1px solid #000' }}>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 22, color: '#666',
          textTransform: 'uppercase', letterSpacing: 3, borderBottom: '2px solid #000',
          paddingBottom: 12, marginBottom: 20 }}>
          {publication} • {date}
        </div>
        <div style={{ fontFamily: 'Georgia, serif', fontSize: 56, color: '#000',
          fontWeight: 900, lineHeight: 1.15 }}>
          {headline}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 6. COMPARISON BAR RACE
export const BarRace: React.FC<{
  items: Array<{ label: string; value: number; color?: string }>;
  title: string;
  unit?: string;
}> = ({ items, title, unit = '' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...items.map(i => i.value));
  const sorted = [...items].sort((a, b) => b.value - a.value);

  return (
    <AbsoluteFill style={{ background: PRO_STYLE.colors.bg, padding: 60 }}>
      <div style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 60,
        color: PRO_STYLE.colors.text, marginBottom: 40, letterSpacing: PRO_STYLE.spacing.wide }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {sorted.map((item, i) => {
          const barProgress = spring({ frame: frame - i * 6, fps,
            config: { damping: 90, stiffness: 120 } });
          const width = (item.value / max) * 100 * barProgress;
          const color = item.color || PRO_STYLE.colors.tech;

          return (
            <div key={i}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontFamily: PRO_STYLE.fonts.body, fontSize: 28,
                  color: PRO_STYLE.colors.text, fontWeight: 700 }}>{item.label}</span>
                <span style={{ fontFamily: PRO_STYLE.fonts.display, fontSize: 36, color }}>
                  {(item.value * barProgress).toFixed(0)}{unit}
                </span>
              </div>
              <div style={{ height: 20, background: 'rgba(255,255,255,0.05)', borderRadius: 4 }}>
                <div style={{ width: `${width}%`, height: '100%', background: color,
                  boxShadow: `0 0 20px ${color}66`, borderRadius: 4 }} />
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
