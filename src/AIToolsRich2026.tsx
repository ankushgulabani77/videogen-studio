import React from 'react';
import {
	Composition,
	Sequence,
	useCurrentFrame,
	useVideoConfig,
	AbsoluteFill,
	spring,
	interpolate,
} from 'remotion';

const tools = [
	{ name: 'AI Trading Bot', earn: '$10K/day' },
	{ name: 'Content AI', earn: '$5K/day' },
	{ name: 'Stock Predictor', earn: '$8K/day' },
	{ name: 'Ad Optimizer', earn: '$4K/day' },
	{ name: 'Crypto Analyst', earn: '$6K/day' },
];

const Hook = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const scale = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
	const opacity = interpolate(frame, [60, 90], [1, 0], {
		extrapolateLeft: 'clamp',
		extrapolateRight: 'clamp',
	});

	return (
		<div
			style={{
				position: 'absolute',
				top: '50%',
				left: '50%',
				transform: `translate(-50%, -50%) scale(${scale})`,
				color: '#FFD700',
				fontSize: 96,
				fontWeight: 'bold',
				textAlign: 'center',
				width: '100%',
				opacity,
			}}
		>
			<div>5 AI TOOLS</div>
			<div style={{ marginTop: 20, fontSize: 32, color: '#FFFFFF' }}>
				Making People Rich in 2026
			</div>
		</div>
	);
};

const Tools = () => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				width: '100%',
				height: '100%',
				gap: '40px',
			}}
		>
			{tools.map((tool, index) => {
				const start = index * 20;
				const scale = spring({
					frame: Math.max(0, frame - start),
					fps,
					config: { damping: 14, stiffness: 180 },
				});

				return (
					<div
						key={index}
						style={{
							backgroundColor: '#00F5FF20',
							border: '4px solid #00F5FF',
							borderRadius: '20px',
							padding: '20px 40px',
							width: '600px',
							display: 'flex',
							justifyContent: 'space-between',
							alignItems: 'center',
							transform: `scale(${scale})`,
							opacity: frame >= start ? 1 : 0,
						}}
					>
						<span style={{ fontSize: 40, color: '#FFFFFF', fontWeight: 'bold' }}>
							{tool.name}
						</span>
						<span style={{ fontSize: 40, color: '#FFD700', fontWeight: 'bold' }}>
							{tool.earn}
						</span>
					</div>
				);
			})}
		</div>
	);
};

const Stats = () => {
	const frame = useCurrentFrame();
	
	const counter1 = Math.floor(
		interpolate(frame, [0, 60], [0, 10000], { extrapolateRight: 'clamp' })
	);
	const counter2 = Math.floor(
		interpolate(frame, [20, 80], [0, 200], { extrapolateRight: 'clamp' })
	);
	const counter3 = Math.floor(
		interpolate(frame, [40, 100], [0, 500000], { extrapolateRight: 'clamp' })
	);

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				width: '100%',
				height: '100%',
				gap: '60px',
			}}
		>
			<div style={{ fontSize: 80, color: '#00F5FF', fontWeight: 'bold' }}>
				${counter1.toLocaleString()}/day
			</div>
			<div style={{ fontSize: 80, color: '#FFD700', fontWeight: 'bold' }}>
				{counter2}% ROI
			</div>
			<div style={{ fontSize: 80, color: '#FFFFFF', fontWeight: 'bold' }}>
				{counter3.toLocaleString()}+ users
			</div>
		</div>
	);
};

const CTA = () => {
	const frame = useCurrentFrame();
	const scale = 1 + Math.sin(frame / 5) * 0.1;

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				alignItems: 'center',
				justifyContent: 'center',
				width: '100%',
				height: '100%',
			}}
		>
			<div
				style={{
					fontSize: 72,
					color: '#FFFFFF',
					fontWeight: 'bold',
					marginBottom: 40,
				}}
			>
				FOLLOW NOW
			</div>
			<div
				style={{
					backgroundColor: '#FFD700',
					color: '#050A14',
					padding: '20px 60px',
					borderRadius: '40px',
					fontSize: 64,
					fontWeight: 'bold',
					transform: `scale(${scale})`,
				}}
			>
				SUBSCRIBE
			</div>
		</div>
	);
};

export const AIToolsRich2026 = () => {
	return (
		<AbsoluteFill style={{ backgroundColor: '#050A14', fontFamily: 'sans-serif' }}>
			<style>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>

			<Sequence from={0} durationInFrames={90}>
				<Hook />
			</Sequence>
			
			<Sequence from={90} durationInFrames={180}>
				<Tools />
			</Sequence>

			<Sequence from={270} durationInFrames={120}>
				<Stats />
			</Sequence>

			<Sequence from={390} durationInFrames={60}>
				<CTA />
			</Sequence>
		</AbsoluteFill>
	);
};
