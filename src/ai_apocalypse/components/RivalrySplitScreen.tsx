import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig, staticFile, Audio, Img } from 'remotion';

interface RivalrySplitScreenProps {
  leftTitle?: string;
  leftSub?: string;
  leftTag?: string;
  leftQuote?: string;
  leftPhoto?: string;
  leftPhotos?: string[];
  rightTitle?: string;
  rightSub?: string;
  rightTag?: string;
  rightQuote?: string;
  rightPhoto?: string;
  rightPhotos?: string[];
  delay?: number;
  duration?: number;
}

export const RivalrySplitScreen: React.FC<RivalrySplitScreenProps> = ({
  leftTitle = 'GEOFFREY HINTON',
  leftSub = 'Existential Extinction Risk · Pre-deployment Licensure · Closed Moats',
  leftTag = 'THE DOOMSTER DOCTRINE',
  leftQuote = '“These things might become smarter than us and take over. I left Google so I could speak freely about the risk.”',
  leftPhoto = 'ai_apocalypse/assets/images/hinton_cbs_interview.jpg',
  leftPhotos,
  rightTitle = 'YANN LeCUN',
  rightSub = 'Physical Grounding · Open Source Weights · Common Sense Deficit',
  rightTag = 'THE SCIENTIFIC SKEPTIC',
  rightQuote = '“Current LLMs have less common sense than a house cat. You cannot control what has no world model.”',
  rightPhoto = 'ai_apocalypse/assets/images/lecun_keynote_stage.jpg',
  rightPhotos,
  delay = 0,
  duration = 240,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  if (frame < delay) return null;

  // Exit transition in final 15 frames
  const exitStart = delay + duration - 15;
  const exitProgress = interpolate(frame, [exitStart, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);
  const exitScale = interpolate(exitProgress, [0, 1], [1, 1.02]);

  const opacity = interpolate(entrance, [0, 1], [0, 1]) * exitOpacity;
  const contentTranslateLeft = interpolate(entrance, [0, 1], [-40, 0]);
  const contentTranslateRight = interpolate(entrance, [0, 1], [40, 0]);

  const perSidePhotoDuration = 25; // 0.83s per photo tick
  const relFrame = Math.max(0, frame - delay);
  const leftIdx = Math.floor(relFrame / perSidePhotoDuration);
  const leftPhotoFrame = relFrame % perSidePhotoDuration;
  const currentLeftPhoto = leftPhotos && leftPhotos.length > 0
    ? leftPhotos[leftIdx % leftPhotos.length]
    : leftPhoto;
  const leftScale = interpolate(leftPhotoFrame, [0, perSidePhotoDuration], [1.02, 1.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rightIdx = Math.floor(relFrame / perSidePhotoDuration);
  const rightPhotoFrame = relFrame % perSidePhotoDuration;
  const currentRightPhoto = rightPhotos && rightPhotos.length > 0
    ? rightPhotos[rightIdx % rightPhotos.length]
    : rightPhoto;
  const rightScale = interpolate(rightPhotoFrame, [0, perSidePhotoDuration], [1.07, 1.02], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 40,
        opacity,
        transform: `scale(${exitScale})`,
      }}
    >
      {frame === delay && (
        <Audio src={staticFile('ai_apocalypse/assets/audio/sub_impact.wav')} volume={0.30} />
      )}

      {/* LEFT HALF: THE DOOMSTER DOCTRINE (GEOFFREY HINTON) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '50%',
          height: '100%',
          overflow: 'hidden',
          borderRight: '1.5px solid rgba(255, 255, 255, 0.35)',
        }}
      >
        {/* Real Portrait of Hinton with Rich Contrast and Oxblood Wash (Zero Black Background) */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Img
            src={staticFile(currentLeftPhoto)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 20%',
              filter: 'contrast(1.15) brightness(0.72) saturate(0.95)',
              transform: `scale(${leftScale})`,
            }}
          />
          {/* Wall Street Oxblood Editorial Wash */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(135deg, rgba(14, 18, 28, 0.70) 0%, rgba(185, 28, 28, 0.35) 60%, rgba(185, 28, 28, 0.52) 100%)',
            }}
          />
        </div>

        {/* Content Box */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 60px 0 80px',
            gap: '16px',
            zIndex: 2,
            transform: `translateX(${contentTranslateLeft}px)`,
          }}
        >
          {/* Tag: Oxblood Red */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              backgroundColor: '#B91C1C',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              padding: '6px 14px',
              borderRadius: '2px',
              boxShadow: '0 4px 15px rgba(185, 28, 28, 0.6)',
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#FAF7F0',
                boxShadow: '0 0 6px #FAF7F0',
              }}
            />
            <span
              style={{
                color: '#FAF7F0',
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: '2px',
                fontFamily: "'Space Mono', 'Courier New', monospace",
                textTransform: 'uppercase',
              }}
            >
              {leftTag}
            </span>
          </div>

          {/* Name: Editorial Serif */}
          <div
            style={{
              color: '#FAF7F0',
              fontSize: 48,
              fontWeight: 900,
              fontFamily: "'Playfair Display', 'Georgia', serif",
              lineHeight: 1.05,
              letterSpacing: '-0.5px',
              textShadow: '0 4px 20px rgba(0,0,0,0.95)',
            }}
          >
            {leftTitle}
          </div>

          {/* Subtext: Monospace Dossier */}
          <div
            style={{
              color: 'rgba(255, 255, 255, 0.90)',
              fontSize: 14,
              fontWeight: 700,
              lineHeight: 1.45,
              fontFamily: "'Space Mono', monospace",
              maxWidth: 540,
              letterSpacing: '0.8px',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)',
            }}
          >
            {leftSub}
          </div>

          {/* Verbatim Core Thesis Quote Callout */}
          <div
            style={{
              marginTop: 6,
              padding: '14px 20px',
              borderLeft: '4px solid #B91C1C',
              backgroundColor: '#14171F',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeftWidth: '4px',
              borderLeftColor: '#B91C1C',
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontStyle: 'italic',
              fontSize: 16,
              color: '#FAF7F0',
              lineHeight: 1.45,
              maxWidth: 540,
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.85)',
            }}
          >
            {leftQuote}
          </div>
        </div>
      </div>

      {/* RIGHT HALF: THE SCIENTIFIC SKEPTIC (YANN LeCUN) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        {/* Real Portrait of LeCun with Rich Contrast and Blueprint Wash (Zero Black Background) */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <Img
            src={staticFile(currentRightPhoto)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 20%',
              filter: 'contrast(1.15) brightness(0.72) saturate(0.95)',
              transform: `scale(${rightScale})`,
            }}
          />
          {/* Bloomberg Blueprint Navy Editorial Wash */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(225deg, rgba(10, 18, 30, 0.70) 0%, rgba(2, 132, 199, 0.35) 60%, rgba(2, 132, 199, 0.52) 100%)',
            }}
          />
        </div>

        {/* Content Box */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 80px 0 60px',
            gap: '16px',
            zIndex: 2,
            transform: `translateX(${contentTranslateRight}px)`,
          }}
        >
          {/* Tag: Blueprint Navy */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              backgroundColor: '#0284C7',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              padding: '6px 14px',
              borderRadius: '2px',
              boxShadow: '0 4px 15px rgba(2, 132, 199, 0.6)',
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#FAF7F0',
                boxShadow: '0 0 6px #FAF7F0',
              }}
            />
            <span
              style={{
                color: '#FAF7F0',
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: '2px',
                fontFamily: "'Space Mono', 'Courier New', monospace",
                textTransform: 'uppercase',
              }}
            >
              {rightTag}
            </span>
          </div>

          {/* Name: Editorial Serif */}
          <div
            style={{
              color: '#FAF7F0',
              fontSize: 48,
              fontWeight: 900,
              fontFamily: "'Playfair Display', 'Georgia', serif",
              lineHeight: 1.05,
              letterSpacing: '-0.5px',
              textShadow: '0 4px 20px rgba(0,0,0,0.95)',
            }}
          >
            {rightTitle}
          </div>

          {/* Subtext: Monospace Dossier */}
          <div
            style={{
              color: 'rgba(255, 255, 255, 0.90)',
              fontSize: 14,
              fontWeight: 700,
              lineHeight: 1.45,
              fontFamily: "'Space Mono', monospace",
              maxWidth: 540,
              letterSpacing: '0.8px',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)',
            }}
          >
            {rightSub}
          </div>

          {/* Verbatim Core Thesis Quote Callout */}
          <div
            style={{
              marginTop: 6,
              padding: '14px 20px',
              borderLeft: '4px solid #0284C7',
              backgroundColor: '#101926',
              border: '1px solid rgba(255, 255, 255, 0.16)',
              borderLeftWidth: '4px',
              borderLeftColor: '#0284C7',
              fontFamily: "'Playfair Display', 'Georgia', serif",
              fontStyle: 'italic',
              fontSize: 16,
              color: '#BAE6FD',
              lineHeight: 1.45,
              maxWidth: 540,
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.85)',
            }}
          >
            {rightQuote}
          </div>
        </div>
      </div>

      {/* CENTER CLASH EMBLEM (Classic FT / WSJ Editorial Medallion) */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: '#14171F',
          border: '2px solid #D97706',
          borderRadius: '50%',
          width: 80,
          height: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 35px rgba(0, 0, 0, 0.95), 0 0 15px rgba(217, 119, 6, 0.4)',
          zIndex: 30,
        }}
      >
        <span
          style={{
            color: '#FAF7F0',
            fontSize: 24,
            fontWeight: 900,
            fontFamily: "'Playfair Display', 'Georgia', serif",
            letterSpacing: '1px',
            lineHeight: 1,
          }}
        >
          VS
        </span>
        <span
          style={{
            color: '#D97706',
            fontSize: 8,
            fontFamily: "'Space Mono', monospace",
            fontWeight: 800,
            letterSpacing: '1.5px',
            marginTop: 3,
            textTransform: 'uppercase',
          }}
        >
          THE SCHISM
        </span>
      </div>
    </div>
  );
};
