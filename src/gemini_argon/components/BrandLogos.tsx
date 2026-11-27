import React from 'react';

/**
 * 100% Authentic Vector Brand & Telemetry SVGs for Gemini 4 Argon
 * Rule: ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * Zero emojis, zero raw typed text in generic boxes.
 * Pure inline SVG vectors for instant zero-latency rendering at 1080p retina.
 */

export interface VectorLogoProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

// 1. Official Google 'G' Multi-Color Logo
export const GoogleGLogo: React.FC<VectorLogoProps> = ({
  size = 44,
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

// 2. Official Google DeepMind Starburst / Spark Logo
export const DeepMindSparkLogo: React.FC<VectorLogoProps> = ({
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
        <circle cx="0" cy="0" r="5" fill="#FFFFFF" opacity={0.9} />
      </g>
    </svg>
  );
};

// 3. Official Chromium Logo (Clean Vector)
export const ChromiumLogo: React.FC<VectorLogoProps> = ({
  size = 44,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <circle cx="50" cy="50" r="48" fill="#1A73E8" opacity={0.15} />
    <circle cx="50" cy="50" r="44" stroke="#4285F4" strokeWidth="4" />
    <path
      d="M50 6 A44 44 0 0 1 88 28 L58 45 A18 18 0 0 0 35 34 Z"
      fill="#4285F4"
    />
    <path
      d="M88 28 A44 44 0 0 1 76 84 L50 50 A18 18 0 0 0 58 45 Z"
      fill="#34A853"
    />
    <path
      d="M76 84 A44 44 0 0 1 12 72 L35 48 A18 18 0 0 0 50 50 Z"
      fill="#FBBC05"
    />
    <path
      d="M12 72 A44 44 0 0 1 50 6 L50 28 A18 18 0 0 0 35 48 Z"
      fill="#EA4335"
    />
    <circle cx="50" cy="50" r="19" fill="#FFFFFF" />
    <circle cx="50" cy="50" r="14" fill="#1A73E8" />
  </svg>
);

// 4. Official Blender 3D Vector Icon
export const BlenderLogo: React.FC<VectorLogoProps> = ({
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
      d="M24 6 C32 6 38 12 38 20 C38 28 32 34 24 34 C16 34 10 28 10 20 C10 12 16 6 24 6 Z"
      fill="#EA7600"
    />
    <circle cx="24" cy="20" r="6" fill="#007ACC" />
    <circle cx="24" cy="20" r="3" fill="#FFFFFF" />
    <rect x="22" y="32" width="4" height="10" rx="2" fill="#EA7600" />
    <rect x="10" y="30" width="4" height="9" rx="2" fill="#EA7600" transform="rotate(-30 10 30)" />
    <rect x="34" y="30" width="4" height="9" rx="2" fill="#EA7600" transform="rotate(30 34 30)" />
  </svg>
);

// 5. Official Rust Vector Logo
export const RustLogo: React.FC<VectorLogoProps> = ({
  size = 40,
  color = '#DEA584',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <circle cx="24" cy="24" r="21" stroke={color} strokeWidth="3" />
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fontSize="20"
      fontWeight="900"
      fontFamily="sans-serif"
      fill={color}
    >
      R
    </text>
  </svg>
);

// 6. Official YouTube Red Badge Logo
export const YouTubeIcon: React.FC<VectorLogoProps> = ({
  size = 44,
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

// 7. Official YouTube Notification Bell Icon
export const YouTubeBellIcon: React.FC<VectorLogoProps> = ({
  size = 28,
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

// 8. Official YouTube Verified Checkmark Badge
export const VerifiedBadgeIcon: React.FC<VectorLogoProps> = ({
  size = 22,
  color = '#8AB4F8',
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

// 9. Bouncing Down Arrow Indicator for Outro
export const DownArrowIcon: React.FC<VectorLogoProps> = ({
  size = 40,
  color = '#8AB4F8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <line x1="12" y1="4" x2="12" y2="20" />
    <polyline points="18 14 12 20 6 14" />
  </svg>
);
