import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const GlassCard: React.FC<{
	title: string;
	subtitle: string;
	buttonText: string;
	clickedAtFrame: number;
}> = ({ title, subtitle, buttonText, clickedAtFrame }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Intro animation (float up and fade in)
	const introProgress = spring({
		frame,
		fps,
		config: { damping: 16, stiffness: 120 },
	});
	const opacity = interpolate(introProgress, [0, 1], [0, 1]);
	const translateY = interpolate(introProgress, [0, 1], [50, 0]);

	// Button click animation
	const isClicked = frame >= clickedAtFrame;
	const buttonClickSpring = spring({
		frame: Math.max(0, frame - clickedAtFrame),
		fps,
		config: { damping: 12, stiffness: 300 },
	});
	const buttonScale = interpolate(buttonClickSpring, [0, 0.5, 1], [1, 0.9, 1]);
	
	// Background change when button clicked
	const bgOpacity = interpolate(buttonClickSpring, [0, 1], [0.1, 0.25]);

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				padding: '60px',
				borderRadius: '30px',
				background: `rgba(255, 255, 255, ${bgOpacity})`,
				backdropFilter: 'blur(20px)',
				WebkitBackdropFilter: 'blur(20px)',
				border: '1px solid rgba(255, 255, 255, 0.2)',
				boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
				transform: `translateY(${translateY}px)`,
				opacity,
				width: '800px',
			}}
		>
			<h1
				style={{
					fontSize: '72px',
					color: '#FFFFFF',
					margin: '0 0 20px 0',
					textShadow: '0 4px 10px rgba(0,0,0,0.5)',
					textAlign: 'center',
				}}
			>
				{title}
			</h1>
			<p
				style={{
					fontSize: '36px',
					color: 'rgba(255, 255, 255, 0.8)',
					margin: '0 0 60px 0',
					textAlign: 'center',
					lineHeight: '1.4',
				}}
			>
				{subtitle}
			</p>
			
			<div
				style={{
					backgroundColor: isClicked ? '#00F5FF' : '#FFD700',
					color: '#050A14',
					padding: '24px 64px',
					borderRadius: '16px',
					fontSize: '40px',
					fontWeight: 'bold',
					transform: `scale(${isClicked ? buttonScale : 1})`,
					boxShadow: isClicked 
						? '0 0 40px rgba(0, 245, 255, 0.8)' 
						: '0 10px 20px rgba(0,0,0,0.3)',
					transition: 'background-color 0.3s ease',
				}}
			>
				{isClicked ? "Opt-in Complete" : buttonText}
			</div>
		</div>
	);
};
