// The10MinuteIllusion.tsx
// 9:16 Vertical | 1080x1920 | 30fps | 60s
// Theme: Quick Commerce War (Blinkit/Zepto/Instamart)

import {
  AbsoluteFill, useCurrentFrame, useVideoConfig,
  interpolate, Sequence, spring, staticFile, Audio,
  Img
} from 'remotion';
import React from 'react';

// Helper: Big bold text that hits hard (retention optimized)
const ImpactText: React.FC<{
  text: string;
  size?: number;
  color?: string;
  delay?: number;
  align?: 'left' | 'center' | 'right';
}> = ({ text, size = 72, color = '#FFFFFF', delay = 0, align = 'center' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const opacity = spring({
    frame: frame - delay,
    fps,
    config: { damping: 150, stiffness: 300 }
  });
  
  return (
    <div style={{
      position: 'absolute',
      left: align === 'left' ? '5%' : align === 'right' ? '65%' : '50%',
      top: '50%',
      width: align === 'center' ? '90%' : '40%',
      transform: `translate(${align === 'center' ? '-50%, -50%' : '-50%, -50%'})`,
      opacity,
      zIndex: 20,
    }}>
      <div style={{
        fontFamily: '"Impact", "Arial Black", sans-serif',
        fontSize: size,
        fontWeight: 900,
        color: color,
        textAlign: align,
        lineHeight: 1.1,
        letterSpacing: 1,
        textShadow: '0 4px 20px rgba(0,0,0,0.9), 0 0 40px rgba(0,0,0,0.5)',
        textTransform: 'uppercase',
      }}>
        {text}
      </div>
    </div>
  );
};

// Number counter for statistics (creates urgency)
const StatCounter: React.FC<{
  value: string;
  label: string;
  color: string;
  delay?: number;
}> = ({ value, label, color, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = spring({
    frame: frame - delay,
    fps: 30,
    config: { damping: 100, stiffness: 200 }
  });

  return (
    <div style={{
      opacity,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'rgba(0,0,0,0.75)',
      padding: '18px 28px',
      borderRadius: 16,
      borderLeft: `6px solid ${color}`,
    }}>
      <span style={{
        fontFamily: '"Impact", sans-serif',
        fontSize: 48,
        fontWeight: 900,
        color: color,
        textShadow: `0 0 20px ${color}`,
      }}>
        {value}
      </span>
      <span style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: 22,
        color: '#fff',
        fontWeight: 600,
        lineHeight: 1.2,
      }}>
        {label}
      </span>
    </div>
  );
};

export const The10MinuteIllusion: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#0a0a0f', overflow: 'hidden' }}>
      
      {/* ═══════════════════════════════════════
          GLOBAL AUDIO - Voiceover track
         ═══════════════════════════════════════ */}
      {/* Ensure the audio file exists at public/audio/10min_illusion_voice.mp3 or uncomment to ignore missing file initially */}
      {/* <Audio src={staticFile('audio/10min_illusion_voice.mp3')} volume={1.0} /> */}

      {/* ═══════════════════════════════════════
          SCENE 1: HOOK (0-3s) - SHOCK IMMEDIATE
         ═══════════════════════════════════════ */}
      <Sequence from={0} durationInFrames={fps * 3}>
        {/* Dark warehouse background */}
        <Img
          src={staticFile('images/dark_warehouse.jpg')}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.3) contrast(1.2)'
          }}
        />
        
        {/* Red warning overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(255,40,40,0.15) 0%, rgba(255,100,20,0.1) 100%)'
        }} />

        {/* THE HOOK - Must hit within 0.5 seconds */}
        <ImpactText text="Every 10-min order loses money." size={66} color="#FF2A2A" delay={2} align="center" />
        
        {/* Sub-hook for curiosity gap */}
        <ImpactText text="Here is the hidden math." size={36} color="#FFFFFF" delay={30} align="center" />
        
        {/* Small "Blinkit • Zepto" badge */}
        <div style={{
          position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 16, alignItems: 'center',
        }}>
          <span style={{ fontFamily: 'Arial', fontSize: 24, color: '#FF6B3D', fontWeight: 900, letterSpacing: 2 }}>BLINKIT</span>
          <span style={{ color: '#555', fontSize: 20 }}>|</span>
          <span style={{ fontFamily: 'Arial', fontSize: 24, color: '#FF6B3D', fontWeight: 900, letterSpacing: 2 }}>ZEPTO</span>
        </div>
      </Sequence>

      {/* ═══════════════════════════════════════
          SCENE 2: THE ILLUSION (3-13s) - FAST EXPLANATION
         ═══════════════════════════════════════ */}
      <Sequence from={fps * 3} durationInFrames={fps * 10}>
        {/* Background: Dark store interior footage */}
        <Img
          src={staticFile('images/dark_warehouse.jpg')} // Fallback image since dark_store_interior isn't generated
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.5) contrast(1.15) saturate(1.1)'
          }}
        />
        
        {/* Text appears fast - no slow build */}
        <ImpactText text="They hide warehouses inside your city." size={56} color="#FFFFFF" delay={0} align="center" />
        
        {/* Sub-stat line */}
        <StatCounter value="100+" label="Hidden 'Dark Stores' in metro cities" color="#FF9500" delay={20} />
        
        {/* Money graphics overlay */}
        <div style={{
          position: 'absolute', top: '20%', right: '5%',
          background: 'rgba(255,40,40,0.2)', padding: '16px 24px',
          borderRadius: 16, border: '2px solid rgba(255,40,40,0.5)',
        }}>
          <span style={{ fontFamily: 'Impact', fontSize: 32, color: '#FF4444', letterSpacing: 2 }}>REAL ESTATE</span>
          <span style={{ fontFamily: 'Impact', fontSize: 20, color: '#FF6666', display: 'block' }}>MASSIVE RENT COST</span>
        </div>
      </Sequence>

      {/* ═══════════════════════════════════════
          SCENE 3: THE NUMBERS (13-25s) - MATH REVEAL
         ═══════════════════════════════════════ */}
      <Sequence from={fps * 13} durationInFrames={fps * 12}>
        {/* Background: Delivery rider / urban street */}
        <Img
          src={staticFile('images/delivery_rider.jpg')}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.45) contrast(1.2)'
          }}
        />
        
        {/* Main shocking stat */}
        <ImpactText text="Average order: ₹525" size={74} color="#FFD700" delay={0} align="center" />
        
        {/* Sub-explanation */}
        <ImpactText text="They lose money on EVERY delivery." size={40} color="#FF4444" delay={35} align="center" />
        
        {/* Cost breakdown bar */}
        <div style={{
          position: 'absolute', bottom: '15%', left: '10%', right: '10%',
          display: 'flex', justifyContent: 'space-between',
          background: 'rgba(0,0,0,0.6)', padding: '20px 30px',
          borderRadius: 20,
        }}>
          {[
            { label: 'Picker', val: '₹15' },
            { label: 'Rider', val: '₹20' },
            { label: 'Packaging', val: '₹8' },
            { label: 'Rent', val: '₹30' },
          ].map((item, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'Arial', fontSize: 22, fontWeight: 700, color: '#fff' }}>{item.label}</div>
              <div style={{ fontFamily: 'Impact', fontSize: 28, color: '#FF6B3D' }}>{item.val}</div>
            </div>
          ))}
        </div>
      </Sequence>

      {/* ═══════════════════════════════════════
          SCENE 4: THE HIDDEN TRAP (25-42s) - ESCALATION
         ═══════════════════════════════════════ */}
      <Sequence from={fps * 25} durationInFrames={fps * 17}>
        {/* Background: Brand products / grocery shelf */}
        <Img
          src={staticFile('images/grocery_shelf.jpg')}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.35) contrast(1.25)'
          }}
        />
        
        {/* Headline */}
        <ImpactText text="20% to 35% HIDDEN FEE" size={68} color="#FF2A2A" delay={0} align="center" />
        
        {/* Sub-headline */}
        <ImpactText text="Brands pay just to be listed. You never see this." size={36} color="#FFFFFF" delay={30} align="center" />
        
        {/* Price breakdown visual */}
        <div style={{
          position: 'absolute', bottom: '18%', left: '50%', transform: 'translateX(-50%)',
          width: '80%', background: 'rgba(0,0,0,0.75)', padding: '22px 30px',
          borderRadius: 20, border: '3px solid #FF2A2A',
        }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <span style={{ fontFamily: 'Arial', fontSize: 26, color: '#fff', fontWeight: 700 }}>Your ₹50 chips</span>
            <span style={{ fontFamily: 'Impact', fontSize: 36, color: '#FF4444' }}>Brand keeps: ₹30</span>
          </div>
          <div style={{ marginTop: 12, height: 6, background: '#333', borderRadius: 3 }}>
            <div style={{ width: '60%', height: '100%', background: '#FF2A2A', borderRadius: 3 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontFamily: 'Arial', fontSize: 18, color: '#aaa' }}>Hidden fee: ₹20</span>
            <span style={{ fontFamily: 'Arial', fontSize: 18, color: '#aaa' }}>Brand gets: ₹30</span>
          </div>
        </div>
      </Sequence>

      {/* ═══════════════════════════════════════
          SCENE 5: CLIMAX (42-56s) - SURVIVAL GAME
         ═══════════════════════════════════════ */}
      <Sequence from={fps * 42} durationInFrames={fps * 14}>
        {/* Background: Cash burning / money metaphor */}
        <Img
          src={staticFile('images/money_burning.jpg')}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.4) contrast(1.2) saturate(0.8)'
          }}
        />
        
        {/* Climax headline */}
        <ImpactText text="This is NOT a speed war." size={58} color="#FFD700" delay={0} align="center" />
        
        {/* The twist */}
        <ImpactText text="It is a survival game." size={58} color="#FF2A2A" delay={35} align="center" />
        
        {/* Sub-explanation - the bubble warning */}
        <StatCounter value="BURNING CASH" label="VC money to buy your loyalty. Waiting for competitors to die." color="#FF9500" delay={70} />
      </Sequence>

      {/* ═══════════════════════════════════════
          SCENE 6: LOOP / CLIFFHANGER (56-60s)
         ═══════════════════════════════════════ */}
      <Sequence from={fps * 56} durationInFrames={fps * 4}>
        {/* Background: Dark store / warehouse closing vibe */}
        <Img
          src={staticFile('images/warehouse_dark.jpg')}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'brightness(0.25) contrast(1.1)'
          }}
        />
        
        <ImpactText text="The bubble will burst." size={64} color="#FF4444" delay={0} align="center" />
        
        <div style={{
          position: 'absolute', bottom: '15%', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', gap: 20,
        }}>
          <span style={{ fontFamily: 'Impact', fontSize: 28, color: '#FF6B3D', letterSpacing: 1 }}>BLINKIT</span>
          <span style={{ color: '#777', fontSize: 24 }}>|</span>
          <span style={{ fontFamily: 'Impact', fontSize: 28, color: '#FF6B3D', letterSpacing: 1 }}>ZEPTO</span>
          <span style={{ color: '#777', fontSize: 24 }}>|</span>
          <span style={{ fontFamily: 'Impact', fontSize: 28, color: '#FF6B3D', letterSpacing: 1 }}>INSTAMART</span>
        </div>
      </Sequence>

    </AbsoluteFill>
  );
};

export default The10MinuteIllusion;
