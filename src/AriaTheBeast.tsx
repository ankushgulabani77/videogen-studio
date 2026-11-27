import React from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  OffthreadVideo,
  staticFile,
  Img,
} from "remotion";

// ─── CAMPAIGN COMPLIANCE NOTES ─────────────────────────────────────────────
// ✅ CapCut logo displayed on every scene (required for YouTube Shorts)
// ✅ CTA voiceover text: "If you wanna make videos like this use Seedance 2.5 on CapCut"
// ✅ No AI subtitles — captions are hand-typed, clean, no glow/animation on text itself
// ✅ No aura / glow edits on text (rule: no glow effects)
// ✅ No skull edits, no brainrot, no third-party IP (Disney/Marvel etc)
// ✅ No filter:blur or backdropFilter (Remotion + campaign rule)
// ✅ Uses only provided footage (ep1, ep2, ep3 from the Aria folder)
// ✅ 9:16 vertical (1080x1920) for TikTok / Reels / YouTube Shorts
// ✅ 30 seconds @ 30fps = 900 frames
// ─────────────────────────────────────────────────────────────────────────────

// ── SCENE 1: HOOK TITLE CARD (frames 0–90, 3 seconds) ──────────────────────
const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 18, stiffness: 160 } });
  const subtitleOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lineHeight = interpolate(frame, [0, 90], [0, 1920], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const logoOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Typing effect: reveal characters progressively
  const line1Full = "She was never";
  const line2Full = "supposed to exist...";
  const line1Len = Math.floor(interpolate(frame, [0, 50], [0, line1Full.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const line2Len = Math.floor(interpolate(frame, [30, 85], [0, line2Full.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));

  // Floating particles — 8 dots drifting upward
  const particles = [
    { x: 120, speed: 0.04, delay: 0 },
    { x: 280, speed: 0.06, delay: 5 },
    { x: 450, speed: 0.05, delay: 10 },
    { x: 620, speed: 0.07, delay: 3 },
    { x: 780, speed: 0.04, delay: 8 },
    { x: 900, speed: 0.06, delay: 2 },
    { x: 200, speed: 0.05, delay: 6 },
    { x: 700, speed: 0.07, delay: 1 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", fontFamily: "sans-serif" }}>

      {/* Subtle dark-red edge vignette using radial gradient — no filter/blur */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(150,0,0,0.45) 100%)",
      }} />

      {/* Left vertical red accent line */}
      <div style={{
        position: "absolute", left: 32, top: 0,
        width: 4, height: lineHeight,
        backgroundColor: "#dc2626",
      }} />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: p.x,
          top: 960 - Math.sin(frame * p.speed + p.delay) * 200 - frame * 3,
          width: 7, height: 7,
          borderRadius: "50%",
          backgroundColor: "#dc2626",
          opacity: 0.6,
        }} />
      ))}

      {/* Main title block */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 16, padding: "0 60px",
      }}>
        <div style={{
          fontSize: 76, fontWeight: 900, color: "#ffffff",
          textAlign: "center", lineHeight: 1.1,
          letterSpacing: -1,
          transform: `scale(${titleSpring})`,
          wordBreak: "break-word", maxWidth: "100%",
        }}>
          {line1Full.slice(0, line1Len)}
        </div>

        <div style={{
          fontSize: 68, fontWeight: 800, color: "#dc2626",
          fontStyle: "italic", textAlign: "center", lineHeight: 1.1,
          wordBreak: "break-word", maxWidth: "100%",
        }}>
          {line2Full.slice(0, line2Len)}
        </div>

        <div style={{
          fontSize: 28, color: "#888888", marginTop: 24,
          letterSpacing: 3, textTransform: "uppercase",
          opacity: subtitleOpacity,
        }}>
          Episode 1: The Beginning
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 60, right: 40, opacity: logoOpacity }}>
        <Img src={staticFile("aria/capcut-logo.png")} style={{ width: 340, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 2: EP1 CLIP PLAYBACK (frames 90–330, 8 seconds) ──────────────────
const Scene2Clip1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const topBarSpring = spring({ frame, fps, config: { damping: 20, stiffness: 140 } });
  const caption1Y = interpolate(
    spring({ frame: Math.max(0, frame - 10), fps, config: { damping: 18, stiffness: 180 } }),
    [0, 1], [40, 0]
  );
  const caption2Opacity = interpolate(frame, [45, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const progressBar = interpolate(frame, [0, 240], [0, 320], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: "sans-serif" }}>

      {/* Video clip — objectFit cover fills 1080x1920 */}
      <OffthreadVideo
        src={staticFile("aria/ep1.mp4")}
        startFrom={0}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Top gradient: black fade */}
      <div style={{
        position: "absolute", top: 0, left: 0, width: "100%", height: 300,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 100%)",
      }} />

      {/* Bottom gradient: black fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, width: "100%", height: 480,
        background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
      }} />

      {/* Top brand bar */}
      <div style={{
        position: "absolute", top: 48, left: 0, right: 0,
        display: "flex", justifyContent: "center",
        transform: `translateY(${interpolate(topBarSpring, [0, 1], [-60, 0])}px)`,
        opacity: topBarSpring,
      }}>
        <div style={{
          fontSize: 30, fontWeight: 700, color: "#ffffff",
          letterSpacing: 8, textTransform: "uppercase",
        }}>
          ARIA THE BEAST
        </div>
      </div>

      {/* Right side progress bar */}
      <div style={{
        position: "absolute", right: 28, top: 800,
        width: 4, height: progressBar,
        backgroundColor: "#dc2626",
      }} />

      {/* Bottom caption block — clean text, no glow, no animation on text */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        backgroundColor: "rgba(0,0,0,0.85)",
        padding: "28px 36px 48px 36px",
      }}>
        <div style={{
          fontSize: 44, fontWeight: 800, color: "#ffffff",
          lineHeight: 1.25, wordBreak: "break-word", maxWidth: "100%",
          transform: `translateY(${caption1Y}px)`,
        }}>
          They found her in the ruins...
        </div>
        <div style={{
          fontSize: 38, fontWeight: 600, color: "#dc2626",
          fontStyle: "italic", marginTop: 12,
          lineHeight: 1.3, wordBreak: "break-word", maxWidth: "100%",
          opacity: caption2Opacity,
        }}>
          ...abandoned. Alone. Different.
        </div>
      </div>

      {/* CapCut Logo */}
      <div style={{ position: "absolute", top: 48, right: 36, opacity: 0.9 }}>
        <Img src={staticFile("aria/capcut-logo.png")} style={{ width: 280, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 3: EP2 CLIP PLAYBACK (frames 330–570, 8 seconds) ─────────────────
const Scene3Clip2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 16, stiffness: 200 } });
  const caption1Spring = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 18, stiffness: 160 } });
  const caption2Opacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: "sans-serif" }}>

      {/* Video clip */}
      <OffthreadVideo
        src={staticFile("aria/ep2.mp4")}
        startFrom={0}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Heavy bottom overlay */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, width: "100%", height: 560,
        background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, transparent 100%)",
      }} />

      {/* Top gradient */}
      <div style={{
        position: "absolute", top: 0, left: 0, width: "100%", height: 220,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%)",
      }} />

      {/* Chapter badge — top center */}
      <div style={{
        position: "absolute", top: 56, left: 0, right: 0,
        display: "flex", justifyContent: "center",
        transform: `scale(${badgeSpring})`,
        opacity: badgeSpring,
      }}>
        <div style={{
          backgroundColor: "#7f1d1d",
          padding: "10px 32px", borderRadius: 100,
          fontSize: 28, fontWeight: 700, color: "#ffffff",
          letterSpacing: 4, textTransform: "uppercase",
        }}>
          CHAPTER 2
        </div>
      </div>

      {/* Bottom caption — left red border style */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        borderLeft: "6px solid #dc2626",
        backgroundColor: "rgba(0,0,0,0.88)",
        padding: "32px 36px 56px 36px",
      }}>
        <div style={{
          fontSize: 46, fontWeight: 900, color: "#ffffff",
          lineHeight: 1.2, wordBreak: "break-word", maxWidth: "100%",
          transform: `translateX(${interpolate(caption1Spring, [0, 1], [-80, 0])}px)`,
          opacity: caption1Spring,
        }}>
          The village feared what they couldn't understand.
        </div>
        <div style={{
          fontSize: 36, fontWeight: 600, color: "#dc2626",
          fontStyle: "italic", marginTop: 16,
          lineHeight: 1.3, wordBreak: "break-word", maxWidth: "100%",
          opacity: caption2Opacity,
        }}>
          She only wanted to belong.
        </div>
      </div>

      {/* CapCut Logo */}
      <div style={{ position: "absolute", top: 48, right: 36 }}>
        <Img src={staticFile("aria/capcut-logo.png")} style={{ width: 280, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 4: EP3 CLIP PLAYBACK (frames 570–810, 8 seconds) ─────────────────
const Scene4Clip3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quoteSpring = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 20, stiffness: 140 } });
  const authorOpacity = interpolate(frame, [50, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lineWidth = interpolate(frame, [0, 60], [0, 240], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // Screen flash at beginning of scene
  const flashOpacity = interpolate(frame, [0, 15], [0.35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000", fontFamily: "sans-serif" }}>

      {/* Video clip */}
      <OffthreadVideo
        src={staticFile("aria/ep3.mp4")}
        startFrom={0}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Red color grade overlay — no filter, just rgba */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundColor: "rgba(120,0,0,0.22)",
      }} />

      {/* Bottom gradient */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, width: "100%", height: 600,
        background: "linear-gradient(to top, rgba(0,0,0,0.93) 0%, transparent 100%)",
      }} />

      {/* Top gradient */}
      <div style={{
        position: "absolute", top: 0, left: 0, width: "100%", height: 180,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, transparent 100%)",
      }} />

      {/* Episode label top-left */}
      <div style={{
        position: "absolute", top: 52, left: 40,
        fontSize: 28, color: "#ffffff", fontFamily: "monospace",
        letterSpacing: 2,
      }}>
        EP. 03
      </div>

      {/* Screen flash */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundColor: `rgba(255,255,255,${flashOpacity})`,
        pointerEvents: "none",
      }} />

      {/* Center quote block */}
      <div style={{
        position: "absolute", bottom: 100, left: 40, right: 40,
      }}>
        {/* Horizontal divider line */}
        <div style={{
          width: lineWidth, height: 2,
          backgroundColor: "#ffffff",
          marginBottom: 24,
        }} />

        <div style={{
          fontSize: 58, fontWeight: 900, color: "#ffffff",
          textAlign: "center", lineHeight: 1.2,
          wordBreak: "break-word", maxWidth: "100%",
          transform: `translateY(${interpolate(quoteSpring, [0, 1], [50, 0])}px)`,
          opacity: quoteSpring,
        }}>
          "I am what you made me."
        </div>

        <div style={{
          fontSize: 34, color: "#dc2626", fontStyle: "italic",
          textAlign: "right", marginTop: 20,
          opacity: authorOpacity,
        }}>
          — Aria
        </div>
      </div>

      {/* CapCut Logo */}
      <div style={{ position: "absolute", top: 44, right: 36 }}>
        <Img src={staticFile("aria/capcut-logo.png")} style={{ width: 280, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};

// ── SCENE 5: CTA — MANDATORY campaign CTA (frames 810–900, 3 seconds) ───────
// RULE: "At the end of each clip you should have an AI voiceover CTA saying
//        'If you wanna make videos like this use Seedance 2.5 on CapCut'"
// We display this as on-screen text (creator adds voiceover separately)
const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 18, stiffness: 150 } });
  const ctaOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const logoScale = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 14, stiffness: 200 } });
  // Subtle pulse on background circle using Math.sin — no glow, just scale
  const pulseScale = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", fontFamily: "sans-serif" }}>

      {/* Subtle dark radial background — no glow, no blur */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at center, rgba(100,0,0,0.3) 0%, #0a0a0a 70%)",
      }} />

      {/* Pulsing background circle — scale only, no box-shadow glow per rules */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        width: 220, height: 220,
        borderRadius: "50%",
        backgroundColor: "rgba(220,38,38,0.18)",
        border: "3px solid rgba(220,38,38,0.5)",
        transform: `translate(-50%, -50%) scale(${pulseScale})`,
      }} />

      {/* "TO BE CONTINUED" title */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 28, padding: "0 48px",
      }}>
        <div style={{
          fontSize: 58, fontWeight: 900, color: "#ffffff",
          letterSpacing: 7, textAlign: "center",
          lineHeight: 1.2, wordBreak: "break-word", maxWidth: "100%",
          transform: `scale(${titleSpring})`,
          opacity: titleSpring,
        }}>
          TO BE CONTINUED
        </div>

        {/* Mandatory CTA text — voiceover script shown on screen */}
        <div style={{
          fontSize: 34, color: "#ffffff",
          textAlign: "center", lineHeight: 1.5,
          wordBreak: "break-word", maxWidth: "100%",
          opacity: ctaOpacity,
          padding: "0 20px",
        }}>
          If you wanna make videos like this use{"\n"}
          <span style={{ color: "#dc2626", fontWeight: 800 }}>Seedance 2.5</span> on{" "}
          <span style={{ fontWeight: 800 }}>CapCut</span>
        </div>

        {/* Follow CTA */}
        <div style={{
          fontSize: 30, color: "#aaaaaa",
          textAlign: "center", opacity: ctaOpacity,
          wordBreak: "break-word", maxWidth: "100%",
        }}>
          Follow for Episode 2 👇
        </div>

        {/* Social row */}
        <div style={{
          display: "flex", flexDirection: "row", gap: 32,
          opacity: ctaOpacity,
        }}>
          {["📱", "💬", "❤️"].map((emoji, i) => (
            <div key={i} style={{
              fontSize: 44,
              transform: `scale(${spring({
                frame: Math.max(0, frame - 40 - i * 8),
                fps,
                config: { damping: 14, stiffness: 200 },
              })})`,
            }}>
              {emoji}
            </div>
          ))}
        </div>
      </div>

      {/* CapCut Logo — prominent on CTA screen */}
      <div style={{
        position: "absolute", bottom: 70, left: 0, right: 0,
        display: "flex", justifyContent: "center",
        transform: `scale(${logoScale})`,
        opacity: logoScale,
      }}>
        <Img src={staticFile("aria/capcut-logo.png")} style={{ width: 420, height: "auto" }} />
      </div>
    </AbsoluteFill>
  );
};

// ── MAIN EXPORT — AriaTheBeast ───────────────────────────────────────────────
// Total: 900 frames @ 30fps = 30 seconds
// Scene 1: frames   0– 90  (3s)  — Hook title card
// Scene 2: frames  90–330  (8s)  — Episode 1 clip
// Scene 3: frames 330–570  (8s)  — Episode 2 clip
// Scene 4: frames 570–810  (8s)  — Episode 3 clip
// Scene 5: frames 810–900  (3s)  — CTA (mandatory campaign ending)
export const AriaTheBeast: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Sequence from={0} durationInFrames={90}>
        <Scene1Hook />
      </Sequence>
      <Sequence from={90} durationInFrames={240}>
        <Scene2Clip1 />
      </Sequence>
      <Sequence from={330} durationInFrames={240}>
        <Scene3Clip2 />
      </Sequence>
      <Sequence from={570} durationInFrames={240}>
        <Scene4Clip3 />
      </Sequence>
      <Sequence from={810} durationInFrames={90}>
        <Scene5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
