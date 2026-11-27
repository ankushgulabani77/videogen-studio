import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

export interface DreamsUntoldEndScreenProps {
  durationInFrames?: number;
}

/**
 * DreamsUntoldEndScreen
 * Master broadcast end screen with Dreams Untold official channel logo,
 * verified status, interactive cursor subscribe click, and YouTube end-screen safe zones.
 */
export const DreamsUntoldEndScreen: React.FC<DreamsUntoldEndScreenProps> = ({
  durationInFrames = 240,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring
  const enterScale = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90, mass: 1.0 },
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Breathing pulse for channel emblem
  const pulseScale = 1 + Math.sin(frame * 0.08) * 0.02;

  // Interactive Subscribe click (frame 45 to 55)
  const isSubscribed = frame >= 50;
  const subBtnSquash =
    frame >= 46 && frame <= 54
      ? interpolate(frame, [46, 50, 54], [1.0, 0.90, 1.0])
      : 1.0;

  // Interactive Bell ring (frame 70 to 100)
  const isBellActive = frame >= 80;
  const bellRingAngle =
    frame >= 72
      ? Math.sin((frame - 72) * 1.8) * 18 * Math.exp(-(frame - 72) * 0.10)
      : 0;

  // Soundwave ripple
  const waveProgress = frame >= 72 ? (frame - 72) / 28 : 0;
  const waveRadius = interpolate(waveProgress, [0, 1], [20, 65], {
    extrapolateRight: "clamp",
  });
  const waveOpacity = interpolate(
    waveProgress,
    [0, 0.25, 1],
    [0, 0.8, 0],
    { extrapolateRight: "clamp" }
  );

  // Cursor trajectory (glides in from bottom right, clicks subscribe, moves to bell, glides away)
  const cursorX = interpolate(
    frame,
    [10, 46, 50, 68, 74, 105],
    [350, 60, 60, 190, 190, 420],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const cursorY = interpolate(
    frame,
    [10, 46, 50, 68, 74, 105],
    [180, 26, 26, 26, 26, 200],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const cursorOpacity = interpolate(
    frame,
    [10, 22, 95, 110],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 100px",
        pointerEvents: "none",
        zIndex: 90,
        backgroundColor: "rgba(5, 7, 13, 0.65)",
        backdropFilter: "blur(12px)",
        opacity,
      }}
    >
      {/* LEFT COLUMN: Official Channel Emblem, Name & Subscribe Button */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
          transform: `scale(${enterScale})`,
          maxWidth: 680,
        }}
      >
        {/* Top Eyebrow Tag */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            border: "1px solid rgba(239, 68, 68, 0.4)",
            borderRadius: 8,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#EF4444",
              boxShadow: "0 0 10px #EF4444",
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace",
              color: "#EF4444",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            END TRANSMISSION · JOIN THE MISSION
          </span>
        </div>

        {/* Channel Identity Row */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {/* Circular Channel Logo with Pulse */}
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              overflow: "hidden",
              border: "3px solid rgba(255, 255, 255, 0.25)",
              boxShadow: "0 0 35px rgba(239, 68, 68, 0.35), 0 20px 40px rgba(0, 0, 0, 0.8)",
              transform: `scale(${pulseScale})`,
              flexShrink: 0,
              backgroundColor: "#05070D",
            }}
          >
            <Img
              src={staticFile("logo.png")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
                  color: "#FFFFFF",
                  fontSize: 44,
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                DREAMS UNTOLD
              </span>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#38BDF8">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            <span
              style={{
                fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace",
                color: "#94A3B8",
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: "0.10em",
                textTransform: "uppercase",
              }}
            >
              @Dreamsuntoldyt · FORENSIC AEROSPACE INVESTIGATIONS
            </span>
          </div>
        </div>

        {/* Narrative Mission Statement */}
        <p
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            color: "#CBD5E1",
            fontSize: 20,
            lineHeight: 1.5,
            margin: 0,
            fontWeight: 500,
          }}
        >
          No corporate press releases. No AI-hallucinated hype. Strictly raw telemetry, engineering first-principles, and authentic primary-source investigations.
        </p>

        {/* Interactive Subscribe Container */}
        <div style={{ position: "relative", marginTop: 8 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              backgroundColor: "rgba(10, 15, 25, 0.94)",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderRadius: 14,
              padding: "12px 24px",
              boxShadow: "0 20px 45px rgba(0, 0, 0, 0.7)",
            }}
          >
            {/* Red Subscribe Button */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                backgroundColor: isSubscribed
                  ? "rgba(255, 255, 255, 0.08)"
                  : "#EF4444",
                border: isSubscribed
                  ? "1px solid rgba(255, 255, 255, 0.18)"
                  : "1px solid rgba(255, 255, 255, 0.35)",
                padding: "12px 28px",
                borderRadius: 10,
                transform: `scale(${subBtnSquash})`,
                transition: "background-color 0.15s ease, border-color 0.15s ease",
                boxShadow: isSubscribed
                  ? "none"
                  : "0 8px 24px rgba(239, 68, 68, 0.5)",
              }}
            >
              <span
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  color: "#FFFFFF",
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {isSubscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
              </span>
            </div>

            {/* Bell Icon & Soundwave */}
            <div
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                borderRadius: "50%",
                backgroundColor: isBellActive
                  ? "rgba(245, 158, 11, 0.16)"
                  : "rgba(255, 255, 255, 0.06)",
                border: `1px solid ${
                  isBellActive
                    ? "rgba(245, 158, 11, 0.5)"
                    : "rgba(255, 255, 255, 0.12)"
                }`,
              }}
            >
              {/* Ripple Wave */}
              {isBellActive && (
                <div
                  style={{
                    position: "absolute",
                    width: waveRadius * 2,
                    height: waveRadius * 2,
                    borderRadius: "50%",
                    border: "2px solid #F59E0B",
                    opacity: waveOpacity,
                    pointerEvents: "none",
                  }}
                />
              )}

              <div
                style={{
                  transform: `rotate(${bellRingAngle}deg)`,
                  transformOrigin: "top center",
                }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill={isBellActive ? "#F59E0B" : "#CBD5E1"}
                >
                  <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Animated Cursor */}
          <div
            style={{
              position: "absolute",
              left: cursorX,
              top: cursorY,
              opacity: cursorOpacity,
              zIndex: 100,
              pointerEvents: "none",
              filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.85))",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M4 0l16 12.279-6.951 1.17 4.325 8.817-3.596 1.734-4.35-8.879-5.428 5.428z" />
            </svg>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: YouTube End Screen Video Placeholder Card (16:9 safe zone) */}
      <div
        style={{
          width: 580,
          height: 326,
          borderRadius: 16,
          backgroundColor: "rgba(10, 15, 25, 0.82)",
          border: "2px dashed rgba(255, 255, 255, 0.25)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          padding: 24,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.8)",
          transform: `scale(${enterScale})`,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#38BDF8">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
        <div style={{ textAlign: "center" }}>
          <span
            style={{
              fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
              color: "#F8FAFC",
              fontSize: 22,
              fontWeight: 800,
              display: "block",
            }}
          >
            NEXT INVESTIGATION
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace",
              color: "#94A3B8",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginTop: 6,
              display: "block",
            }}
          >
            YOUTUBE END-SCREEN INTERACTIVE ELEMENT
          </span>
        </div>
      </div>
    </div>
  );
};
