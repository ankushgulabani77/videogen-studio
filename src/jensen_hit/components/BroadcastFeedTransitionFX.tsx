/**
 * =============================================================================
 * DREAMS UNTOLD — INVESTIGATIVE BROADCAST FEED TRANSITION FX & HUD SYSTEM
 * Production Standard: Archival / Investigative Documentary Broadcast Transitions
 * Inspired by Vox, Lemmino, MagnatesMedia & SpaceX Master
 * 
 * Features:
 * 1. 3-Frame Subtle Optical Exposure Blend on Cut (Zero jarring tears/shiver)
 * 2. Tactical Viewfinder Reticles & 16:9 Corner Brackets
 * 3. Dynamic Broadcast Feed HUD with Re-Sync Signal Locking State
 * 4. Deterministic Audio Spectrum Visualizer for Unmuted Keynotes (7-band meter)
 * 5. Smooth Cinematic Ken Burns Camera Drift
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
  nvidiaGreen: "#76B900",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
};

/**
 * Calculates smooth continuous Ken Burns camera transform for video clips
 */
export const getBroadcastCameraTransform = (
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

  return { scale, shakeX: 0, shakeY: 0 };
};

/**
 * Resolves tactical broadcast feed metadata for any scene in the documentary
 */
export const resolveBroadcastFeed = (item: {
  id: string;
  title?: string;
  badge?: string;
  speaker?: string;
  is_unmuted?: boolean;
}) => {
  switch (item.id) {
    case "sb_01a_oust":
    case "sb_01a":
      return {
        channelTag: "LIVE BROADCAST",
        feedName: "BLOOMBERG SURVEILLANCE",
        detail: "BREAKING · NVIDIA SUCCESSION CRISIS ALLEGATION",
        speaker: item.speaker || "BLOOMBERG NEWS ANCHOR",
      };
    case "sb_01b_spy":
    case "sb_01b":
      return {
        channelTag: "INVESTIGATIVE REPORT",
        feedName: "BLOOMBERG ORIGINALS",
        detail: "WASHINGTON D.C. · COMMERCE DEPT ESPIONAGE INQUIRY",
        speaker: item.speaker || "EMILY CHANG",
      };
    case "sb_02_trump":
    case "sb_02":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "WHITE HOUSE PRESS POOL",
        detail: "AIR FORCE ONE TARMAC · PRESIDENTIAL PRESS GAGGLE",
        speaker: "DONALD TRUMP",
      };
    case "sb_03_dishwasher":
    case "sb_03":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "STANFORD GSB KEYNOTE",
        detail: "VIEW FROM THE TOP · PALO ALTO CALIFORNIA",
        speaker: "JENSEN HUANG",
      };
    case "sb_04_china":
    case "sb_04":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "PARIS AI SUMMIT",
        detail: "INTERROGATION · GEOPOLITICAL EXPORT CONTROLS",
        speaker: item.speaker || "JENSEN HUANG",
      };
    case "sb_02_paris_agents":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "PARIS KEYNOTE",
        detail: "BREAKTHROUGH · THE BEGINNING OF AI AGENTS",
        speaker: item.speaker || "JENSEN HUANG",
      };
    case "sb_midnight_work":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "BLOOMBERG PARIS",
        detail: "WORK ETHIC · UP AT MIDNIGHT & WORKING SINCE",
        speaker: item.speaker || "JENSEN HUANG",
      };
    case "sb_ambition_36hours":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "BLOOMBERG INTERVIEW",
        detail: "INNOVATION · 36 HOURS A DAY & AMBITION",
        speaker: item.speaker || "JENSEN HUANG",
      };
    case "sb_05_prosperity":
    case "sb_05":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "PARIS AI SUMMIT",
        detail: "PRIMARY SOURCE · RESPECT FOR NATIONAL PROSPERITY",
        speaker: "JENSEN HUANG",
      };
    case "sb_06_directreports":
    case "sb_06":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "STANFORD GSB KEYNOTE",
        detail: "MANAGEMENT DOCTRINE · ZERO 1-ON-1S / 50 REPORTS",
        speaker: "JENSEN HUANG",
      };
    case "sb_07a_fired":
    case "sb_07a":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "BLOOMBERG PARIS INTERVIEW",
        detail: "SUCCESSION PHILOSOPHY · JUST AS I CAN BE FIRED",
        speaker: "JENSEN HUANG",
      };
    case "sb_08_caltech":
    case "sb_08":
      return {
        channelTag: "AUTHENTIC RECORDING",
        feedName: "CALTECH COMMENCEMENT 2024",
        detail: "PASADENA CA · THE SUPERPOWER OF PAIN & SUFFERING",
        speaker: "JENSEN HUANG",
      };
    default:
      if (item.is_unmuted) {
        return {
          channelTag: "AUTHENTIC RECORDING",
          feedName: item.badge || "HISTORIC RECORDING",
          detail: item.title || "UNMUTED SOUNDBITE",
          speaker: item.speaker || "SPEAKER",
        };
      }
      return {
        channelTag: "DOCUMENTARY ARCHIVE",
        feedName: item.badge || "INVESTIGATIVE B-ROLL",
        detail: item.title || "NVIDIA CORP HISTORICAL FEED",
        speaker: item.speaker,
      };
  }
};

/**
 * 3-Frame Subtle Optical Exposure Blend on Cut (Clean documentary cut)
 */
export const BroadcastFeedTransitionFX: React.FC<{
  sceneFrame: number;
  sceneDuration: number;
  isUnmuted?: boolean;
}> = ({ sceneFrame, sceneDuration, isUnmuted }) => {
  const isIncomingTransition = sceneFrame <= 3;

  if (!isIncomingTransition) {
    return null;
  }

  // 3-frame subtle optical flare blend
  const flashOpacity = interpolate(sceneFrame, [0, 1, 3], [0.20, 0.08, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 35 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 90% 65% at 50% 50%, rgba(255, 255, 255, 0.30) 0%, rgba(118, 185, 0, 0.12) 60%, transparent 100%)`,
          mixBlendMode: "screen",
          opacity: flashOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Tactical Viewfinder Reticles & 16:9 Corner Brackets
 */
export const BroadcastViewfinderReticles: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 30 }}>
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
          opacity: 0.10,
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
                : "rgba(118, 185, 0, 0.40)"
            }`,
            borderRadius: 8,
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
                : PALETTE.nvidiaGreen,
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
                    : PALETTE.nvidiaGreen,
                }}
              >
                {isSyncing
                  ? ">>> RE-SYNCING ARCHIVAL SIGNAL >>>"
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
              }}
            >
              {feed.detail}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Right: Unmuted Audio Spectrum Meter or Rec Header */}
      {isUnmuted ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 18px",
            background: "rgba(22, 6, 6, 0.88)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(239, 68, 68, 0.45)",
            borderRadius: 8,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: PALETTE.redAccent,
              }}
            >
              LIVE AUDIO FEED
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 10,
                color: PALETTE.textSecondary,
              }}
            >
              SPEAKER: {feed.speaker?.toUpperCase()}
            </span>
          </div>

          {/* 7-Bar Audio Spectrum Activity */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 3,
              height: 22,
              padding: "0 4px",
            }}
          >
            {spectrumBars.map((heightNorm, idx) => (
              <div
                key={idx}
                style={{
                  width: 4,
                  height: `${Math.round(heightNorm * 22)}px`,
                  backgroundColor:
                    idx >= 5 ? PALETTE.amberAccent : PALETTE.redAccent,
                  borderRadius: 1,
                  transition: "height 0.08s ease-out",
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 16px",
            background: "rgba(10, 15, 25, 0.75)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.10)",
            borderRadius: 8,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: PALETTE.nvidiaGreen,
              opacity: 0.8,
            }}
          />
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: PALETTE.textSecondary,
            }}
          >
            DREAMS UNTOLD · 1080P PRO RES
          </span>
        </div>
      )}
    </div>
  );
};
