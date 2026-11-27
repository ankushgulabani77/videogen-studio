import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

// ======================
// CONFIGURATION
// ======================
export const CONFIG = {
  fps: 30,
  durationInSeconds: 10,
  totalFrames: 300,
  canvas: { width: 1920, height: 1080, backgroundColor: "#0B0E14" },
};

// ======================
// MAIN COMPONENT
// ======================
export const MetaAdAnimation = () => {
  const currentFrame = useCurrentFrame();
  const progress = currentFrame / CONFIG.totalFrames; // 0 to 1

  // ======================
  // TIMELINE HELPERS (2-sec blocks)
  // ======================
  const getSegmentProgress = (startSec: number, endSec: number) => {
    const startFrame = startSec * CONFIG.fps;
    const endFrame = endSec * CONFIG.fps;
    if (currentFrame < startFrame) return 0;
    if (currentFrame > endFrame) return 1;
    return (currentFrame - startFrame) / (endFrame - startFrame);
  };

  // ======================
  // LEFT PANEL: Ad Saturation (Frames 0-120)
  // ======================
  const saturation = interpolate(
    getSegmentProgress(0, 4), // 0-4s (frames 0-120)
    [0, 1],
    [60, 85] // 60% → 85%
  );
  const saturationBadge = `AD RATIO: ${Math.round(saturation)}%`;

  // Red glowing connector (appears at 2s+, peaks at 4s)
  const connectorOpacity = interpolate(
    getSegmentProgress(2, 4),
    [0, 1],
    [0, 1]
  );

  // ======================
  // CENTER PHONE: Scroll Animation
  // ======================
  const phoneScrollY = interpolate(
    getSegmentProgress(0, 4), // First scroll: 0-2s → 2-4s
    [0, 0.5, 1], // 0-2s: hold, 2-4s: scroll
    [0, 0, -100] // Scroll down 100px
  );
  const secondScrollY = interpolate(
    getSegmentProgress(6, 8), // Second scroll: 6-8s
    [0, 1],
    [0, -150] // Scroll further for Meta AI ad
  );
  const totalPhoneScroll = phoneScrollY + secondScrollY;

  // ======================
  // RIGHT GRAPH: Camera Zoom & Data Streams (Frames 60-240)
  // ======================
  // Camera zoom: 1.0 → 1.6 (4s-6s) → back to 1.0 (6s-8s)
  const graphScale = interpolate(
    getSegmentProgress(4, 8),
    [0, 0.5, 1],
    [1, 1.6, 1] // Zoom in then out
  );

  // Data stream animation (cyan particles flowing)
  const streamProgress = interpolate(
    getSegmentProgress(4, 6), // Only animate during zoom-in (4s-6s)
    [0, 1],
    [0, 1000] // strokeDashoffset range
  );

  // ======================
  // RENDER
  // ======================
  return (
    <div style={{ ...CONFIG.canvas, position: "relative", overflow: "hidden" }}>
      <style>{`
        @keyframes dash {
          to { stroke-dashoffset: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.2; }
        }
      `}</style>
      
      {/* LEFT PANEL */}
      <div 
        style={{ 
          position: "absolute", 
          left: 50, 
          top: 100, 
          width: 400, 
          color: "#00F5FF", 
          textShadow: "0 0 10px rgba(0, 245, 255, 0.5)"
        }}
      >
        <h2>Ad Saturation</h2>
        <div style={{ 
          height: 20, 
          background: "rgba(20, 30, 50, 0.5)", 
          borderRadius: 10,
          overflow: "hidden",
          margin: "10px 0"
        }}>
          <div 
            style={{ 
              width: `${saturation}%`, 
              height: "100%", 
              background: `linear-gradient(90deg, #00F5FF, #FF006E)`,
              boxShadow: `0 0 15px rgba(255, 0, 110, 0.7)`
            }}
          />
        </div>
        <div>{saturationBadge}</div>
        {/* Organic Visibility text (fades in at 2s) */}
        <div 
          style={{ 
            opacity: interpolate(getSegmentProgress(2, 3), [0, 1], [0, 1]),
            color: "#FF006E",
            marginTop: "10px"
          }}
        >
          Organic Visibility: Deprioritized
        </div>
        {/* Red connector line (from phone to chart) */}
        <div 
          style={{ 
            position: "absolute",
            left: 450, 
            top: 200 + totalPhoneScroll, // Start from phone position
            width: 2, 
            height: 100, 
            background: "linear-gradient(to bottom, transparent, #FF006E)",
            opacity: connectorOpacity,
            pointerEvents: "none",
            filter: "drop-shadow(0 0 5px rgba(255, 0, 110, 0.8))"
          }}
        />
      </div>

      {/* CENTER PHONE */}
      <div 
        style={{ 
          position: "absolute", 
          left: 'calc(50% - 150px)', 
          top: 150, 
          width: 300, 
          height: 500,
          background: "#1A1E29",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 0 20px rgba(0, 245, 255, 0.3)"
        }}
      >
        {/* Phone frame (simplified) */}
        <div style={{ 
          position: "relative", 
          width: "100%", 
          height: "100%", 
          background: "#0B0E14",
          padding: "20px"
        }}>
          {/* Scrollable feed container */}
          <div 
            style={{ 
              transform: `translateY(${totalPhoneScroll}px)`, 
              transition: "transform 0.1s ease-out"
            }}
          >
            {/* Feed items - replace with your actual UI */}
            <div style={{ 
              height: 80, 
              background: "rgba(255,255,255,0.05)", 
              marginBottom: 10,
              borderRadius: 8
            }}>
              <div style={{ 
                color: "#00F5FF", 
                padding: "10px"
              }}>
                Sponsored: Meta AI Post
              </div>
            </div>
            {/* Second sponsored ad (Ray-Ban Meta) visible after first scroll */}
            {getSegmentProgress(0, 2) > 0.5 && (
              <div style={{ 
                height: 80, 
                background: "rgba(255,255,255,0.05)", 
                marginBottom: 10,
                borderRadius: 8
              }}>
                <div style={{ 
                  color: "#FF006E", 
                  padding: "10px"
                }}>
                  Sponsored: Ray-Ban Meta
                </div>
              </div>
            )}
            {/* Third ad (Meta AI Workshops) visible after second scroll */}
            {getSegmentProgress(6, 8) > 0.5 && (
              <div style={{ 
                height: 80, 
                background: "rgba(255,255,255,0.05)", 
                marginBottom: 10,
                borderRadius: 8
              }}>
                <div style={{ 
                  color: "#00F5FF", 
                  padding: "10px"
                }}>
                  Sponsored: Meta AI Workshops
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT GRAPH */}
      <div 
        style={{ 
          position: "absolute", 
          right: 50, 
          top: 100, 
          width: 500, 
          height: 400,
          transform: `scale(${graphScale})`,
          transformOrigin: "center",
          filter: `drop-shadow(0 0 ${10 * graphScale}px rgba(0, 245, 255, 0.3))`
        }}
      >
        {/* Node graph (simplified SVG) */}
        <svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 500 400"
          style={{ 
            background: "rgba(11, 14, 20, 0.5)", 
            borderRadius: 12
          }}
        >
          {/* User Interest Node (left) */}
          <circle 
            cx="50" 
            cy="200" 
            r="20" 
            fill="#00F5FF"
            style={{ 
              filter: "drop-shadow(0 0 5px rgba(0, 245, 255, 0.7))"
            }}
          />
          {/* Organic Content Node (center) */}
          <circle 
            cx="200" 
            cy="200" 
            r="20" 
            fill="#00F5FF"
            style={{ 
              filter: "drop-shadow(0 0 5px rgba(0, 245, 255, 0.7))"
            }}
          />
          {/* AD REVENUE MAXIMIZATION Node (right) */}
          <circle 
            cx="350" 
            cy="200" 
            r="25" 
            fill="#FF006E"
            style={{ 
              filter: "drop-shadow(0 0 8px rgba(255, 0, 110, 0.8))"
            }}
          />

          {/* Animated data streams (User → Organic → Revenue) */}
          <path 
            d="M 50 200 C 125 150, 175 250, 200 200" 
            stroke="#00F5FF"
            strokeWidth="3"
            fill="none"
            style={{ 
              strokeDasharray: "10, 10",
              strokeDashoffset: streamProgress,
              animation: `dash 2s linear infinite`,
              filter: "drop-shadow(0 0 3px rgba(0, 245, 255, 0.6))"
            }}
          />
          <path 
            d="M 200 200 C 275 150, 325 250, 350 200" 
            stroke="#00F5FF"
            strokeWidth="3"
            fill="none"
            style={{ 
              strokeDasharray: "10, 10",
              strokeDashoffset: streamProgress,
              animation: `dash 2s linear infinite`,
              filter: "drop-shadow(0 0 3px rgba(0, 245, 255, 0.6))"
            }}
          />
        </svg>

        {/* Technical Breakdown Card (fades in during zoom-in) */}
        <div 
          style={{ 
            position: "absolute",
            bottom: -80,
            left: 50,
            width: 400,
            background: "rgba(11, 14, 20, 0.7)",
            borderRadius: 12,
            padding: "15px",
            color: "#00F5FF",
            opacity: interpolate(getSegmentProgress(4, 5), [0, 1], [0, 1]),
            pointerEvents: "none",
            backdropFilter: "blur(5px)",
            border: "1px solid rgba(0, 245, 255, 0.3)"
          }}
        >
          <div>Data Flow: User Interest → Organic Content → Ad Revenue</div>
          <div>Optimal Saturation: 85% (Beyond this, engagement drops)</div>
        </div>
      </div>

      {/* Neon pulse overlay (final state) */}
      <div 
        style={{ 
          position: "absolute", 
          inset: 0,
          pointerEvents: "none",
          background: `radial-gradient(circle at 50% 50%, 
            transparent 0%, 
            transparent 40%, 
            rgba(0, 245, 255, 0.05) 50%, 
            transparent 60%)`,
          animation: "pulse 3s ease-in-out infinite"
        }}
      />
    </div>
  );
};
