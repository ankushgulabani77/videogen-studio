import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring, Easing, Img, OffthreadVideo, staticFile } from 'remotion';
import React from 'react';
import { VOX } from './VoxDesignSystem';

// Helper component for background media (Video or Image) with Vox editorial filter
export const VoxMediaBackground: React.FC<{
  imageSrc?: string;
  videoSrc?: string;
  zoom?: boolean;
  overlayOpacity?: number;
  filter?: string;
}> = ({ imageSrc, videoSrc, zoom = true, overlayOpacity = 0.35, filter = 'contrast(1.1) brightness(0.85) saturate(0.9)' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const scale = zoom
    ? (interpolate(frame, [0, fps * 8], [1, 1.08], { extrapolateRight: 'clamp' }) as number)
    : 1;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {videoSrc ? (
        <OffthreadVideo
          src={staticFile(videoSrc)}
          muted
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter,
          }}
        />
      ) : imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${scale})`,
            filter,
          }}
        />
      ) : null}

      {/* Vox Editorial Vignette & Paper Grain Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(circle, rgba(26,26,26,${overlayOpacity * 0.3}) 0%, rgba(26,26,26,${overlayOpacity * 1.2}) 100%)`,
      }} />
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(245, 241, 232, 0.1)',
        mixBlendMode: 'multiply',
        pointerEvents: 'none',
      }} />
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 1. VOX TITLE CARD (The Signature Opening)
// ═══════════════════════════════════════════════════
export const VoxTitleCard: React.FC<{
  category: string;      // "EXPLAINED" or "MISSING CHAPTER"
  title: string;
  subtitle?: string;
  videoSrc?: string;
  imageSrc?: string;
}> = ({ category, title, subtitle, videoSrc, imageSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Letter-by-letter reveal (Vox signature)
  const categoryProgress = interpolate(frame, [0, fps * 0.5], [0, category.length], {
    extrapolateRight: 'clamp',
  }) as number;
  
  const titleY = interpolate(frame, [fps * 0.3, fps * 1], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }) as number;
  
  const titleOpacity = interpolate(frame, [fps * 0.3, fps * 0.8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  }) as number;

  return (
    <AbsoluteFill style={{ background: VOX.colors.dark }}>
      {(videoSrc || imageSrc) && (
        <VoxMediaBackground videoSrc={videoSrc} imageSrc={imageSrc} overlayOpacity={0.7} />
      )}

      <div style={{ position: 'absolute', inset: 0, padding: 80, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {/* Small category label */}
        <div style={{
          position: 'absolute',
          top: '35%',
          left: 80,
          fontFamily: VOX.fonts.body,
          fontSize: VOX.sizes.label,
          color: VOX.colors.yellow,
          fontWeight: 700,
          letterSpacing: VOX.tracking.label,
          textTransform: 'uppercase',
          zIndex: 10,
        }}>
          {category.slice(0, Math.floor(categoryProgress))}
          <span style={{ opacity: 0.5 }}>|</span>
        </div>
        
        {/* Yellow underline */}
        <div style={{
          position: 'absolute',
          top: '38%',
          left: 80,
          width: (interpolate(frame, [fps * 0.5, fps * 1], [0, 240], {
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }) as number),
          height: 5,
          background: VOX.colors.yellow,
          zIndex: 10,
        }} />
        
        {/* Main title */}
        <div style={{
          position: 'absolute',
          top: '44%',
          left: 80,
          right: 80,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          zIndex: 10,
        }}>
          <div style={{
            fontFamily: VOX.fonts.display,
            fontSize: VOX.sizes.hero,
            color: VOX.colors.cream,
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: VOX.tracking.tight,
            textShadow: '0 8px 30px rgba(0,0,0,0.8)',
          }}>
            {title}
          </div>
          {subtitle && (
            <div style={{
              fontFamily: VOX.fonts.serif,
              fontSize: VOX.sizes.subhead,
              color: VOX.colors.cream,
              opacity: 0.9,
              fontStyle: 'italic',
              marginTop: 30,
              maxWidth: '85%',
              lineHeight: 1.25,
            }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 2. ANNOTATED MEDIA (Vox Signature Move)
// Circle + Arrow + Handwritten Note over Video or Image
// ═══════════════════════════════════════════════════
export const AnnotatedImage: React.FC<{
  imageSrc?: string;
  videoSrc?: string;
  annotations: Array<{
    x: number;              // 0-100
    y: number;
    radius?: number;
    note: string;
    notePosition?: 'top' | 'bottom' | 'left' | 'right';
    color?: string;
    delay?: number;         // seconds
  }>;
}> = ({ imageSrc, videoSrc, annotations }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: VOX.colors.paper }}>
      {videoSrc ? (
        <VoxMediaBackground videoSrc={videoSrc} overlayOpacity={0.2} filter="contrast(1.1) brightness(0.9) saturate(0.85)" />
      ) : imageSrc ? (
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${(interpolate(frame, [0, fps * 8], [1, 1.05], {
              extrapolateRight: 'clamp',
            }) as number)})`,
          }}
        />
      ) : null}
      
      {/* Paper texture overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(245, 241, 232, 0.15)',
        mixBlendMode: 'multiply',
        pointerEvents: 'none',
      }} />
      
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
      >
        {annotations.map((ann, i) => {
          const delayFrames = (ann.delay || i * 0.4) * fps;
          const drawProgress = interpolate(
            frame - delayFrames,
            [0, fps * 0.8],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          ) as number;
          
          const cx = (ann.x / 100) * 1080;
          const cy = (ann.y / 100) * 1920;
          const r = ann.radius || 80;
          const color = ann.color || VOX.colors.red;
          const circumference = 2 * Math.PI * r;

          return (
            <g key={i}>
              {/* Hand-drawn circle (dashed to look sketched) */}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={color}
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - drawProgress)}
                transform={`rotate(-90 ${cx} ${cy})`}
                style={{ filter: 'url(#roughen)' }}
              />
            </g>
          );
        })}
        
        {/* SVG filter for hand-drawn look */}
        <defs>
          <filter id="roughen">
            <feTurbulence baseFrequency="0.02" numOctaves="2" />
            <feDisplacementMap in="SourceGraphic" scale="4" />
          </filter>
        </defs>
      </svg>
      
      {/* Handwritten annotations */}
      {annotations.map((ann, i) => {
        const delayFrames = (ann.delay || i * 0.4) * fps + fps * 0.5;
        const noteOpacity = interpolate(
          frame - delayFrames,
          [0, fps * 0.4],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        ) as number;
        
        const noteX = ann.notePosition === 'left' ? ann.x - 25 : ann.x + 12;
        const noteY = ann.notePosition === 'top' ? ann.y - 12 : ann.y + 12;

        return (
          <div key={`note-${i}`} style={{
            position: 'absolute',
            left: `${noteX}%`,
            top: `${noteY}%`,
            fontFamily: VOX.fonts.handwritten,
            fontSize: 52,
            color: ann.color || VOX.colors.red,
            fontWeight: 700,
            opacity: noteOpacity,
            transform: `rotate(-3deg)`,
            maxWidth: 450,
            lineHeight: 1.1,
            whiteSpace: 'pre-line',
            textShadow: '0 2px 10px rgba(0,0,0,0.6)',
          }}>
            {ann.note}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 3. VOX DATA CARD (Editorial Statistics)
// ═══════════════════════════════════════════════════
export const VoxDataCard: React.FC<{
  bigNumber: string;
  unit?: string;
  label: string;
  context?: string;
  source?: string;
  accent?: string;
  videoSrc?: string;
  imageSrc?: string;
}> = ({ bigNumber, unit, label, context, source, accent = VOX.colors.red, videoSrc, imageSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const numberProgress = spring({
    frame,
    fps,
    config: { damping: 100, stiffness: 100, mass: 1 },
  });
  
  const contextY = interpolate(frame, [fps * 0.4, fps * 1], [20, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }) as number;

  const contextOpacity = interpolate(frame, [fps * 0.4, fps * 1], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) as number;

  return (
    <AbsoluteFill style={{
      background: VOX.colors.cream,
    }}>
      {(videoSrc || imageSrc) && (
        <VoxMediaBackground videoSrc={videoSrc} imageSrc={imageSrc} overlayOpacity={0.8} filter="brightness(0.4) contrast(1.1)" />
      )}

      <div style={{
        position: 'absolute',
        inset: 0,
        padding: 80,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        zIndex: 10,
      }}>
        {/* Tiny label at top */}
        <div style={{
          fontFamily: VOX.fonts.body,
          fontSize: VOX.sizes.label,
          color: accent,
          fontWeight: 800,
          letterSpacing: VOX.tracking.label,
          textTransform: 'uppercase',
          marginBottom: 20,
          opacity: numberProgress,
        }}>
          ━━ {label}
        </div>
        
        {/* Giant number */}
        <div style={{
          fontFamily: VOX.fonts.display,
          fontSize: VOX.sizes.hero,
          color: (videoSrc || imageSrc) ? VOX.colors.cream : VOX.colors.dark,
          fontWeight: 900,
          lineHeight: 0.9,
          letterSpacing: VOX.tracking.tight,
          transform: `scale(${numberProgress})`,
          transformOrigin: 'left center',
        }}>
          {bigNumber}
          {unit && (
            <span style={{ fontSize: VOX.sizes.display, color: accent, marginLeft: 10 }}>
              {unit}
            </span>
          )}
        </div>
        
        {/* Context sentence */}
        {context && (
          <div style={{
            fontFamily: VOX.fonts.serif,
            fontSize: VOX.sizes.subhead,
            color: (videoSrc || imageSrc) ? '#E0E0E0' : VOX.colors.textLight,
            marginTop: 40,
            maxWidth: 800,
            lineHeight: 1.3,
            opacity: contextOpacity,
            transform: `translateY(${contextY}px)`,
          }}>
            {context}
          </div>
        )}
        
        {/* Source citation at bottom */}
        {source && (
          <div style={{
            position: 'absolute',
            bottom: 60,
            left: 80,
            fontFamily: VOX.fonts.body,
            fontSize: 16,
            color: (videoSrc || imageSrc) ? VOX.colors.cream : VOX.colors.textLight,
            opacity: 0.8,
            letterSpacing: VOX.tracking.wide,
            textTransform: 'uppercase',
          }}>
            Source: {source}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 4. VOX MAP (Animated with routes/highlights)
// ═══════════════════════════════════════════════════
export const VoxMap: React.FC<{
  regions: Array<{ name: string; x: number; y: number; highlighted?: boolean }>;
  routes?: Array<{ from: number; to: number; label?: string }>;
  title: string;
  videoSrc?: string;
}> = ({ regions, routes = [], title, videoSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ background: VOX.colors.cream }}>
      {videoSrc && (
        <VoxMediaBackground videoSrc={videoSrc} overlayOpacity={0.82} filter="brightness(0.4) contrast(1.2)" />
      )}

      <div style={{ position: 'absolute', inset: 0, padding: 60, display: 'flex', flexDirection: 'column', zIndex: 10 }}>
        {/* Title */}
        <div style={{ marginBottom: 40 }}>
          <div style={{
            fontFamily: VOX.fonts.body,
            fontSize: VOX.sizes.label,
            color: VOX.colors.red,
            fontWeight: 800,
            letterSpacing: VOX.tracking.label,
            textTransform: 'uppercase',
          }}>
            ━━ Geographic Data
          </div>
          <div style={{
            fontFamily: VOX.fonts.display,
            fontSize: VOX.sizes.headline,
            color: videoSrc ? VOX.colors.cream : VOX.colors.dark,
            fontWeight: 900,
            letterSpacing: VOX.tracking.tight,
            marginTop: 12,
          }}>
            {title}
          </div>
        </div>
        
        {/* Map SVG */}
        <svg viewBox="0 0 1000 1000" style={{ flex: 1, width: '100%' }}>
          {/* Draw routes first (behind dots) */}
          {routes.map((route, i) => {
            const from = regions[route.from];
            const to = regions[route.to];
            if (!from || !to) return null;
            
            const drawProgress = interpolate(
              frame - i * fps * 0.3,
              [0, fps * 1],
              [0, 1],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            ) as number;
            
            // Curved path
            const midX = (from.x + to.x) * 5;
            const midY = Math.min(from.y, to.y) * 10 - 50;
            const pathLength = 500;
            
            return (
              <path
                key={i}
                d={`M ${from.x * 10} ${from.y * 10} Q ${midX} ${midY}, ${to.x * 10} ${to.y * 10}`}
                stroke={VOX.colors.yellow}
                strokeWidth={4}
                fill="none"
                strokeDasharray="8 8"
                strokeDashoffset={pathLength * (1 - drawProgress)}
                opacity={0.8}
              />
            );
          })}
          
          {/* Region dots */}
          {regions.map((region, i) => {
            const appear = spring({
              frame: frame - i * 4,
              fps,
              config: { damping: 100, stiffness: 150 },
            });
            
            const color = region.highlighted ? VOX.colors.yellow : (videoSrc ? VOX.colors.cream : VOX.colors.dark);
            
            return (
              <g key={i} transform={`scale(${appear})`} style={{ transformOrigin: `${region.x * 10}px ${region.y * 10}px` }}>
                {/* Outer ring for highlighted */}
                {region.highlighted && (
                  <circle
                    cx={region.x * 10}
                    cy={region.y * 10}
                    r={20 + Math.sin(frame / 15) * 3}
                    fill="none"
                    stroke={color}
                    strokeWidth={2}
                    opacity={0.6}
                  />
                )}
                {/* Main dot */}
                <circle
                  cx={region.x * 10}
                  cy={region.y * 10}
                  r={region.highlighted ? 12 : 6}
                  fill={color}
                />
                {/* Label */}
                <text
                  x={region.x * 10}
                  y={region.y * 10 - 20}
                  textAnchor="middle"
                  fontFamily={VOX.fonts.body}
                  fontSize={region.highlighted ? 24 : 18}
                  fontWeight={region.highlighted ? 800 : 500}
                  fill={videoSrc ? VOX.colors.cream : VOX.colors.dark}
                  letterSpacing="0.5"
                >
                  {region.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 5. VOX SPLIT LAYOUT (Text + Video/Image Editorial)
// ═══════════════════════════════════════════════════
export const VoxSplitLayout: React.FC<{
  imageSrc?: string;
  videoSrc?: string;
  label: string;
  headline: string;
  body: string;
  imageSide?: 'left' | 'right';
}> = ({ imageSrc, videoSrc, label, headline, body, imageSide = 'left' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const textX = interpolate(frame, [fps * 0.3, fps * 1], [30, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }) as number;
  
  const textOpacity = interpolate(frame, [fps * 0.3, fps * 1], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) as number;

  const imageScale = interpolate(frame, [0, fps * 8], [1.1, 1.0], {
    extrapolateRight: 'clamp',
  }) as number;

  return (
    <AbsoluteFill style={{
      background: VOX.colors.cream,
      display: 'flex',
      flexDirection: imageSide === 'left' ? 'row' : 'row-reverse',
    }}>
      {/* Video / Image half */}
      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        {videoSrc ? (
          <OffthreadVideo
            src={staticFile(videoSrc)}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imageScale})`,
              filter: 'contrast(1.1) brightness(0.9)',
            }}
          />
        ) : imageSrc ? (
          <Img
            src={staticFile(imageSrc)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: `scale(${imageScale})`,
            }}
          />
        ) : null}
        
        {/* Subtle gradient divider overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: imageSide === 'left'
            ? 'linear-gradient(to right, rgba(245,241,232,0), rgba(245,241,232,0.4))'
            : 'linear-gradient(to left, rgba(245,241,232,0), rgba(245,241,232,0.4))',
        }} />
      </div>
      
      {/* Text half */}
      <div style={{
        flex: 1,
        padding: 60,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        opacity: textOpacity,
        transform: `translateX(${imageSide === 'left' ? textX : -textX}px)`,
      }}>
        <div style={{
          fontFamily: VOX.fonts.body,
          fontSize: VOX.sizes.label,
          color: VOX.colors.red,
          fontWeight: 800,
          letterSpacing: VOX.tracking.label,
          textTransform: 'uppercase',
          marginBottom: 24,
        }}>
          ━━ {label}
        </div>
        
        <div style={{
          fontFamily: VOX.fonts.display,
          fontSize: VOX.sizes.headline,
          color: VOX.colors.dark,
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: VOX.tracking.tight,
          marginBottom: 32,
        }}>
          {headline}
        </div>
        
        <div style={{
          fontFamily: VOX.fonts.serif,
          fontSize: VOX.sizes.body,
          color: VOX.colors.textLight,
          lineHeight: 1.5,
          maxWidth: 500,
        }}>
          {body}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 6. VOX HIGHLIGHT TEXT (Yellow Marker)
// ═══════════════════════════════════════════════════
export const VoxHighlightText: React.FC<{
  before: string;
  highlighted: string;
  after: string;
  videoSrc?: string;
}> = ({ before, highlighted, after, videoSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const highlightWidth = interpolate(frame, [fps * 0.5, fps * 1.2], [0, 100], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  }) as number;

  return (
    <AbsoluteFill style={{
      background: VOX.colors.paper,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {videoSrc && (
        <VoxMediaBackground videoSrc={videoSrc} overlayOpacity={0.75} filter="brightness(0.45) contrast(1.15)" />
      )}

      <div style={{
        position: 'relative',
        zIndex: 10,
        padding: 80,
        fontFamily: VOX.fonts.serif,
        fontSize: VOX.sizes.headline,
        color: videoSrc ? VOX.colors.cream : VOX.colors.dark,
        lineHeight: 1.3,
        maxWidth: 900,
      }}>
        {before}{' '}
        <span style={{ position: 'relative', display: 'inline-block' }}>
          {/* Yellow marker highlight */}
          <span style={{
            position: 'absolute',
            left: 0,
            top: '15%',
            width: `${highlightWidth}%`,
            height: '80%',
            background: VOX.colors.highlight,
            zIndex: 0,
            transform: 'skew(-2deg)',
          }} />
          <span style={{ position: 'relative', zIndex: 1, fontWeight: 700, color: VOX.colors.dark }}>
            {highlighted}
          </span>
        </span>
        {' '}{after}
      </div>
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 7. VOX CHAPTER MARKER (Between sections)
// ═══════════════════════════════════════════════════
export const VoxChapterMarker: React.FC<{
  number: string;      // "01"
  title: string;
  videoSrc?: string;
}> = ({ number, title, videoSrc }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const lineWidth = interpolate(frame, [0, fps * 0.8], [0, 300], {
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }) as number;
  
  const titleOpacity = interpolate(frame, [fps * 0.5, fps * 1], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) as number;

  return (
    <AbsoluteFill style={{
      background: VOX.colors.dark,
    }}>
      {videoSrc && (
        <VoxMediaBackground videoSrc={videoSrc} overlayOpacity={0.85} filter="brightness(0.3) contrast(1.2)" />
      )}

      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        zIndex: 10,
      }}>
        {/* Chapter number */}
        <div style={{
          fontFamily: VOX.fonts.display,
          fontSize: 320,
          color: VOX.colors.yellow,
          fontWeight: 900,
          lineHeight: 0.85,
          letterSpacing: VOX.tracking.tight,
          opacity: spring({ frame, fps, config: { damping: 100, stiffness: 100 } }),
        }}>
          {number}
        </div>
        
        {/* Divider */}
        <div style={{
          width: lineWidth,
          height: 6,
          background: VOX.colors.yellow,
          marginTop: 40,
          marginBottom: 30,
        }} />
        
        {/* Chapter title */}
        <div style={{
          fontFamily: VOX.fonts.display,
          fontSize: VOX.sizes.headline,
          color: VOX.colors.cream,
          fontWeight: 700,
          letterSpacing: VOX.tracking.tight,
          opacity: titleOpacity,
        }}>
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ═══════════════════════════════════════════════════
// 8. VOX SOURCE OVERLAY (Bottom of screen)
// ═══════════════════════════════════════════════════
export const VoxSourceBar: React.FC<{
  source: string;
  detail?: string;
}> = ({ source, detail }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = interpolate(frame, [0, fps * 0.5], [50, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  }) as number;

  const opacity = interpolate(frame, [0, fps * 0.5], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }) as number;

  return (
    <div style={{
      position: 'absolute',
      bottom: 40,
      left: 40,
      transform: `translateY(${y}px)`,
      opacity,
      zIndex: 20,
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        background: 'rgba(26, 26, 26, 0.9)',
        padding: '10px 16px',
        borderLeft: `4px solid ${VOX.colors.yellow}`,
      }}>
        <div style={{
          fontFamily: VOX.fonts.body,
          fontSize: 14,
          color: VOX.colors.yellow,
          fontWeight: 800,
          letterSpacing: VOX.tracking.label,
          textTransform: 'uppercase',
        }}>
          Source
        </div>
        <div style={{
          fontFamily: VOX.fonts.body,
          fontSize: 18,
          color: VOX.colors.cream,
          fontWeight: 600,
        }}>
          {source}
        </div>
        {detail && (
          <div style={{
            fontFamily: VOX.fonts.body,
            fontSize: 14,
            color: VOX.colors.textLight,
            fontStyle: 'italic',
          }}>
            · {detail}
          </div>
        )}
      </div>
    </div>
  );
};
