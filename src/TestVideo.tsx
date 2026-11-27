import React from "react";
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  interpolateColors,
  spring,
  AbsoluteFill,
} from "remotion";
import { Video, Sparkles } from "lucide-react";

interface TestVideoProps {
  title?: string;
}

export const TestVideo: React.FC<TestVideoProps> = ({ title = "Hello Remotion!" }) => {
  const frame = useCurrentFrame();
  const { width, height, fps, durationInFrames } = useVideoConfig();

  // Animations (Fixed Remotion 4 spring syntax)
  const titleOpacity = spring({
    frame,
    fps,
    config: { damping: 100, stiffness: 100 },
    from: 0,
    to: 1,
  });

  const titleY = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
    from: 100,
    to: 0,
  });

  const bgColor = interpolateColors(
    frame / durationInFrames,
    [0, 0.5, 1],
    ["#1a1a2e", "#16213e", "#0f3460"]
  );


  const pulseScale = spring({
    frame: frame % 60,
    fps,
    config: { damping: 10, stiffness: 150 },
    from: 0.8,
    to: 1.2,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      {/* Animated Background Circles */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            borderRadius: "50%",
            border: `2px solid rgba(255,255,255,${0.1 * (i + 1)})`,
            width: interpolate(frame / durationInFrames, [0, 1], [100, width * 2]),
            height: interpolate(frame / durationInFrames, [0, 1], [100, width * 2]),
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            opacity: interpolate(frame / durationInFrames, [0, 0.8, 1], [0.5, 0.3, 0]),
          }}
        />
      ))}

      {/* Main Content */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            letterSpacing: "-0.02em",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          <Sparkles size={70} color="#667eea" />
          {title}
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: 24,
            opacity: titleOpacity,
            color: "rgba(255,255,255,0.8)",
          }}
        >
          Built with Remotion 🎬
        </div>

        {/* Pulsing Icon */}
        <div
          style={{
            marginTop: 40,
            transform: `scale(${pulseScale})`,
            display: "inline-block",
          }}
        >
          <Video size={60} color="#667eea" />
        </div>

        {/* Frame Counter */}
        <div style={{ marginTop: 60, fontSize: 18, color: "rgba(255,255,255,0.5)" }}>
          Frame: {frame} / {durationInFrames} | {fps}fps
        </div>
      </div>

      {/* Progress Bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 4,
          background: "linear-gradient(90deg, #667eea, #764ba2)",
          width: `${(frame / durationInFrames) * 100}%`,
        }}
      />
    </AbsoluteFill>
  );
};
