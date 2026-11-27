import React from 'react';
import { Sequence, Audio, Video, Img } from 'remotion';

export const Scene01_02 = () => {
  return (
    <div className="documentary-container" data-composition-id="scene-01-02">
      
      {/* Master Audio Track & Sound Effects */}
      <Audio src="assets/M1_dark_cinematic.m4a" data-start="0" volume={0.8} />
      <Audio src="assets/SFX1_sub_bass_impact.m4a" data-start="14.5" volume={1.0} />

      {/* --- SCENE 01: 0:00 – 0:20 --- */}
      
      {/* Shot 1: Blood Vial with Ken Burns zoom effect */}
      <div className="clip-wrapper" data-start="0" data-duration="5">
        <Img src="assets/S1_blood_vial.jpg" className="ken-burns-zoom dark-cinematic-filter" />
        <div className="crt-grid-overlay" />
        <div className="subtitle-container">
          <p className="neon-text-reveal">There's a lab in Melbourne where something keeps dying — and coming back to life.</p>
        </div>
      </div>

      {/* Shot 2: Petri Dish Lab B-Roll */}
      <div className="clip-wrapper" data-start="5" data-duration="7">
        <Video src="assets/B14_petri_dish_lab.mp4" data-trim-start="0" data-trim-end="7" className="dark-cinematic-filter" loop muted />
        <div className="subtitle-container">
          <p className="neon-text-reveal">Every six months, they throw it away. And every six months, they grow a new one from scratch — using someone's blood.</p>
        </div>
      </div>

      {/* Shot 3: Abstract Biological Pulse */}
      <div className="clip-wrapper" data-start="12" data-duration="8">
        <Video src="assets/B1_brain_neurons_firing.mp4" className="dark-cinematic-filter" loop muted />
        <div className="subtitle-container">
          <p className="neon-text-reveal">It doesn't have a heartbeat. But it has a favorite game.</p>
        </div>
      </div>

      {/* --- SCENE 02: 0:20 – 0:45 --- */}

      {/* Shot 4: Doom Gameplay Hit on Sub-Bass Impact */}
      <div className="clip-wrapper digital-window-frame" data-start="20" data-duration="8">
        <Video src="assets/V1_doom_demo.mp4" data-trim-start="12" data-trim-end="20" className="dark-cinematic-filter" muted />
        <div className="hud-overlay">
          <span className="hud-badge glitch-text">TARGET: CL1</span>
        </div>
        <div className="subtitle-container">
          <p className="neon-text-reveal">It doesn't have a name. It has a number. CL1.</p>
        </div>
      </div>

      {/* Shot 5: Product Beauty Shot with Animated Counter */}
      <div className="clip-wrapper" data-start="28" data-duration="17">
        <Video src="assets/V2_cl1_launch.mp4" data-trim-start="30" data-trim-end="47" className="dark-cinematic-filter" muted />
        <div className="stat-card-floating">
          <span className="stat-label">NEURON COUNT</span>
          <span className="stat-value animate-count">800,000</span>
        </div>
        <div className="subtitle-container">
          <p className="neon-text-reveal">Eight hundred thousand living human neurons, grown on a chip.</p>
          <p className="neon-text-reveal secondary-line">So I needed to know one thing — is that learning, or a very expensive illusion?</p>
        </div>
      </div>

      <style jsx>{`
        .documentary-container {
          width: 1920px;
          height: 1080px;
          background-color: #030305;
          position: relative;
          overflow: hidden;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .clip-wrapper {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .dark-cinematic-filter {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.55) contrast(1.25) saturate(0.9);
        }

        .ken-burns-zoom {
          animation: kenBurns 5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }

        @keyframes kenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }

        .crt-grid-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.03), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.03));
          background-size: 100% 3px, 3px 100%;
          pointer-events: none;
          z-index: 10;
        }

        .digital-window-frame {
          border: 2px solid rgba(0, 255, 255, 0.2);
          box-shadow: inset 0 0 40px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 255, 255, 0.1);
        }

        .subtitle-container {
          position: absolute;
          bottom: 80px;
          left: 0;
          right: 0;
          text-align: center;
          z-index: 20;
          padding: 0 100px;
        }

        .neon-text-reveal {
          font-size: 42px;
          font-weight: 700;
          color: #f1f5f9;
          text-shadow: 0 0 20px rgba(0, 255, 255, 0.4), 0 2px 4px rgba(0,0,0,0.9);
          letter-spacing: -0.5px;
          margin: 0;
          animation: textReveal 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .secondary-line {
          margin-top: 12px;
          font-size: 36px;
          color: #94a3b8;
        }

        @keyframes textReveal {
          0% { opacity: 0; transform: translateY(15px); filter: blur(4px); }
          100% { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        .hud-overlay {
          position: absolute;
          top: 40px;
          left: 40px;
          z-index: 20;
        }

        .hud-badge {
          background: rgba(0, 255, 255, 0.1);
          border: 1px solid rgba(0, 255, 255, 0.4);
          color: #00ffff;
          padding: 8px 16px;
          font-family: 'Courier New', monospace;
          font-weight: 700;
          font-size: 16px;
          letter-spacing: 2px;
          box-shadow: 0 0 10px rgba(0, 255, 255, 0.2);
        }

        .stat-card-floating {
          position: absolute;
          top: 60px;
          right: 60px;
          background: rgba(10, 10, 15, 0.85);
          border-left: 4px solid #00ffff;
          padding: 16px 24px;
          z-index: 20;
          backdrop-filter: blur(8px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .stat-label {
          display: block;
          font-size: 12px;
          color: #64748b;
          letter-spacing: 1.5px;
          font-weight: 600;
        }

        .stat-value {
          font-size: 32px;
          font-weight: 800;
          color: #ffffff;
          font-family: 'Courier New', monospace;
          text-shadow: 0 0 10px rgba(0,255,255,0.5);
        }
      `}</style>
    </div>
  );
};
