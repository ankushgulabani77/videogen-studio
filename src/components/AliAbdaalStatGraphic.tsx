import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

interface AliAbdaalStatGraphicProps {
  targetValue: number;
  label: string;
  durationInFrames?: number;
  primaryColor?: string;
}

function formatWithCommas(num: number): string {
  return num.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export const AliAbdaalStatGraphic: React.FC<AliAbdaalStatGraphicProps> = ({
  targetValue,
  label,
  durationInFrames = 120,
  primaryColor = "#00B4D8", // Ali's signature teal/blue
}) => {
  const frame = useCurrentFrame();

  // Smooth, calm easing for the productivity guru
  const animatedNumber = interpolate(
    frame,
    [0, durationInFrames * 0.7],
    [0, targetValue],
    { easing: Easing.out(Easing.cubic), extrapolateRight: "clamp" }
  );

  const opacity = interpolate(
    frame,
    [0, 20],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      justifyContent: "flex-end",
      background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 100%)",
      padding: "60px 80px",
      width: "100%",
      height: "100%",
      fontFamily: "'Outfit', 'Inter', sans-serif",
      opacity,
    },
    card: {
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "24px",
      padding: "40px 60px",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
      borderLeft: `6px solid ${primaryColor}`,
    },
    label: {
      fontSize: "32px",
      fontWeight: 400,
      letterSpacing: "4px",
      textTransform: "uppercase",
      color: "#ccc",
      marginBottom: "10px",
    },
    number: {
      fontWeight: 800,
      fontSize: "120px",
      letterSpacing: "-2px",
      color: "#fff",
      lineHeight: 1,
      textShadow: `0 0 30px ${primaryColor}80`,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.label}>{label}</div>
        <div style={styles.number}>
          {formatWithCommas(Math.round(animatedNumber))}
        </div>
      </div>
    </div>
  );
};
