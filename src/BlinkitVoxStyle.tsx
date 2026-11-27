import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Video,
  Img,
  staticFile,
  Audio,
  Easing,
} from 'remotion';

// ═══════════════════════════════════════════════════
// VOX DESIGN SYSTEM
// ═══════════════════════════════════════════════════
const VOX = {
  colors: {
    cream: '#F5F1E8',
    paper: '#FAFAF7',
    charcoal: '#1A1A1A',
    softBlack: '#0D0D0D',
    warmGray: '#A0A0A0',
    editorialYellow: '#FFD814',
    docRed: '#E5091A',
    dataBlue: '#0074D9',
    growthGreen: '#2ECC40',
    warningOrange: '#FF851B',
    highlightYellow: '#FFF176',
    blinkitYellow: '#F4C430',
    zeptoPurple: '#522888',
    zomatoRed: '#CB202D',
  },
  fonts: {
    display: '"Barlow", "Arial Black", sans-serif',
    body: '"Inter", "Helvetica Neue", sans-serif',
    mono: '"IBM Plex Mono", "Courier New", monospace',
    handwritten: '"Caveat", "Kalam", cursive',
  },
  easing: {
    standard: [0.4, 0, 0.2, 1] as const,
    slowReveal: [0.16, 1, 0.3, 1] as const,
    quickExit: [0.4, 0, 1, 1] as const,
  },
};

// ═══════════════════════════════════════════════════
// BRAND LOGO BADGES (SCENE 1 STACKED LOGOS & BOTTOM BANNER)
// ═══════════════════════════════════════════════════

// Top Stacked Brand Rows for Scene 1 (Row 1: Blinkit & Zomato | Row 2: Zepto below)
const QuickCommerceHookLogosTop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale1 = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const scale2 = spring({ frame: Math.max(0, frame - fps * 0.15), fps, config: { damping: 12, stiffness: 180 } });
  const scale3 = spring({ frame: Math.max(0, frame - fps * 0.3), fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div
      style={{
        position: 'absolute',
        top: '4%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '92%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 12,
        zIndex: 20,
      }}
    >
      {/* Row 1: Blinkit & Zomato side by side */}
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', alignItems: 'center' }}>
        {/* Blinkit Logo Pill */}
        <div
          style={{
            background: VOX.colors.blinkitYellow,
            border: '5px solid #1A1A1A',
            borderRadius: 26,
            padding: '12px 28px',
            transform: `scale(${scale1})`,
            boxShadow: '0 12px 35px rgba(244, 196, 48, 0.9)',
          }}
        >
          <div style={{ fontFamily: VOX.fonts.display, fontSize: 72, fontWeight: 900, color: '#1A1A1A', lineHeight: 1 }}>
            blinkit
          </div>
        </div>

        {/* Zomato Logo Pill */}
        <div
          style={{
            background: VOX.colors.zomatoRed,
            border: '5px solid #FFFFFF',
            borderRadius: 26,
            padding: '12px 28px',
            transform: `scale(${scale2})`,
            boxShadow: '0 12px 35px rgba(203, 32, 45, 0.9)',
          }}
        >
          <div style={{ fontFamily: VOX.fonts.display, fontSize: 72, fontWeight: 900, color: '#FFFFFF', fontStyle: 'italic', lineHeight: 1 }}>
            zomato
          </div>
        </div>
      </div>

      {/* Row 2: Zepto Centered Below */}
      <div
        style={{
          background: VOX.colors.zeptoPurple,
          border: '5px solid #FFFFFF',
          borderRadius: 26,
          padding: '12px 36px',
          transform: `scale(${scale3})`,
          boxShadow: '0 12px 35px rgba(82, 40, 136, 0.9)',
        }}
      >
        <div style={{ fontFamily: VOX.fonts.display, fontSize: 72, fontWeight: 900, color: '#FF007A', lineHeight: 1 }}>
          zepto
        </div>
      </div>
    </div>
  );
};

// Bottom Big Eye-Catching Data Alert Pill for Scene 1
const QuickCommerceHookLogosBottom: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [fps * 0.8, fps * 1.3], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = spring({
    frame: Math.max(0, frame - fps * 0.8),
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '8%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '92%',
        opacity: progress,
        zIndex: 20,
      }}
    >
      <div
        style={{
          background: 'rgba(229, 9, 26, 0.95)',
          border: `5px solid ${VOX.colors.editorialYellow}`,
          borderRadius: 28,
          padding: '22px 36px',
          textAlign: 'center',
          boxShadow: '0 15px 60px rgba(229, 9, 26, 0.85)',
          transform: `scale(${scale})`,
          backdropFilter: 'blur(10px)',
        }}
      >
        <div style={{ fontFamily: VOX.fonts.display, fontSize: 44, fontWeight: 900, color: '#FFFFFF', letterSpacing: '0.04em', lineHeight: 1.2 }}>
          NOT FOR GROCERIES — THEY WANT YOUR DATA 🧠
        </div>
      </div>
    </div>
  );
};

const AmazonLogoBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(frame, [fps * 2.6, fps * 3.0], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = spring({
    frame: Math.max(0, frame - fps * 2.6),
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  if (progress <= 0) return null;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0D0D0D',
        border: '4px solid #FF9900',
        borderRadius: 20,
        padding: '14px 36px',
        boxShadow: '0 12px 40px rgba(255, 153, 0, 0.4)',
        transform: `scale(${scale})`,
        opacity: progress,
      }}
    >
      <svg width="210" height="58" viewBox="0 0 240 68" style={{ display: 'block' }}>
        <text x="5" y="44" fontFamily="Arial Black, sans-serif" fontSize="48" fontWeight="900" fill="#FFFFFF" letterSpacing="-2">amazon</text>
        <path d="M 30 52 Q 95 72 160 50" fill="none" stroke="#FF9900" strokeWidth="7" strokeLinecap="round" />
        <path d="M 148 44 L 165 50 L 156 60" fill="#FF9900" />
      </svg>
    </div>
  );
};

const ZomatoLogoBadge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 170 },
  });

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        background: '#CB202D',
        border: '4px solid #FFFFFF',
        borderRadius: 24,
        padding: '14px 36px',
        boxShadow: '0 15px 50px rgba(203, 32, 45, 0.7)',
        transform: `scale(${scale})`,
      }}
    >
      <div
        style={{
          fontFamily: VOX.fonts.display,
          fontSize: 48,
          fontWeight: 900,
          color: '#FFFFFF',
          letterSpacing: '-0.04em',
          fontStyle: 'italic',
        }}
      >
        zomato
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// SMOOTH TEXT REVEAL (VOX STYLE)
// ═══════════════════════════════════════════════════
const VoxText: React.FC<{
  children: string;
  size?: number;
  weight?: number;
  color?: string;
  delay?: number;
  align?: 'left' | 'center' | 'right';
  lineHeight?: number;
  letterSpacing?: string;
}> = ({
  children,
  size = 48,
  weight = 700,
  color = VOX.colors.paper,
  delay = 0,
  align = 'left',
  lineHeight = 1.3,
  letterSpacing = '0',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.6],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  const y = interpolate(progress, [0, 1], [30, 0]);

  return (
    <div
      style={{
        fontFamily: VOX.fonts.body,
        fontSize: size,
        fontWeight: weight,
        color,
        textAlign: align,
        lineHeight,
        letterSpacing,
        opacity: progress,
        transform: `translateY(${y}px)`,
        textShadow: '0 4px 16px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.8)',
      }}
    >
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════
// VOX HEADLINE (BOLD, EDITORIAL)
// ═══════════════════════════════════════════════════
const VoxHeadline: React.FC<{
  children: string;
  size?: number;
  color?: string;
  delay?: number;
  align?: 'left' | 'center' | 'right';
}> = ({
  children,
  size = 88,
  color = VOX.colors.charcoal,
  delay = 0,
  align = 'left',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.6],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  const y = interpolate(progress, [0, 1], [30, 0]);

  return (
    <div
      style={{
        fontFamily: VOX.fonts.display,
        fontSize: size,
        fontWeight: 900,
        color,
        textAlign: align,
        lineHeight: 1.1,
        letterSpacing: '-0.025em',
        opacity: progress,
        transform: `translateY(${y}px)`,
        textShadow: '0 4px 20px rgba(0,0,0,0.9), 0 0 12px rgba(0,0,0,0.8)',
      }}
    >
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════
// VOX LABEL (SMALL UPPERCASE)
// ═══════════════════════════════════════════════════
const VoxLabel: React.FC<{
  children: string;
  color?: string;
  delay?: number;
}> = ({ children, color = VOX.colors.docRed, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.4],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        fontFamily: VOX.fonts.body,
        fontSize: 28,
        fontWeight: 800,
        color,
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        opacity,
        textShadow: '0 2px 10px rgba(0,0,0,0.8)',
      }}
    >
      ━━ {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════
// VOX STAT CARD (EDITORIAL NUMBER DISPLAY)
// ═══════════════════════════════════════════════════
const VoxStatCard: React.FC<{
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  color: string;
  delay?: number;
}> = ({ value, prefix = '', suffix = '', label, color, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardProgress = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.5],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  const numberProgress = interpolate(
    frame,
    [delay * fps + fps * 0.1, delay * fps + fps * 1.2],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  const currentValue = Math.floor(value * numberProgress);
  const scale = interpolate(cardProgress, [0, 1], [0.95, 1]);

  return (
    <div
      style={{
        background: 'rgba(12, 12, 12, 0.88)',
        borderLeft: `8px solid ${color}`,
        borderRadius: 20,
        padding: '50px 60px',
        boxShadow: `0 25px 70px rgba(0,0,0,0.85), 0 0 80px ${color}40`,
        opacity: cardProgress,
        transform: `scale(${scale})`,
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Label */}
      <div
        style={{
          fontFamily: VOX.fonts.body,
          fontSize: 28,
          fontWeight: 800,
          color,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}
      >
        {label}
      </div>

      {/* Number */}
      <div
        style={{
          fontFamily: VOX.fonts.display,
          fontSize: 180,
          fontWeight: 900,
          color,
          lineHeight: 1,
          letterSpacing: '-0.03em',
          textShadow: `0 0 60px ${color}80`,
        }}
      >
        {prefix}
        {currentValue.toLocaleString('en-IN')}
        {suffix}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// HIGHLIGHT MARKER (YELLOW TEXT MARKER)
// ═══════════════════════════════════════════════════
const HighlightedText: React.FC<{
  children: string;
  size?: number;
  weight?: number;
  delay?: number;
}> = ({ children, size = 98, weight = 900, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const textProgress = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.5],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  const highlightProgress = interpolate(
    frame,
    [delay * fps + fps * 0.2, delay * fps + fps * 0.7],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(0.4, 0, 0.2, 1),
    }
  );

  const scale = interpolate(textProgress, [0, 1], [0.95, 1]);

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        opacity: textProgress,
        transform: `scale(${scale})`,
      }}
    >
      {/* Yellow marker highlight */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: '15%',
          width: `${highlightProgress * 100}%`,
          height: '30%',
          background: VOX.colors.highlightYellow,
          opacity: 0.8,
          transform: 'skewX(-2deg)',
          zIndex: 0,
        }}
      />

      {/* Text */}
      <span
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: VOX.fonts.display,
          fontSize: size,
          fontWeight: weight,
          color: VOX.colors.docRed,
          letterSpacing: '-0.02em',
          textShadow: `0 0 50px ${VOX.colors.docRed}60`,
        }}
      >
        {children}
      </span>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// SMOOTH UNDERLINE (ANIMATED)
// ═══════════════════════════════════════════════════
const AnimatedUnderline: React.FC<{
  width: number;
  color: string;
  delay: number;
}> = ({ width, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineWidth = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.5],
    [0, width],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  return (
    <div
      style={{
        width: lineWidth,
        height: 6,
        background: color,
      }}
    />
  );
};

// ═══════════════════════════════════════════════════
// CATEGORY TAG (PILL BUTTON)
// ═══════════════════════════════════════════════════
const CategoryTag: React.FC<{
  text: string;
  color: string;
  delay: number;
}> = ({ text, color, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = interpolate(
    frame,
    [delay * fps, delay * fps + fps * 0.4],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.bezier(...VOX.easing.slowReveal),
    }
  );

  const scale = interpolate(progress, [0, 1], [0.9, 1]);

  return (
    <div
      style={{
        background: 'rgba(10, 10, 10, 0.85)',
        border: `3px solid ${color}`,
        borderRadius: 50,
        padding: '14px 28px',
        opacity: progress,
        transform: `scale(${scale})`,
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        style={{
          fontFamily: VOX.fonts.display,
          fontSize: 38,
          fontWeight: 900,
          color,
          textShadow: '0 2px 8px rgba(0,0,0,0.8)',
        }}
      >
        {text}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// SOURCE ATTRIBUTION BAR
// ═══════════════════════════════════════════════════
const SourceBar: React.FC<{ source: string }> = ({ source }) => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 30,
        right: 30,
        background: 'rgba(0,0,0,0.8)',
        padding: '10px 18px',
        borderRadius: 8,
        backdropFilter: 'blur(5px)',
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontFamily: VOX.fonts.body,
          fontSize: 16,
          fontWeight: 400,
          color: 'rgba(255,255,255,0.9)',
        }}
      >
        📹 {source}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// INTERACTIVE DATA MAP OVERLAY (FOR SCENE 6: 22.2s - 39.2s)
// ═══════════════════════════════════════════════════
const InteractiveDataNodeMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const radarRotation = (frame * 3.5) % 360;

  const node1Progress = interpolate(frame, [fps * 4.1, fps * 4.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const node2Progress = interpolate(frame, [fps * 7.2, fps * 7.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const node3Progress = interpolate(frame, [fps * 10.5, fps * 11.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const node4Progress = interpolate(frame, [fps * 13.7, fps * 14.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* Centered Glowing Vector India Map */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '85%',
          height: '46%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Img
          src={staticFile('images/india_map_outline.png')}
          style={{
            maxHeight: '100%',
            maxWidth: '100%',
            objectFit: 'contain',
            mixBlendMode: 'screen',
            filter: 'brightness(1.8) contrast(1.3) drop-shadow(0 0 30px rgba(255, 216, 20, 0.8))',
          }}
        />
      </div>

      {/* Radar Scan Grid Circle */}
      <div
        style={{
          position: 'absolute',
          top: '24%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: 440,
          height: 440,
          borderRadius: '50%',
          border: '2px dashed rgba(255, 216, 20, 0.35)',
          boxShadow: '0 0 50px rgba(255, 216, 20, 0.15)',
        }}
      >
        {/* Sweeping Radar Beam */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '50%',
            height: 3,
            background: 'linear-gradient(90deg, #FFD814, transparent)',
            transformOrigin: '0% 50%',
            transform: `rotate(${radarRotation}deg)`,
            boxShadow: '0 0 20px #FFD814',
          }}
        />
      </div>

      {/* 📍 Node 1: Delhi NCR */}
      {node1Progress > 0 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '31%',
              left: '49%',
              transform: 'translate(-50%, -50%)',
              opacity: node1Progress,
              zIndex: 5,
            }}
          >
            <div style={{ position: 'relative', width: 24, height: 24 }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: VOX.colors.docRed, boxShadow: `0 0 30px ${VOX.colors.docRed}` }} />
              <div style={{ position: 'absolute', top: -13, left: -13, width: 50, height: 50, borderRadius: '50%', border: `3px solid ${VOX.colors.docRed}` }} />
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              top: '29%',
              left: '5%',
              opacity: node1Progress,
              background: 'rgba(10, 10, 10, 0.92)',
              border: `3px solid ${VOX.colors.docRed}`,
              borderRadius: 14,
              padding: '12px 20px',
              boxShadow: `0 10px 30px rgba(229, 9, 26, 0.4)`,
              backdropFilter: 'blur(8px)',
              zIndex: 6,
            }}
          >
            <div style={{ fontFamily: VOX.fonts.handwritten, fontSize: 34, fontWeight: 700, color: VOX.colors.paper }}>
              🍷 11 PM Alcohol Orders
            </div>
          </div>
        </>
      )}

      {/* 📍 Node 2: Mumbai */}
      {node2Progress > 0 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '46%',
              left: '38%',
              transform: 'translate(-50%, -50%)',
              opacity: node2Progress,
              zIndex: 5,
            }}
          >
            <div style={{ position: 'relative', width: 24, height: 24 }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: VOX.colors.dataBlue, boxShadow: `0 0 30px ${VOX.colors.dataBlue}` }} />
              <div style={{ position: 'absolute', top: -13, left: -13, width: 50, height: 50, borderRadius: '50%', border: `3px solid ${VOX.colors.dataBlue}` }} />
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              top: '44%',
              left: '4%',
              opacity: node2Progress,
              background: 'rgba(10, 10, 10, 0.92)',
              border: `3px solid ${VOX.colors.dataBlue}`,
              borderRadius: 14,
              padding: '12px 20px',
              boxShadow: `0 10px 30px rgba(0, 116, 217, 0.4)`,
              backdropFilter: 'blur(8px)',
              zIndex: 6,
            }}
          >
            <div style={{ fontFamily: VOX.fonts.handwritten, fontSize: 34, fontWeight: 700, color: VOX.colors.paper }}>
              🛒 Premium vs Budget
            </div>
          </div>
        </>
      )}

      {/* 📍 Node 3: Bengaluru */}
      {node3Progress > 0 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: '56%',
              left: '46%',
              transform: 'translate(-50%, -50%)',
              opacity: node3Progress,
              zIndex: 5,
            }}
          >
            <div style={{ position: 'relative', width: 24, height: 24 }}>
              <div style={{ width: 24, height: 24, borderRadius: '50%', background: VOX.colors.growthGreen, boxShadow: `0 0 30px ${VOX.colors.growthGreen}` }} />
              <div style={{ position: 'absolute', top: -13, left: -13, width: 50, height: 50, borderRadius: '50%', border: `3px solid ${VOX.colors.growthGreen}` }} />
            </div>
          </div>

          <div
            style={{
              position: 'absolute',
              top: '54%',
              right: '4%',
              opacity: node3Progress,
              background: 'rgba(10, 10, 10, 0.92)',
              border: `3px solid ${VOX.colors.growthGreen}`,
              borderRadius: 14,
              padding: '12px 20px',
              boxShadow: `0 10px 30px rgba(46, 204, 64, 0.4)`,
              backdropFilter: 'blur(8px)',
              zIndex: 6,
            }}
          >
            <div style={{ fontFamily: VOX.fonts.handwritten, fontSize: 34, fontWeight: 700, color: VOX.colors.paper }}>
              ⚡ Money Velocity
            </div>
          </div>
        </>
      )}

      {/* ⚡ Laser Network Lines */}
      {node4Progress > 0 && (
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: node4Progress, pointerEvents: 'none', zIndex: 4 }}>
          <line x1="49%" y1="31%" x2="38%" y2="46%" stroke={VOX.colors.editorialYellow} strokeWidth="4" strokeDasharray="8 6" />
          <line x1="38%" y1="46%" x2="46%" y2="56%" stroke={VOX.colors.editorialYellow} strokeWidth="4" strokeDasharray="8 6" />
          <line x1="46%" y1="56%" x2="49%" y2="31%" stroke={VOX.colors.editorialYellow} strokeWidth="4" strokeDasharray="8 6" />
        </svg>
      )}
    </div>
  );
};

const Scene5KenBurns: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = interpolate(frame, [0, fps * 6], [1, 1.05], {
    extrapolateRight: 'clamp',
  });
  return (
    <Img
      src={staticFile('images/india_map_outline.png')}
      style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: '45%',
        opacity: 0.4,
        mixBlendMode: 'screen',
        filter: 'hue-rotate(10deg) brightness(1.2)',
        transform: `scale(${scale})`,
      }}
    />
  );
};

const DataListItems: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const item1Opacity = interpolate(frame, [fps * 4.1, fps * 4.5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const item2Opacity = interpolate(frame, [fps * 7.2, fps * 7.6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const item3Opacity = interpolate(frame, [fps * 10.5, fps * 10.9], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const item4Opacity = interpolate(frame, [fps * 13.7, fps * 14.1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '7%',
        left: '6%',
        right: '6%',
        background: 'rgba(0, 0, 0, 0.88)',
        borderLeft: `6px solid ${VOX.colors.editorialYellow}`,
        borderRadius: 16,
        padding: '24px 28px',
        boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
        backdropFilter: 'blur(10px)',
        zIndex: 10,
      }}
    >
      <div
        style={{
          fontFamily: VOX.fonts.body,
          fontSize: 30,
          fontWeight: 600,
          color: VOX.colors.paper,
          lineHeight: 1.55,
        }}
      >
        <div style={{ opacity: item1Opacity }}>
          <span style={{ color: VOX.colors.editorialYellow }}>→</span> Which buildings order alcohol at 11 PM
        </div>
        <div style={{ opacity: item2Opacity }}>
          <span style={{ color: VOX.colors.editorialYellow }}>→</span> Premium vs budget brand neighborhoods
        </div>
        <div style={{ opacity: item3Opacity }}>
          <span style={{ color: VOX.colors.editorialYellow }}>→</span> Money flow through every pin code
        </div>
        <div style={{ opacity: item4Opacity }}>
          <span style={{ color: VOX.colors.editorialYellow }}>→</span> Exact layout of 50,000+ buildings
        </div>
      </div>
    </div>
  );
};

const CtaButton: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '15%',
        left: '50%',
        transform: 'translateX(-50%)',
      }}
    >
      <div
        style={{
          background: `linear-gradient(135deg, ${VOX.colors.editorialYellow}, ${VOX.colors.warningOrange})`,
          border: '6px solid #FFFFFF',
          borderRadius: 30,
          padding: '28px 60px',
          boxShadow: `0 0 80px ${VOX.colors.editorialYellow}60`,
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            fontFamily: VOX.fonts.display,
            fontSize: 40,
            fontWeight: 900,
            color: VOX.colors.softBlack,
            letterSpacing: '0.05em',
          }}
        >
          PART 2: WHAT THEY DO WITH YOUR DATA →
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════
// MAIN COMPOSITION — WITH PERFECT STACKED LOGOS
// Total duration: 2,244 frames (74.81s at 30fps)
// ═══════════════════════════════════════════════════
export const BlinkitVoxStyle: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: VOX.colors.softBlack }}>
      {/* AUDIO TRACKS */}
      <Audio src={staticFile('voiceover.mp3')} volume={1} />

      {/* ══════════════════════════════════════════════
          SCENE 1: THE HOOK (0.0s - 5.2s | 158 frames)
          MONEY BURNING VIDEO + STACKED 2-ROW TOP LOGOS & BOTTOM ALERT
      ══════════════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={158}>
        <AbsoluteFill>
          <Video
            src={staticFile('footage/delivery/money_burning.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.05)',
            }}
            muted
            loop
          />

          {/* TOP STACKED LOGOS ROWS (Row 1: Blinkit & Zomato | Row 2: Zepto) */}
          <QuickCommerceHookLogosTop />

          {/* CENTER HEADLINE CARD */}
          <div
            style={{
              position: 'absolute',
              top: '52%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              textAlign: 'center',
              background: 'rgba(0, 0, 0, 0.65)',
              padding: '36px 24px',
              borderRadius: 28,
              backdropFilter: 'blur(10px)',
              border: `2px solid ${VOX.colors.editorialYellow}40`,
            }}
          >
            <VoxText
              size={64}
              weight={700}
              color={VOX.colors.paper}
              delay={0}
              align="center"
              lineHeight={1.25}
            >
              Everyone thinks Blinkit is bleeding money.
            </VoxText>

            <div style={{ marginTop: 18 }}>
              <VoxHeadline
                size={92}
                color={VOX.colors.editorialYellow}
                delay={3.2}
                align="center"
              >
                They're wrong.
              </VoxHeadline>
            </div>
          </div>

          {/* BOTTOM DATA ALERT CARD */}
          <QuickCommerceHookLogosBottom />

          <SourceBar source="Business News" />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 2: STAT 1 - ₹47 LOSS (5.2s - 7.5s | 68 frames)
          DELIVERY RIDER VIDEO - FULL CLARITY
      ══════════════════════════════════════════════ */}
      <Sequence from={158} durationInFrames={68}>
        <AbsoluteFill>
          <Video
            src={staticFile('footage/delivery/rider_racing.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.0) contrast(1.05)',
            }}
            muted
            loop
          />

          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '85%',
            }}
          >
            <VoxStatCard
              value={47}
              prefix="₹"
              label="LOSS PER DELIVERY"
              color={VOX.colors.docRed}
              delay={0.1}
            />
          </div>

          <SourceBar source="Redseer Analysis" />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 3: STAT 2 - ₹2000 CR (7.5s - 10.5s | 90 frames)
          MONEY BURNING FAST VIDEO - BRIGHT & CRISP
      ══════════════════════════════════════════════ */}
      <Sequence from={226} durationInFrames={90}>
        <AbsoluteFill>
          <Video
            src={staticFile('footage/delivery/money_burning_fast.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.1)',
            }}
            muted
            playbackRate={1.2}
            loop
          />

          <div
            style={{
              position: 'absolute',
              top: '30%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '85%',
            }}
          >
            <VoxStatCard
              value={2000}
              prefix="₹"
              suffix=" CR"
              label="BURNED THIS YEAR"
              color={VOX.colors.warningOrange}
              delay={0.1}
            />
          </div>

          <SourceBar source="Company Filings" />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 4: THE TWIST (10.5s - 16.3s | 174 frames)
          CUSTOMER ORDERING VIDEO - FULL VISIBILITY
      ══════════════════════════════════════════════ */}
      <Sequence from={316} durationInFrames={174}>
        <AbsoluteFill>
          <Video
            src={staticFile('footage/delivery/customer_ordering.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.0) contrast(1.05)',
            }}
            muted
            loop
          />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '90%',
              textAlign: 'center',
              background: 'rgba(10, 10, 10, 0.65)',
              padding: '40px 20px',
              borderRadius: 24,
              backdropFilter: 'blur(8px)',
            }}
          >
            <VoxText
              size={58}
              weight={600}
              color={VOX.colors.paper}
              delay={0.1}
              align="center"
            >
              But that's not a bug.
            </VoxText>

            <div style={{ marginTop: 25 }}>
              <VoxHeadline
                size={92}
                color={VOX.colors.editorialYellow}
                delay={1.6}
                align="center"
              >
                It's the plan.
              </VoxHeadline>

              <div style={{ marginTop: 20, display: 'flex', justifyContent: 'center' }}>
                <AnimatedUnderline
                  width={280}
                  color={VOX.colors.editorialYellow}
                  delay={2.0}
                />
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 5: THE REVEAL (16.3s - 22.2s | 175 frames)
          NEIGHBORHOOD AERIAL VIDEO - VIBRANT & CLEAR
      ══════════════════════════════════════════════ */}
      <Sequence from={490} durationInFrames={175}>
        <AbsoluteFill>
          <Video
            src={staticFile('broll/broll_neighborhood.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.05)',
            }}
            muted
            loop
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(245, 241, 232, 0.25)',
            }}
          />

          <Scene5KenBurns />

          <div
            style={{
              position: 'absolute',
              top: '22%',
              left: '8%',
              right: '8%',
              background: 'rgba(245, 241, 232, 0.82)',
              padding: '40px 35px',
              borderRadius: 24,
              backdropFilter: 'blur(8px)',
              boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
            }}
          >
            <VoxLabel color={VOX.colors.docRed} delay={0}>
              THE REAL BUSINESS
            </VoxLabel>

            <div style={{ marginTop: 20 }}>
              <VoxHeadline
                size={96}
                color={VOX.colors.charcoal}
                delay={0.1}
                align="left"
              >
                Blinkit isn't a grocery company.
              </VoxHeadline>
            </div>

            <div style={{ marginTop: 35, width: '90%' }}>
              <VoxText
                size={48}
                weight={600}
                color={VOX.colors.charcoal}
                delay={1.3}
                align="left"
                lineHeight={1.35}
              >
                They're building the most detailed map of Indian consumers ever created.
              </VoxText>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 6: THE EVIDENCE (22.2s - 39.2s | 510 frames)
          DARK STORE VIDEO + BRIGHT SEAMLESS MAP & ALIGNED CITY NODES
      ══════════════════════════════════════════════ */}
      <Sequence from={665} durationInFrames={510}>
        <AbsoluteFill>
          <Video
            src={staticFile('footage/delivery/dark_store_inside.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.0) contrast(1.05)',
            }}
            muted
            playbackRate={0.9}
            loop
          />

          {/* Interactive Bright Map Overlay & Aligned Nodes */}
          <InteractiveDataNodeMap />

          <div
            style={{
              position: 'absolute',
              top: '10%',
              left: 0,
              right: 0,
              background: 'rgba(0, 0, 0, 0.88)',
              padding: '24px 8%',
              borderBottom: `4px solid ${VOX.colors.editorialYellow}`,
              backdropFilter: 'blur(8px)',
              zIndex: 10,
            }}
          >
            <VoxHeadline
              size={56}
              color={VOX.colors.editorialYellow}
              delay={0}
              align="center"
            >
              EVERY DARK STORE IS A DATA NODE
            </VoxHeadline>
          </div>

          <DataListItems />

          <SourceBar source="Field Research" />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 7: BIG PICTURE (39.2s - 49.3s | 303 frames)
          SERVERS DATA CENTER VIDEO + CLEAN NON-OVERLAPPING AMAZON BADGE
      ══════════════════════════════════════════════ */}
      <Sequence from={1175} durationInFrames={303}>
        <AbsoluteFill>
          <Video
            src={staticFile('broll/broll_servers.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.1)',
            }}
            muted
            loop
          />

          <div
            style={{
              position: 'absolute',
              top: '20%',
              left: '8%',
              right: '8%',
              background: 'rgba(250, 250, 247, 0.92)',
              padding: '40px 35px',
              borderRadius: 24,
              backdropFilter: 'blur(10px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          >
            <VoxLabel color={VOX.colors.docRed} delay={0}>
              THE STRATEGY
            </VoxLabel>

            <div style={{ marginTop: 15, width: '100%' }}>
              <VoxHeadline
                size={80}
                color={VOX.colors.charcoal}
                delay={0.1}
                align="left"
              >
                This isn't about selling you chips.
              </VoxHeadline>
            </div>

            <div style={{ marginTop: 25, width: '100%' }}>
              <VoxText
                size={64}
                weight={800}
                color={VOX.colors.charcoal}
                delay={2.5}
                align="left"
                lineHeight={1.2}
              >
                It's about owning last-mile infrastructure
              </VoxText>
              
              <VoxText
                size={64}
                weight={800}
                color={VOX.colors.docRed}
                delay={4.0}
                align="left"
                lineHeight={1.2}
              >
                before Amazon does.
              </VoxText>
            </div>

            {/* Amazon Logo Badge centered neatly below text */}
            <div style={{ marginTop: 25, display: 'flex', justifyContent: 'center' }}>
              <AmazonLogoBadge />
            </div>

            <div style={{ marginTop: 25, width: '100%' }}>
              <VoxText
                size={38}
                weight={600}
                color={VOX.colors.warmGray}
                delay={7.2}
                align="left"
                lineHeight={1.4}
              >
                <em>The groceries are just bait to map the territory.</em>
              </VoxText>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 8: ZOMATO DEAL (49.3s - 59.0s | 291 frames)
          CITY NIGHT TRAFFIC VIDEO + ZOMATO BRAND LOGO BADGE
      ══════════════════════════════════════════════ */}
      <Sequence from={1478} durationInFrames={291}>
        <AbsoluteFill>
          <Video
            src={staticFile('broll/broll_city_night.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.05)',
            }}
            muted
            playbackRate={0.8}
            loop
          />

          {/* Top Brand Anchor: Zomato Logo Badge */}
          <div style={{ position: 'absolute', top: '15%', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
            <ZomatoLogoBadge />
          </div>

          <div
            style={{
              position: 'absolute',
              top: '28%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '88%',
            }}
          >
            <VoxStatCard
              value={4400}
              prefix="₹"
              suffix=" CR"
              label="ZOMATO ACQUISITION"
              color={VOX.colors.editorialYellow}
              delay={0.1}
            />
          </div>

          <Sequence from={fps * 3.8} durationInFrames={fps * 5.9}>
            <div
              style={{
                position: 'absolute',
                top: '56%',
                left: '8%',
                right: '8%',
                background: 'rgba(0, 0, 0, 0.88)',
                border: `3px solid ${VOX.colors.editorialYellow}30`,
                borderRadius: 18,
                padding: '32px 38px',
                backdropFilter: 'blur(8px)',
              }}
            >
              <VoxText
                size={56}
                weight={700}
                color={VOX.colors.paper}
                delay={0}
                align="center"
              >
                Not to deliver Maggi.
              </VoxText>

              <div style={{ marginTop: 18 }}>
                <VoxHeadline
                  size={62}
                  color={VOX.colors.editorialYellow}
                  delay={0.8}
                  align="center"
                >
                  They bought the logistics layer for the next decade.
                </VoxHeadline>
              </div>
            </div>
          </Sequence>

          <Sequence from={fps * 6.6} durationInFrames={fps * 3.1}>
            <div
              style={{
                position: 'absolute',
                top: '76%',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: 20,
                justifyContent: 'center',
                flexWrap: 'wrap',
                width: '90%',
              }}
            >
              <CategoryTag text="MEDICINE" color={VOX.colors.growthGreen} delay={0} />
              <CategoryTag text="ELECTRONICS" color={VOX.colors.dataBlue} delay={1.2} />
              <CategoryTag text="EVERYTHING" color={VOX.colors.warningOrange} delay={1.8} />
            </div>
          </Sequence>

          <SourceBar source="Financial Statements" />
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 9: THE IMPLICATION (59.0s - 71.2s | 368 frames)
          APP SHOPPING VIDEO - 100% BRIGHT & CLEAR
      ══════════════════════════════════════════════ */}
      <Sequence from={1769} durationInFrames={368}>
        <AbsoluteFill>
          <Video
            src={staticFile('footage/delivery/app_shopping.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.05)',
            }}
            muted
            loop
          />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '88%',
              background: 'rgba(245, 241, 232, 0.88)',
              padding: '45px 35px',
              borderRadius: 24,
              backdropFilter: 'blur(10px)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
            }}
          >
            <VoxText
              size={52}
              weight={600}
              color={VOX.colors.charcoal}
              delay={0.1}
              align="center"
              lineHeight={1.3}
            >
              So when you order a ₹50 Coke in 10 minutes?
            </VoxText>

            <div style={{ marginTop: 40 }}>
              <VoxHeadline
                size={72}
                color={VOX.colors.charcoal}
                delay={2.5}
                align="center"
              >
                You're not the customer.
              </VoxHeadline>
            </div>

            <div style={{ marginTop: 25, display: 'flex', justifyContent: 'center' }}>
              <HighlightedText size={98} weight={900} delay={5.9}>
                You're the product.
              </HighlightedText>
            </div>

            <div style={{ marginTop: 50 }}>
              <VoxText
                size={40}
                weight={600}
                color={VOX.colors.warmGray}
                delay={7.2}
                align="center"
              >
                Your building. Your habits. Your neighborhood.
              </VoxText>
            </div>

            <div style={{ marginTop: 15 }}>
              <VoxHeadline
                size={52}
                color={VOX.colors.charcoal}
                delay={10.3}
                align="center"
              >
                That's what they're really buying.
              </VoxHeadline>
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* ══════════════════════════════════════════════
          SCENE 10: THE LOOP (71.2s - 74.81s | 107 frames)
          DATA SERVERS VIDEO - BRIGHT & VIBRANT
      ══════════════════════════════════════════════ */}
      <Sequence from={2137} durationInFrames={107}>
        <AbsoluteFill>
          <Video
            src={staticFile('broll/broll_servers.mp4')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(1.05) contrast(1.05)',
            }}
            muted
            loop
          />

          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '88%',
              textAlign: 'center',
              background: 'rgba(10, 10, 10, 0.65)',
              padding: '40px 20px',
              borderRadius: 24,
              backdropFilter: 'blur(8px)',
            }}
          >
            <VoxText
              size={62}
              weight={700}
              color={VOX.colors.paper}
              delay={0.1}
              align="center"
            >
              And that data?
            </VoxText>

            <div style={{ marginTop: 25 }}>
              <VoxHeadline
                size={88}
                color={VOX.colors.editorialYellow}
                delay={1.4}
                align="center"
              >
                It's worth billions more than the losses.
              </VoxHeadline>
            </div>
          </div>

          <Sequence from={fps * 2.2} durationInFrames={fps * 1.3}>
            <CtaButton />
          </Sequence>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

export default BlinkitVoxStyle;
