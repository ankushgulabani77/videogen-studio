import {
  Composition,
  Sequence,
  Audio,
  useCurrentFrame,
  interpolate,
  spring,
  staticFile,
  AbsoluteFill,
  Easing,
} from "remotion";
import React, { useMemo } from "react";

// ============================================================
// DESIGN TOKENS & CONSTANTS
// ============================================================
const FPS = 30;
const TOTAL_FRAMES = 2700; // 90s
const COLORS = {
  cyan: "#00FFFF",
  neonGreen: "#4ADE80",
  hotPink: "#FF00FF",
  white: "#FFFFFF",
  black: "#000000",
  dimOverlay: "rgba(0, 0, 0, 0.35)",
};

// Layout: Center 60% Safe Zone (20% - 80%)
const SAFE_LEFT = "20%";
const SAFE_RIGHT = "80%";
const EDGE_PADDING = "4vw";
const LOWER_THIRD_BOTTOM = "10vh";

// Font Stack
const FONT_STACK = "'Obelix Pro', Impact, 'Arial Black', sans-serif";

// ============================================================
// HELPER HOOKS & UTILS
// ============================================================

/** Spring helper using Remotion's spring (stiffness/damping tuned for "YouTube snap") */
const useSpring = (frame: number, config: { stiffness?: number; damping?: number; mass?: number } = {}) => {
  return spring({
    frame,
    fps: FPS,
    config: {
      stiffness: config.stiffness ?? 280,
      damping: config.damping ?? 18,
      mass: config.mass ?? 1,
    }
  });
};

/** Camera Shake: Returns {x, y, rot} for a given frame range */
const useCameraShake = (localFrame: number, start: number, duration: number, magnitude = 15) => {
  if (localFrame < start || localFrame > start + duration) return { x: 0, y: 0, rot: 0 };
  const t = (localFrame - start) / duration;
  // High frequency decay
  const freq = 40;
  const decay = 1 - t;
  const noise = (seed: number) => Math.sin(localFrame * freq + seed) * magnitude * decay;
  return {
    x: noise(0),
    y: noise(1),
    rot: noise(2) * 0.05, // subtle rotation
  };
};

/** Format number with commas */
const formatNumber = (n: number) => "$" + n.toLocaleString("en-US");

/** Kinetic Text Base Styles (The "Thumbnail Look") */
const getKineticStyle = (color: string, fontSize: string, transform?: string) => ({
  position: "absolute" as const,
  fontFamily: FONT_STACK,
  fontWeight: 900 as const,
  textTransform: "uppercase" as const,
  letterSpacing: "0.05em",
  lineHeight: 1.0,
  color,
  fontSize,
  WebkitTextStroke: "4px #000",
  paintOrder: "stroke fill" as const,
  // Hard-edged drop shadow (4 directions for thickness)
  textShadow: `
    10px 10px 0 #000,
    -10px 10px 0 #000,
    10px -10px 0 #000,
    -10px -10px 0 #000
  `,
  whiteSpace: "nowrap" as const,
  userSelect: "none" as const,
  transform,
  willChange: "transform, opacity",
});

// ============================================================
// UI COMPONENTS
// ============================================================

/** Debug Safe Zone Overlay (Toggle via prop) */
const SafeZoneOverlay: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  if (!enabled) return null;
  return (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: "20%", height: "100%", background: "rgba(255,0,0,0.2)", borderRight: "2px dashed rgba(255,255,255,0.5)", zIndex: 1000, pointerEvents: "none" }} />
      <div style={{ position: "absolute", right: 0, top: 0, width: "20%", height: "100%", background: "rgba(255,0,0,0.2)", borderLeft: "2px dashed rgba(255,255,255,0.5)", zIndex: 1000, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "#fff", fontSize: "2vw", fontWeight: 900, textShadow: "0 0 20px #f00", pointerEvents: "none", zIndex: 1001, fontFamily: FONT_STACK }}>
        CENTER 60% SAFE ZONE
      </div>
    </>
  );
};

/** Reusable Kinetic Text Entry Animations */
const KineticText: React.FC<{
  children: React.ReactNode;
  color: string;
  fontSize: string;
  position: "lower-center" | "lower-left" | "lower-right" | "data-counter";
  animation: "spring-pop" | "heavy-drop" | "slide-up" | "fade-scale" | "none";
  localFrame: number;
  inFrame: number;
  outFrame?: number;
  holdFrames?: number;
  shakeConfig?: { start: number; duration: number; magnitude?: number };
}> = ({
  children,
  color,
  fontSize,
  position,
  animation,
  localFrame,
  inFrame,
  outFrame,
  holdFrames = 0,
  shakeConfig,
}) => {
  // Positioning Logic
  const posStyles = useMemo(() => {
    switch (position) {
      case "lower-center":
        return { bottom: LOWER_THIRD_BOTTOM, left: "50%", transformOrigin: "center center", textTransform: "translateX(-50%)" as any };
      case "lower-left":
        return { bottom: LOWER_THIRD_BOTTOM, left: EDGE_PADDING, textAlign: "left" as const, maxWidth: "35vw", transformOrigin: "left bottom" };
      case "lower-right":
        return { bottom: LOWER_THIRD_BOTTOM, right: EDGE_PADDING, textAlign: "right" as const, maxWidth: "35vw", transformOrigin: "right bottom" };
      case "data-counter":
        return { bottom: 0, left: 0, width: "100%", height: "22vh", display: "flex", flexDirection: "column" as const, justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 10vw", transformOrigin: "center center" };
    }
  }, [position]);

  // Animation Logic
  let opacity = 0;
  let transform = posStyles.transform || "";
  const baseTransform = posStyles.transform ? `translateX(-50%)` : ""; // Center only needs X translate

  if (animation === "spring-pop") {
    // In: Spring pop (0.6s = 18 frames)
    const progIn = interpolate(localFrame, [inFrame, inFrame + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const springVal = useSpring(progIn * 18, { stiffness: 350, damping: 20 }); // 0-18 frames spring
    opacity = springVal > 0 ? 1 : 0;
    transform = `${baseTransform} scale(${Math.max(0.1, springVal)})`;
    
    // Out: Fast shrink (0.4s = 12 frames)
    if (outFrame) {
      const progOut = interpolate(localFrame, [outFrame, outFrame + 12], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      opacity = progOut;
      transform = `${baseTransform} scale(${progOut * 0.3 + 0.7})`; // Shrink slightly
    }
  } else if (animation === "heavy-drop") {
    // Drop from top (0.8s = 24 frames) + Bounce
    const prog = interpolate(localFrame, [inFrame, inFrame + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    // Custom bounce curve approximation
    const bounce = 1 - Math.pow(2, -10 * prog) * Math.cos(prog * 20 * Math.PI); // Damped oscillation
    const yOffset = (1 - bounce) * -150; // Start 150px up
    opacity = prog > 0.05 ? 1 : 0;
    transform = `${baseTransform} translateY(${yOffset}px)`;
    
    // Camera Shake on Impact (around frame inFrame+20)
    if (shakeConfig) {
      const shake = useCameraShake(localFrame, shakeConfig.start, shakeConfig.duration, shakeConfig.magnitude);
      transform += ` translate(${shake.x}px, ${shake.y}px) rotate(${shake.rot}deg)`;
    }
  } else if (animation === "slide-up") {
    // Fast slide up (0.5s = 15 frames), hold, slide down (15 frames)
    const dur = 15;
    const progIn = interpolate(localFrame, [inFrame, inFrame + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const progOut = outFrame ? interpolate(localFrame, [outFrame, outFrame + dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
    
    const yIn = (1 - progIn) * 150; // Start below
    const yOut = (1 - progOut) * -150; // Exit above
    
    // Determine current state
    if (localFrame < inFrame) { opacity = 0; transform = `${baseTransform} translateY(150px)`; }
    else if (localFrame < inFrame + dur) { opacity = 1; transform = `${baseTransform} translateY(${yIn}px)`; }
    else if (outFrame && localFrame >= outFrame) { opacity = progOut; transform = `${baseTransform} translateY(${yOut}px)`; }
    else { opacity = 1; transform = baseTransform; }
  } else if (animation === "fade-scale") {
    // Simple fade + slight scale for Data Counter
    const prog = interpolate(localFrame, [inFrame, inFrame + 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    opacity = prog;
    transform = `${baseTransform} scale(${0.95 + prog * 0.05}) translateY(${ (1-prog) * 50 }px)`;
  }

  const style = {
    ...getKineticStyle(color, fontSize),
    ...posStyles,
    opacity,
    transform,
    // Override transform origin for left/right
    transformOrigin: position === "lower-left" ? "left bottom" : position === "lower-right" ? "right bottom" : "center center",
  };

  return <div style={style}>{children}</div>;
};

/** Image Flash Component (Seq 4) */
const ImageFlash: React.FC<{ localFrame: number; startFrame: number; images: string[] }> = ({ localFrame, startFrame, images }) => {
  // 5 images, 30 frames each (1s). Total 150 frames.
  const frameInSeq = localFrame - startFrame;
  if (frameInSeq < 0 || frameInSeq >= images.length * 30) return null;

  const index = Math.floor(frameInSeq / 30);
  const frameInImage = frameInSeq % 30;
  
  // Subtle "breathing" scale per image
  const scale = 1 + Math.sin((frameInImage / 30) * Math.PI) * 0.02; // 1.0 -> 1.02 -> 1.0
  const rotation = 5; // Degrees

  return (
    <div
      style={{
        position: "absolute",
        bottom: "8vh",
        right: EDGE_PADDING,
        width: "30vw",
        aspectRatio: "16/9",
        opacity: 1,
        transform: `rotate(${rotation}deg) scale(${scale})`,
        transformOrigin: "center center",
        border: "4px solid #FFFFFF",
        boxShadow: "10px 10px 0 #000",
        overflow: "hidden",
        background: "#111",
        zIndex: 20,
        willChange: "transform",
      }}
    >
      {/* Placeholder for Image - User replaces src logic */}
      <img
        src={images[index]}
        alt={`Flash ${index + 1}`}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      {/* Fallback Label if image missing */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONT_STACK, fontSize: "2vw", textShadow: "2px 2px 0 #000" }}>
        {["PRIVATE ISLAND", "HOMELESS SHELTER", "TEAM TREES", "CHOCOLATE FACTORY", "BEAST PHILANTHROPY"][index]}
      </div>
    </div>
  );
};

/** Data Counter (Seq 5 Climax) */
const DataCounter: React.FC<{ localFrame: number }> = ({ localFrame }) => {
  // Sequence 5 Starts at Frame 0 (Global 1650)
  // Dim Overlay: Frame 0-15 (0.5s)
  // Counter Reveal: Frame 30 (0:57 rel) -> Frame 30+24
  // Count Up: Frame 30 -> Frame 30+390 (13s @ 30fps = 390 frames)
  
  const dimOpacity = interpolate(localFrame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const counterReveal = interpolate(localFrame, [30, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  
  // Count Up Logic (Frames 30 to 420)
  const countProgress = interpolate(localFrame, [30, 420], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Easing: Power1 Out (decelerate)
  const easedProgress = 1 - Math.pow(1 - countProgress, 2); 
  const currentValue = Math.floor(easedProgress * 100_000_000);
  
  // Milestone Pulse Logic (Stateless)
  // Check if we *just* crossed a 10M boundary
  const prevValue = Math.floor((1 - Math.pow(1 - Math.max(0, (localFrame - 31) / 390), 2)) * 100_000_000);
  const crossedMilestone = (currentValue % 10_000_000 < prevValue % 10_000_000) && currentValue !== 0 && currentValue !== 100_000_000;
  // Pulse lasts ~6 frames (0.2s)
  const pulseIntensity = crossedMilestone ? 1 : 0; // Simplified: instant pulse. 
  // Better: Track pulse frame? No state. Use modulo on frame near milestone.
  // Approximation: If value is near milestone, pulse.
  const distToMilestone = currentValue % 10_000_000;
  const pulseScale = 1 + (distToMilestone < 50000 ? 0.15 * Math.sin(localFrame * 0.5) : 0); // Subtle wiggle near milestone
  const pulseColor = distToMilestone < 50000 ? COLORS.cyan : COLORS.neonGreen;

  return (
    <React.Fragment>
      {/* Dim Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: COLORS.dimOverlay,
          opacity: dimOpacity,
          pointerEvents: "none",
          zIndex: 5,
        }}
      />
      
      {/* Counter UI */}
      <div
        style={{
          ...getKineticStyle(COLORS.white, "clamp(1.5rem, 3vw, 2.5rem)"), // Label style base
          position: "absolute",
          bottom: "22vh", // Above number
          left: "50%",
          transform: `translateX(-50%) translateY(${ (1 - counterReveal) * 50 }px)`,
          opacity: counterReveal,
          color: COLORS.cyan,
          textShadow: "10px 10px 0 #000, -10px 10px 0 #000, 10px -10px 0 #000, -10px -10px 0 #000",
          WebkitTextStroke: "4px #000",
          fontFamily: FONT_STACK,
          fontWeight: 900,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          zIndex: 10,
        }}
      >
        TOTAL DONATED
      </div>

      <div
        style={{
          ...getKineticStyle(pulseColor, "clamp(4rem, 10vw, 9rem)"),
          position: "absolute",
          bottom: "10vh",
          left: "50%",
          transform: `translateX(-50%) scale(${pulseScale}) translateY(${ (1 - counterReveal) * 50 }px)`,
          opacity: counterReveal,
          fontVariantNumeric: "tabular-nums", // Prevent jitter
          textShadow: "10px 10px 0 #000, -10px 10px 0 #000, 10px -10px 0 #000, -10px -10px 0 #000",
          WebkitTextStroke: "4px #000",
          fontFamily: FONT_STACK,
          fontWeight: 900,
          zIndex: 10,
          willChange: "transform, color",
        }}
      >
        {formatNumber(currentValue)}
      </div>
    </React.Fragment>
  );
};

// ============================================================
// SEQUENCE COMPONENTS (Local Frame = 0)
// ============================================================

const Seq1_Hook: React.FC = () => {
  const frame = useCurrentFrame(); // 0 - 360
  return (
    <>
      {/* MORE MONEY @ Frame 60 (0:02) -> Out 150 (0:05) */}
      <KineticText
        localFrame={frame}
        inFrame={60}
        outFrame={150}
        animation="spring-pop"
        color={COLORS.neonGreen}
        fontSize="clamp(3rem, 6vw, 5rem)"
        position="lower-center"
      >
        MORE MONEY
      </KineticText>
    </>
  );
};

const Seq2_NameDrop: React.FC = () => {
  const frame = useCurrentFrame(); // 0 - 390 (390-780 global)
  // MRBEAST Drop @ Frame 30 (0:14 rel) 
  // Shake at impact ~Frame 50
  return (
    <>
      <KineticText
        localFrame={frame}
        inFrame={30}
        animation="heavy-drop"
        color={COLORS.cyan}
        fontSize="clamp(4rem, 8vw, 7rem)"
        position="lower-center"
        shakeConfig={{ start: 50, duration: 10, magnitude: 20 }}
      >
        MRBEAST
      </KineticText>
    </>
  );
};

const Seq3_Origin: React.FC = () => {
  const frame = useCurrentFrame(); // 0 - 330 (810-1140 global)
  // BEDROOM Slide @ Frame 30 (0:31 rel) -> Hold 90f -> Out 120
  return (
    <>
      <KineticText
        localFrame={frame}
        inFrame={30}
        outFrame={120}
        animation="slide-up"
        color={COLORS.hotPink}
        fontSize="clamp(3rem, 6vw, 5rem)"
        position="lower-center"
      >
        BEDROOM
      </KineticText>
    </>
  );
};

const Seq4_Proof: React.FC = () => {
  const frame = useCurrentFrame(); // 0 - 450 (1170-1620 global)
  
  // Image Flashes: Frame 30 (0:40 rel) -> 180 (0:45 rel) -- 5 images * 30f
  // Trees Text: Frame 90 (0:48 rel) -> 180 (0:51 rel)
  
  const wikiImages = [
    "https://placehold.co/640x360/00FFFF/000000?text=PRIVATE+ISLAND",
    "https://placehold.co/640x360/4ADE80/000000?text=HOMELESS+SHELTER",
    "https://placehold.co/640x360/FF00FF/000000?text=TEAM+TREES+20M",
    "https://placehold.co/640x360/FFFFFF/000000?text=CHOCOLATE+FACTORY",
    "https://placehold.co/640x360/FFA500/000000?text=BEAST+PHILANTHROPY",
  ];

  return (
    <>
      <ImageFlash localFrame={frame} startFrame={30} images={wikiImages} />
      
      <KineticText
        localFrame={frame}
        inFrame={90}
        outFrame={180}
        animation="spring-pop"
        color={COLORS.neonGreen}
        fontSize="clamp(2rem, 4vw, 3.5rem)"
        position="lower-left"
      >
        20 MILLION<br />TREES
      </KineticText>
    </>
  );
};

const Seq5_Data: React.FC = () => {
  const frame = useCurrentFrame(); // 0 - 1050 (1650-2700 global)
  return <DataCounter localFrame={frame} />;
};

// ============================================================
// MASTER COMPOSITION COMPONENT
// ============================================================

interface MrBeastDocumentarySequenceProps {
  /** Toggle safe zone visualization (Default: true in dev) */
  showSafeZone?: boolean;
}

export const MrBeastDocumentarySequence: React.FC<MrBeastDocumentarySequenceProps> = ({ 
  showSafeZone = process.env.NODE_ENV === "development" 
}) => {
  return (
    <>
      {/* MASTER AUDIO TRACK */}
      <Audio src={staticFile("mrbeast_full_vo.mp3")} />
      
      {/* STAGE WRAPPER - Handles Global Layout */}
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", background: "#000" }}>
        
        {/* BACKGROUND VIDEO SLOT (User injects here) */}
        {/* 
           <video 
             className="absolute-fill" 
             src={staticFile("broll.mp4")} 
             autoPlay 
             muted 
             loop 
             playsInline 
             style={{ objectFit: "cover", zIndex: 0 }}
           />
        */}

        {/* SEQUENCES - Global Timing Controlled by durationInFrames & from */}
        
        {/* Seq 1: 0 - 360 */}
        <Sequence from={0} durationInFrames={360}>
          <Seq1_Hook />
        </Sequence>

        {/* Seq 2: 390 - 780 (Gap 390-360 = 30 frames black/transition) */}
        <Sequence from={390} durationInFrames={390}>
          <Seq2_NameDrop />
        </Sequence>

        {/* Seq 3: 810 - 1140 */}
        <Sequence from={810} durationInFrames={330}>
          <Seq3_Origin />
        </Sequence>

        {/* Seq 4: 1170 - 1620 */}
        <Sequence from={1170} durationInFrames={450}>
          <Seq4_Proof />
        </Sequence>

        {/* Seq 5: 1650 - 2700 */}
        <Sequence from={1650} durationInFrames={1050}>
          <Seq5_Data />
        </Sequence>

        {/* SAFE ZONE OVERLAY (Top Level) */}
        <SafeZoneOverlay enabled={showSafeZone} />
        
      </div>
    </>
  );
};
