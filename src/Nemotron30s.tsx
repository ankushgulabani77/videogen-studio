import React from 'react';
import { useCurrentFrame, useVideoConfig, Sequence, spring, AbsoluteFill } from 'remotion';

const Hook = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	// Spring starts at 0
	const anim = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
	const scale = 0.8 + 0.2 * anim;

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
			<div
				style={{
					textAlign: 'center',
					fontSize: '80px',
					fontWeight: 'bold',
					color: '#FFFFFF',
					textShadow: '0 0 40px #00FF9D',
					opacity: anim,
					transform: `scale(${scale})`,
					padding: '0 40px',
				}}
			>
				3 AI Side Hustles to Start TODAY
			</div>
		</AbsoluteFill>
	);
};

const Hustle1 = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const anim1 = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
	const anim2 = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 180 } });

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
			<div style={{ textAlign: 'center' }}>
				<div
					style={{
						fontSize: '70px',
						fontWeight: 'bold',
						color: '#FFFFFF',
						opacity: anim1,
						transform: `translateX(${-100 + 100 * anim1}px)`,
					}}
				>
					1. AI Automation Agency
				</div>
				<div
					style={{
						fontSize: '90px',
						fontWeight: 'bold',
						color: '#00FF9D',
						marginTop: '40px',
						opacity: anim2,
						transform: `translateX(${-100 + 100 * anim2}px)`,
					}}
				>
					$5,000/mo
				</div>
			</div>
		</AbsoluteFill>
	);
};

const Hustle2 = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const anim1 = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
	const anim2 = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 180 } });

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
			<div style={{ textAlign: 'center' }}>
				<div
					style={{
						fontSize: '70px',
						fontWeight: 'bold',
						color: '#FFFFFF',
						opacity: anim1,
						transform: `scale(${anim1})`,
					}}
				>
					2. Faceless YouTube
				</div>
				<div
					style={{
						fontSize: '90px',
						fontWeight: 'bold',
						color: '#FFD700',
						marginTop: '40px',
						opacity: anim2,
					}}
				>
					Passive Income
				</div>
			</div>
		</AbsoluteFill>
	);
};

const Hustle3 = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	const anim1 = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
	const anim2 = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 14, stiffness: 180 } });

	return (
		<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
			<div style={{ textAlign: 'center' }}>
				<div
					style={{
						fontSize: '70px',
						fontWeight: 'bold',
						color: '#FFFFFF',
						opacity: anim1,
						transform: `translateY(${-50 + 50 * anim1}px)`,
					}}
				>
					3. Custom AI Assistants
				</div>
				<div
					style={{
						fontSize: '90px',
						fontWeight: 'bold',
						color: '#00E5FF',
						marginTop: '40px',
						opacity: anim2,
					}}
				>
					High Demand
				</div>
			</div>
		</AbsoluteFill>
	);
};

export const Nemotron30s = () => {
	return (
		<AbsoluteFill style={{ backgroundColor: '#121212', fontFamily: 'sans-serif' }}>
			<Sequence from={0} durationInFrames={150}>
				<Hook />
			</Sequence>
			<Sequence from={150} durationInFrames={250}>
				<Hustle1 />
			</Sequence>
			<Sequence from={400} durationInFrames={250}>
				<Hustle2 />
			</Sequence>
			<Sequence from={650} durationInFrames={250}>
				<Hustle3 />
			</Sequence>
		</AbsoluteFill>
	);
};
