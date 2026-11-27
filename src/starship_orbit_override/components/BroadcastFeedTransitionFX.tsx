/**
 * =============================================================================
 * DREAMS UNTOLD — BROADCAST FEED TRANSITION FX & HUD SYSTEM
 * Master Production Standard: Archival / Mission Control Broadcast Transitions
 * Inspired by Vox, Lemmino, MagnatesMedia, Johnny Harris & Fireship
 * 
 * Features:
 * 1. 5-Frame Broadcast Optical Sensor Flash / CRT Flare Sync Lock
 * 2. Horizontal CRT Laser Sync Beam & Chromatic Glitch Slices
 * 3. Elastic Camera Micro-Punch (scale 1.035 -> 1.0) & Subtile Shockwave
 * 4. Tactical Broadcast Feed HUD with Re-Sync Signal Locking State
 * 5. Deterministic Audio Spectrum Visualizer for Unmuted Speech
 * 6. Tactical Viewfinder Reticles & 16:9 Aerospace Safe Zone Brackets
 * =============================================================================
 */

import React, { useMemo } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Master Palette
const PALETTE = {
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
 * Calculates camera transform for video clips:
 * - 6-frame micro-punch snap at the cut point (1.035 -> 1.0)
 * - 2-frame subtle camera shake at frame 0 and 1
 * - Continuous Ken Burns drift over full clip
 * - 2-frame lead-out pulse before the next cut
 */
export const getBroadcastCameraTransform = (
  sceneFrame: number,
  sceneDuration: number
) => {
  // Smooth, subtle cinematic Ken Burns drift across scene lifespan (Zero jarring shakes or punch)
  const scale = interpolate(
    sceneFrame,
    [0, Math.max(1, sceneDuration)],
    [1.0, 1.025],
    {
      extrapolateRight: "clamp",
    }
  );

  return { scale, shakeX: 0, shakeY: 0 };
};

/**
 * Resolves tactical broadcast feed metadata for any scene
 */
export const resolveBroadcastFeed = (item: {
  id: string;
  title?: string;
  badge?: string;
  speaker?: string;
  is_unmuted?: boolean;
}) => {
  // Hook scenes mapping
  switch (item.id) {
    case "hook_01":
      return {
        channelTag: "LIVE BROADCAST",
        feedName: "FEED 01: STARBASE FLIGHT NET",
        detail: "PAD 39A / ORBITAL LAUNCH MOUNT · 33 RAPTOR COMMIT",
        speaker: item.speaker || "FLIGHT CONTROLLER",
      };
    case "hook_02":
      return {
        channelTag: "TRACKING OPTICS",
        feedName: "FEED 02: STAGING SEPARATION",
        detail: "HOT-STAGING RING JETTISON · T+2:42",
        speaker: "TELEMETRY RADAR",
      };
    case "hook_03_sb1":
      return {
        channelTag: "MISSION CONTROL",
        feedName: "FEED 01: STARBASE NET",
        detail: "VOICE LOOP · ANOMALY 2 ENGINE SIX ACKNOWLEDGED",
        speaker: item.speaker || "FLIGHT CONTROLLER",
      };
    case "hook_04_sb2":
      return {
        channelTag: "MISSION CONTROL",
        feedName: "FEED 02: RAPTOR PROPULSION BUS",
        detail: "PROPULSION LOOP · RSC CONTROLLER RESET DETECTED",
        speaker: item.speaker || "RAPTOR LEAD",
      };
    case "hook_05_sb3":
      return {
        channelTag: "MISSION CONTROL",
        feedName: "FEED 03: FLIGHT DIRECTOR CONSOLE",
        detail: "ABORT CALL · NOT COMMITTING TO ORBIT",
        speaker: item.speaker || "FLIGHT CONTROLLER",
      };
    case "hook_06_sb4":
      return {
        channelTag: "MISSION CONTROL",
        feedName: "FEED 04: TRAJECTORY & RECOVERY",
        detail: "VERIFICATION · PREMATURE SHUTDOWN NO-GO CONFIRMED",
        speaker: item.speaker || "FLIGHT CONTROLLER",
      };
    case "hook_07_sb6":
      return {
        channelTag: "SPACEX ARCHIVE",
        feedName: "FEED 05: FLIGHT SAFETY REVIEW",
        detail: "EXECUTIVE BRIEFING · INDIAN OCEAN DISPOSAL RULE",
        speaker: item.speaker || "SPACEX LEAD",
      };
    case "hook_08_sb7":
      return {
        channelTag: "SPACEX ARCHIVE",
        feedName: "FEED 06: MISSION POST-MORTEM",
        detail: "CRITICAL WINDOW · 17 MINUTES FIRST COAST TO LIVE",
        speaker: item.speaker || "SPACEX LEAD",
      };
    default:
      if (item.is_unmuted) {
        return {
          channelTag: "AUTHENTIC RECORDING",
          feedName: item.badge || "MISSION AUDIO FEED",
          detail: item.title || "UNMUTED HISTORIC RECORDING",
          speaker: item.speaker || "MISSION CONTROL",
        };
      }
      return {
        channelTag: "FLIGHT ARCHIVE",
        feedName: item.badge || "TELEMETRY B-ROLL",
        detail: item.title || "ARCHIVAL FOOTAGE",
        speaker: item.speaker,
      };
  }
};

/**
 * 5-Frame Optical Flash & CRT Scanline Sync Beam
 */
export const BroadcastFeedTransitionFX: React.FC<{
  sceneFrame: number;
  sceneDuration: number;
  isUnmuted?: boolean;
}> = ({ sceneFrame, sceneDuration, isUnmuted }) => {
  // Only render transition effects at the cut boundaries (first 3 frames for clean optical cut)
  const isIncomingTransition = sceneFrame <= 3;

  if (!isIncomingTransition) {
    return null;
  }

  // Subtle 3-frame optical exposure blend (Zero jarring glitches or horizontal tears)
  const flashOpacity = interpolate(sceneFrame, [0, 1, 3], [0.22, 0.10, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      {/* Subtle Optical Exposure Blend on Cut */}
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
export const BroadcastViewfinderReticles: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
      {/* Corner Brackets */}
      {/* Top Left */}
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
      {/* Top Right */}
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
      {/* Bottom Left */}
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
      {/* Bottom Right */}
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

/**
 * Tactical Broadcast Feed HUD with Re-Sync Signal Locking State
 * & Live Audio Activity Spectrum
 */
export const BroadcastFeedHUD: React.FC<{
  sceneFrame: number;
  item: {
    id: string;
    title?: string;
    badge?: string;
    speaker?: string;
    is_unmuted?: boolean;
    start_frame?: number;
  };
}> = ({ sceneFrame, item }) => {
  const feed = useMemo(() => resolveBroadcastFeed(item), [item]);
  const isSyncing = sceneFrame < 6;
  const isUnmuted = item.is_unmuted;

  // Frame math for deterministic audio spectrum visualizer (7 bars)
  const spectrumBars = useMemo(() => {
    return [0, 1, 2, 3, 4, 5, 6].map((i) => {
      if (!isUnmuted) return 0.2;
      const wave =
        Math.abs(Math.sin((sceneFrame + i * 3.7) * 0.42)) * 0.7 +
        Math.abs(Math.cos((sceneFrame * 0.3 + i * 2.1) * 0.55)) * 0.3;
      return Math.min(1.0, Math.max(0.15, wave));
    });
  }, [sceneFrame, isUnmuted]);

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
            background: isUnmuted ? "rgba(18, 8, 8, 0.88)" : "rgba(10, 15, 25, 0.88)",
            backdropFilter: "blur(16px)",
            border: `1px solid ${
              isSyncing
                ? PALETTE.amberAccent
                : isUnmuted
                ? "rgba(239, 68, 68, 0.55)"
                : "rgba(56, 189, 248, 0.35)"
            }`,
            borderRadius: 8,
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.7)",
            transition: "border 0.2s ease-out",
          }}
        >
          {/* Signal Indicator LED */}
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              background: isSyncing
                ? PALETTE.amberAccent
                : isUnmuted
                ? PALETTE.redAccent
                : PALETTE.cyanAccent,
              boxShadow: `0 0 ${8 + Math.sin(sceneFrame * 0.3) * 6}px ${
                isSyncing
                  ? PALETTE.amberAccent
                  : isUnmuted
                  ? PALETTE.redAccent
                  : PALETTE.cyanAccent
              }`,
            }}
          />

          {/* Dynamic Feed Title / Syncing State */}
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: isSyncing
                    ? PALETTE.amberAccent
                    : isUnmuted
                    ? PALETTE.redAccent
                    : PALETTE.cyanAccent,
                }}
              >
                {isSyncing
                  ? ">>> RE-SYNCING SIGNAL >>>"
                  : `${feed.channelTag} · ${feed.feedName}`}
              </span>
            </div>

            {/* Sub-label */}
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: isSyncing ? PALETTE.amberAccent : PALETTE.textSecondary,
                textTransform: "uppercase",
              }}
            >
              {isSyncing ? "ACQUIRING TELEMETRY FREQUENCY..." : feed.detail}
            </span>
          </div>
        </div>

        {/* Speaker Callout Badge */}
        {feed.speaker && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 16px",
              background: "rgba(10, 15, 25, 0.85)",
              backdropFilter: "blur(14px)",
              border: "1px solid rgba(245, 158, 11, 0.35)",
              borderRadius: 6,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.5)",
            }}
          >
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 700,
                color: PALETTE.amberAccent,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              SPEAKER //
            </span>
            <span
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontSize: 13,
                fontWeight: 700,
                color: PALETTE.textPrimary,
                letterSpacing: "0.02em",
              }}
            >
              {feed.speaker}
            </span>
          </div>
        )}
      </div>

      {/* 2. Center: Dynamic Audio Spectrum Meter (Active on unmuted soundbites) */}
      {isUnmuted && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            background: "rgba(10, 15, 25, 0.85)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: 8,
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: 700,
              color: PALETTE.textSecondary,
              letterSpacing: "0.12em",
            }}
          >
            AUDIO BUS
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 3,
              height: 18,
            }}
          >
            {spectrumBars.map((heightPct, idx) => (
              <div
                key={idx}
                style={{
                  width: 4,
                  height: `${Math.round(heightPct * 18)}px`,
                  background:
                    heightPct > 0.85
                      ? PALETTE.redAccent
                      : heightPct > 0.6
                      ? PALETTE.amberAccent
                      : PALETTE.greenAccent,
                  borderRadius: 1,
                  transition: "height 0.05s ease-out",
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* 3. Right: Mission Status & Telemetry Reticle */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 20px",
          background: "rgba(10, 15, 25, 0.88)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          borderRadius: 8,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.6)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
              fontWeight: 700,
              color: PALETTE.textPrimary,
              letterSpacing: "0.10em",
              textTransform: "uppercase",
            }}
          >
            FLIGHT 14 · ORBITAL ABORT OVERRIDE
          </span>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: 600,
              color: isUnmuted ? PALETTE.redAccent : PALETTE.greenAccent,
              letterSpacing: "0.08em",
            }}
          >
            {isUnmuted ? "● UNMUTED MISSION COMM" : "● TELEMETRY LOCKED"}
          </span>
        </div>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: isUnmuted ? PALETTE.redAccent : PALETTE.greenAccent,
            boxShadow: `0 0 8px ${isUnmuted ? PALETTE.redAccent : PALETTE.greenAccent}`,
          }}
        />
      </div>
    </div>
  );
};
