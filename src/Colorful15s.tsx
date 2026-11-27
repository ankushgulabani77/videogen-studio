import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
  interpolateColors,
  Sequence,
  AbsoluteFill,
} from "remotion";
import { Sparkles, Zap, Flame, Palette } from "lucide-react";

/* --------------------------------------------------------------
   Helper: Animated Multi-Color Gradient Mesh Background
   -------------------------------------------------------------- */
const GradientMeshBackground = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Slow organic motion for gradient centers
  const x1 = interpolate(Math.sin(frame / 30), [-1, 1], [10, 90]);
  const y1 = interpolate(Math.cos(frame / 25), [-1, 1], [10, 90]);
  const x2 = interpolate(Math.cos(frame / 35), [-1, 1], [80, 20]);
  const y2 = interpolate(Math.sin(frame / 40), [-1, 1], [80, 20]);

  // Color shifting palette over 450 frames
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

  const color3 = interpolateColors(
    frame / durationInFrames,
    [0, 0.33, 0.66, 1],
    ["#7928ca", "#00dfd8", "#ff007f", "#7928ca"]
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#050510",
        overflow: "hidden",
      }}
    >
      {/* Primary Radial Blob */}
      <div
        style={{
          position: "absolute",
          width: 1400,
          height: 1400,
          borderRadius: "50%",
          left: `${x1}%`,
          top: `${y1}%`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${color1} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(80px)",
          opacity: 0.85,
        }}
      />

      {/* Secondary Radial Blob */}
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          borderRadius: "50%",
          left: `${x2}%`,
          top: `${y2}%`,
          transform: "translate(-50%, -50%)",
          background: `radial-gradient(circle, ${color2} 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(90px)",
          opacity: 0.8,
        }}
      />

      {/* Accent Glowing Center Blob */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${1 + Math.sin(frame / 20) * 0.15})`,
          background: `radial-gradient(circle, ${color3} 0%, rgba(0,0,0,0) 65%)`,
          filter: "blur(100px)",
          opacity: 0.6,
        }}
      />
    </AbsoluteFill>
  );
};

/* --------------------------------------------------------------
   Helper: Floating Glowing Geometric Particles
   -------------------------------------------------------------- */
const FloatingParticles = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = [
    { x: 15, y: 20, size: 90, color: "#ff007f", speed: 0.8 },
    { x: 80, y: 15, size: 120, color: "#00dfd8", speed: 1.1 },
    { x: 25, y: 75, size: 70, color: "#f9d423", speed: 0.9 },
    { x: 85, y: 70, size: 110, color: "#7928ca", speed: 1.2 },
    { x: 50, y: 85, size: 85, color: "#0070f3", speed: 0.7 },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {particles.map((p, i) => {
        const floatY = Math.sin((frame / 25) * p.speed + i) * 35;
        const floatX = Math.cos((frame / 30) * p.speed + i) * 25;
        const pulse = 1 + Math.sin((frame / 15) + i) * 0.15;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${p.color} 0%, rgba(255,255,255,0) 70%)`,
              transform: `translate(${floatX}px, ${floatY}px) scale(${pulse})`,
              boxShadow: `0 0 30px ${p.color}`,
              opacity: 0.7,
              filter: "blur(8px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/* --------------------------------------------------------------
   Helper: Glassmorphism Hero Card
   -------------------------------------------------------------- */
interface GlassCardProps {
  icon: React.ReactNode;
  badge: string;
  title: string;
  subtitle: string;
  accentColor: string;
}

const GlassCard: React.FC<GlassCardProps> = ({
  icon,
  badge,
  title,
  subtitle,
  accentColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    from: 0.75,
    to: 1,
    config: { damping: 14, stiffness: 120 },
  });

  const opacity = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: { damping: 20, stiffness: 100 },
  });

  const translateY = spring({
    frame,
    fps,
    from: 60,
    to: 0,
    config: { damping: 16, stiffness: 110 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale}) translateY(${translateY}px)`,
        opacity,
        width: 1050,
        padding: "50px 60px",
        borderRadius: 32,
        background: "rgba(255, 255, 255, 0.07)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(255, 255, 255, 0.18)",
        boxShadow: `0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px ${accentColor}33`,
        textAlign: "center",
        color: "white",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 22px",
          borderRadius: 100,
          background: "rgba(255, 255, 255, 0.12)",
          border: `1px solid ${accentColor}66`,
          color: "#ffffff",
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          marginBottom: 28,
        }}
      >
        {icon}
        <span>{badge}</span>
      </div>

      {/* Main Title */}
      <h1
        style={{
          fontSize: 72,
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: "-0.03em",
          margin: "0 0 20px 0",
          background: `linear-gradient(135deg, #ffffff 0%, ${accentColor} 100%)`,
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))",
        }}
      >
        {title}
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: 28,
          fontWeight: 500,
          color: "rgba(255, 255, 255, 0.85)",
          margin: 0,
          lineHeight: 1.4,
        }}
      >
        {subtitle}
      </p>
    </div>
  );
};

/* --------------------------------------------------------------
   Main Composition (15 Seconds = 450 frames @ 30fps)
   -------------------------------------------------------------- */
export const Colorful15s = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      {/* Background & Particles */}
      <GradientMeshBackground />
      <FloatingParticles />

      {/* Scene 1: 0 - 150 frames (0s - 5s) */}
      <Sequence from={0} durationInFrames={150}>
        <GlassCard
          icon={<Palette size={24} color="#ff007f" />}
          badge="Vibrant Visuals"
          title="Dynamic Mesh Colors"
          subtitle="Built with real-time gradient math & spring physics"
          accentColor="#ff007f"
        />
      </Sequence>

      {/* Scene 2: 150 - 300 frames (5s - 10s) */}
      <Sequence from={150} durationInFrames={150}>
        <GlassCard
          icon={<Zap size={24} color="#00dfd8" />}
          badge="Fluid Physics"
          title="Smooth Kinetic Motion"
          subtitle="Powered by Remotion 4 spring animations & interpolations"
          accentColor="#00dfd8"
        />
      </Sequence>

      {/* Scene 3: 300 - 450 frames (10s - 15s) */}
      <Sequence from={300} durationInFrames={150}>
        <GlassCard
          icon={<Sparkles size={24} color="#f9d423" />}
          badge="Studio Quality"
          title="1080p 60fps Ready"
          subtitle="Autonomous AI video generation studio engine"
          accentColor="#f9d423"
        />
      </Sequence>

      {/* Top Header Bar */}
      <div
        style={{
          position: "absolute",
          top: 40,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
          fontFamily: "system-ui, sans-serif",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, fontWeight: 800 }}>
          <Flame size={30} color="#ff007f" />
          <span>COLORFUL 15S</span>
        </div>
        <div style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", fontWeight: 600 }}>
          00:{Math.floor(frame / fps).toString().padStart(2, "0")} / 00:15
        </div>
      </div>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 6,
          background: "linear-gradient(90deg, #ff007f, #00dfd8, #f9d423)",
          width: `${(frame / durationInFrames) * 100}%`,
          boxShadow: "0 0 15px #00dfd8",
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};
