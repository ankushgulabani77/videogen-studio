import React, { useMemo } from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { useAudioReactive } from '../../lib/audio/useAudioReactive';

const FONT = '"Inter","Helvetica Neue","Segoe UI",Arial,sans-serif';

// ── Letter Stagger — each char drops in with a staggered delay ──────────────
export const LetterStaggerLine: React.FC<{
  text: string;
  color?: string;
  fontSize?: number;
  weight?: number;
  letterSpacing?: number;
  align?: 'left' | 'center' | 'right';
  staggerSeconds?: number;
  fromY?: number;
  toY?: number;
  shadow?: boolean;
  uppercase?: boolean;
}> = ({
  text,
  color = '#f0f4f8',
  fontSize = 60,
  weight = 800,
  letterSpacing = 2,
  align = 'center',
  staggerSeconds = 0.05,
  fromY = 16,
  toY = 0,
  shadow = true,
  uppercase = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = useMemo(() => Array.from(uppercase ? text.toUpperCase() : text), [text, uppercase]);

  return (
    <div
      style={{
        display: 'inline-block',
        whiteSpace: 'pre-wrap',
        textAlign: align,
        fontFamily: FONT,
        fontWeight: weight,
        fontSize,
        lineHeight: 1.2,
        color,
        letterSpacing,
        textShadow: shadow ? '0 4px 40px rgba(0,0,0,0.95)' : 'none',
      }}
    >
      {chars.map((ch, i) => {
        const delayF = Math.round(staggerSeconds * fps) * i;
        const t      = Math.max(0, frame - delayF);
        const prog   = Math.min(1, t / Math.max(1, Math.round(0.25 * fps)));
        const y      = fromY + (toY - fromY) * prog;
        const op     = Math.min(1, Math.max(0, prog));
        return (
          <span key={i} style={{ display: 'inline-block', transform: `translateY(${y}px)`, opacity: op }}>
            {ch}
          </span>
        );
      })}
    </div>
  );
};

// ── Typewriter — reveals text character by character with blinking caret ────
export const TypewriterLine: React.FC<{
  text: string;
  cps?: number;
  color?: string;
  fontSize?: number;
  weight?: number;
  caret?: boolean;
  caretColor?: string;
  letterSpacing?: number;
  italic?: boolean;
}> = ({
  text,
  cps = 22,
  color = '#f0f4f8',
  fontSize = 44,
  weight = 700,
  caret = true,
  caretColor = '#38d9c0',
  letterSpacing = 1,
  italic = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n       = Math.min(text.length, Math.floor((frame / fps) * cps));
  const visible = text.slice(0, n);
  const blink   = Math.floor((frame / fps) * 2) % 2 === 0;

  return (
    <div
      style={{
        fontFamily: FONT,
        fontSize,
        fontWeight: weight,
        color,
        letterSpacing,
        fontStyle: italic ? 'italic' : 'normal',
        textShadow: '0 3px 28px rgba(0,0,0,0.9)',
        whiteSpace: 'pre-wrap',
      }}
    >
      {visible}
      {caret && (
        <span
          style={{
            display: 'inline-block',
            width: 14,
            height: Math.round(fontSize * 0.9),
            background: caretColor,
            marginLeft: 6,
            transform: 'translateY(3px)',
            opacity: blink ? 1 : 0,
          }}
        />
      )}
    </div>
  );
};

// ── Audio Waveform Ribbon — SVG path driven by live frequency bins ───────────
export const AudioWaveformRibbon: React.FC<{
  audioSrc: string;
  width?: number;
  height?: number;
  color?: string;
  opacity?: number;
  amp?: number;
}> = ({ audioSrc, width = 1200, height = 160, color = '#38d9c0', opacity = 0.85, amp = 56 }) => {
  const { bins, ready } = useAudioReactive(audioSrc, 128);
  const h = height, w = width, cy = h / 2;

  const path = useMemo(() => {
    if (!ready) return '';
    const N   = bins.length;
    const pts: string[] = [];
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1)) * w;
      const y = cy - bins[i] * amp;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    for (let i = N - 1; i >= 0; i--) {
      const x = (i / (N - 1)) * w;
      const y = cy + bins[i] * amp * 0.85;
      pts.push(`L ${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    pts.push('Z');
    return pts.join(' ');
  }, [bins, ready, amp, w, cy]);

  const bgAlpha = Math.max(0.12, (opacity ?? 0.85) * 0.2);

  return (
    <div style={{ width, height, position: 'relative', filter: 'drop-shadow(0 4px 24px rgba(0,0,0,0.6))' }}>
      <svg width={w} height={h} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="wave-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor={color} stopOpacity={0.8} />
            <stop offset="100%" stopColor={color} stopOpacity={1}   />
          </linearGradient>
        </defs>
        <rect x={0} y={cy - 1} width={w} height={2} fill={`rgba(56,217,192,${bgAlpha})`} />
        <path d={path} fill="url(#wave-grad)" opacity={opacity} />
      </svg>
    </div>
  );
};

// ── Audio Reactive Glow — wraps any child and adds glow tied to loudness ────
export const AudioReactiveGlow: React.FC<{
  audioSrc: string;
  glowColor?: string;
  maxGlow?: number;
  children: React.ReactNode;
}> = ({ audioSrc, glowColor = '#38d9c0', maxGlow = 26, children }) => {
  const { level } = useAudioReactive(audioSrc, 128);
  const glow = Math.round(level * maxGlow);
  return <div style={{ filter: `drop-shadow(0 0 ${glow}px ${glowColor})` }}>{children}</div>;
};

// ── Kinetic Staggered Title — letters stagger in with optional audio glow ───
export const KineticStaggeredTitle: React.FC<{
  text: string;
  audioSrc?: string;
  color?: string;
  fontSize?: number;
  letterSpacing?: number;
  staggerSeconds?: number;
  showRibbon?: boolean;
}> = ({
  text,
  audioSrc,
  color = '#f0f4f8',
  fontSize = 56,
  letterSpacing = 2,
  staggerSeconds = 0.05,
  showRibbon = false,
}) => {
  return (
    <div style={{ position: 'relative', textAlign: 'center' }}>
      {audioSrc ? (
        <AudioReactiveGlow audioSrc={audioSrc}>
          <LetterStaggerLine
            text={text}
            color={color}
            fontSize={fontSize}
            letterSpacing={letterSpacing}
            staggerSeconds={staggerSeconds}
          />
        </AudioReactiveGlow>
      ) : (
        <LetterStaggerLine
          text={text}
          color={color}
          fontSize={fontSize}
          letterSpacing={letterSpacing}
          staggerSeconds={staggerSeconds}
        />
      )}
      {showRibbon && audioSrc && (
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: -120 }}>
          <AudioWaveformRibbon audioSrc={audioSrc} width={1000} height={140} opacity={0.45} />
        </div>
      )}
    </div>
  );
};
