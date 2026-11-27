import React from "react";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { TimelineItem } from "../JensenHuangMaster";

interface JensenJourneyMilestoneCardProps {
  item: TimelineItem;
}

/**
 * Prestige Documentary Archival Photo Card (Ken Burns / Netflix Standard)
 * Zero bouncy springs, zero jittery steps, zero arcade telemetry tickers.
 * Pure, smooth, dignified continuous cinematic drift with high-contrast archival typography.
 */
export const JensenJourneyMilestoneCard: React.FC<JensenJourneyMilestoneCardProps> = ({
  item,
}) => {
  const frame = useCurrentFrame();

  const milestoneIdx = item.milestone_index || 1;
  const totalMilestones = item.total_milestones || 12;
  const year = item.year || "33 YEARS";

  // Alternating calm cinematic drift direction:
  // Odd milestones gently push in (1.00 -> 1.035), even milestones gently pull out (1.035 -> 1.00)
  const isOdd = milestoneIdx % 2 !== 0;
  const scale = isOdd
    ? interpolate(frame, [0, item.frames], [1.0, 1.035], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : interpolate(frame, [0, item.frames], [1.035, 1.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Very gentle sub-perceptual horizontal drift (8px across the whole shot)
  const panX = interpolate(
    frame,
    [0, item.frames],
    [0, isOdd ? 8 : -8],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Subtle 5-frame soft entrance dissolve to prevent jarring flash
  const photoOpacity = interpolate(frame, [0, 6], [0.85, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Calm caption fade-in over first 8 frames
  const captionOpacity = interpolate(frame, [0, 8], [0, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#06080F", overflow: "hidden" }}>
      {/* 1. CINEMATIC ARCHIVAL PHOTOGRAPH (Smooth Continuous Ken Burns Drift) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${scale}) translateX(${panX}px)`,
          transformOrigin: "center center",
          opacity: photoOpacity,
        }}
      >
        <img
          src={staticFile(`jensen_hit/assets/images/${item.image}`)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "contrast(1.06) brightness(0.93)",
          }}
          alt={item.title}
        />

        {/* Natural Vignette & Edge Shadow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(0,0,0,0) 45%, rgba(4,6,11,0.80) 100%)",
          }}
        />
      </div>

      {/* 2. TOP-LEFT: PRESTIGE ARCHIVAL MILESTONE BADGE */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 64,
          display: "flex",
          alignItems: "center",
          gap: 12,
          opacity: captionOpacity,
          zIndex: 35,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            background: "rgba(10, 14, 22, 0.88)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            borderRadius: 6,
            boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6)",
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: "#76B900",
            }}
          />
          <span
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: "#FFFFFF",
              textTransform: "uppercase",
            }}
          >
            {item.badge}
          </span>
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 13,
              fontWeight: 700,
              color: "rgba(255, 255, 255, 0.7)",
              marginLeft: 4,
            }}
          >
            {milestoneIdx.toString().padStart(2, "0")} / {totalMilestones.toString().padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* 3. TOP-RIGHT: CLEAN, AUTHORITATIVE YEAR MARK */}
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 64,
          opacity: captionOpacity,
          zIndex: 35,
        }}
      >
        <div
          style={{
            padding: "8px 22px",
            background: "rgba(10, 14, 22, 0.88)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255, 255, 255, 0.16)",
            borderTop: "3px solid #76B900",
            borderRadius: 6,
            boxShadow: "0 16px 40px rgba(0, 0, 0, 0.7)",
          }}
        >
          <span
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: year === "33 YEARS" ? "#F59E0B" : "#FFFFFF",
            }}
          >
            {year}
          </span>
        </div>
      </div>

      {/* 4. BOTTOM LOWER-THIRD: DIGNIFIED DOCUMENTARY CAPTION */}
      {item.subtitle && (
        <div
          style={{
            position: "absolute",
            bottom: 64,
            left: 70,
            right: 70,
            display: "flex",
            justifyContent: "center",
            textAlign: "center",
            opacity: captionOpacity,
            zIndex: 35,
          }}
        >
          <div
            style={{
              background: "rgba(8, 12, 20, 0.90)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderLeft: "5px solid #76B900",
              borderRadius: 8,
              padding: "16px 36px",
              maxWidth: 1260,
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.8)",
            }}
          >
            <div
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 15,
                fontWeight: 700,
                color: "#76B900",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 5,
              }}
            >
              {item.title}
            </div>
            <div
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: 26,
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.35,
                letterSpacing: "-0.01em",
              }}
            >
              "{item.subtitle}"
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
