import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

// ─── PHONE MOCKUP SHELL ────────────────────────────────────────────────────────
const PhoneMockup: React.FC<{ children: React.ReactNode; bgColor: string }> = ({ children, bgColor }) => (
	<div style={{
		width: '220px', height: '440px', borderRadius: '36px',
		background: '#1A1A2E', border: '6px solid #2A2A3E',
		boxShadow: '0 30px 80px rgba(0,0,0,0.25), inset 0 0 0 1px rgba(255,255,255,0.08)',
		position: 'relative', overflow: 'hidden', flexShrink: 0,
	}}>
		{/* Notch */}
		<div style={{
			position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
			width: '70px', height: '22px', background: '#1A1A2E', borderRadius: '0 0 16px 16px',
			zIndex: 10,
		}} />
		{/* Status bar */}
		<div style={{
			position: 'absolute', top: 0, left: 0, right: 0, height: '28px',
			display: 'flex', justifyContent: 'space-between', alignItems: 'center',
			padding: '0 16px', zIndex: 9, fontSize: '9px', fontWeight: '700',
			color: bgColor === '#FFFFFF' || bgColor === '#F3F9F3' ? '#333' : '#fff',
		}}>
			<span>9:41</span>
			<span>▲ ◀ ◼</span>
		</div>
		{/* Screen */}
		<div style={{
			position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
			backgroundColor: bgColor, overflow: 'hidden',
		}}>
			{children}
		</div>
		{/* Home bar */}
		<div style={{
			position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)',
			width: '60px', height: '4px', background: 'rgba(0,0,0,0.2)', borderRadius: '2px', zIndex: 10,
		}} />
	</div>
);

// ─── APP 1: FOREST / FOCUS APP ─────────────────────────────────────────────────
const ForestApp: React.FC = () => {
	const frame = useCurrentFrame();
	const glowPulse = Math.sin(frame * 0.08) * 0.15 + 0.85;

	return (
		<div style={{
			width: '100%', height: '100%', paddingTop: '30px',
			background: 'linear-gradient(160deg, #4CAF78 0%, #1B7A4C 100%)',
			display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#fff',
		}}>
			{/* Back arrow */}
			<div style={{ alignSelf: 'flex-start', padding: '0 14px 8px', fontSize: '14px' }}>‹</div>
			<div style={{ width: '50px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.3)', marginBottom: '16px' }} />
			<div style={{ fontSize: '13px', fontWeight: '700', textAlign: 'center', lineHeight: 1.3, padding: '0 20px', marginBottom: '24px' }}>
				Welcome To Forest!{'\n'}Ready to Focus? Plant a seedling!
			</div>
			{/* Glowing plant blob */}
			<div style={{
				width: '120px', height: '120px', borderRadius: '50%',
				background: `radial-gradient(circle, rgba(255,255,180,${glowPulse}) 0%, rgba(100,220,120,0.6) 50%, transparent 70%)`,
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				fontSize: '44px', marginBottom: '30px',
				filter: `blur(${1 - glowPulse * 0.5}px)`,
			}}>
				🌱
			</div>
			{/* Bowl */}
			<div style={{
				width: '80px', height: '30px', borderRadius: '0 0 40px 40px',
				background: 'rgba(80,40,20,0.7)', marginBottom: '8px',
			}} />
			<div style={{ width: '6px', height: '20px', background: 'rgba(255,255,255,0.3)', borderRadius: '3px', marginBottom: '20px' }} />
			<div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)' }}>Swipe down to plant</div>
		</div>
	);
};

// ─── APP 2: LINKEDIN-STYLE FEED ────────────────────────────────────────────────
const LinkedinApp: React.FC = () => (
	<div style={{
		width: '100%', height: '100%', paddingTop: '30px',
		background: '#F3F2EE', display: 'flex', flexDirection: 'column',
		fontFamily: 'sans-serif', overflow: 'hidden',
	}}>
		{/* Search bar */}
		<div style={{ padding: '4px 10px', display: 'flex', alignItems: 'center', gap: '6px', background: '#fff', borderBottom: '1px solid #eee' }}>
			<div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#ccc' }} />
			<div style={{ flex: 1, background: '#f0f0f0', borderRadius: '10px', padding: '4px 10px', fontSize: '9px', color: '#666' }}>Search</div>
		</div>
		{/* Card */}
		<div style={{ margin: '8px', background: '#fff', borderRadius: '8px', padding: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
			<div style={{ fontSize: '9px', fontWeight: '700', marginBottom: '4px', color: '#333' }}>Prepare for your job search</div>
			<div style={{ height: '4px', background: '#e0ede8', borderRadius: '2px', marginBottom: '8px' }}>
				<div style={{ width: '50%', height: '100%', background: '#4CAF78', borderRadius: '2px' }} />
			</div>
			<div style={{ background: '#f3f9f5', borderRadius: '6px', padding: '12px', textAlign: 'center' }}>
				<div style={{ fontSize: '20px', marginBottom: '4px' }}>✅</div>
				<div style={{ fontSize: '8px', fontWeight: '700', color: '#333' }}>Profile updated</div>
				<div style={{ fontSize: '7px', color: '#777', marginTop: '2px' }}>Add additional details from your profile page at any time.</div>
			</div>
		</div>
		{/* Recommendations */}
		<div style={{ margin: '0 8px', background: '#fff', borderRadius: '8px', padding: '8px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
			<div style={{ fontSize: '8px', fontWeight: '700', color: '#333', marginBottom: '8px' }}>Recommended for you</div>
			{[{ name: 'Amazon', sub: 'Company · Computer Software', emoji: '📦' }, { name: 'Netflix', sub: 'Follow @WeAreNetflix on Twitter...', emoji: '🎬' }].map((item) => (
				<div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
					<div style={{ width: '24px', height: '24px', borderRadius: '4px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', flexShrink: 0 }}>{item.emoji}</div>
					<div style={{ flex: 1 }}>
						<div style={{ fontSize: '8px', fontWeight: '700' }}>{item.name}</div>
						<div style={{ fontSize: '7px', color: '#777' }}>{item.sub}</div>
					</div>
					<div style={{ fontSize: '7px', border: '1px solid #0077B5', borderRadius: '10px', padding: '2px 6px', color: '#0077B5' }}>+ Follow</div>
				</div>
			))}
		</div>
	</div>
);

// ─── APP 3: ORANGE ONBOARDING ──────────────────────────────────────────────────
const OnboardingApp: React.FC = () => {
	const frame = useCurrentFrame();
	const blob1 = Math.sin(frame * 0.04) * 10;
	const blob2 = Math.cos(frame * 0.05) * 8;

	return (
		<div style={{
			width: '100%', height: '100%', paddingTop: '36px',
			background: '#F5813F',
			display: 'flex', flexDirection: 'column', alignItems: 'center',
			color: '#fff', position: 'relative', overflow: 'hidden',
		}}>
			{/* Blob decorations */}
			<div style={{
				position: 'absolute', top: `${-30 + blob1}px`, right: `${-30 + blob2}px`,
				width: '120px', height: '120px', borderRadius: '50%',
				background: 'rgba(255,255,255,0.12)',
			}} />
			<div style={{
				position: 'absolute', bottom: `${-20 + blob2}px`, left: `${-20 + blob1}px`,
				width: '100px', height: '100px', borderRadius: '50%',
				background: 'rgba(255,255,255,0.10)',
			}} />
			{/* Skip / X */}
			<div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', padding: '0 14px 16px', fontSize: '9px', opacity: 0.8 }}>
				<span>SKIP</span>
				<span>✕</span>
			</div>
			<div style={{ fontSize: '14px', fontWeight: '700', textAlign: 'center', lineHeight: 1.4, padding: '0 24px', marginBottom: '24px', zIndex: 1 }}>
				In fact, we made a quick video to help you learn the basics.
			</div>
			{/* Video thumbnail card */}
			<div style={{
				width: '80%', height: '110px', background: '#F5DEB3', borderRadius: '10px',
				display: 'flex', alignItems: 'center', justifyContent: 'center',
				boxShadow: '0 8px 20px rgba(0,0,0,0.2)', zIndex: 1, position: 'relative',
			}}>
				<div style={{ fontSize: '28px' }}>🤖</div>
				<div style={{
					position: 'absolute', width: '30px', height: '30px', borderRadius: '50%',
					background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center',
					justifyContent: 'center', fontSize: '12px',
				}}>▶</div>
			</div>
		</div>
	);
};

// ─── ANIMATED PHONE WRAPPER ─────────────────────────────────────────────────────
interface AnimatedPhoneProps {
	delayFrames: number;
	children: React.ReactNode;
	bgColor: string;
	label: string;
	labelColor: string;
}

const AnimatedPhone: React.FC<AnimatedPhoneProps> = ({ delayFrames, children, bgColor, label, labelColor }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const localFrame = Math.max(0, frame - delayFrames);

	const ySpring = spring({ frame: localFrame, fps, config: { damping: 15, stiffness: 160 } });
	const opacity = interpolate(localFrame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const y = interpolate(ySpring, [0, 1], [80, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const scale = interpolate(ySpring, [0, 1], [0.85, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	return (
		<div style={{
			display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px',
			transform: `translateY(${y}px) scale(${scale})`, opacity,
		}}>
			<PhoneMockup bgColor={bgColor}>{children}</PhoneMockup>
			<div style={{
				fontSize: '13px', fontWeight: '700', color: labelColor,
				letterSpacing: '1px', textTransform: 'uppercase',
				background: `${labelColor}20`, padding: '6px 16px', borderRadius: '20px',
				border: `1px solid ${labelColor}40`,
			}}>
				{label}
			</div>
		</div>
	);
};

// ─── SCENE 1: TITLE ────────────────────────────────────────────────────────────
const TitleScene: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const titleSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
	const subDelay = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 180 } });
	const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', opacity }}>
			<div style={{ textAlign: 'center', maxWidth: '860px' }}>
				<div style={{
					fontSize: '22px', fontWeight: '700', color: '#9C6FDE', letterSpacing: '4px',
					textTransform: 'uppercase', marginBottom: '20px',
					opacity: subDelay,
					transform: `translateY(${interpolate(subDelay, [0, 1], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`,
				}}>
					The Psychology of Great UX
				</div>
				<div style={{
					fontSize: '64px', fontWeight: '900', color: '#2D2640', lineHeight: 1.1,
					transform: `scale(${interpolate(titleSpring, [0, 1], [0.7, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
					opacity: titleSpring,
				}}>
					Why Users LOVE<br />Certain Apps
				</div>
				<div style={{
					marginTop: '24px', fontSize: '22px', color: '#6B5E8A', lineHeight: 1.5,
					opacity: interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
				}}>
					3 design principles used by top products
				</div>
			</div>
		</AbsoluteFill>
	);
};

// ─── SCENE 2: THREE PHONES ─────────────────────────────────────────────────────
const ThreePhonesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const headerOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
	const headerY = interpolate(frame, [0, 30], [-30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

	return (
		<AbsoluteFill style={{
			flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '40px',
		}}>
			<div style={{
				textAlign: 'center', opacity: headerOpacity,
				transform: `translateY(${headerY}px)`,
			}}>
				<div style={{ fontSize: '38px', fontWeight: '900', color: '#2D2640' }}>Real Apps. Real Psychology.</div>
				<div style={{ fontSize: '20px', color: '#6B5E8A', marginTop: '8px' }}>Here's what makes these designs work.</div>
			</div>

			<div style={{ display: 'flex', gap: '50px', alignItems: 'flex-end' }}>
				<AnimatedPhone delayFrames={20} bgColor="#1B7A4C" label="Focus Loop" labelColor="#4CAF78">
					<ForestApp />
				</AnimatedPhone>
				<AnimatedPhone delayFrames={50} bgColor="#F3F2EE" label="Progress Bias" labelColor="#0077B5">
					<LinkedinApp />
				</AnimatedPhone>
				<AnimatedPhone delayFrames={80} bgColor="#F5813F" label="Video Trust" labelColor="#F5813F">
					<OnboardingApp />
				</AnimatedPhone>
			</div>
		</AbsoluteFill>
	);
};

// ─── MAIN COMPOSITION ──────────────────────────────────────────────────────────
export const UXExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{ backgroundColor: '#EDE9F7', fontFamily: 'sans-serif' }}>
			{/* Background grid dots */}
			<div style={{
				position: 'absolute', inset: 0,
				backgroundImage: 'radial-gradient(circle, rgba(156,111,222,0.15) 1px, transparent 1px)',
				backgroundSize: '40px 40px',
			}} />
			{/* Soft colored blobs */}
			<div style={{
				position: 'absolute', top: '-150px', left: '-150px', width: '600px', height: '600px',
				background: 'radial-gradient(circle, rgba(156,111,222,0.2) 0%, transparent 70%)', borderRadius: '50%',
			}} />
			<div style={{
				position: 'absolute', bottom: '-150px', right: '-150px', width: '600px', height: '600px',
				background: 'radial-gradient(circle, rgba(76,175,120,0.15) 0%, transparent 70%)', borderRadius: '50%',
			}} />

			<Sequence from={0} durationInFrames={150}>
				<TitleScene />
			</Sequence>

			<Sequence from={150} durationInFrames={330}>
				<ThreePhonesScene />
			</Sequence>
		</AbsoluteFill>
	);
};

