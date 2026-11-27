/**
 * =============================================================================
 * DREAMS UNTOLD — CLAUDE FABLE 5.2 BROADCAST FEED FX & HUD SYSTEM
 * Master Production Standard: Archival / Engineering Lab Broadcast Transitions
 * Inspired by SpaceX Master Standard, Vox, Lemmino & Fireship
 * 
 * Features:
 * 1. 3-Frame Broadcast Optical Sensor Flash / Exposure Blend Sync Lock
 * 2. Tactical Broadcast Feed HUD with Re-Sync Signal Locking State
 * 3. Deterministic Audio Spectrum Visualizer for Unmuted Speech (7-Bar Bus)
 * 4. Tactical Viewfinder Reticles & 16:9 Aerospace Safe Zone Corner Brackets
 * 5. Grounded Matte Physical Drop Shadows & Frosted Glass Backing
 * =============================================================================
 */

import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Master Dreams Untold Palette
export const PALETTE = {
  bg: "#07090E",
  panelBg: "rgba(10, 15, 25, 0.88)",
  cardBorder: "rgba(255, 255, 255, 0.14)",
  redAccent: "#EF4444",
  amberAccent: "#F59E0B",
  cyanAccent: "#38BDF8",
  greenAccent: "#10B981",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
};

/**
 * Calculates smooth cinematic Ken Burns drift across scene lifespan
 */
export const getClaudeCameraTransform = (
  sceneFrame: number,
  sceneDuration: number
) => {
  const scale = interpolate(
    sceneFrame,
    [0, Math.max(1, sceneDuration)],
    [1.0, 1.025],
    {
      extrapolateRight: "clamp",
    }
  );

  return { scale };
};

/**
 * 3-Frame Optical Flash Blend on scene cut
 */
export const ClaudeBroadcastTransitionFX: React.FC<{
  sceneFrame: number;
  sceneDuration: number;
  isUnmuted?: boolean;
}> = ({ sceneFrame, isUnmuted }) => {
  const isIncomingTransition = sceneFrame <= 3;

  if (!isIncomingTransition) {
    return null;
  }

  const flashOpacity = interpolate(sceneFrame, [0, 1, 3], [0.22, 0.10, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 90% 65% at 50% 50%, rgba(255, 255, 255, 0.35) 0%, rgba(56, 189, 248, 0.12) 60%, transparent 100%)`,
          mixBlendMode: "screen",
          opacity: flashOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Tactical Broadcast Viewfinder Reticles & 16:9 Corner Brackets
 */
export const ClaudeBroadcastViewfinderReticles: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
      {/* Top Left Corner */}
      <div
        style={{
          position: "absolute",
          top: 32,
          left: 40,
          width: 24,
          height: 24,
          borderTop: "2px solid rgba(255, 255, 255, 0.28)",
          borderLeft: "2px solid rgba(255, 255, 255, 0.28)",
        }}
      />
      {/* Top Right Corner */}
      <div
        style={{
          position: "absolute",
          top: 32,
          right: 40,
          width: 24,
          height: 24,
          borderTop: "2px solid rgba(255, 255, 255, 0.28)",
          borderRight: "2px solid rgba(255, 255, 255, 0.28)",
        }}
      />
      {/* Bottom Left Corner */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: 40,
          width: 24,
          height: 24,
          borderBottom: "2px solid rgba(255, 255, 255, 0.28)",
          borderLeft: "2px solid rgba(255, 255, 255, 0.28)",
        }}
      />
      {/* Bottom Right Corner */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          right: 40,
          width: 24,
          height: 24,
          borderBottom: "2px solid rgba(255, 255, 255, 0.28)",
          borderRight: "2px solid rgba(255, 255, 255, 0.28)",
        }}
      />

      {/* Center Subtle Crosshair */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 20,
          height: 20,
          opacity: 0.12,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 9,
            left: 0,
            right: 0,
            height: 2,
            background: "#ffffff",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 9,
            top: 0,
            bottom: 0,
            width: 2,
            background: "#ffffff",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export interface ClaudeBroadcastFeedProps {
  sceneFrame: number;
  item: {
    id: string;
    title?: string;
    badge?: string;
    speaker?: string;
    is_unmuted?: boolean;
    start_frame?: number;
  };
}

/**
 * Tactical Broadcast Feed HUD with Re-Sync Signal Locking State
 * & Live Audio Activity Spectrum
 */
export const ClaudeBroadcastFeedHUD: React.FC<ClaudeBroadcastFeedProps> = ({
  sceneFrame,
  item,
}) => {
  const isSyncing = sceneFrame < 6;
  const isUnmuted = item.is_unmuted;

  // Frame math for deterministic audio spectrum visualizer (7 bars)
  const spectrumBars = useMemo(() => {
    return [0, 1, 2, 3, 4, 5, 6].map((i) => {
      if (!isUnmuted) {
        // Subtle ambient murmur
        return (
          Math.abs(Math.sin((sceneFrame + i * 2.5) * 0.2)) * 0.15 + 0.12
        );
      }
      // High-energy voiceover audio visualizer
      const wave =
        Math.abs(Math.sin((sceneFrame + i * 3.7) * 0.42)) * 0.7 +
        Math.abs(Math.cos((sceneFrame * 0.3 + i * 2.1) * 0.55)) * 0.3;
      return Math.min(1.0, Math.max(0.18, wave));
    });
  }, [sceneFrame, isUnmuted]);

  const channelTag = isUnmuted ? "AUTHENTIC RECORDING" : "HARDWARE ARCHIVE";
  const channelColor = isUnmuted ? PALETTE.redAccent : PALETTE.cyanAccent;

  return (
    <div
      style={{
        position: "absolute",
        top: 36,
        left: 48,
        right: 48,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        zIndex: 40,
        pointerEvents: "none",
        fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif",
      }}
    >
      {/* 1. Left: Feed Channel & Acquisition Badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            background: isUnmuted ? "rgba(22, 10, 12, 0.90)" : "rgba(10, 15, 25, 0.88)",
            backdropFilter: "blur(16px)",
            border: `1px solid ${
              isSyncing
                ? PALETTE.amberAccent
                : isUnmuted
                ? "rgba(239, 68, 68, 0.55)"
                : "rgba(56, 189, 248, 0.35)"
            }`,
            borderRadius: 8,
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.75)",
          }}
        >
          {/* Signal Indicator LED */}
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: isSyncing
                ? PALETTE.amberAccent
                : isUnmuted
                ? PALETTE.redAccent
                : PALETTE.greenAccent,
              boxShadow: `0 0 10px ${
                isSyncing
                  ? PALETTE.amberAccent
                  : isUnmuted
                  ? PALETTE.redAccent
                  : PALETTE.greenAccent
              }`,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <span
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: channelColor,
                textTransform: "uppercase",
              }}
            >
              {isSyncing ? "SIGNAL ACQUIRING..." : channelTag}
            </span>
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: PALETTE.textPrimary,
              }}
            >
              {item.badge || "DIODE LAB TELEMETRY"}
            </span>
          </div>
        </div>

        {/* Speaker or Category Badge */}
        {item.speaker && (
          <div
            style={{
              padding: "10px 18px",
              background: "rgba(10, 15, 25, 0.82)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: 8,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: isUnmuted ? "#FCA5A5" : PALETTE.cyanAccent,
                textTransform: "uppercase",
              }}
            >
              {item.speaker}
            </span>
          </div>
        )}
      </div>

      {/* 2. Center: Tactical Project Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 20px",
          background: "rgba(10, 15, 25, 0.75)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.10)",
          borderRadius: 20,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: "rgba(255, 255, 255, 0.55)",
            textTransform: "uppercase",
          }}
        >
          CLAUDE FABLE 5.2 // AUTONOMOUS HARDWARE
        </span>
      </div>

      {/* 3. Right: Audio Activity Spectrum Bus */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 20px",
            background: isUnmuted ? "rgba(22, 10, 12, 0.90)" : "rgba(10, 15, 25, 0.88)",
            backdropFilter: "blur(14px)",
            border: `1px solid ${
              isUnmuted ? "rgba(239, 68, 68, 0.45)" : "rgba(255, 255, 255, 0.14)"
            }`,
            borderRadius: 8,
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.6)",
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: isUnmuted ? PALETTE.redAccent : "rgba(255, 255, 255, 0.55)",
              textTransform: "uppercase",
            }}
          >
            {isUnmuted ? "SPEECH BUS ACTIVE" : "VO TRACK BUS"}
          </span>

          {/* 7 Animated Equalizer Bars */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 18 }}>
            {spectrumBars.map((val, idx) => (
              <div
                key={idx}
                style={{
                  width: 3.5,
                  height: `${val * 100}%`,
                  backgroundColor: isUnmuted ? PALETTE.redAccent : PALETTE.cyanAccent,
                  borderRadius: 1,
                  boxShadow: `0 0 8px ${isUnmuted ? PALETTE.redAccent : PALETTE.cyanAccent}`,
                  transition: "height 0.05s ease-out",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
