// TenMinuteIllusion.tsx
// Corporate Finance Shorts Format | 1080x1920 | 30fps | 60 Seconds
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Sequence,
  spring,
  staticFile,
  Audio,
} from 'remotion';
import React from 'react';
import {
  VerticalLiquidTransition,
  MobileVideoBackground,
  VerticalKineticText,
} from './components/AdvancedComponents9x16'; // Assuming it's in components

// --- CUSTOM FINANCE COMPONENTS ---

// 1. Animated Receipt for the ₹525 breakdown
const AnimatedReceipt: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame(); // Resets to 0 inside the Sequence
  const { fps } = useVideoConfig();
  
  const progress = spring({ frame: frame - delay, fps, config: { damping: 14 } });
  const yOffset = interpolate(progress, [0, 1], [300, 0]);

  // Step-by-step deductions
  const showRider = frame > delay + fps;
  const showPackaging = frame > delay + fps * 2;
  const showRent = frame > delay + fps * 3;
  const showTotal = frame > delay + fps * 4;

  return (
    <div style={{
      background: '#f8f9fa',
      width: '80%',
      padding: '40px',
      borderRadius: '15px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
      transform: `translateY(${yOffset}px)`,
      opacity: progress,
      fontFamily: '"Courier New", Courier, monospace',
      color: '#000'
    }}>
      <h2 style={{ textAlign: 'center', borderBottom: '2px dashed #000', paddingBottom: 10 }}>ORDER RECEIPT</h2>
      <div style={{ fontSize: 35, display: 'flex', justifyContent: 'space-between', margin: '20px 0', fontWeight: 'bold' }}>
        <span>Avg Order:</span><span>₹525</span>
      </div>
      {showRider && <div style={{ fontSize: 30, color: 'red', display: 'flex', justifyContent: 'space-between', margin: '10px 0' }}><span>- Rider Fee</span><span>-₹40</span></div>}
      {showPackaging && <div style={{ fontSize: 30, color: 'red', display: 'flex', justifyContent: 'space-between', margin: '10px 0' }}><span>- Packaging</span><span>-₹15</span></div>}
      {showRent && <div style={{ fontSize: 30, color: 'red', display: 'flex', justifyContent: 'space-between', margin: '10px 0' }}><span>- Dark Store Rent</span><span>-₹120</span></div>}
      
      {showTotal && (
        <div style={{ borderTop: '4px solid #000', marginTop: 20, paddingTop: 20, fontSize: 45, fontWeight: 'bold', color: '#d00000', textAlign: 'center', animation: 'shake 0.5s infinite' }}>
          PROFIT: -₹35 (LOSS)
        </div>
      )}
    </div>
  );
};

// --- MAIN COMPOSITION ---

export const TenMinuteIllusion: React.FC = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: '#0a0a0a' }}>
      {/* Voiceover */}
      <Audio src={staticFile('audio/10m_vo.mp3')} volume={1.0} />

      {/* Intense Corporate Music (Succession style beat) */}
      <Audio src={staticFile('audio/dark-corporate-beat.mp3')} volume={0.6} />

      {/* 0:00 - 0:03 | THE HOOK */}
      <Sequence from={0} durationInFrames={fps * 3}>
        <MobileVideoBackground src="ai/burning-phone.png" overlay="dark" />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ background: 'red', padding: '10px 30px', transform: 'rotate(-5deg)' }}>
            <h1 style={{ fontFamily: 'Impact', fontSize: 100, color: 'white', margin: 0 }}>BLEEDING MONEY</h1>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Transition */}
      <Sequence from={fps * 2.8} durationInFrames={fps * 0.4}>
        <VerticalLiquidTransition progress={interpolate(frame - fps * 2.8, [0, fps * 0.4], [0, 1])} direction="up" color="#111" />
      </Sequence>

      {/* 0:03 - 0:13 | THE SETUP (Dark Stores) */}
      <Sequence from={fps * 3} durationInFrames={fps * 10}>
        <MobileVideoBackground src="ai/dark-store-interior.png" overlay="vibrant" />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', gap: 20 }}>
          <VerticalKineticText text="BLINKIT & ZEPTO" size={80} color="#FFD700" assembleDelay={0} />
          <h2 style={{ fontFamily: 'Montserrat', fontSize: 50, color: '#fff', textAlign: 'center', marginTop: 50 }}>
            Use hidden mini-warehouses called
          </h2>
          <div style={{ background: '#000', border: '5px solid #00FFFF', padding: '20px 40px', boxShadow: '0 0 40px #00FFFF' }}>
            <h1 style={{ fontFamily: 'Impact', fontSize: 110, color: '#00FFFF', margin: 0 }}>DARK STORES</h1>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* 0:13 - 0:25 | THE TURNING POINT (The Receipt) */}
      <Sequence from={fps * 13} durationInFrames={fps * 12}>
        <MobileVideoBackground src="footage/counting-money.mp4" overlay="dark" />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', paddingTop: 100 }}>
          <h1 style={{ fontFamily: 'Impact', fontSize: 90, color: '#FFD700', textAlign: 'center', textShadow: '0 5px 20px rgba(0,0,0,0.8)' }}>
            THE BILLION DOLLAR TRAP
          </h1>
          {/* Use relative delay since frame resets to 0 inside Sequence */}
          <AnimatedReceipt delay={fps * 0.5} />
        </AbsoluteFill>
      </Sequence>

      {/* 0:25 - 0:42 | THE ESCALATION (Brands Bleeding) */}
      <Sequence from={fps * 25} durationInFrames={fps * 17}>
        <MobileVideoBackground src="ai/chips-packet-split.png" overlay="dark" />
        <AbsoluteFill style={{ justifyContent: 'space-between', padding: '150px 40px' }}>
          <div style={{ background: 'rgba(255,0,0,0.8)', padding: '20px', borderRadius: 20 }}>
            <h1 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 60, color: 'white', margin: 0, textAlign: 'center' }}>
              THEY CHARGE BRANDS
            </h1>
            <h1 style={{ fontFamily: 'Impact', fontSize: 130, color: '#fff', margin: 0, textAlign: 'center' }}>
              35% HIDDEN FEE
            </h1>
          </div>
          
          {/* Visualizing the 50 Rupee Chip bag */}
          {frame > fps * 33 && (
             <div style={{ background: '#000', border: '4px solid #FFD700', padding: 40, borderRadius: 20, textAlign: 'center' }}>
               <h2 style={{ fontSize: 50, color: '#fff', margin: 0, fontFamily: 'Montserrat' }}>₹50 Packet of Chips?</h2>
               <h1 style={{ fontSize: 80, color: '#FFD700', margin: '20px 0', fontFamily: 'Impact' }}>BRAND KEEPS ₹30</h1>
             </div>
          )}
        </AbsoluteFill>
      </Sequence>

      {/* 0:42 - 0:56 | THE CLIMAX (Survival Game) */}
      <Sequence from={fps * 42} durationInFrames={fps * 14}>
        <MobileVideoBackground src="ai/boardroom-burning.png" overlay="warm" />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', gap: 40 }}>
           <h1 style={{ fontFamily: 'Impact', fontSize: 120, color: '#ff4d4d', textShadow: '0 0 30px red', textAlign: 'center' }}>
             FINANCIAL ILLUSION
           </h1>
           <VerticalKineticText text="BURNING VC CASH" size={80} color="#fff" assembleDelay={fps * 2} stacked />
        </AbsoluteFill>
      </Sequence>

      {/* 0:56 - 0:60 | THE SEAMLESS LOOP */}
      <Sequence from={fps * 56} durationInFrames={fps * 4}>
        <MobileVideoBackground src="footage/bubble-pop.mp4" overlay="dark" />
        <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
           <h1 style={{ fontFamily: 'Montserrat', fontWeight: 900, fontSize: 80, color: '#00FFFF', textAlign: 'center' }}>
             This bubble has to burst.
           </h1>
           <h2 style={{ fontFamily: 'Montserrat', fontSize: 50, color: '#fff', textAlign: 'center', marginTop: 30 }}>
             And that's exactly why...
           </h2>
        </AbsoluteFill>
      </Sequence>

    </AbsoluteFill>
  );
};
