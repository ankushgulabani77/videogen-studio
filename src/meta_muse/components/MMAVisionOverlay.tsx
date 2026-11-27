import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, Audio, staticFile, Img } from 'remotion';

const CORAL = '#FF6B4A';
const CYAN = '#38BDF8';
const EMERALD = '#10B981';
const WHITE = '#FFFFFF';

export const MMAVisionOverlay: React.FC<{
  delay?: number;
  duration?: number;
}> = ({ delay = 0, duration = 480 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const relFrame = frame - delay;
  if (relFrame < 0 || relFrame > duration) return null;

  const entrance = spring({
    frame: relFrame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const pulse = interpolate(Math.sin((relFrame / 6) * Math.PI), [-1, 1], [0.7, 1.0]);
  const boxX = interpolate(Math.sin((relFrame / 20) * Math.PI), [-1, 1], [380, 440]);
  const boxY = interpolate(Math.cos((relFrame / 24) * Math.PI), [-1, 1], [220, 260]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#060C1A',
        overflow: 'hidden',
        opacity: entrance,
      }}
    >
      {relFrame === 0 && (
        <Audio src={staticFile('stargate/audio/sub_impact.wav')} volume={0.4} />
      )}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 60,
          right: 60,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(56, 189, 248, 0.3)',
          paddingBottom: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 10,
              height: 10,
              backgroundColor: '#EF4444',
              borderRadius: '50%',
              boxShadow: `0 0 10px rgba(239, 68, 68, ${pulse})`,
            }}
          />
          <span
            style={{
              fontFamily: '"Space Mono", monospace',
              fontSize: 13,
              fontWeight: 700,
              color: WHITE,
              letterSpacing: '0.12em',
            }}
          >
            REC [LIVE FEED] · PRIVATE MMA FACILITY · CAM-04 (NORTH OCTAGON)
          </span>
        </div>

        <div
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: 12,
            color: CYAN,
            letterSpacing: '0.08em',
          }}
        >
          AI VISION MODEL: MUSE_CV_CORE_v2.6 // AUTONOMOUS INFERENCE
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '32%',
          transform: 'translate(-50%, -50%)',
          width: 600,
          height: 480,
          border: '1px dashed rgba(56, 189, 248, 0.25)',
          borderRadius: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: boxX - 100,
            top: boxY - 100,
            width: 260,
            height: 320,
            border: `2px solid ${CYAN}`,
            backgroundColor: 'rgba(56, 189, 248, 0.08)',
            boxShadow: '0 0 20px rgba(56, 189, 248, 0.25)',
            overflow: 'hidden',
          }}
        >
          {/* Real Cutout of Zuckerberg under CV Vision Shader */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.85,
            }}
          >
            <Img
              src={staticFile('meta_muse/assets/images/zuck_cutout.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                filter: 'grayscale(1) contrast(1.4) brightness(0.85) drop-shadow(0 0 10px rgba(56, 189, 248, 0.5))',
              }}
            />
          </div>
          <div
            style={{
              position: 'absolute',
              top: -4,
              left: -4,
              width: 10,
              height: 10,
              borderLeft: `3px solid ${CORAL}`,
              borderTop: `3px solid ${CORAL}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: -4,
              right: -4,
              width: 10,
              height: 10,
              borderRight: `3px solid ${CORAL}`,
              borderTop: `3px solid ${CORAL}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -4,
              left: -4,
              width: 10,
              height: 10,
              borderLeft: `3px solid ${CORAL}`,
              borderBottom: `3px solid ${CORAL}`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -4,
              right: -4,
              width: 10,
              height: 10,
              borderRight: `3px solid ${CORAL}`,
              borderBottom: `3px solid ${CORAL}`,
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: -24,
              left: 0,
              backgroundColor: CYAN,
              color: '#060C1A',
              fontFamily: '"Space Mono", monospace',
              fontSize: 10,
              fontWeight: 800,
              padding: '2px 8px',
              letterSpacing: '0.06em',
            }}
          >
            SUBJECT: MARK ZUCKERBERG [CONF: 99.2%]
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 8,
              left: 8,
              fontFamily: '"Space Mono", monospace',
              fontSize: 10,
              color: WHITE,
              lineHeight: 1.5,
              textShadow: '0 1px 4px rgba(0,0,0,0.9)',
            }}
          >
            <div>HIP ROTATION: 82.4°</div>
            <div>GUARD HEIGHT: 142cm</div>
            <div style={{ color: CORAL, fontWeight: 700 }}>STAMINA DROP: -14% (RD 4)</div>
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 100,
          right: 60,
          width: 580,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          border: '1.5px solid rgba(255, 255, 255, 0.25)',
          borderLeft: `6px solid ${CORAL}`,
          borderRadius: 14,
          padding: '24px 28px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: 11,
            color: CORAL,
            fontWeight: 700,
            letterSpacing: '0.12em',
            marginBottom: 10,
          }}
        >
          // AUTONOMOUS SCRIPT GENERATION & EXECUTION
        </div>

        <div
          style={{
            fontFamily: '"Space Mono", monospace',
            fontSize: 13,
            color: EMERALD,
            lineHeight: 1.7,
            backgroundColor: 'rgba(6, 12, 26, 0.85)',
            padding: '16px 20px',
            borderRadius: 8,
            border: '1px solid rgba(16, 185, 129, 0.3)',
            marginBottom: 16,
          }}
        >
          <div>import cv2, torch, muse_cv</div>
          <div>stream = cv2.VideoCapture("rtsp://gym_feed_cam04")</div>
          <div>metrics = muse_cv.analyze_sparring(stream)</div>
          <div style={{ color: CYAN }}>if metrics.stamina_drop &gt; 0.12:</div>
          <div style={{ paddingLeft: 20, color: WHITE }}>muse.generate_coaching_note()</div>
          <div style={{ paddingLeft: 20, color: EMERALD }}>muse.push_to_watch(subject="Zuck")</div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 107, 74, 0.15)',
            border: `1.5px solid ${CORAL}`,
            borderRadius: 8,
            padding: '12px 18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: CORAL }} />
            <span style={{ fontFamily: '"Space Mono", monospace', fontSize: 11, color: CORAL, fontWeight: 700 }}>
              COACHING DISPATCH ALERT · SENT 03:42 AM
            </span>
          </div>
          <div style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 13, color: WHITE, fontWeight: 600 }}>
            "Guard dropped 6 inches at 3:14 mark during southpaw transition. Recovery lag: 1.8 seconds."
          </div>
        </div>
      </div>
    </div>
  );
};
