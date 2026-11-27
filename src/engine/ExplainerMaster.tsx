import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, continueRender, delayRender, staticFile } from 'remotion';
import { GlassCard } from '../components/GlassCard';
import { AnimatedCursor } from '../components/AnimatedCursor';

// Define the Schema for our Scenes
type SceneType = 'GlassCard' | 'KineticText' | 'DataGraph';

interface Scene {
	type: SceneType;
	durationInFrames: number;
	props: any;
}

export const ExplainerMaster: React.FC = () => {
	const [handle] = useState(() => delayRender());
	const [scenes, setScenes] = useState<Scene[]>([]);

	useEffect(() => {
		// In a real pipeline, the Python script overwrites public/script.json
		// Here we fetch it dynamically during render
		fetch(staticFile('script.json'))
			.then((res) => res.json())
			.then((data) => {
				setScenes(data);
				continueRender(handle);
			})
			.catch((err) => {
				console.error('Failed to load script.json', err);
				continueRender(handle);
			});
	}, [handle]);

	if (scenes.length === 0) {
		return <AbsoluteFill style={{ backgroundColor: '#050A14' }} />;
	}

	let currentStartFrame = 0;

	return (
		<AbsoluteFill style={{ backgroundColor: '#050A14', fontFamily: 'sans-serif' }}>
			{/* Ambient background that stays constant */}
			<div
				style={{
					position: 'absolute',
					top: '20%',
					left: '30%',
					width: '800px',
					height: '800px',
					backgroundColor: 'rgba(0, 245, 255, 0.05)',
					filter: 'blur(150px)',
					borderRadius: '50%',
				}}
			/>

			{scenes.map((scene, index) => {
				const start = currentStartFrame;
				currentStartFrame += scene.durationInFrames;

				return (
					<Sequence
						key={index}
						from={start}
						durationInFrames={scene.durationInFrames}
					>
						{/* Map the JSON scene type to the Premium React Component */}
						{scene.type === 'GlassCard' && (
							<AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
								<GlassCard {...scene.props} />
								<AnimatedCursor
									startX={1920 - 200}
									startY={1080 - 200}
									endX={1920 / 2}
									endY={1080 / 2 + 150}
									clickFrame={scene.props.clickedAtFrame}
								/>
							</AbsoluteFill>
						)}
						{/* Add more scene types here (KineticText, etc) as we build them */}
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};
