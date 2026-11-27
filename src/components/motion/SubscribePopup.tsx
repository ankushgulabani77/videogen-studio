import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from 'remotion';

export const SubscribePopup: React.FC<{
  startFrame: number;
  channelName?: string;
}> = ({ startFrame, channelName = "Dreams Untold" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 1. Enter/Exit Animation (Slide up from bottom left)
  const driver = Math.max(0, frame - startFrame);
  const isExiting = frame > startFrame + 150;
  const exitDriver = Math.max(0, frame - (startFrame + 150));
  
  const enterSpring = spring({
    frame: driver,
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
  });
  
  const exitSpring = spring({
    frame: exitDriver,
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
  });

  const yPos = interpolate(enterSpring, [0, 1], [150, 0]) + interpolate(exitSpring, [0, 1], [0, 150]);
  const opacity = interpolate(enterSpring, [0, 0.5], [0, 1]) - interpolate(exitSpring, [0, 0.5], [0, 1]);

  // 2. Button "Click" Animation (Happens at frame + 45)
  const clickFrame = startFrame + 45;
  const isClicked = frame >= clickFrame;
  
  const clickSpring = spring({
    frame: Math.max(0, frame - clickFrame),
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  // Scale down slightly when clicked
  const buttonScale = interpolate(clickSpring, [0, 0.5, 1], [1, 0.95, 1]);
  
  // Transition from YouTube Red to Subscribed Grey
  const buttonBg = isClicked ? 'rgba(255,255,255,0.1)' : '#CC0000';
  const buttonTextColor = isClicked ? '#AAAAAA' : '#FFFFFF';
  const buttonText = isClicked ? 'Subscribed' : 'Subscribe';
  
  // Subtle glow before click
  const buttonShadow = isClicked ? 'none' : '0 0 20px rgba(204, 0, 0, 0.6)';

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'flex-end', padding: '60px 80px' }}>
      {/* Container */}
      <div
        style={{
          width: '450px',
          height: '100px',
          backgroundColor: 'rgba(15, 15, 15, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '50px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: '0 25px',
          gap: '20px',
          transform: `translateY(${yPos}px)`,
          opacity: opacity,
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        }}
      >
        {/* Channel Logo */}
        <Img
          src={staticFile('images/channel_logo.jpg')}
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.1)'
          }}
        />
        
        {/* Channel Name */}
        <div
          style={{
            fontFamily: '"Inter", sans-serif',
            fontSize: '22px',
            fontWeight: 700,
            color: '#FFFFFF',
            flex: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {channelName}
        </div>

        {/* Subscribe Button */}
        <div
          style={{
            backgroundColor: buttonBg,
            padding: '12px 24px',
            borderRadius: '25px',
            fontFamily: '"Inter", sans-serif',
            fontSize: '16px',
            fontWeight: 700,
            color: buttonTextColor,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            boxShadow: buttonShadow,
            transform: `scale(${buttonScale})`,
            transition: 'background-color 0.15s ease-in-out',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          {isClicked && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C13.1 22 14 21.1 14 20H10C10 21.1 10.89 22 12 22ZM18 16V11C18 7.93 16.36 5.36 13.5 4.68V4C13.5 3.17 12.83 2.5 12 2.5C11.17 2.5 10.5 3.17 10.5 4V4.68C7.63 5.36 6 7.92 6 11V16L4 18V19H20V18L18 16ZM16 17H8V11C8 8.52 9.51 6.5 12 6.5C14.49 6.5 16 8.52 16 11V17Z" fill="#AAAAAA"/>
            </svg>
          )}
          {buttonText}
        </div>
      </div>
    </AbsoluteFill>
  );
};
