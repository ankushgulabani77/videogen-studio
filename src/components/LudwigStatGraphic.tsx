import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

interface LudwigStatGraphicProps {
  targetValue: number;
  label: string;
  durationInFrames?: number;
  primaryColor?: string;
}

function formatWithCommas(num: number): string {
  return num.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export const LudwigStatGraphic: React.FC<LudwigStatGraphicProps> = ({
  targetValue,
  label,
  durationInFrames = 120,
  primaryColor = "#4ade80", // Mint Green (Mogul Mail aesthetic)
}) => {
  const frame = useCurrentFrame();

  // Bouncy, energetic easing for streamer vibe
  const animatedNumber = interpolate(
    frame,
    [0, durationInFrames * 0.7],
    [0, targetValue],
    { easing: Easing.elastic(1.5), extrapolateRight: "clamp" }
  );

  const opacity = interpolate(
    frame,
    [0, 20],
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
      background: "linear-gradient(to top, rgba(20,20,30,0.95) 0%, rgba(20,20,30,0.5) 40%, rgba(0,0,0,0) 100%)",
      padding: "60px 80px",
      width: "100%",
      height: "100%",
      fontFamily: "'Outfit', sans-serif",
      opacity,
    },
    chatBox: {
      background: "rgba(255, 255, 255, 0.95)",
      borderRadius: "20px",
      borderBottomLeftRadius: "0",
      padding: "30px 50px",
      display: "flex",
      flexDirection: "column",
      boxShadow: `10px 10px 0px ${primaryColor}`,
      transform: `translateY(${slideUp}px)`,
    },
    label: {
      fontSize: "28px",
      fontWeight: 800,
      letterSpacing: "2px",
      textTransform: "uppercase",
      color: "#333",
      marginBottom: "5px",
    },
    number: {
      fontWeight: 900,
      fontSize: "110px",
      letterSpacing: "-3px",
      color: "#111",
      lineHeight: 1,
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.chatBox}>
        <div style={styles.label}>{label}</div>
        <div style={styles.number}>
          {formatWithCommas(Math.round(animatedNumber))}
        </div>
      </div>
    </div>
  );
};
