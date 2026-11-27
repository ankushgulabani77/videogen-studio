import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const AnimatedCursor: React.FC<{
	startX: number;
	startY: number;
	endX: number;
	endY: number;
	clickFrame: number;
}> = ({ startX, startY, endX, endY, clickFrame }) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	// Smoothly interpolate position before the click
	const moveProgress = spring({
		frame,
		fps,
		config: { damping: 14, stiffness: 100 },
	});

	const x = interpolate(moveProgress, [0, 1], [startX, endX]);
	const y = interpolate(moveProgress, [0, 1], [startY, endY]);

	// Click animation (cursor scales down at the click frame)
	const clickProgress = spring({
		frame: Math.max(0, frame - clickFrame),
		fps,
		config: { damping: 12, stiffness: 300 },
	});
	// Scale down to 0.8 when clicking, then bounce back to 1
	const scale = interpolate(clickProgress, [0, 0.5, 1], [1, 0.8, 1]);

	// Ripple effect
	const rippleOpacity = interpolate(clickProgress, [0, 0.8, 1], [0, 0.6, 0]);
	const rippleScale = interpolate(clickProgress, [0, 1], [0.5, 3]);

	return (
		<div
			style={{
				position: 'absolute',
				left: x,
				top: y,
				transform: `scale(${scale})`,
				zIndex: 9999,
				pointerEvents: 'none',
			}}
		>
			{/* Ripple Circle */}
			{frame >= clickFrame && (
				<div
					style={{
						position: 'absolute',
						left: -15,
						top: -15,
						width: 40,
						height: 40,
						borderRadius: '50%',
						backgroundColor: 'rgba(0, 245, 255, 0.5)',
						transform: `scale(${rippleScale})`,
						opacity: rippleOpacity,
					}}
				/>
			)}

			{/* MacOS style cursor SVG */}
			<svg
				width="32"
				height="32"
				viewBox="0 0 32 32"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				style={{ filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.5))' }}
			>
				<path
					d="M6 3.4L27 15L15 17.4L11.5 28.5L6 3.4Z"
					fill="white"
					stroke="black"
					strokeWidth="2"
					strokeLinejoin="round"
				/>
			</svg>
		</div>
	);
};
