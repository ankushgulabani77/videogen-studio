import { AbsoluteFill, useVideoConfig } from 'remotion';
import React from 'react';

export const EndCard: React.FC = () => {
	const { width, height } = useVideoConfig();

	return (
		<AbsoluteFill style={{ backgroundColor: 'black', color: 'white', display: 'flex', flexDirection: 'column', padding: '100px', fontFamily: 'Arial, sans-serif' }}>
			<div style={{ flex: 1, border: '4px solid #4a4a4a', borderRadius: '20px', padding: '60px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
				<div>
					<h1 style={{ color: '#ff4d4d', fontSize: '60px', margin: '0 0 40px 0', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '2px' }}>
						⚠️ Warning Signs — Don't Ignore These
					</h1>
					<ul style={{ fontSize: '38px', lineHeight: '1.6', margin: '0 0 60px 0', paddingLeft: '40px', color: '#e0e0e0' }}>
						<li style={{ marginBottom: '20px' }}>Persistent upper abdominal / back pain lasting more than 2-3 weeks</li>
						<li style={{ marginBottom: '20px' }}>Unexplained weight loss</li>
						<li style={{ marginBottom: '20px' }}>New-onset diabetes after age 50</li>
						<li style={{ marginBottom: '20px' }}>Jaundice (yellowing of skin/eyes)</li>
						<li style={{ marginBottom: '20px' }}>Changes in stool colour / dark urine</li>
					</ul>
				</div>
				
				<div style={{ borderTop: '2px solid #333', paddingTop: '40px', display: 'flex', gap: '80px' }}>
					<div style={{ flex: 1 }}>
						<h2 style={{ fontSize: '40px', color: '#90caf9', margin: '0 0 30px 0', textTransform: 'uppercase' }}>Where To Go In India:</h2>
						<ul style={{ fontSize: '28px', lineHeight: '1.5', margin: 0, paddingLeft: '30px', color: '#b0bec5' }}>
							<li>Tata Memorial Hospital, Mumbai</li>
							<li>Apollo Proton Cancer Centre, Chennai</li>
							<li>AIIMS, New Delhi</li>
							<li>Medanta – The Medicity, Gurugram</li>
							<li>Kokilaben Hospital, Mumbai</li>
							<li>HCG Cancer Centres (Bengaluru, Mumbai, Ahmedabad, Kolkata)</li>
						</ul>
					</div>
					
					<div style={{ flex: 1 }}>
						<h2 style={{ fontSize: '40px', color: '#90caf9', margin: '0 0 30px 0', textTransform: 'uppercase' }}>Ask Your Doctor:</h2>
						<div style={{ backgroundColor: '#1a1a1a', padding: '30px', borderRadius: '15px', borderLeft: '8px solid #90caf9' }}>
							<p style={{ fontSize: '32px', margin: 0, fontStyle: 'italic', color: '#fff' }}>
								"I have [symptom]. Can we rule out pancreatic issues with a CT or EUS?"
							</p>
						</div>
						<p style={{ marginTop: '50px', fontSize: '26px', color: '#666', textAlign: 'right' }}>
							🔗 Full resource list in description
						</p>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
