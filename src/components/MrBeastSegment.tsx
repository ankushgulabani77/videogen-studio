// MrBeastSegment.tsx
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Sequence, spring } from 'remotion';
import React from 'react';

// Subtitle Component with Ken Burns effect
const AnimatedSubtitle: React.FC<{
  text: string;
  startFrame: number;
  durationInFrames: number;
  position?: 'bottom' | 'top' | 'middle';
}> = ({ text, startFrame, durationInFrames, position = 'bottom' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15, startFrame + durationInFrames - 15, startFrame + durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const scale = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
  });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: position === 'bottom' ? '10%' : 'auto',
        top: position === 'top' ? '10%' : position === 'middle' ? '50%' : 'auto',
        left: '50%',
        transform: `translate(-50%, ${position === 'middle' ? '-50%' : '0'}) scale(${scale})`,
        opacity,
        width: '85%',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(10px)',
          padding: '20px 40px',
          borderRadius: '12px',
          border: '2px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: '32px',
            fontWeight: '600',
            color: '#ffffff',
            margin: 0,
            lineHeight: 1.4,
            textShadow: '2px 2px 8px rgba(0, 0, 0, 0.8)',
          }}
        >
          {text}
        </p>
      </div>
    </div>
  );
};

// Highlighted Number Component
const HighlightedNumber: React.FC<{
  number: string;
  label: string;
  startFrame: number;
  durationInFrames: number;
}> = ({ number, label, startFrame, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 10, startFrame + durationInFrames - 10, startFrame + durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const scale = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 80,
      stiffness: 150,
    },
  });

  const rotation = interpolate(
    frame - startFrame,
    [0, 20],
    [-5, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`,
        opacity,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
          padding: '40px 60px',
          borderRadius: '20px',
          border: '4px solid #ffffff',
          boxShadow: '0 20px 60px rgba(255, 215, 0, 0.4), 0 0 0 8px rgba(255, 215, 0, 0.2)',
        }}
      >
        <h1
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: '96px',
            fontWeight: '900',
            color: '#000000',
            margin: 0,
            textShadow: '4px 4px 0px rgba(255, 255, 255, 0.3)',
            letterSpacing: '-2px',
          }}
        >
          {number}
        </h1>
        <p
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: '28px',
            fontWeight: '700',
            color: '#000000',
            margin: '10px 0 0 0',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          {label}
        </p>
      </div>
    </div>
  );
};

// Section Title Component
const SectionTitle: React.FC<{
  title: string;
  subtitle: string;
  startFrame: number;
  durationInFrames: number;
}> = ({ title, subtitle, startFrame, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 20, startFrame + durationInFrames - 20, startFrame + durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const slideIn = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
    },
  });

  const translateY = interpolate(slideIn, [0, 1], [100, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: `translate(-50%, -50%) translateY(${translateY}px)`,
        opacity,
        textAlign: 'center',
        width: '90%',
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 68, 68, 0.95) 0%, rgba(255, 100, 100, 0.95) 100%)',
          padding: '50px 60px',
          borderRadius: '24px',
          border: '3px solid #ffffff',
          boxShadow: '0 25px 80px rgba(255, 68, 68, 0.5)',
        }}
      >
        <h1
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: '72px',
            fontWeight: '900',
            color: '#ffffff',
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '4px',
            textShadow: '4px 4px 12px rgba(0, 0, 0, 0.5)',
          }}
        >
          {title}
        </h1>
        <div
          style={{
            width: '120px',
            height: '6px',
            background: '#ffffff',
            margin: '20px auto',
            borderRadius: '3px',
          }}
        />
        <p
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: '32px',
            fontWeight: '600',
            color: '#ffffff',
            margin: 0,
            opacity: 0.95,
          }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
};

// Key Point Callout
const KeyPoint: React.FC<{
  text: string;
  startFrame: number;
  durationInFrames: number;
  icon?: string;
}> = ({ text, startFrame, durationInFrames, icon = '💡' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 12, startFrame + durationInFrames - 12, startFrame + durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const slideIn = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 90,
      stiffness: 180,
    },
  });

  const translateX = interpolate(slideIn, [0, 1], [-200, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        left: '5%',
        top: '20%',
        transform: `translateX(${translateX}px)`,
        opacity,
        maxWidth: '600px',
      }}
    >
      <div
        style={{
          background: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(12px)',
          padding: '30px 40px',
          borderRadius: '16px',
          border: '3px solid #FFD700',
          boxShadow: '0 12px 48px rgba(255, 215, 0, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ fontSize: '48px' }}>{icon}</span>
          <p
            style={{
              fontFamily: 'Inter, Arial, sans-serif',
              fontSize: '26px',
              fontWeight: '700',
              color: '#ffffff',
              margin: 0,
              lineHeight: 1.4,
            }}
          >
            {text}
          </p>
        </div>
      </div>
    </div>
  );
};

// Brand Logo Showcase
const BrandShowcase: React.FC<{
  brands: Array<{ name: string; color: string }>;
  startFrame: number;
  durationInFrames: number;
}> = ({ brands, startFrame, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 15, startFrame + durationInFrames - 15, startFrame + durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '15%',
        left: '50%',
        transform: 'translateX(-50%)',
        opacity,
        width: '90%',
      }}
    >
      <div
        style={{
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(10px)',
          padding: '30px 40px',
          borderRadius: '16px',
          border: '2px solid rgba(255, 255, 255, 0.2)',
        }}
      >
        <p
          style={{
            fontFamily: 'Inter, Arial, sans-serif',
            fontSize: '20px',
            fontWeight: '600',
            color: '#ffffff',
            margin: '0 0 20px 0',
            textAlign: 'center',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          Revenue Streams
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-around', gap: '20px', flexWrap: 'wrap' }}>
          {brands.map((brand, index) => {
            const brandSpring = spring({
              frame: frame - startFrame - index * 5,
              fps,
              config: { damping: 100, stiffness: 200 },
            });

            return (
              <div
                key={index}
                style={{
                  transform: `scale(${brandSpring})`,
                  background: brand.color,
                  padding: '15px 30px',
                  borderRadius: '12px',
                  border: '2px solid #ffffff',
                  boxShadow: `0 4px 20px ${brand.color}80`,
                }}
              >
                <p
                  style={{
                    fontFamily: 'Inter, Arial, sans-serif',
                    fontSize: '24px',
                    fontWeight: '800',
                    color: '#ffffff',
                    margin: 0,
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  {brand.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Main MrBeast Segment Component
export const MrBeastSegment: React.FC = () => {
  const { fps } = useVideoConfig();

  // Timing calculations (30fps baseline)
  const timing = {
    intro: 0,
    hookNumber: fps * 3,
    backstory: fps * 8,
    northCarolina: fps * 13,
    counting: fps * 18,
    algorithmStudy: fps * 23,
    misconception: fps * 28,
    adRevenue: fps * 33,
    burgerReveal: fps * 38,
    feastables: fps * 43,
    philanthropy: fps * 48,
    keyInsight: fps * 53,
    reinvestmentLoop: fps * 58,
    transition: fps * 63,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: '#111111' }}>
      {/* Cold Open - Hook */}
      <Sequence from={timing.intro} durationInFrames={fps * 5}>
        <SectionTitle
          title="🟡 MRBEAST"
          subtitle="The Reinvestment Machine"
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* The Hook - $3M Number */}
      <Sequence from={timing.hookNumber} durationInFrames={fps * 5}>
        <HighlightedNumber
          number="$3,000,000"
          label="FOR ONE VIDEO"
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* Backstory Introduction */}
      <Sequence from={timing.backstory} durationInFrames={fps * 5}>
        <AnimatedSubtitle
          text="Jimmy Donaldson grew up in Greenville, North Carolina"
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      <Sequence from={timing.northCarolina} durationInFrames={fps * 5}>
        <AnimatedSubtitle
          text="Not exactly the entertainment capital of the world."
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* The Counting Video */}
      <Sequence from={timing.counting} durationInFrames={fps * 5}>
        <KeyPoint
          text="He counted to 100,000 on camera at age 13"
          startFrame={0}
          durationInFrames={fps * 5}
          icon="🎥"
        />
      </Sequence>

      {/* Algorithm Study */}
      <Sequence from={timing.algorithmStudy} durationInFrames={fps * 5}>
        <AnimatedSubtitle
          text="He studied the algorithm like it was a subject in school"
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* The Misconception */}
      <Sequence from={timing.misconception} durationInFrames={fps * 5}>
        <KeyPoint
          text="YouTube ads are NOT his main income"
          startFrame={0}
          durationInFrames={fps * 5}
          icon="⚠️"
        />
      </Sequence>

      {/* Ad Revenue Reality */}
      <Sequence from={timing.adRevenue} durationInFrames={fps * 5}>
        <AnimatedSubtitle
          text="Ad money gets reinvested straight back into production"
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* MrBeast Burger */}
      <Sequence from={timing.burgerReveal} durationInFrames={fps * 5}>
        <KeyPoint
          text="MrBeast Burger: Tens of millions in Year 1"
          startFrame={0}
          durationInFrames={fps * 5}
          icon="🍔"
        />
      </Sequence>

      {/* Feastables */}
      <Sequence from={timing.feastables} durationInFrames={fps * 5}>
        <HighlightedNumber
          number="$10M+"
          label="FEASTABLES REVENUE (First Months)"
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* Revenue Streams Showcase */}
      <Sequence from={timing.philanthropy} durationInFrames={fps * 5}>
        <BrandShowcase
          brands={[
            { name: 'MrBeast Burger', color: '#FF4444' },
            { name: 'Feastables', color: '#FF8C00' },
            { name: 'Beast Philanthropy', color: '#4CAF50' },
          ]}
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>

      {/* Key Insight */}
      <Sequence from={timing.keyInsight} durationInFrames={fps * 5}>
        <KeyPoint
          text="He turns money into content and content back into money"
          startFrame={0}
          durationInFrames={fps * 5}
          icon="🔄"
        />
      </Sequence>

      {/* The Loop */}
      <Sequence from={timing.reinvestmentLoop} durationInFrames={fps * 5}>
        <AnimatedSubtitle
          text="A loop that just keeps scaling."
          startFrame={0}
          durationInFrames={fps * 5}
          position="middle"
        />
      </Sequence>

      {/* Transition */}
      <Sequence from={timing.transition} durationInFrames={fps * 5}>
        <AnimatedSubtitle
          text="And that obsession with scale? Our next creator understands it deeply..."
          startFrame={0}
          durationInFrames={fps * 5}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

export default MrBeastSegment;
