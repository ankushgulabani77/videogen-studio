import React from "react";
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

interface EmmaStatGraphicProps {
  targetValue: number;
  label: string;
  durationInFrames?: number;
  primaryColor?: string;
}

function formatWithCommas(num: number): string {
  return num.toLocaleString(undefined, { maximumFractionDigits: 0 });
}

export const EmmaChamberlainStatGraphic: React.FC<EmmaStatGraphicProps> = ({
  targetValue,
  label,
  durationInFrames = 120,
  primaryColor = "#F4D03F", // Warm Chamberlain Coffee Yellow
}) => {
  const frame = useCurrentFrame();

  const animatedNumber = interpolate(
    frame,
    [0, durationInFrames * 0.7],
    [0, targetValue],
    { easing: Easing.out(Easing.back(1.5)), extrapolateRight: "clamp" }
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
      alignItems: "center",
      justifyContent: "flex-end",
      background: "linear-gradient(to top, rgba(30,25,20,0.95) 0%, rgba(30,25,20,0.4) 40%, rgba(0,0,0,0) 100%)",
      padding: "60px 80px",
      width: "100%",
      height: "100%",
      fontFamily: "'Courier New', Courier, monospace", // Vintage/typewriter vibe
      opacity,
    },
    label: {
      fontSize: "36px",
      fontWeight: "bold",
      letterSpacing: "4px",
      color: "#FFF3E0", // Warm cream
      marginBottom: "15px",
      textTransform: "uppercase",
      textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
    },
    number: {
      fontWeight: "bold",
      fontSize: "130px",
      letterSpacing: "-2px",
      color: primaryColor,
      lineHeight: 1,
      textShadow: "4px 4px 0px rgba(0,0,0,0.8)",
    },
    divider: {
      width: "80px",
      height: "4px",
      backgroundColor: "#FFF3E0",
      marginTop: "20px",
      borderRadius: "2px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.number}>
        {formatWithCommas(Math.round(animatedNumber))}
      </div>
      <div style={styles.label}>{label}</div>
      <div style={styles.divider} />
    </div>
  );
};
