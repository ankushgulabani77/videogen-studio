import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

interface MrBeastStatGraphicProps {
  targetValue: number;
  label: string;
  durationInFrames?: number;
  primaryColor?: string;
  usePieChart?: boolean;
}

function formatWithCommas(num: number): string {
  return num.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export const MrBeastStatGraphic: React.FC<MrBeastStatGraphicProps> = ({
  targetValue,
  label,
  durationInFrames = 60,
  primaryColor = "#0ff",
  usePieChart = false,
}) => {
  const frame = useCurrentFrame();

  const progress = Math.min(frame / durationInFrames, 1);

  const animatedNumber = interpolate(
    frame,
    [0, durationInFrames],
    [0, targetValue],
    { easing: Easing.elastic(1.2), extrapolateRight: "clamp" }
  );

  const scale = interpolate(
    frame,
    [0, durationInFrames * 0.2],
    [0.8, 1.2],
    { easing: Easing.out(Easing.cubic), extrapolateRight: "clamp" }
  );

  const barWidth = interpolate(
    frame,
    [0, durationInFrames],
    [0, 100],
    { easing: Easing.linear, extrapolateRight: "clamp" }
  );

  const glow = `drop-shadow(0 0 4px ${primaryColor}80) drop-shadow(0 0 8px ${primaryColor}40) drop-shadow(0 0 12px ${primaryColor}20)`;

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-end", // Push to bottom
      background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)", // Fade to transparent
      padding: "40px",
      paddingBottom: "100px", // Keep it a bit above the absolute bottom
      width: "100%",
      height: "100%",
    },
    label: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontSize: "64px",
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "#fff",
      textShadow: glow,
      marginBottom: "12px",
    },
    number: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontWeight: 900,
      fontSize: "128px",
      letterSpacing: "-2px",
      color: "#fff",
      textShadow: glow,
      transform: `scale(${scale})`,
    },
    progressContainer: {
      width: "80%",
      height: "30px",
      background: "rgba(255,255,255,0.08)",
      borderRadius: "15px",
      overflow: "hidden",
      marginTop: "40px",
    },
    progressBar: {
      height: "100%",
      background: `linear-gradient(90deg, ${primaryColor}, #ff0, #f0f)`,
      width: `${barWidth}%`,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.label}>{label}</div>
      <div style={styles.number}>
        ${formatWithCommas(Math.round(animatedNumber))}
      </div>
      {!usePieChart && (
        <div style={styles.progressContainer}>
          <div style={styles.progressBar} />
        </div>
      )}
    </div>
  );
};
