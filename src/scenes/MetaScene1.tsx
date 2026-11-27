import React from 'react';
import { Sequence, AbsoluteFill, interpolate, spring, Easing, useCurrentFrame, useVideoConfig, Img } from 'remotion';

// ─────────────────────────────────────────────────────────────────────────────
// BUGS FIXED FROM ORIGINAL:
// 1. Removed `import { Html } from '@remotion/html'` — unused + disallowed import
// 2. CutTwoContrast: removed `const localFrame = frame - 150` — Sequence already
//    resets frame to 0. Was causing spring/interpolate to receive negative values.
// 3. CutThreeUIScroll: removed `const localFrame = frame - 270` — same bug.
//    All interpolate ranges updated to be 0-based.
// 4. <img> → <Img> from 'remotion' for proper pre-frame asset loading.
// 5. Removed unused `WIDTH`, `HEIGHT` constants (useVideoConfig() used instead).
// ─────────────────────────────────────────────────────────────────────────────

const FPS = 30;

// Cut durations (frames)
const CUT1_DURATION = 150; // 5s  — "The Number 12"
const CUT2_DURATION = 120; // 4s  — "12 Ads vs 2 Friends"
const CUT3_DURATION = 210; // 7s  — "The Phone Scroll"
export const SCENE1_TOTAL = CUT1_DURATION + CUT2_DURATION + CUT3_DURATION; // 480 frames = 16s

// ─────────────────────────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────────────────────────
interface PostData {
  id: number;
  author: string;
  handle: string;
  avatar: string;
  content: string;
  isSponsored: boolean;
}

const MOCK_POSTS: PostData[] = [
  {
    id: 1,
    author: 'TechCrunch',
    handle: '@TechCrunch',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=tech',
    content: 'BREAKING: New AI model outperforms human coders in benchmark tests. The implications for the job market are staggering. 🧵👇',
    isSponsored: true,
  },
  {
    id: 2,
    author: 'Sarah Chen',
    handle: '@sarahcodes',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah',
    content: 'Just shipped v2.0 of my side project! 6 months of weekends. The feedback has been incredible. Indie hacking is hard but worth it. 🚀',
    isSponsored: false,
  },
  {
    id: 3,
    author: 'The Verge',
    handle: '@verge',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=verge',
    content: 'Apple Vision Pro 2 leaks suggest a lighter frame and external battery pack. Launch timeline reportedly pushed to late 2025.',
    isSponsored: true,
  },
  {
    id: 4,
    author: 'Alex Rivera',
    handle: '@alexr_dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    content: 'Hot take: TypeScript enums are an anti-pattern. Use union types instead. Fight me in the replies. ⚔️',
    isSponsored: false,
  },
  {
    id: 5,
    author: 'MongoDB',
    handle: '@MongoDB',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=mongo',
    content: 'Stop managing infrastructure. Start building apps. Try Atlas Serverless free today. 👉 link.in.bio #ad',
    isSponsored: true,
  },
  {
    id: 6,
    author: 'Nike',
    handle: '@Nike',
    avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=nike',
    content: 'Find your fast. New running gear — engineered for speed. Shop the collection now. 👟 #Sponsored',
    isSponsored: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// CUT 1 — "THE NUMBER 12" (frames 0–149 inside its Sequence → local frame 0–149)
// ─────────────────────────────────────────────────────────────────────────────
const CutOneDataShock: React.FC = () => {
  // frame is 0-based inside this Sequence — NO subtraction needed
  const frame = useCurrentFrame();

  // Cinematic zoom: scale 2 → 1 over full 150 frames
  const scale = interpolate(frame, [0, 150], [2, 1], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Sub-label fades in slightly after number starts zooming
  const textOpacity = interpolate(frame, [20, 60], [0, 1], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: '#000000',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Subtle Red Radial Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255, 59, 48, 0.18) 0%, transparent 70%)',
        }}
      />

      {/* Giant "12" */}
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          willChange: 'transform',
        }}
      >
        <div
          className="text-white font-black tracking-tight leading-none select-none"
          style={{ fontSize: 280 }}
        >
          12
        </div>
      </div>

      {/* Sub-label */}
      <div
        className="mt-10 text-center px-20"
        style={{ opacity: textOpacity, willChange: 'opacity' }}
      >
        <p
          className="font-bold uppercase tracking-widest"
          style={{ color: '#FF3B30', fontSize: 48 }}
        >
          ADS IN THE LAST 60 SECONDS
        </p>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CUT 2 — "12 ADS vs 2 FRIENDS" (local frame 0–119 inside its Sequence)
// ─────────────────────────────────────────────────────────────────────────────
const CutTwoContrast: React.FC = () => {
  // BUG FIX: frame is 0-based here — do NOT subtract 150
  const frame = useCurrentFrame();

  // Snappy "Apple-style" spring slide — both panels snap in from opposite sides
  const slideSpring = spring({
    frame,           // ✅ 0-based, correct
    fps: FPS,
    config: { stiffness: 400, damping: 28, mass: 1 },
  });

  // Left panel: slides in from left (-960px → 0)
  const leftTranslate = interpolate(slideSpring, [0, 1], [-960, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Right panel: slides in from right (+960px → 0)
  const rightTranslate = interpolate(slideSpring, [0, 1], [960, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Counting numbers 0 → target
  const counterSpring = spring({
    frame,           // ✅ 0-based, correct
    fps: FPS,
    config: { stiffness: 300, damping: 25 },
  });
  const countAds     = Math.round(interpolate(counterSpring, [0, 1], [0, 12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const countFriends = Math.round(interpolate(counterSpring, [0, 1], [0, 2],  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <AbsoluteFill
      style={{
        background: '#030712',
        display: 'flex',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Center divider */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: 1,
          background: 'rgba(255,255,255,0.25)',
          transform: 'translateX(-50%)',
        }}
      />

      {/* LEFT — ADS (RED) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 80,
          paddingRight: 80,
          transform: `translateX(${leftTranslate}px)`,
          willChange: 'transform',
        }}
      >
        <div
          className="font-black tabular-nums tracking-tight"
          style={{
            fontSize: 140,
            color: '#FF3B30',
            textShadow: '0 0 40px rgba(255, 59, 48, 0.6)',
          }}
        >
          {countAds}
        </div>
        <div
          className="font-semibold uppercase tracking-widest"
          style={{ fontSize: 36, color: '#FF3B30', marginTop: 24 }}
        >
          ADS
        </div>
      </div>

      {/* RIGHT — FRIENDS (BLUE) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '50%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          paddingLeft: 80,
          paddingRight: 80,
          transform: `translateX(${rightTranslate}px)`,
          willChange: 'transform',
        }}
      >
        <div
          className="font-black tabular-nums tracking-tight"
          style={{
            fontSize: 140,
            color: '#007AFF',
            textShadow: '0 0 40px rgba(0, 122, 255, 0.6)',
          }}
        >
          {countFriends}
        </div>
        <div
          className="font-semibold uppercase tracking-widest"
          style={{ fontSize: 36, color: '#007AFF', marginTop: 24 }}
        >
          FRIENDS
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEED POST — individual post card inside the scrolling phone
// ─────────────────────────────────────────────────────────────────────────────
interface FeedPostProps {
  post: PostData;
}

const FeedPost: React.FC<FeedPostProps> = ({ post }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'row',
      padding: '20px 16px',
      position: 'relative',
      background: '#000000',
      borderBottom: '1px solid rgba(39,39,42,0.5)',
      minHeight: 180,
    }}
  >
    {/* Sponsored Badge */}
    {post.isSponsored && (
      <div
        style={{
          position: 'absolute',
          top: 16,
          right: 16,
          zIndex: 10,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 12px',
          borderRadius: 999,
          fontSize: 12,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          background: 'rgba(255, 149, 0, 0.2)',
          color: '#FF9500',
          border: '1px solid rgba(255, 149, 0, 0.3)',
        }}
      >
        Sponsored
      </div>
    )}

    {/* Avatar — using <Img> from remotion for proper pre-fetching */}
    <div style={{ position: 'relative', flexShrink: 0, width: 48, height: 48, marginRight: 16 }}>
      <Img
        src={post.avatar}
        style={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          objectFit: 'cover',
          outline: '2px solid #27272a',
        }}
        from={-2} />
    </div>

    {/* Content */}
    <div style={{ flex: 1, minWidth: 0, color: '#ffffff' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
        <span style={{ fontWeight: 700, fontSize: 17 }}>{post.author}</span>
        <span style={{ color: '#71717a', fontSize: 15 }}>{post.handle}</span>
        <span style={{ color: '#71717a', fontSize: 15 }}>·</span>
        <span style={{ color: '#71717a', fontSize: 15 }}>2h</span>
      </div>
      <p
        style={{
          fontSize: 17,
          lineHeight: 1.6,
          color: '#f4f4f5',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        {post.content}
      </p>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// CUT 3 — "THE PHONE SCROLL" (local frame 0–209 inside its Sequence)
// ─────────────────────────────────────────────────────────────────────────────
const CutThreeUIScroll: React.FC = () => {
  // BUG FIX: frame is 0-based here — do NOT subtract 270
  const frame = useCurrentFrame();

  // "Finger flick" deceleration: 0px → -900px over 210 frames
  const scrollY = interpolate(frame, [0, 210], [0, -900], {
    easing: Easing.bezier(0.25, 1, 0.5, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const phoneWidth  = 390;
  const phoneHeight = 844;
  const borderRadius = 44;

  return (
    <AbsoluteFill
      style={{
        background: '#030712',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1200px',
      }}
    >
      {/* Subtle ambient glow behind phone */}
      <div
        style={{
          position: 'absolute',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Phone Frame */}
      <div
        style={{
          width: phoneWidth,
          height: phoneHeight,
          borderRadius,
          border: '4px solid #27272a',
          background: '#000000',
          overflow: 'hidden',
          boxShadow:
            '0 50px 100px -20px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.05) inset',
          transform: 'rotateX(2deg) rotateY(-3deg)',
          transformStyle: 'preserve-3d',
          position: 'relative',
        }}
      >
        {/* Dynamic Island notch */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
            width: 120,
            height: 34,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
            background: '#000000',
          }}
        />

        {/* Status bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 54,
            background: '#000000',
            zIndex: 10,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '0 24px 8px',
          }}
        >
          <span style={{ color: '#ffffff', fontSize: 12, fontWeight: 600 }}>9:41</span>
          <span style={{ color: '#ffffff', fontSize: 11 }}>▊▊▊ 5G 🔋</span>
        </div>

        {/* Scrolling Feed */}
        <div
          style={{
            position: 'absolute',
            top: 54,
            left: 0,
            right: 0,
            bottom: 0,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              transform: `translateY(${scrollY}px)`,
              willChange: 'transform',
            }}
          >
            {MOCK_POSTS.map((post) => (
              <FeedPost key={post.id} post={post} />
            ))}
            {/* Bottom buffer so scroll doesn't snap to empty space */}
            <div style={{ height: 200, background: '#000' }} />
          </div>
        </div>

        {/* Bottom Nav Bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 60,
            background: 'rgba(0,0,0,0.9)',
            borderTop: '1px solid #27272a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            zIndex: 20,
            fontSize: 22,
          }}
        >
          <span>🏠</span><span>🔍</span><span>🎬</span><span>🛍</span><span>👤</span>
        </div>
      </div>

      {/* AD COUNT BADGE — overlaid on phone corner */}
      <div
        style={{
          position: 'absolute',
          bottom: '18%',
          right: '22%',
          background: 'rgba(255,59,48,0.95)',
          color: '#ffffff',
          fontWeight: 800,
          fontSize: 28,
          padding: '12px 24px',
          borderRadius: 12,
          boxShadow: '0 8px 32px rgba(255,59,48,0.5)',
          letterSpacing: '0.02em',
          opacity: interpolate(frame, [60, 90], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
          transform: `scale(${interpolate(frame, [60, 90], [0.8, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })})`,
        }}
      >
        3 of 6 posts = ADS
      </div>
    </AbsoluteFill>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT — SceneOneHook
// ─────────────────────────────────────────────────────────────────────────────
export const MetaScene1: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#000000' }}>
      {/* Cut 1: 0–149 (5s) */}
      <Sequence from={0} durationInFrames={CUT1_DURATION}>
        <CutOneDataShock />
      </Sequence>

      {/* Cut 2: 150–269 (4s) — frame inside resets to 0 */}
      <Sequence from={CUT1_DURATION} durationInFrames={CUT2_DURATION}>
        <CutTwoContrast />
      </Sequence>

      {/* Cut 3: 270–479 (7s) — frame inside resets to 0 */}
      <Sequence from={CUT1_DURATION + CUT2_DURATION} durationInFrames={CUT3_DURATION}>
        <CutThreeUIScroll />
      </Sequence>
    </AbsoluteFill>
  );
};
