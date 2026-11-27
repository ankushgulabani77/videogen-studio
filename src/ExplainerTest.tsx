import React from 'react';
import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { AnimatedCursor } from './components/AnimatedCursor';
import { GlassCard } from './components/GlassCard';

export const ExplainerTest: React.FC = () => {
	const { width, height } = useVideoConfig();
	
	// The exact frame where the cursor arrives and clicks the button
	const clickFrame = 45;

	return (
		<AbsoluteFill style={{ backgroundColor: '#0A0A1A', fontFamily: 'sans-serif' }}>
			{/* Background Ambient Glow */}
			<div
				style={{
					position: 'absolute',
					top: '20%',
					left: '30%',
					width: '800px',
					height: '800px',
					backgroundColor: 'rgba(0, 245, 255, 0.1)',
					filter: 'blur(150px)',
					borderRadius: '50%',
				}}
			/>

			{/* Scene 1: The Glass Card */}
			<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
				<GlassCard
					title="Decision Fatigue"
					subtitle="Too many choices overwhelm users. A clear, singular CTA increases conversion by 40%."
					buttonText="Simplify Choice"
					clickedAtFrame={clickFrame}
				/>
			</AbsoluteFill>

			{/* The Cursor overlay simulating a user interaction */}
			<AnimatedCursor
				startX={width - 200}
				startY={height - 200}
				endX={width / 2}
				endY={height / 2 + 150} // Approximate position of the button
				clickFrame={clickFrame}
			/>
		</AbsoluteFill>
	);
};
