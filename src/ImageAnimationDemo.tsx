import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';

// ─────────────────────────────────────────────────────────────────────────────
// HOW TO USE IMAGES IN REMOTION:
//
// 1. Place your image in: videogen-studio/public/  e.g. public/chart.png
// 2. Use: <Img src={staticFile('chart.png')} style={{ width: '100%' }} />
// 3. Animate using transform: scale, translateX, translateY on a wrapper div
//
// TECHNIQUES SHOWN IN THIS FILE:
// A. Ken Burns Effect      — slow zoom in/out on an image while panning
// B. Spotlight / Callout   — highlight a specific region of an image
// C. Annotated Zoom        — zoom into part of image + overlay label arrow
// D. Image Reveal          — wipe/reveal image from left to right
// ─────────────────────────────────────────────────────────────────────────────

// ─── A. KEN BURNS EFFECT ──────────────────────────────────────────────────────
// Slow cinematic zoom + pan. Great for hero/cover shots.
const KenBurnsScene: React.FC = () => {
	const frame = useCurrentFrame();
	const duration = 300;

	// Slow zoom from 100% to 115% over the scene duration
	const scale = interpolate(frame, [0, duration], [1.0, 1.15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	// Slow pan: moves image slightly left
	const panX = interpolate(frame, [0, duration], [0, -40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{ backgroundColor: '#0A0A0A', overflow: 'hidden', opacity }}>
			{/* The image fills the frame and slowly zooms + pans */}
			<div style={{
				position: 'absolute', inset: 0,
				transform: `scale(${scale}) translateX(${panX}px)`,
				transformOrigin: 'center center',
			}}>
				<Img
					src={staticFile('your-image.jpg')} // ← put your image in public/
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
			</div>

			{/* Overlay gradient so text is readable */}
			<div style={{
				position: 'absolute', inset: 0,
				background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
			}} />

			{/* Caption text over the image */}
			<div style={{
				position: 'absolute', bottom: '100px', left: '80px', right: '80px',
				opacity: interpolate(frame, [20, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
				transform: `translateY(${interpolate(frame, [20, 60], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
			}}>
				<div style={{ fontSize: '64px', fontWeight: '900', color: '#FFFFFF', lineHeight: 1.1 }}>
					Caption goes here
				</div>
				<div style={{ fontSize: '28px', color: 'rgba(255,255,255,0.7)', marginTop: '12px' }}>
					Subtitle text explaining what the image shows
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ─── B. SPOTLIGHT / CALLOUT ───────────────────────────────────────────────────
// Show the full image, then animate a glowing spotlight to highlight one region.
const SpotlightScene: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const spotSpring = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 14, stiffness: 120 } });
	const spotOpacity = interpolate(spotSpring, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const labelOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	// Pulse animation on the spotlight ring
	const pulse = Math.sin(frame * 0.1) * 4;

	return (
		<AbsoluteFill style={{ backgroundColor: '#0A0A0A' }}>
			{/* Full image in background, dimmed */}
			<div style={{ position: 'absolute', inset: 0, opacity: 0.4 }}>
				<Img
					src={staticFile('your-image.jpg')}
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
			</div>

			{/* Spotlit region — brighter copy clipped to a circle */}
			<div style={{
				position: 'absolute',
				// Position the spotlight over the part of the image you want to highlight
				top: '200px', left: '300px',
				width: '400px', height: '300px',
				borderRadius: '20px',
				overflow: 'hidden',
				opacity: spotOpacity,
				boxShadow: `0 0 ${40 + pulse}px rgba(0,245,255,0.6), 0 0 ${80 + pulse * 2}px rgba(0,245,255,0.3)`,
				border: `3px solid rgba(0,245,255,${0.8 + pulse * 0.01})`,
			}}>
				<Img
					src={staticFile('your-image.jpg')}
					style={{
						// Show the same image but full brightness, offset so the correct region shows
						position: 'absolute', top: '-200px', left: '-300px',
						width: '1920px', height: '1080px', objectFit: 'cover',
					}}
				/>
			</div>

			{/* Callout label with arrow */}
			<div style={{
				position: 'absolute', top: '160px', left: '720px',
				opacity: labelOpacity,
				transform: `translateX(${interpolate(labelOpacity, [0, 1], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
			}}>
				{/* Arrow line */}
				<svg width="80" height="40" style={{ position: 'absolute', left: '-80px', top: '20px' }}>
					<line x1="0" y1="20" x2="70" y2="20" stroke="#00F5FF" strokeWidth="2" strokeDasharray="4" />
					<polygon points="70,14 80,20 70,26" fill="#00F5FF" />
				</svg>
				<div style={{
					background: 'rgba(0,245,255,0.1)', border: '2px solid #00F5FF',
					borderRadius: '12px', padding: '16px 24px',
					color: '#FFFFFF', fontSize: '24px', fontWeight: '700',
				}}>
					This is the key area
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ─── C. ANNOTATED ZOOM ────────────────────────────────────────────────────────
// Animate zooming deep into one specific part of the image to explain it.
const AnnotatedZoomScene: React.FC = () => {
	const frame = useCurrentFrame();
	const duration = 300;

	// Zoom from normal view into a specific region
	const zoomScale = interpolate(frame, [0, 150], [1, 2.5], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	// Pan towards the point of interest (adjust these to target the right spot)
	const zoomX = interpolate(frame, [0, 150], [0, -400], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const zoomY = interpolate(frame, [0, 150], [0, -200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const labelOpacity = interpolate(frame, [120, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{ backgroundColor: '#000', overflow: 'hidden' }}>
			{/* Zooming image */}
			<div style={{
				position: 'absolute', inset: 0,
				transform: `scale(${zoomScale}) translate(${zoomX}px, ${zoomY}px)`,
				transformOrigin: 'center center',
				transition: 'none',
			}}>
				<Img
					src={staticFile('your-image.jpg')}
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
			</div>

			{/* Overlay label that fades in after zoom settles */}
			<div style={{
				position: 'absolute', top: '60px', right: '80px',
				opacity: labelOpacity,
				background: 'rgba(255, 60, 0, 0.9)',
				borderRadius: '16px', padding: '20px 32px',
				color: '#FFFFFF', fontSize: '30px', fontWeight: '800',
				boxShadow: '0 0 40px rgba(255,60,0,0.5)',
			}}>
				📌 This is what matters
			</div>
		</AbsoluteFill>
	);
};

// ─── D. IMAGE REVEAL (WIPE) ───────────────────────────────────────────────────
// Reveal an image from left to right like drawing a curtain.
// Great for "before/after" or dramatic reveals.
const ImageRevealScene: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const revealSpring = spring({ frame, fps, config: { damping: 18, stiffness: 100 } });
	const revealWidth = interpolate(revealSpring, [0, 1], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const textOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{ backgroundColor: '#0A0A1A' }}>
			{/* Dark background text (shows before reveal) */}
			<div style={{
				position: 'absolute', inset: 0, display: 'flex',
				alignItems: 'center', justifyContent: 'center',
				color: 'rgba(255,255,255,0.15)', fontSize: '80px', fontWeight: '900',
			}}>
				BEFORE
			</div>

			{/* Image revealed by animated clip */}
			<div style={{
				position: 'absolute', inset: 0,
				clipPath: `inset(0 ${100 - revealWidth}% 0 0)`,
			}}>
				<Img
					src={staticFile('your-image.jpg')}
					style={{ width: '100%', height: '100%', objectFit: 'cover' }}
				/>
				{/* Bright moving edge line */}
				<div style={{
					position: 'absolute', top: 0, bottom: 0,
					left: `${revealWidth}%`,
					width: '4px',
					background: 'linear-gradient(to bottom, transparent, #00F5FF, transparent)',
					boxShadow: '0 0 20px #00F5FF',
					transform: 'translateX(-2px)',
				}} />
			</div>

			{/* Label that appears after reveal */}
			<div style={{
				position: 'absolute', bottom: '80px', left: '80px',
				opacity: textOpacity,
				transform: `translateY(${interpolate(textOpacity, [0, 1], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
				color: '#FFFFFF', fontSize: '48px', fontWeight: '900',
				textShadow: '0 0 30px rgba(0,245,255,0.5)',
			}}>
				AFTER — See the difference?
			</div>
		</AbsoluteFill>
	);
};

// ─── MAIN DEMO ASSEMBLY ───────────────────────────────────────────────────────
export const ImageAnimationDemo: React.FC = () => {
	return (
		<AbsoluteFill style={{ backgroundColor: '#0A0A0A', fontFamily: 'sans-serif' }}>
			<Sequence from={0} durationInFrames={300}>
				<KenBurnsScene />
			</Sequence>
			<Sequence from={300} durationInFrames={300}>
				<SpotlightScene />
			</Sequence>
			<Sequence from={600} durationInFrames={300}>
				<AnnotatedZoomScene />
			</Sequence>
			<Sequence from={900} durationInFrames={300}>
				<ImageRevealScene />
			</Sequence>
		</AbsoluteFill>
	);
};

