import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  AbsoluteFill,
} from 'remotion';

interface TheDepreciationClockProps {
  phase?: 'single' | 'fleet' | 'cliff';
  enterFrame?: number;
}

// Design tokens
const CORAL = '#FF6B4A';
const WHITE = '#FFFFFF';

// Common Liquid Glass card styling
const liquidGlassStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: 185,
  left: 80,
  right: 80,
  maxWidth: 1020,
  marginLeft: 'auto',
  marginRight: 'auto',
  backgroundColor: 'rgba(255, 255, 255, 0.22)',
  backdropFilter: 'blur(30px) saturate(190%)',
  WebkitBackdropFilter: 'blur(30px) saturate(190%)',
  border: '1.5px solid rgba(255, 255, 255, 0.55)',
  borderLeft: `6px solid ${CORAL}`,
  borderRadius: 20,
  boxShadow: 'none',
  padding: '26px 40px',
  fontFamily: 'system-ui, -apple-system, sans-serif',
};

// ── Phase 1: Single GPU Depreciation Clock ($40,000 -> $0) ──────────────────
export const SingleGpuDepreciation: React.FC<{ enterFrame?: number }> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = rawFrame - enterFrame;

  const rawValue = interpolate(frame, [15, 95], [40000, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const displayValue = Math.max(0, Math.round(rawValue));
  const formattedValue = '$' + displayValue.toLocaleString('en-US');

  const barProgress = interpolate(frame, [15, 95], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fullyDepreciatedScale = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const YEARS = ['2023 (Buy)', '2024 (Blackwell)', '2025 (Rubin)', '2026', '2027 (Zero)'];
  const activeYear = Math.min(4, Math.floor(interpolate(frame, [15, 95], [0, 4.99], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })));

  return (
    <div style={liquidGlassStyle}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        backgroundColor: CORAL, borderRadius: 6, padding: '4px 14px',
        fontSize: 13, fontWeight: 900, color: WHITE, letterSpacing: '0.10em',
        marginBottom: 12,
      }}>
        NVIDIA H100 · 3-YEAR HARDWARE OBSOLESCENCE
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <div style={{
            fontSize: 54,
            fontWeight: 900,
            color: displayValue < 5000 ? '#EF4444' : WHITE,
            textShadow: '0 2px 14px rgba(0,0,0,0.85)',
            letterSpacing: '-0.02em',
            fontFamily: '"Anton", Impact, sans-serif',
          }}>
            {formattedValue}
          </div>
          <div style={{ fontSize: 18, color: '#E2E8F0', fontWeight: 600, textShadow: '0 1px 6px rgba(0,0,0,0.8)' }}>
            Per-GPU Balance Sheet Value
          </div>
        </div>

        {frame >= 95 && (
          <div style={{
            transform: `scale(${fullyDepreciatedScale})`,
            color: '#EF4444',
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: '0.08em',
            textShadow: '0 2px 14px rgba(0,0,0,0.9)',
            fontFamily: '"Anton", Impact, sans-serif',
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid #EF4444',
            padding: '4px 14px',
            borderRadius: 8,
          }}>
            FULLY DEPRECIATED
          </div>
        )}
      </div>

      {/* Amortization timeline track */}
      <div style={{ width: '100%', height: 10, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 5, overflow: 'hidden', marginBottom: 10 }}>
        <div style={{ width: `${barProgress}%`, height: '100%', backgroundColor: CORAL, borderRadius: 5 }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 700 }}>
        {YEARS.map((yr, i) => (
          <span key={yr} style={{
            color: i === activeYear ? CORAL : 'rgba(255,255,255,0.85)',
            fontWeight: i === activeYear ? 900 : 700,
            textShadow: '0 1px 6px rgba(0,0,0,0.8)',
          }}>
            {yr}
          </span>
        ))}
      </div>
    </div>
  );
};

// ── Phase 2: Fleet Multiplier Card (3 Million GPUs = $120 Billion) ──────────
export const FleetMultiplierCard: React.FC<{ enterFrame?: number }> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = rawFrame - enterFrame;

  const punchScale = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <div style={liquidGlassStyle}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        backgroundColor: CORAL, borderRadius: 6, padding: '4px 14px',
        fontSize: 13, fontWeight: 900, color: WHITE, letterSpacing: '0.10em',
        marginBottom: 12,
      }}>
        FLEET CAPITAL MULTIPLIER · 2023–2025 PURCHASES
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 8, flexWrap: 'wrap' }}>
        <div style={{
          fontSize: 48,
          fontWeight: 900,
          color: WHITE,
          textShadow: '0 2px 14px rgba(0,0,0,0.85)',
          fontFamily: '"Anton", Impact, sans-serif',
          letterSpacing: '-0.02em',
        }}>
          3,000,000 GPUs
        </div>
        <div style={{ fontSize: 32, color: CORAL, fontWeight: 900, fontFamily: '"Anton", Impact, sans-serif' }}>
          &times;
        </div>
        <div style={{
          fontSize: 48,
          fontWeight: 900,
          color: WHITE,
          textShadow: '0 2px 14px rgba(0,0,0,0.85)',
          fontFamily: '"Anton", Impact, sans-serif',
          letterSpacing: '-0.02em',
        }}>
          $40,000
        </div>
        <div style={{ fontSize: 32, color: CORAL, fontWeight: 900, fontFamily: '"Anton", Impact, sans-serif' }}>
          =
        </div>
        <div style={{
          fontSize: 52,
          fontWeight: 900,
          color: '#FCD34D',
          textShadow: '0 2px 20px rgba(0,0,0,0.9)',
          fontFamily: '"Anton", Impact, sans-serif',
          transform: `scale(${punchScale})`,
          transformOrigin: 'left center',
        }}>
          $120,000,000,000
        </div>
      </div>

      <div style={{ color: WHITE, fontSize: 18, lineHeight: 1.5, textShadow: '0 1px 8px rgba(0,0,0,0.8)', fontWeight: 600 }}>
        Every dollar borrowed or spent is tied to silicon guaranteed to reach $0 commercial resale value.
      </div>
      <div style={{ marginTop: 10, fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>
        Source: SemiAnalysis &amp; Jon Peddie Research Enterprise Shipment Estimates (2024)
      </div>
    </div>
  );
};

// ── Phase 3: The 2027 Write-Down Cliff Card ($300B - $500B) ────────────────
export const WriteDownCliffCard: React.FC<{ enterFrame?: number }> = ({ enterFrame = 0 }) => {
  const rawFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = rawFrame - enterFrame;

  const cliffScale = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <div style={liquidGlassStyle}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        backgroundColor: CORAL, borderRadius: 6, padding: '4px 14px',
        fontSize: 13, fontWeight: 900, color: WHITE, letterSpacing: '0.10em',
        marginBottom: 12,
      }}>
        BALANCE SHEET AMORTIZATION CLIFF · 2027 DEADLINE
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 20, marginBottom: 8, flexWrap: 'wrap' }}>
        <div style={{
          fontSize: 56,
          fontWeight: 900,
          color: '#EF4444',
          textShadow: '0 4px 24px rgba(0,0,0,0.95)',
          fontFamily: '"Anton", Impact, sans-serif',
          transform: `scale(${cliffScale})`,
          transformOrigin: 'left center',
          lineHeight: 1,
        }}>
          $300B &ndash; $500B
        </div>
        <div style={{ fontSize: 22, color: WHITE, fontWeight: 800, textShadow: '0 2px 10px rgba(0,0,0,0.85)' }}>
          Projected Corporate Write-Downs by 2027
        </div>
      </div>

      <div style={{ color: WHITE, fontSize: 18, lineHeight: 1.5, textShadow: '0 1px 8px rgba(0,0,0,0.8)', fontWeight: 600 }}>
        When annual software revenue fails to offset hardware capex, asset write-downs hit earnings reports directly.
      </div>

      <div style={{ marginTop: 10, fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>
        Goldman Sachs Macro Research &middot; Amortization Cliff Schedule (2024)
      </div>
    </div>
  );
};

// ── Default Export: Master Router ──────────────────────────────────────────
export const TheDepreciationClock: React.FC<TheDepreciationClockProps> = ({
  phase = 'single',
  enterFrame = 0,
}) => {
  if (phase === 'fleet') {
    return <FleetMultiplierCard enterFrame={enterFrame} />;
  }
  if (phase === 'cliff') {
    return <WriteDownCliffCard enterFrame={enterFrame} />;
  }
  return <SingleGpuDepreciation enterFrame={enterFrame} />;
};

export default TheDepreciationClock;


