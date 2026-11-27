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

export interface DreamsUntoldHookSubscribeBadgeProps {
  durationInFrames?: number;
}

/**
 * DreamsUntoldHookSubscribeBadge
 * Tactical broadcast channel logo & interactive subscribe reminder.
 * Appears during the hook (Scene 002) with Disney spring physics,
 * official channel logo, cursor click, and bell notification.
 */
export const DreamsUntoldHookSubscribeBadge: React.FC<
  DreamsUntoldHookSubscribeBadgeProps
> = ({ durationInFrames = 150 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring physics (frames 0 to 20)
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120, mass: 0.9 },
  });

  // Exit interpolation (last 15 frames)
  const exitStart = Math.max(0, durationInFrames - 15);
  const exitProgress = interpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) }
  );

  const opacity = interpolate(enterSpring, [0, 1], [0, 1]) * (1 - exitProgress);
  const translateY = interpolate(enterSpring, [0, 1], [-25, 0]) - exitProgress * 25;
  const scale = interpolate(enterSpring, [0, 1], [0.94, 1.0]);

  // Interactive Subscribe click (frame 45 to 55)
  const isSubscribed = frame >= 50;
  const subBtnScale =
    frame >= 46 && frame <= 54
      ? interpolate(frame, [46, 50, 54], [1.0, 0.90, 1.0])
      : 1.0;

  // Bell ring animation between frame 65 and 95
  const bellFrame = frame - 65;
  const isBellActive = frame >= 75;
  const bellRingAngle =
    bellFrame >= 0 && bellFrame <= 30
      ? Math.sin(bellFrame * 0.9) * Math.max(0, (30 - bellFrame) / 30) * 18
      : 0;

  // Simulated cursor glide
  const cursorX = interpolate(
    frame,
    [15, 48, 52, 70, 75, 95],
    [320, 240, 240, 290, 290, 360],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const cursorY = interpolate(
    frame,
    [15, 48, 52, 70, 75, 95],
    [120, 42, 42, 42, 42, 120],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
  );
  const cursorOpacity = interpolate(
    frame,
    [15, 25, 90, 100],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <div
      style={{
        position: "absolute",
        top: 100,
        right: 64,
        pointerEvents: "none",
        zIndex: 90,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: "top right",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          backgroundColor: "rgba(10, 15, 25, 0.94)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderLeft: "4px solid #EF4444",
          borderRadius: 14,
          padding: "12px 24px",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
          position: "relative",
          minWidth: 420,
        }}
      >
        {/* Official Channel Logo */}
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            overflow: "hidden",
            border: "2px solid rgba(255, 255, 255, 0.28)",
            boxShadow: "0 0 16px rgba(239, 68, 68, 0.25)",
            flexShrink: 0,
            backgroundColor: "#05070D",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>

        {/* Channel Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontFamily: "'Space Grotesk', 'Inter', system-ui, sans-serif",
                color: "#F8FAFC",
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "-0.01em",
              }}
            >
              DREAMS UNTOLD
            </span>
            {/* Verified Check Badge */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#38BDF8">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
          <span
            style={{
              fontFamily: "'JetBrains Mono', 'Cascadia Code', monospace",
              color: "#94A3B8",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            @Dreamsuntoldyt · FORENSIC AEROSPACE
          </span>
        </div>

        {/* Subscribe Action Button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            backgroundColor: isSubscribed
              ? "rgba(255, 255, 255, 0.08)"
              : "#EF4444",
            border: isSubscribed
              ? "1px solid rgba(255, 255, 255, 0.18)"
              : "1px solid rgba(255, 255, 255, 0.3)",
            padding: "8px 16px",
            borderRadius: 8,
            transform: `scale(${subBtnScale})`,
            transition: "background-color 0.15s ease, border-color 0.15s ease",
            boxShadow: isSubscribed
              ? "none"
              : "0 4px 16px rgba(239, 68, 68, 0.4)",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              color: "#FFFFFF",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {isSubscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
          </span>

          {/* Bell Icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `rotate(${bellRingAngle}deg)`,
              transformOrigin: "top center",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={isBellActive ? "#F59E0B" : "rgba(255,255,255,0.7)"}
            >
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
            </svg>
          </div>
        </div>

        {/* Animated Flying Cursor Pointer */}
        <div
          style={{
            position: "absolute",
            left: cursorX,
            top: cursorY,
            opacity: cursorOpacity,
            zIndex: 100,
            pointerEvents: "none",
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.8))",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
            <path d="M4 0l16 12.279-6.951 1.17 4.325 8.817-3.596 1.734-4.35-8.879-5.428 5.428z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
