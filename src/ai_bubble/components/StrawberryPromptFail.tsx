import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface StrawberryPromptFailProps {
  enterFrame?: number;
  stampFrame?: number;
}

export const StrawberryPromptFail: React.FC<StrawberryPromptFailProps> = ({
  enterFrame = 0,
  stampFrame = 65,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = Math.max(0, frame - enterFrame);

  // Entrance spring of the browser card
  const cardEntrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const cardY = interpolate(cardEntrance, [0, 1], [40, 0]);
  const cardOpacity = interpolate(cardEntrance, [0, 1], [0, 1]);

  const queryText = "How many 'r's are in strawberry?";
  const typedLength = Math.min(
    queryText.length,
    Math.max(0, Math.floor((relFrame - 10) * 1.6))
  );
  const displayedQuery = queryText.slice(0, typedLength);

  // AI response appears at relFrame 35
  const responseEntrance = spring({
    frame: Math.max(0, relFrame - 35),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const responseOpacity = interpolate(responseEntrance, [0, 1], [0, 1]);

  // Stamp slam at stampFrame
  const relStampFrame = Math.max(0, relFrame - stampFrame);
  const stampSpring = spring({
    frame: relStampFrame,
    fps,
    config: { damping: 8, stiffness: 260 },
  });
  const stampScale = interpolate(stampSpring, [0, 1], [3.0, 1.0]);
  const stampOpacity = interpolate(stampSpring, [0, 1], [0, 1]);

  // Screen shake on stamp impact
  const shakeX =
    relStampFrame >= 0 && relStampFrame <= 8
      ? Math.sin(relStampFrame * 3.0) * (8 - relStampFrame) * 2.0
      : 0;
  const shakeY =
    relStampFrame >= 0 && relStampFrame <= 8
      ? Math.cos(relStampFrame * 3.2) * (8 - relStampFrame) * 1.5
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 140,
        left: 180,
        right: 180,
        height: 680,
        transform: `translateY(${cardY}px) translate(${shakeX}px, ${shakeY}px)`,
        opacity: cardOpacity,
        backgroundColor: 'rgba(15, 23, 42, 0.88)',
        backdropFilter: 'blur(30px) saturate(180%)',
        WebkitBackdropFilter: 'blur(30px) saturate(180%)',
        border: '1.5px solid rgba(255, 255, 255, 0.20)',
        borderLeft: '6px solid #FF6B4A',
        borderRadius: 20,
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.75)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, system-ui, sans-serif',
        zIndex: 40,
      }}
    >
      {/* App Header Bar */}
      <div
        style={{
          height: 60,
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          backgroundColor: 'rgba(0, 0, 0, 0.30)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
          <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          <span style={{ marginLeft: 16, fontSize: 14, fontWeight: 700, color: 'rgba(255, 255, 255, 0.70)', letterSpacing: '0.04em' }}>
            SUPERINTELLIGENCE BENCHMARK · QUERY 01
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 800, padding: '3px 10px', backgroundColor: 'rgba(255, 107, 74, 0.20)', color: '#FF6B4A', border: '1px solid #FF6B4A', borderRadius: 4 }}>
            LIVE TEST
          </span>
        </div>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, padding: '40px 48px', display: 'flex', flexDirection: 'column', gap: 32 }}>
        {/* User Query Bubble */}
        <div style={{ alignSelf: 'flex-end', maxWidth: '75%' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', marginBottom: 6, textAlign: 'right' }}>
            HUMAN USER
          </div>
          <div
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              padding: '16px 24px',
              borderRadius: '16px 16px 4px 16px',
              fontSize: 24,
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            {displayedQuery}
            {relFrame < 35 && <span style={{ opacity: Math.floor(relFrame / 6) % 2 === 0 ? 1 : 0 }}>|</span>}
          </div>
        </div>

        {/* AI Response Bubble */}
        {relFrame >= 35 && (
          <div style={{ alignSelf: 'flex-start', maxWidth: '75%', opacity: responseOpacity }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#FF6B4A', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <span>AUTONOMOUS AGI MODEL</span>
            </div>
            <div
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                color: '#FFFFFF',
                padding: '18px 26px',
                borderRadius: '16px 16px 16px 4px',
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.4,
              }}
            >
              There are <span style={{ color: '#EF4444', fontWeight: 900, textDecoration: 'underline' }}>2</span> 'r's in strawberry.
            </div>
          </div>
        )}
      </div>

      {/* Slam Rubber Stamp */}
      {relFrame >= stampFrame && (
        <div
          style={{
            position: 'absolute',
            top: '42%',
            left: '32%',
            transform: `scale(${stampScale}) rotate(-12deg)`,
            opacity: stampOpacity,
            border: '6px solid #EF4444',
            padding: '12px 36px',
            borderRadius: 8,
            backgroundColor: 'rgba(239, 68, 68, 0.15)',
            boxShadow: '0 0 40px rgba(239, 68, 68, 0.6)',
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              fontSize: 54,
              fontWeight: 900,
              color: '#EF4444',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              fontFamily: 'Impact, Bebas Neue, sans-serif',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            HALLUCINATION
          </span>
        </div>
      )}
    </div>
  );
};
