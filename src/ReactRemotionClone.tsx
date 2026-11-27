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
import { Play, Bell, Sparkles } from "lucide-react";

/* ==============================================================================
   BACKGROUND: Tech Perspective Grid with Floating Sparkles
   ============================================================================== */
const TechGridBackground: React.FC<{ lightMode?: boolean }> = ({ lightMode = false }) => {
  const frame = useCurrentFrame();

  const gridY = (frame * 1.5) % 40;
  const gridX = (frame * 0.8) % 40;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: lightMode ? "#e2e8f0" : "#090d16",
        overflow: "hidden",
      }}
    >
      {/* Grid Pattern */}
      <div
        style={{
          position: "absolute",
          inset: -100,
          backgroundImage: lightMode
            ? `linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)`
            : `linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          transform: `perspective(600px) rotateX(25deg) translate(${gridX}px, ${gridY}px)`,
        }}
      />

      {/* Radial Vignette Gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: lightMode
            ? "radial-gradient(circle at center, rgba(255,255,255,0.4) 0%, rgba(226,232,240,0.9) 100%)"
            : "radial-gradient(circle at center, rgba(14, 23, 42, 0.2) 0%, rgba(9, 13, 22, 0.95) 100%)",
        }}
      />

      {/* Corner Sparkle Icon */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          right: 80,
          opacity: 0.6 + Math.sin(frame / 10) * 0.3,
          transform: `scale(${1 + Math.sin(frame / 12) * 0.15})`,
        }}
      >
        <Sparkles size={36} color={lightMode ? "#94a3b8" : "#38bdf8"} />
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 1: 3D "REACT + REMOTION" Title (Frames 0 - 60)
   ============================================================================== */
const Scene1_Title: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    from: 0.7,
    to: 1,
    config: { damping: 15, stiffness: 90 },
  });

  const titleY = spring({
    frame,
    fps,
    from: 40,
    to: 0,
    config: { damping: 16, stiffness: 100 },
  });

  const titleRotateX = interpolate(frame, [0, 60], [20, 10]);
  const titleRotateY = interpolate(frame, [0, 60], [-15, -5]);

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <TechGridBackground />

      <div
        style={{
          perspective: 1000,
          transformStyle: "preserve-3d",
          transform: `scale(${titleScale}) translateY(${titleY}px) rotateX(${titleRotateX}deg) rotateY(${titleRotateY}deg)`,
          textAlign: "center",
          fontFamily: "'Anton', 'Arial Black', sans-serif",
          textTransform: "uppercase",
          userSelect: "none",
        }}
      >
        {/* Line 1: REACT + */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            letterSpacing: "0.04em",
            color: "#e0f2fe",
            textShadow: `
              1px 1px 0px #0284c7,
              2px 2px 0px #0284c7,
              3px 3px 0px #0284c7,
              4px 4px 0px #0284c7,
              5px 5px 0px #0369a1,
              6px 6px 12px rgba(0,0,0,0.6)
            `,
          }}
        >
          REACT +
        </div>

        {/* Line 2: REMOTION */}
        <div
          style={{
            fontSize: 110,
            fontWeight: 900,
            letterSpacing: "0.04em",
            color: "#38bdf8",
            marginTop: -10,
            textShadow: `
              1px 1px 0px #0284c7,
              2px 2px 0px #0284c7,
              3px 3px 0px #0284c7,
              4px 4px 0px #0284c7,
              5px 5px 0px #0369a1,
              6px 6px 16px rgba(56, 189, 248, 0.4)
            `,
          }}
        >
          REMOTION
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 2: Floating 3D Metric Stats Grid (Frames 60 - 108)
   ============================================================================== */
const Scene2_Metrics: React.FC = () => {
  const frame = useCurrentFrame();

  const panX = interpolate(frame, [0, 48], [-40, 40]);
  const panY = interpolate(frame, [0, 48], [20, -20]);

  const metrics = [
    { text: "100%", sub: "PROGRAMMATIC", gradient: "linear-gradient(135deg, #ec4899, #3b82f6)", x: -280, y: -120, z: 50 },
    { text: "65 FPS", sub: "", gradient: "linear-gradient(135deg, #f97316, #10b981)", x: 100, y: -40, z: 120 },
    { text: "80 FPS", sub: "", gradient: "linear-gradient(135deg, #a855f7, #3b82f6)", x: 260, y: 140, z: 80 },
    { text: "79%", sub: "INTERACTIVE", gradient: "linear-gradient(135deg, #e11d48, #818cf8)", x: -200, y: 120, z: 90 },
    { text: "73 FPS", sub: "", gradient: "linear-gradient(135deg, #ffffff, #cbd5e1)", x: 40, y: 220, z: 30 },
    { text: "50 FPS", sub: "", gradient: "linear-gradient(135deg, #f59e0b, #6366f1)", x: 240, y: -160, z: 40 },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <TechGridBackground />

      <div
        style={{
          perspective: 1200,
          transformStyle: "preserve-3d",
          transform: `rotateX(15deg) rotateY(-12deg) translate(${panX}px, ${panY}px)`,
          position: "relative",
          width: 800,
          height: 500,
        }}
      >
        {metrics.map((m, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `calc(50% + ${m.x}px)`,
              top: `calc(50% + ${m.y}px)`,
              transform: `translate3d(-50%, -50%, ${m.z}px)`,
              fontFamily: "system-ui, sans-serif",
              textAlign: "center",
              userSelect: "none",
            }}
          >
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                letterSpacing: "-0.02em",
                background: m.gradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
              }}
            >
              {m.text}
            </div>
            {m.sub && (
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#ffffff",
                  letterSpacing: "0.1em",
                  marginTop: -4,
                }}
              >
                {m.sub}
              </div>
            )}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 3: Code Editor + Video Player Split-Screen (Frames 108 - 156)
   ============================================================================== */
const Scene3_CodeAndPlayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideInLeft = spring({ frame, fps, from: -100, to: 0, config: { damping: 18, stiffness: 120 } });
  const slideInRight = spring({ frame, fps, from: 100, to: 0, config: { damping: 18, stiffness: 120 } });

  const progressPct = interpolate(frame, [0, 48], [25, 85]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#090d16",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        padding: "0 60px",
      }}
    >
      <TechGridBackground />

      {/* LEFT: Code Editor Window */}
      <div
        style={{
          flex: 1,
          maxWidth: 540,
          background: "#0f172a",
          borderRadius: 16,
          border: "1px solid rgba(255, 255, 255, 0.12)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          padding: 24,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          fontSize: 14,
          lineHeight: 1.7,
          color: "#e2e8f0",
          transform: `translateX(${slideInLeft}px)`,
          zIndex: 2,
        }}
      >
        <div style={{ color: "#ec4899" }}>&lt;div class="programmatic"&gt; &#123;</div>
        <div style={{ paddingLeft: 20, color: "#38bdf8" }}>
          return &lt;<span style={{ color: "#f43f5e" }}>Composition</span>
        </div>
        <div style={{ paddingLeft: 40, color: "#34d399" }}>
          id=<span style={{ color: "#fbbf24" }}>"programmatic"</span>
        </div>
        <div style={{ paddingLeft: 40, color: "#34d399" }}>
          fps=&#123;<span style={{ color: "#f472b6" }}>60</span>&#125;
        </div>
        <div style={{ paddingLeft: 20, color: "#38bdf8" }}>/&gt;</div>
        <div style={{ color: "#ec4899" }}>&#125;</div>

        <div style={{ marginTop: 16, color: "#ec4899" }}>
          &lt;div class=<span style={{ color: "#fbbf24" }}>"react-video"</span>&gt;
        </div>
        <div style={{ paddingLeft: 20, color: "#38bdf8" }}>
          const frame = <span style={{ color: "#f472b6" }}>useCurrentFrame()</span>;
        </div>
        <div style={{ paddingLeft: 20, color: "#38bdf8" }}>
          return <span style={{ color: "#34d399" }}>useFlow("length");</span>
        </div>
        <div style={{ color: "#ec4899" }}>&lt;/div&gt;</div>
      </div>

      {/* RIGHT: Modern Video Player UI Window */}
      <div
        style={{
          flex: 1,
          maxWidth: 540,
          background: "#020617",
          borderRadius: 16,
          border: "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.7), 0 0 30px rgba(56, 189, 248, 0.15)",
          overflow: "hidden",
          transform: `translateX(${slideInRight}px)`,
          zIndex: 2,
        }}
      >
        {/* Window Bar */}
        <div
          style={{
            padding: "12px 16px",
            background: "#0f172a",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            gap: 8,
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#eab308" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#22c55e" }} />
        </div>

        {/* Video Canvas Area with Wave Graph */}
        <div
          style={{
            height: 240,
            background: "linear-gradient(180deg, #090d16 0%, #020617 100%)",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Animated Cyan Wave Chart */}
          <svg width="100%" height="160" viewBox="0 0 500 160" preserveAspectRatio="none">
            <path
              d="M0 120 Q 80 40, 160 90 T 320 50 T 500 80 L 500 160 L 0 160 Z"
              fill="url(#cyanGrad)"
              opacity="0.6"
            />
            <path
              d="M0 120 Q 80 40, 160 90 T 320 50 T 500 80"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="4"
            />
            <defs>
              <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center Play Button Overlay */}
          <div
            style={{
              position: "absolute",
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: "rgba(255, 255, 255, 0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 20px rgba(56, 189, 248, 0.5)",
            }}
          >
            <Play size={28} color="#0f172a" style={{ marginLeft: 4 }} />
          </div>
        </div>

        {/* Controls Bar */}
        <div style={{ padding: "16px 20px", background: "#0f172a" }}>
          {/* Scrubber Bar */}
          <div
            style={{
              height: 6,
              background: "rgba(255,255,255,0.15)",
              borderRadius: 3,
              position: "relative",
              marginBottom: 12,
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progressPct}%`,
                background: "#38bdf8",
                borderRadius: 3,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `${progressPct}%`,
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "#ffffff",
                boxShadow: "0 0 8px #38bdf8",
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.7)", fontSize: 13, fontFamily: "sans-serif" }}>
            <span>0:08 / 0:10</span>
            <span>1080p HD</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 4: Grid of Floating iPhone Mockups (Frames 156 - 204)
   ============================================================================== */
const Scene4_PhoneGrid: React.FC = () => {
  const frame = useCurrentFrame();

  const gridY = interpolate(frame, [0, 48], [40, -40]);

  const phones = [
    { x: -380, title: "Analytics", dark: false, accent: "#ef4444" },
    { x: -190, title: "Dashboard", dark: true, accent: "#38bdf8" },
    { x: 0, title: "Social Stream", dark: true, accent: "#10b981" },
    { x: 190, title: "Live Metrics", dark: false, accent: "#6366f1" },
    { x: 380, title: "Feed", dark: true, accent: "#ec4899" },
  ];

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <TechGridBackground lightMode />

      <div
        style={{
          display: "flex",
          gap: 24,
          transform: `translateY(${gridY}px) perspective(1000px) rotateX(10deg)`,
        }}
      >
        {phones.map((p, i) => (
          <div
            key={i}
            style={{
              width: 170,
              height: 340,
              borderRadius: 32,
              background: p.dark ? "#0f172a" : "#ffffff",
              border: "4px solid #1e293b",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              padding: 14,
              display: "flex",
              flexDirection: "column",
              fontFamily: "system-ui, sans-serif",
              overflow: "hidden",
            }}
          >
            {/* Notch */}
            <div style={{ width: 60, height: 12, background: "#1e293b", borderRadius: 6, margin: "0 auto 14px auto" }} />

            {/* App UI */}
            <div style={{ fontSize: 13, fontWeight: 800, color: p.dark ? "#ffffff" : "#0f172a", marginBottom: 8 }}>
              {p.title}
            </div>

            <div style={{ flex: 1, background: p.dark ? "rgba(255,255,255,0.05)" : "#f8fafc", borderRadius: 12, padding: 10 }}>
              <div style={{ height: 40, background: p.accent, borderRadius: 8, opacity: 0.8, marginBottom: 8 }} />
              <div style={{ height: 8, background: p.dark ? "rgba(255,255,255,0.2)" : "#e2e8f0", borderRadius: 4, width: "70%", marginBottom: 6 }} />
              <div style={{ height: 8, background: p.dark ? "rgba(255,255,255,0.1)" : "#cbd5e1", borderRadius: 4, width: "40%" }} />
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   SCENE 5: Outro Call to Action Card (Frames 204 - 240)
   ============================================================================== */
const Scene5_OutroCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({ frame, fps, from: 0.8, to: 1, config: { damping: 15, stiffness: 120 } });
  const streakRotate = interpolate(frame, [0, 36], [0, 360]);

  return (
    <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
      <TechGridBackground />

      {/* Orbiting Neon Light Streak */}
      <div
        style={{
          position: "absolute",
          width: 520,
          height: 320,
          borderRadius: 40,
          border: "2px solid transparent",
          background: "linear-gradient(135deg, #38bdf8, #ec4899) border-box",
          WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          transform: `rotate(${streakRotate}deg) scale(1.05)`,
          filter: "blur(4px)",
          opacity: 0.8,
        }}
      />

      {/* Glass Card */}
      <div
        style={{
          width: 480,
          padding: "36px 40px",
          borderRadius: 28,
          background: "rgba(15, 23, 42, 0.85)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.15)",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6), 0 0 40px rgba(56, 189, 248, 0.2)",
          transform: `scale(${scale})`,
          textAlign: "center",
          fontFamily: "system-ui, sans-serif",
          zIndex: 2,
        }}
      >
        {/* React Atom Logo Icon */}
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #0284c7, #38bdf8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px auto",
            boxShadow: "0 0 25px rgba(56, 189, 248, 0.6)",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              border: "3px solid #ffffff",
              transform: "rotate(45deg)",
            }}
          />
        </div>

        {/* Buttons Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          {/* YouTube Play Icon */}
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
            }}
          >
            <Play size={20} fill="#ffffff" />
          </div>

          {/* Subscribe Pill Button */}
          <div
            style={{
              padding: "10px 28px",
              borderRadius: 100,
              background: "#ffffff",
              color: "#0f172a",
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "-0.01em",
              boxShadow: "0 4px 15px rgba(255,255,255,0.3)",
            }}
          >
            Subscribe
          </div>

          {/* Notification Bell Icon */}
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
            }}
          >
            <Bell size={20} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ==============================================================================
   MAIN COMPOSITION: 10 Seconds (240 Frames @ 24 FPS)
   ============================================================================== */
export const ReactRemotionClone: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Audio Track */}
      <Audio src={staticFile("sample_audio.mp3")} />

      {/* Scene 1: 0 - 60 frames (0.0s - 2.5s) */}
      <Sequence from={0} durationInFrames={60}>
        <Scene1_Title />
      </Sequence>

      {/* Scene 2: 60 - 108 frames (2.5s - 4.5s) */}
      <Sequence from={60} durationInFrames={48}>
        <Scene2_Metrics />
      </Sequence>

      {/* Scene 3: 108 - 156 frames (4.5s - 6.5s) */}
      <Sequence from={108} durationInFrames={48}>
        <Scene3_CodeAndPlayer />
      </Sequence>

      {/* Scene 4: 156 - 204 frames (6.5s - 8.5s) */}
      <Sequence from={156} durationInFrames={48}>
        <Scene4_PhoneGrid />
      </Sequence>

      {/* Scene 5: 204 - 240 frames (8.5s - 10.0s) */}
      <Sequence from={204} durationInFrames={36}>
        <Scene5_OutroCard />
      </Sequence>
    </AbsoluteFill>
  );
};
