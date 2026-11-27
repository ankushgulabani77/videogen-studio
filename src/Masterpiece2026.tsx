import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  interpolateColors,
  Sequence,
  AbsoluteFill,
  Audio,
  staticFile,
} from "remotion";
import { Sparkles, Zap, Flame, Cpu, Play, CheckCircle, Video, PlayCircle } from "lucide-react";

/* ==============================================================================
   BACKGROUND: Multi-Layer Neural Mesh & Glowing Grid (60 FPS)
   ============================================================================== */
const NeuralBackground = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const gridY = (frame * 2) % 60;
  const gridX = (frame * 1.2) % 60;

  const color1 = interpolateColors(
    frame / durationInFrames,
    [0, 0.33, 0.66, 1],
    ["#ff007f", "#7928ca", "#00dfd8", "#ff007f"]
  );

  const color2 = interpolateColors(
    frame / durationInFrames,
    [0, 0.33, 0.66, 1],
    ["#0070f3", "#ff4e50", "#f9d423", "#0070f3"]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#040711", overflow: "hidden" }}>
      {/* Dynamic Mesh Blobs */}
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          borderRadius: "50%",
          left: "20%",
          top: "30%",
          transform: `translate(-50%, -50%) scale(${1 + Math.sin(frame / 40) * 0.15})`,
          background: `radial-gradient(circle, ${color1} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(90px)",
          opacity: 0.7,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1000,
          height: 1000,
          borderRadius: "50%",
          right: "10%",
          bottom: "20%",
          transform: `translate(50%, 50%) scale(${1 + Math.cos(frame / 45) * 0.15})`,
          background: `radial-gradient(circle, ${color2} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(100px)",
          opacity: 0.65,
        }}
      />

      {/* Grid Overlay */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: `perspective(800px) rotateX(25deg) translate(${gridX}px, ${gridY}px)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 1: 3D Kinetic Title — "AUTONOMOUS AI VIDEO" (Frames 0 - 225 @ 60fps = 3.75s)
   ============================================================================== */
const Scene1_Title = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.7, to: 1, config: { damping: 14, stiffness: 100 } });
  const translateY = spring({ frame, fps, from: 50, to: 0, config: { damping: 16, stiffness: 110 } });

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <NeuralBackground />

      <div
        style={{
          transform: `scale(${scale}) translateY(${translateY}px)`,
          textAlign: "center",
          fontFamily: "system-ui, -apple-system, sans-serif",
          zIndex: 2,
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 24px",
            borderRadius: 100,
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "#38bdf8",
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 24,
            boxShadow: "0 0 30px rgba(56, 189, 248, 0.3)",
          }}
        >
          <Cpu size={24} color="#38bdf8" />
          <span>AUTONOMOUS AI ENGINE 2026</span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: 90,
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            margin: 0,
            background: "linear-gradient(135deg, #ffffff 0%, #38bdf8 50%, #818cf8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.6))",
          }}
        >
          THE FUTURE OF VIDEO
        </h1>

        <p
          style={{
            fontSize: 32,
            fontWeight: 600,
            color: "rgba(255, 255, 255, 0.85)",
            marginTop: 18,
          }}
        >
          100% Programmatic · Zero Render Lag · 60 FPS Studio Quality
        </p>
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 2: Real-time Audio Waveform & Metrics (Frames 225 - 450 @ 60fps = 3.75s)
   ============================================================================== */
const Scene2_Metrics = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const metrics = [
    { title: "60 FPS", sub: "FLUID MOTION", color: "#38bdf8" },
    { title: "100%", sub: "PROGRAMMATIC", color: "#ec4899" },
    { title: "10X", sub: "RENDER SPEED", color: "#f59e0b" },
    { title: "4K HD", sub: "STUDIO READY", color: "#10b981" },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <NeuralBackground />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 30,
          width: 900,
          zIndex: 2,
        }}
      >
        {metrics.map((m, i) => {
          const cardScale = spring({
            frame: frame - i * 5,
            fps,
            from: 0.8,
            to: 1,
            config: { damping: 15, stiffness: 120 },
          });

          return (
            <div
              key={i}
              style={{
                padding: "36px 40px",
                borderRadius: 24,
                background: "rgba(15, 23, 42, 0.75)",
                backdropFilter: "blur(20px)",
                border: `1px solid ${m.color}44`,
                boxShadow: `0 15px 40px rgba(0,0,0,0.5), 0 0 30px ${m.color}22`,
                textAlign: "center",
                transform: `scale(${cardScale})`,
                fontFamily: "system-ui, sans-serif",
              }}
            >
              <div
                style={{
                  fontSize: 64,
                  fontWeight: 900,
                  color: m.color,
                  letterSpacing: "-0.02em",
                  marginBottom: 6,
                }}
              >
                {m.title}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "rgba(255,255,255,0.9)",
                  letterSpacing: "0.1em",
                }}
              >
                {m.sub}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 3: Live Code Editor + Video Player Window (Frames 450 - 675 @ 60fps = 3.75s)
   ============================================================================== */
const Scene3_Player = () => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, 225], [10, 95]);

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        padding: "0 80px",
      }}
    >
      <NeuralBackground />

      {/* Code Card */}
      <div
        style={{
          flex: 1,
          background: "#090d16",
          borderRadius: 20,
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.7)",
          padding: 30,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 15,
          color: "#e2e8f0",
          zIndex: 2,
        }}
      >
        <div style={{ color: "#ec4899" }}>import &#123; Composition &#125; from "remotion";</div>
        <div style={{ color: "#38bdf8", marginTop: 12 }}>export const Masterpiece = () () =&gt; (</div>
        <div style={{ paddingLeft: 24, color: "#f43f5e" }}>&lt;Composition</div>
        <div style={{ paddingLeft: 48, color: "#fbbf24" }}>id="Masterpiece2026"</div>
        <div style={{ paddingLeft: 48, color: "#34d399" }}>fps=&#123;60&#125;</div>
        <div style={{ paddingLeft: 48, color: "#34d399" }}>durationInFrames=&#123;900&#125;</div>
        <div style={{ paddingLeft: 24, color: "#f43f5e" }}>/&gt;</div>
        <div style={{ color: "#38bdf8" }}>);</div>
      </div>

      {/* Video Player */}
      <div
        style={{
          flex: 1,
          background: "#0f172a",
          borderRadius: 20,
          border: "1px solid rgba(56, 189, 248, 0.3)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(56, 189, 248, 0.2)",
          overflow: "hidden",
          zIndex: 2,
        }}
      >
        <div style={{ height: 260, background: "linear-gradient(135deg, #1e293b, #0f172a)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <PlayCircle size={64} color="#38bdf8" />
        </div>
        <div style={{ padding: 20, background: "#090d16" }}>
          <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, position: "relative" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "#38bdf8", borderRadius: 3 }} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 4: Outro Call To Action (Frames 675 - 900 @ 60fps = 3.75s)
   ============================================================================== */
const Scene4_Outro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.8, to: 1, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <NeuralBackground />

      <div
        style={{
          padding: "50px 70px",
          borderRadius: 32,
          background: "rgba(15, 23, 42, 0.85)",
          backdropFilter: "blur(24px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 25px 70px rgba(0,0,0,0.7), 0 0 50px rgba(236, 72, 153, 0.3)",
          textAlign: "center",
          transform: `scale(${scale})`,
          fontFamily: "system-ui, sans-serif",
          zIndex: 2,
        }}
      >
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <Flame size={48} color="#ec4899" />
          <span style={{ fontSize: 42, fontWeight: 900, color: "#ffffff" }}>VIDEOGEN STUDIO</span>
        </div>

        <h2 style={{ fontSize: 32, fontWeight: 700, color: "rgba(255,255,255,0.9)", margin: "0 0 28px 0" }}>
          Ready to Build Your Video SaaS?
        </h2>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 36px", borderRadius: 100, background: "linear-gradient(135deg, #38bdf8, #818cf8)", color: "#ffffff", fontWeight: 800, fontSize: 22, boxShadow: "0 10px 30px rgba(56, 189, 248, 0.4)" }}>
          <CheckCircle size={24} color="#ffffff" />
          <span>Start Producing Now</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   MAIN MASTERPIECE 2026 COMPOSITION (15 Seconds @ 60fps = 900 frames)
   ============================================================================== */
export const Masterpiece2026 = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile("sample_audio.mp3")} />

      <Sequence from={0} durationInFrames={225}>
        <Scene1_Title />
      </Sequence>

      <Sequence from={225} durationInFrames={225}>
        <Scene2_Metrics />
      </Sequence>

      <Sequence from={450} durationInFrames={225}>
        <Scene3_Player />
      </Sequence>

      <Sequence from={675} durationInFrames={225}>
        <Scene4_Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
