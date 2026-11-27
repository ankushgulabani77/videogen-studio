import React from 'react';

export const ClaudeLogo: React.FC<{ size?: number; color?: string }> = ({ size = 48, color = '#D97757' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Stylized Anthropic Sunburst */}
    <g transform="translate(12, 12)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <rect
          key={i}
          x="-1.5"
          y="-9"
          width="3"
          height="7"
          rx="1.5"
          fill={color}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.5" fill={color} />
    </g>
  </svg>
);

export const PerplexityLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2L4 7V17L12 22L20 17V7L12 2Z"
      stroke="#20B8CD"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 2V22M4 7L20 17M20 7L4 17"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

export const PlaywrightLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Drama Masks */}
    <path
      d="M4 14C4 8.5 7 5 11 5C15 5 18 8.5 18 14C18 17 15 19 11 19C7 19 4 17 4 14Z"
      fill="#2EAD33"
    />
    <circle cx="8" cy="12" r="1.5" fill="#111" />
    <circle cx="14" cy="12" r="1.5" fill="#111" />
    <path d="M8 16C9.5 17.5 12.5 17.5 14 16" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
    
    <path
      d="M10 11C10 6.5 12.5 3.5 16 3.5C19.5 3.5 22 6.5 22 11C22 13.5 19.5 15.5 16 15.5C12.5 15.5 10 13.5 10 11Z"
      fill="#E5484D"
      opacity="0.85"
    />
  </svg>
);

export const FirecrawlLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C10 6 6 8.5 6 13C6 16.3 8.7 19 12 19C15.3 19 18 16.3 18 13C18 10 16 7 14 5C14 7.5 12.5 9 11 9C10.5 7 11 4 12 2Z"
      fill="#FF5C35"
    />
    <path
      d="M12 12C11 13.5 10 14.5 10 16C10 17.1 10.9 18 12 18C13.1 18 14 17.1 14 16C14 14.5 13 13.5 12 12Z"
      fill="#FFAA40"
    />
  </svg>
);

export const HiggsfieldLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4 16C4 18 6 20 8.5 20C12 20 12 12 15.5 12C18 12 20 13.8 20 16C20 18.2 18 20 15.5 20"
      stroke="#C3E822"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20 8C20 6 18 4 15.5 4C12 4 12 12 8.5 12C6 12 4 10.2 4 8C4 5.8 6 4 8.5 4"
      stroke="#C3E822"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ChromeDevToolsLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    {/* Left Bracket */}
    <path
      d="M9 6L3 12L9 18"
      stroke="#4285F4"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Right Bracket */}
    <path
      d="M15 6L21 12L15 18"
      stroke="#EA4335"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Center Slash */}
    <line
      x1="13"
      y1="5"
      x2="11"
      y2="19"
      stroke="#34A853"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DreamsUntoldEmblem: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
    <circle cx="20" cy="20" r="18" fill="#111625" stroke="#F59E0B" strokeWidth="2" />
    <path
      d="M20 9L23 16L30 17L25 22L26 29L20 25L14 29L15 22L10 17L17 16L20 9Z"
      fill="#F59E0B"
    />
  </svg>
);
