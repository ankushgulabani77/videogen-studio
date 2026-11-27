import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile, useCurrentFrame, interpolate } from "remotion";

export const MrBeastHookScene: React.FC = () => {
  const frame = useCurrentFrame();

  // A subtle zoom effect for the background placeholder
  const scale = interpolate(frame, [0, 900], [1, 1.1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0f0f0f", color: "white", fontFamily: "sans-serif" }}>
      {/* 1. Temporary AI Voiceover */}
      <Audio src={staticFile("mrbeast_hook_vo.mp3")} />

      {/* 2. Visual Placeholders for B-Roll */}
      
      {/* Shot 1: The Fast-Cut Montage (0s to 12s) */}
      <Sequence from={0} durationInFrames={360}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `scale(${scale})`, backgroundColor: "#1a1a2e" }}>
          <h1 style={{ fontSize: "60px", color: "#e94560", textAlign: "center", textTransform: "uppercase" }}>
            [ DROP B-ROLL HERE ]<br/>
            Montage: $100K Checks & Crowds
          </h1>
          <p style={{ fontSize: "30px", color: "#aaa" }}>
            Duration: 0:00 - 0:12 (360 frames)
          </p>
        </AbsoluteFill>
      </Sequence>

      {/* Shot 2: The Late Night Editing Shot (12s to 30s) */}
      <Sequence from={360} durationInFrames={540}>
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `scale(${scale})`, backgroundColor: "#16213e" }}>
          <h1 style={{ fontSize: "60px", color: "#4ade80", textAlign: "center", textTransform: "uppercase" }}>
            [ DROP B-ROLL HERE ]<br/>
            Jimmy Editing at 2 A.M.
          </h1>
          <p style={{ fontSize: "30px", color: "#aaa" }}>
            Duration: 0:12 - 0:30 (540 frames)
          </p>
        </AbsoluteFill>
      </Sequence>
      
      {/* 3. Subtitles/Text Overlay for emphasis */}
      <Sequence from={360} durationInFrames={200}>
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: "100px" }}>
            <div style={{ fontSize: "40px", fontWeight: "bold", textShadow: "0 4px 10px rgba(0,0,0,0.8)", letterSpacing: "2px" }}>
                "the one who works the hardest"
            </div>
        </AbsoluteFill>
      </Sequence>
      
    </AbsoluteFill>
  );
};
