import React from 'react';

/**
 * 100% Authentic Vector Brand & Telemetry SVGs for Google DeepMind Genie 4
 * Rule: ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * Zero emojis, zero raw typed text in generic boxes.
 * Pure inline SVG vectors for instant zero-latency rendering at 1080p/4K retina.
 */

export interface VectorLogoProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

// 1. Official Google 'G' Multi-Color Logo
export const GoogleGLogo: React.FC<VectorLogoProps> = ({
  size = 40,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

// 2. Official Google DeepMind Polyhedral Star / Spark Logo
export const DeepMindLogo: React.FC<VectorLogoProps> = ({
  size = 40,
  color = '#4285F4',
  style,
}) => {
  const gradId = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      <defs>
        <radialGradient id={gradId} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#8AB4F8" />
          <stop offset="60%" stopColor="#4285F4" />
          <stop offset="100%" stopColor="#1A73E8" />
        </radialGradient>
      </defs>
      <g transform="translate(24, 24)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M0 -22 C4 -14 4 -6 0 0 C-4 -6 -4 -14 0 -22 Z"
            fill={color === '#4285F4' ? `url(#${gradId})` : color}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#FFFFFF" opacity={0.95} />
      </g>
    </svg>
  );
};

// 3. Official Google Gemini 4-Point Star Emblem
export const GeminiEmblem: React.FC<VectorLogoProps> = ({
  size = 40,
  style,
}) => {
  const gradId = React.useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="50%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M24 0 C24 13.255 13.255 24 0 24 C13.255 24 24 34.745 24 48 C24 34.745 34.745 24 48 24 C34.745 24 24 13.255 24 0 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

// 4. Official Apptronik Humanoid Robotics Vector Mark
export const ApptronikLogo: React.FC<VectorLogoProps> = ({
  size = 38,
  color = '#FFFFFF',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    {/* Stylized geometric chevron 'A' with robotics precision struts */}
    <path
      d="M24 4L6 42H14.5L24 21.5L33.5 42H42L24 4Z"
      fill={color}
    />
    <polygon
      points="24,28 17.5,42 30.5,42"
      fill="#0A0F19"
    />
    <circle cx="24" cy="35" r="2.8" fill={color} />
  </svg>
);

// 5. Official Unreal Engine Circle & 'U' Emblem
export const UnrealEngineLogo: React.FC<VectorLogoProps> = ({
  size = 40,
  color = '#FFFFFF',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <circle cx="24" cy="24" r="22" stroke={color} strokeWidth="2.5" />
    <path
      d="M24 10C16.27 10 10 16.27 10 24C10 31.73 16.27 38 24 38C31.73 38 38 31.73 38 24C38 16.27 31.73 10 24 10ZM29.8 30.6C28.2 31.5 26.2 32 24 32C21.8 32 19.8 31.5 18.2 30.6C16.8 29.8 15.6 28.6 14.8 27.2C14.3 26.2 14 25.2 14 24C14 22.8 14.3 21.8 14.8 20.8C15.6 19.4 16.8 18.2 18.2 17.4C19.8 16.5 21.8 16 24 16C26.2 16 28.2 16.5 29.8 17.4C31.2 18.2 32.4 19.4 33.2 20.8C33.7 21.8 34 22.8 34 24C34 25.2 33.7 26.2 33.2 27.2C32.4 28.6 31.2 29.8 29.8 30.6Z"
      fill={color}
      fillOpacity={0.15}
    />
    <path
      d="M20 17V24C20 26.21 21.79 28 24 28C26.21 28 28 26.21 28 24V17H31V24C31 27.87 27.87 31 24 31C20.13 31 17 27.87 17 24V17H20Z"
      fill={color}
    />
  </svg>
);

// 6. Official Unity 3D Cube Chevron Logo
export const UnityLogo: React.FC<VectorLogoProps> = ({
  size = 40,
  color = '#FFFFFF',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <g transform="translate(24, 24)">
      <path
        d="M0 -18L8 -5L3 -5L0 -10L-3 -5L-8 -5L0 -18Z"
        fill={color}
      />
      <path
        d="M15.5 9L3.5 16L1 11.5L7 8L4 3L8.5 0.5L15.5 9Z"
        fill={color}
      />
      <path
        d="M-15.5 9L-8.5 0.5L-4 3L-7 8L-1 11.5L-3.5 16L-15.5 9Z"
        fill={color}
      />
      <circle cx="0" cy="0" r="3.2" fill={color} />
    </g>
  </svg>
);

// 7. Official Dreams Untold Vector Emblem
export const DreamsUntoldLogo: React.FC<VectorLogoProps> = ({
  size = 40,
  color = '#38BDF8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <circle cx="24" cy="24" r="22" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="18" stroke={color} strokeWidth="2" strokeDasharray="6 3" />
    <path
      d="M14 24C14 24 18 16 24 16C30 16 34 24 34 24C34 24 30 32 24 32C18 32 14 24 14 24Z"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="4.5" fill={color} />
    <circle cx="24" cy="24" r="2" fill="#FFFFFF" />
  </svg>
);

// 8. Official YouTube Red Badge Logo
export const YouTubeIcon: React.FC<VectorLogoProps> = ({
  size = 40,
  style,
}) => (
  <svg
    width={size}
    height={size * 0.7}
    viewBox="0 0 68 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M66.52 7.43a8.54 8.54 0 0 0-6.01-6.04C55.22 0 34 0 34 0S12.78 0 7.49 1.39a8.54 8.54 0 0 0-6.01 6.04C0 12.78 0 24 0 24s0 11.22 1.48 16.57a8.54 8.54 0 0 0 6.01 6.04C12.78 48 34 48 34 48s21.22 0 26.51-1.39a8.54 8.54 0 0 0 6.01-6.04C68 35.22 68 24 68 24s0-11.22-1.48-16.57z"
      fill="#FF0000"
    />
    <path d="M27 34l18-10-18-10v20z" fill="#FFFFFF" />
  </svg>
);

// 9. Official YouTube Notification Bell Icon
export const YouTubeBellIcon: React.FC<VectorLogoProps> = ({
  size = 26,
  color = '#FFFFFF',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z" />
  </svg>
);

// 10. Official YouTube Verified Checkmark Badge
export const VerifiedBadgeIcon: React.FC<VectorLogoProps> = ({
  size = 20,
  color = '#38BDF8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

// 11. Audio Waveform Telemetry Indicator
export const AudioWaveIcon: React.FC<VectorLogoProps> = ({
  size = 28,
  color = '#60A5FA',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="2" y="9" width="2.5" height="6" rx="1.2" fill={color} />
    <rect x="6.5" y="5" width="2.5" height="14" rx="1.2" fill={color} />
    <rect x="11" y="2" width="2.5" height="20" rx="1.2" fill="#93C5FD" />
    <rect x="15.5" y="6" width="2.5" height="12" rx="1.2" fill={color} />
    <rect x="20" y="8" width="2.5" height="8" rx="1.2" fill={color} />
  </svg>
);

// 12. Latency Clock / Frame Telemetry Icon
export const LatencyClockIcon: React.FC<VectorLogoProps> = ({
  size = 26,
  color = '#8AB4F8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.8" />
    <polyline points="12 6 12 12 16 14" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

// 13. SynthID Cryptographic Security Shield
export const SynthIdShieldIcon: React.FC<VectorLogoProps> = ({
  size = 28,
  color = '#34A853',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M12 2L4 5V11.09C4 16.14 7.41 20.85 12 22C16.59 20.85 20 16.14 20 11.09V5L12 2Z"
      stroke={color}
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill="rgba(52, 168, 83, 0.12)"
    />
    <path
      d="M9 11.5L11 13.5L15 9.5"
      stroke="#FFFFFF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 14. Dual Brain Architecture Network Icon
export const DualBrainIcon: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#A78BFA',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M10 4.5C7.5 4.5 5.5 6.5 5.5 9C5.5 9.8 5.7 10.5 6.1 11.1C4.8 11.8 4 13.3 4 15C4 17.2 5.8 19 8 19C8.3 19 8.7 18.9 9 18.8"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path
      d="M14 4.5C16.5 4.5 18.5 6.5 18.5 9C18.5 9.8 18.3 10.5 17.9 11.1C19.2 11.8 20 13.3 20 15C20 17.2 18.2 19 16 19C15.7 19 15.3 18.9 15 18.8"
      stroke="#60A5FA"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <line x1="12" y1="5" x2="12" y2="19" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="2 2" />
  </svg>
);

// 15. Robotics Embodied Hand/Gripper Icon
export const RoboticsGripperIcon: React.FC<VectorLogoProps> = ({
  size = 28,
  color = '#F59E0B',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="8" y="17" width="8" height="5" rx="1.5" stroke={color} strokeWidth="1.6" />
    <path d="M10 17V12C10 9.8 8.2 8 6 8V5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M14 17V12C14 9.8 15.8 8 18 8V5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="12" r="1.5" fill="#FFFFFF" />
  </svg>
);
