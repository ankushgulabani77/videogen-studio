import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Video, staticFile } from 'remotion';

export const MasterCopyVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Voiceover says "85%" around frame 60-90. Let's start the chart animation at frame 30.
  const chartAnim = spring({
    frame: frame - 30,
    fps,
    config: { damping: 12, stiffness: 100 }
  });

  const paidHeight = interpolate(chartAnim, [0, 1], [0, 89]);
  const famHeight = interpolate(chartAnim, [0, 1], [0, 12]);
  const fastHeight = interpolate(chartAnim, [0, 1], [0, 50]);
  const nowHeight = interpolate(chartAnim, [0, 1], [0, 20]);
  
  // SVG Stroke offset for the flowing lines
  const dashOffset = interpolate(frame, [0, 270], [1000, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#09101d', fontFamily: 'sans-serif' }}>
      
      {/* BACKGROUND ELEMENTS (Subtle grid/glow) */}
      <AbsoluteFill style={{ 
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(20, 50, 100, 0.2) 0%, rgba(9, 16, 29, 1) 70%)' 
      }} />

      {/* AUDIO TRACK AND CENTER IPHONE FEED */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        {/* We crop the original video to just the iPhone screen area */}
        <div style={{
          width: 360,
          height: 760,
          borderRadius: 40,
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 0 40px rgba(0,200,255,0.2)',
          border: '8px solid #111'
        }}>
           <Video 
             src={staticFile('master_source.mp4')} 
             style={{
               position: 'absolute',
               width: 1920,
               height: 1080,
               left: -775,  // Approximate center of 1920
               top: -155,   // Approximate center of 1080
             }} 
           />
        </div>
      </AbsoluteFill>

      {/* LEFT PANEL: AD SATURATION CHART */}
      <div style={{
        position: 'absolute',
        left: 100,
        top: 250,
        width: 400,
        height: 500,
        backgroundColor: 'rgba(15, 25, 40, 0.8)',
        borderRadius: 20,
        border: '1px solid rgba(255,255,255,0.1)',
        padding: 30,
        display: 'flex',
        flexDirection: 'column'
      }}>
        <h2 style={{ color: 'white', margin: 0, fontSize: 32, fontWeight: 'bold' }}>Ad Saturation</h2>
        <p style={{ color: '#888', margin: '5px 0 30px 0', fontSize: 16 }}>Sponsored</p>
        
        {/* Chart Area */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 20, borderBottom: '2px solid #333', paddingBottom: 10 }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={{ height: `${paidHeight}%`, width: 40, backgroundColor: '#ff4d4d', borderRadius: '4px 4px 0 0' }} />
            <span style={{ color: 'white', marginTop: 10, fontSize: 14 }}>Paid</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={{ height: `${famHeight}%`, width: 40, backgroundColor: '#4d88ff', borderRadius: '4px 4px 0 0' }} />
            <span style={{ color: 'white', marginTop: 10, fontSize: 14 }}>Fam</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={{ height: `${fastHeight}%`, width: 40, backgroundColor: '#4d88ff', borderRadius: '4px 4px 0 0' }} />
            <span style={{ color: 'white', marginTop: 10, fontSize: 14 }}>Fast</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={{ height: `${nowHeight}%`, width: 40, backgroundColor: '#4d88ff', borderRadius: '4px 4px 0 0' }} />
            <span style={{ color: 'white', marginTop: 10, fontSize: 14 }}>Now</span>
          </div>

        </div>

        {/* Ratio Indicator */}
        <div style={{
          marginTop: 40,
          backgroundColor: '#0d1b2a',
          padding: 15,
          borderRadius: 10,
          border: '1px solid #00D9FF',
          textAlign: 'center'
        }}>
          <span style={{ color: '#00D9FF', fontSize: 36, fontWeight: 'bold' }}>AD RATIO: 85%</span>
        </div>
      </div>

      {/* RIGHT PANEL: NODE GRAPH */}
      <svg width="1920" height="1080" style={{ position: 'absolute', pointerEvents: 'none' }}>
        <path 
          d="M 1250 350 C 1400 350, 1300 540, 1500 540" 
          fill="none" stroke="#00D9FF" strokeWidth="4" 
          strokeDasharray="10 10" strokeDashoffset={dashOffset} 
        />
        <path 
          d="M 1250 750 C 1400 750, 1300 540, 1500 540" 
          fill="none" stroke="#00D9FF" strokeWidth="4" 
          strokeDasharray="10 10" strokeDashoffset={dashOffset} 
        />
      </svg>

      <div style={{
        position: 'absolute',
        right: 400,
        top: 300,
        backgroundColor: 'rgba(0, 50, 100, 0.4)',
        border: '1px solid #00D9FF',
        padding: '15px 30px',
        borderRadius: 30,
        color: 'white',
        fontWeight: 'bold'
      }}>USER INTEREST</div>

      <div style={{
        position: 'absolute',
        right: 400,
        top: 700,
        backgroundColor: 'rgba(0, 50, 100, 0.4)',
        border: '1px solid #00D9FF',
        padding: '15px 30px',
        borderRadius: 30,
        color: 'white',
        fontWeight: 'bold'
      }}>Organic Content</div>

      <div style={{
        position: 'absolute',
        right: 100,
        top: 480,
        backgroundColor: 'rgba(0, 50, 100, 0.8)',
        border: '2px solid #00D9FF',
        padding: '30px 40px',
        borderRadius: 15,
        color: 'white',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)'
      }}>AD REVENUE<br/>MAXIMIZATION</div>

    </AbsoluteFill>
  );
};
