import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

interface MKBHDStatGraphicProps {
  targetValue: number;
  label: string;
  durationInFrames?: number;
  primaryColor?: string;
}

function formatWithCommas(num: number): string {
  return num.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export const MKBHDStatGraphic: React.FC<MKBHDStatGraphicProps> = ({
  targetValue,
  label,
  durationInFrames = 90,
  primaryColor = "#ff0000", // Signature MKBHD Red
}) => {
  const frame = useCurrentFrame();

  const animatedNumber = interpolate(
    frame,
    [0, durationInFrames * 0.8],
    [0, targetValue],
    { easing: Easing.out(Easing.exp), extrapolateRight: "clamp" }
  );

  const opacity = interpolate(
    frame,
    [0, 15],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const slideUp = interpolate(
    frame,
    [0, 20],
    [50, 0],
    { easing: Easing.out(Easing.cubic), extrapolateRight: "clamp" }
  );

  const styles: Record<string, React.CSSProperties> = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "flex-end",
      background: "linear-gradient(to top, rgba(15,15,15,0.95) 0%, rgba(15,15,15,0.7) 40%, rgba(15,15,15,0) 100%)",
      padding: "60px 80px",
      width: "100%",
      height: "100%",
      fontFamily: "'Inter', 'Roboto', sans-serif",
      opacity,
    },
    label: {
      fontSize: "42px",
      fontWeight: 500,
      letterSpacing: "8px",
      textTransform: "uppercase",
      color: "#888", // Tech gray
      marginBottom: "8px",
      transform: `translateY(${slideUp}px)`,
    },
    numberContainer: {
      display: "flex",
      alignItems: "center",
      transform: `translateY(${slideUp}px)`,
    },
    number: {
      fontWeight: 900,
      fontSize: "140px",
      letterSpacing: "-4px",
      color: "#fff",
      lineHeight: 1,
    },
    accentBar: {
      width: "12px",
      height: "110px",
      backgroundColor: primaryColor,
      marginRight: "30px",
      borderRadius: "6px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.label}>{label}</div>
      <div style={styles.numberContainer}>
        <div style={styles.accentBar} />
        <div style={styles.number}>
          {formatWithCommas(Math.round(animatedNumber))}
        </div>
      </div>
    </div>
  );
};
