import React from 'react';
import { 
  useCurrentFrame, 
  useVideoConfig, 
  spring, 
  interpolate, 
  AbsoluteFill 
} from 'remotion';

// --- Constants ---
const BG_COLOR = '#FFFFFF';
const TEXT_BLACK = '#000000';
const TEXT_DARK_GREY = '#333333';
const TEXT_MEDIUM_GREY = '#4A4A4A';
const CARD_GRADIENT_START = '#E2E8F0';
const CARD_GRADIENT_END = '#CBD5E1';
const PLAY_ICON_WHITE = '#FFFFFF';

// --- Helper Hook ---
const useAnimProgress = (startFrame: number, endFrame: number, config = { damping: 22, stiffness: 200, mass: 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // We constrain the frame so that the spring animation starts correctly
  return spring({ frame: Math.max(0, frame - startFrame), fps, config });
};

// --- Sub Components ---

const Headline: React.FC<{ progress: number }> = ({ progress }) => {
  const y = interpolate(progress, [0, 1], [60, 0]);
  const opacity = interpolate(progress, [0, 0.15, 1], [0, 0.5, 1]);

  return (
    <div style={{
      opacity,
      transform: `translateY(${y}px)`,
      willChange: 'transform, opacity',
      padding: '0 120px',
      maxWidth: 1100,
    }}>
      <h1 style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize: 64,
        fontWeight: 700,
        lineHeight: 1.1,
        letterSpacing: '-1px',
        color: TEXT_BLACK,
        margin: 0,
        textAlign: 'left',
      }}>
        Building products is hard.{' '}
        <br />
        Finding the right partner shouldn&apos;t be.
      </h1>
    </div>
  );
};

const ColumnText: React.FC<{ 
  progress: number; 
  children: React.ReactNode; 
  fontSize: number; 
  fontWeight: number; 
  lineHeight: number;
  color: string;
  maxWidth?: number;
}> = ({ progress, children, fontSize, fontWeight, lineHeight, color, maxWidth = 350 }) => {
  const y = interpolate(progress, [0, 1], [40, 0]);
  const opacity = interpolate(progress, [0, 0.2, 1], [0, 0.5, 1]);

  return (
    <div style={{
      opacity,
      transform: `translateY(${y}px)`,
      willChange: 'transform, opacity',
      maxWidth,
    }}>
      <p style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        fontSize,
        fontWeight,
        lineHeight,
        color,
        margin: 0,
        textAlign: 'left',
      }}>
        {children}
      </p>
    </div>
  );
};

const TalkingHeadMock: React.FC<{ progress: number }> = ({ progress }) => {
  // Bouncy scale: 0 -> 1.08 -> 1
  const scale = interpolate(progress, [0, 0.55, 1], [0, 1.08, 1]);
  const opacity = interpolate(progress, [0, 0.1, 1], [0, 1, 1]);
  const rotate = interpolate(progress, [0, 0.5, 1], [-4, 1.5, 0]);

  return (
    <div style={{
      opacity,
      transform: `scale(${scale}) rotate(${rotate}deg)`,
      transformOrigin: 'center center',
      willChange: 'transform, opacity',
      width: 320,
      height: 380,
      borderRadius: 20,
      background: `linear-gradient(135deg, ${CARD_GRADIENT_START} 0%, ${CARD_GRADIENT_END} 50%, ${CARD_GRADIENT_START} 100%)`,
      backgroundSize: '200% 200%',
      animation: 'gradientPulse 4s ease-in-out infinite',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 30px 80px -30px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)',
      flexShrink: 0,
    }}>
      <style>{`
        @keyframes gradientPulse {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      {/* Abstract "Person" Suggestion */}
      <div style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.1,
        background: 'radial-gradient(ellipse at 50% 25%, rgba(0,0,0,0.3) 0%, transparent 60%)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 80,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 100,
        height: 100,
        borderRadius: '50%',
        background: 'rgba(0,0,0,0.08)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: 140,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 160,
        height: 50,
        borderRadius: 25,
        background: 'rgba(0,0,0,0.06)',
      }} />

      {/* Play Button Overlay */}
      <div style={{
        position: 'absolute',
        bottom: 32,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 64,
        height: 64,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 8px 30px -10px rgba(0,0,0,0.15)',
        cursor: 'pointer',
        zIndex: 10,
      }}>
        <span style={{
          fontSize: 20,
          fontWeight: 700,
          color: TEXT_BLACK,
          lineHeight: 1,
          display: 'block',
          transform: 'translateX(2px)', // Optical centering for play triangle
        }}>▶</span>
      </div>
    </div>
  );
};

// --- Main Component ---

export const PromoBlock2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Animation Progresses
  // Headline: 0 - 30
  const headlineProgress = useAnimProgress(0, 30, { damping: 24, stiffness: 220, mass: 1 });
  
  // Left Column: 20 - 50
  const leftProgress = useAnimProgress(20, 50, { damping: 24, stiffness: 220, mass: 1 });
  
  // Middle Column: 25 - 55 (Staggered)
  const middleProgress = useAnimProgress(25, 55, { damping: 24, stiffness: 220, mass: 1 });
  
  // Talking Head: 40 - 75 (Bouncy)
  const headProgress = useAnimProgress(40, 75, { damping: 18, stiffness: 180, mass: 1.2 });

  return (
    <AbsoluteFill style={{ 
      backgroundColor: BG_COLOR, 
      overflow: 'hidden',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: TEXT_BLACK,
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Top Section - Headline */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'flex-end', // Anchor to bottom of top half
        justifyContent: 'flex-start',
        paddingBottom: 60,
        paddingLeft: 120,
        paddingRight: 120,
        boxSizing: 'border-box',
        width: '100%',
      }}>
        <Headline progress={headlineProgress} />
      </div>

      {/* Bottom Section - 3 Columns */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'flex-start', // Align tops
        justifyContent: 'space-between',
        padding: '0 120px 100px 120px',
        gap: 60,
        boxSizing: 'border-box',
        width: '100%',
        maxWidth: 1600,
        margin: '0 auto',
      }}>
        {/* Left Column */}
        <div style={{ flex: '0 0 380px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <ColumnText
            progress={leftProgress}
            fontSize={20}
            fontWeight={400}
            lineHeight={1.6}
            color={TEXT_DARK_GREY}
            maxWidth={380}
          >
            Need to meet tight deadlines but don&apos;t have enough hands on deck?
          </ColumnText>
        </div>

        {/* Middle Column */}
        <div style={{ flex: '1 1 500px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', maxWidth: 600 }}>
          <ColumnText
            progress={middleProgress}
            fontSize={24}
            fontWeight={500}
            lineHeight={1.5}
            color={TEXT_BLACK}
            maxWidth={580}
          >
            Hiring in-house takes months of job posts, resumes, and onboarding. We embed a dedicated senior designer or developer into your workflow without that wait, so your deadlines stop depending on recruiting.
          </ColumnText>
        </div>

        {/* Right Column - Talking Head */}
        <div style={{ flex: '0 0 320px', display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end' }}>
          <TalkingHeadMock progress={headProgress} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
