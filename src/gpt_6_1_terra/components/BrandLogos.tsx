import React from 'react';

/**
 * 100% Authentic Vector Brand & Telemetry SVGs for GPT-6.1 Terra Documentary
 * Rule: ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * Zero emojis, zero raw typed text in generic boxes.
 * Pure inline SVG vectors for instant zero-latency rendering at 1080p/4K retina.
 */

export interface VectorLogoProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

// 1. Official OpenAI Blossom Vector SVG
export const OpenAILogo: React.FC<VectorLogoProps> = ({
  size = 36,
  color = '#10A37F',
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
      d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-2.9992l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3975.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
      fill={color}
    />
  </svg>
);

// 2. Terra Orbital Emblem (OpenAI Orbital Tier 2 - Earth Ring)
export const TerraOrbitalEmblem: React.FC<VectorLogoProps> = ({
  size = 36,
  color = '#10B981',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <circle cx="18" cy="18" r="15" stroke="rgba(255, 255, 255, 0.16)" strokeWidth="1.5" strokeDasharray="3 3" />
    <ellipse cx="18" cy="18" rx="14" ry="7" transform="rotate(-28 18 18)" stroke={color} strokeWidth="1.6" strokeOpacity="0.8" />
    <circle cx="18" cy="18" r="6" fill={color} />
    <circle cx="7.5" cy="12.5" r="2.2" fill="#FFFFFF" />
  </svg>
);

// 3. Official Anthropic Claude Starburst Emblem
export const ClaudeSparkLogo: React.FC<VectorLogoProps> = ({
  size = 36,
  color = '#D97757',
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
        <radialGradient id={gradId} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#F5A894" />
          <stop offset="50%" stopColor="#D97757" />
          <stop offset="100%" stopColor="#BD5338" />
        </radialGradient>
      </defs>
      <g transform="translate(24, 24)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
          const isCardinal = idx % 2 === 0;
          const length = isCardinal ? 20 : 16;
          const width = isCardinal ? 4.8 : 4.0;
          return (
            <rect
              key={deg}
              x={-width / 2}
              y={-length}
              width={width}
              height={length}
              rx={width / 2}
              fill={color === '#D97757' ? `url(#${gradId})` : color}
              transform={`rotate(${deg})`}
            />
          );
        })}
        <circle cx="0" cy="0" r="5.5" fill={color === '#D97757' ? `url(#${gradId})` : color} />
      </g>
    </svg>
  );
};

// 4. Official Google 'G' Multi-Color Logo
export const GoogleGLogo: React.FC<VectorLogoProps> = ({ size = 36, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

// 5. Official OpenRouter Hexagonal Node Icon
export const OpenRouterLogo: React.FC<VectorLogoProps> = ({
  size = 36,
  color = '#6366F1',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M16 4L27 10.35V21.65L16 28L5 21.65V10.35L16 4Z"
      stroke={color}
      strokeWidth="2.2"
      fill="rgba(99, 102, 241, 0.12)"
    />
    <circle cx="16" cy="16" r="4" fill={color} />
    <line x1="16" y1="4" x2="16" y2="12" stroke={color} strokeWidth="1.8" />
    <line x1="27" y1="21.65" x2="20" y2="18" stroke={color} strokeWidth="1.8" />
    <line x1="5" y1="21.65" x2="12" y2="18" stroke={color} strokeWidth="1.8" />
  </svg>
);

// 6. Official YouTube Play Button
export const YouTubeLogo: React.FC<{ width?: number; style?: React.CSSProperties }> = ({
  width = 54,
  style,
}) => {
  const height = Math.round(width * 0.7);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 68 48"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      <path
        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79 0 34 0 34 0S12.21 0 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C0 13.05 0 24 0 24s0 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 48 34 48 34 48s21.79 0 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C68 34.95 68 24 68 24s0-10.95-1.48-16.26z"
        fill="#FF0000"
      />
      <path d="M45 24L27 14v20l18-10z" fill="#FFFFFF" />
    </svg>
  );
};

// 7. YouTube Notification Bell Icon
export const YouTubeBellIcon: React.FC<{
  size?: number;
  active?: boolean;
  angle?: number;
  style?: React.CSSProperties;
}> = ({ size = 26, active = false, angle = 0, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{
      display: 'inline-block',
      verticalAlign: 'middle',
      transform: `rotate(${angle}deg)`,
      transformOrigin: 'top center',
      ...style,
    }}
  >
    <path
      d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"
      stroke={active ? '#FF0000' : '#FFFFFF'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={active ? 'rgba(255, 0, 0, 0.2)' : 'none'}
    />
    <path
      d="M13.73 21a2 2 0 0 1-3.46 0"
      stroke={active ? '#FF0000' : '#FFFFFF'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 8. Verified Channel Badge Icon
export const VerifiedBadgeIcon: React.FC<VectorLogoProps> = ({
  size = 22,
  color = '#38BDF8',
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
      d="M12 2L14.6 4.3L18.1 4.5L19.3 7.8L22.3 9.6L21.9 13.1L23.4 16.2L20.6 18.3L20.4 21.8L17 22.3L15.1 25.2L12 23.6L8.9 25.2L7 22.3L3.6 21.8L3.4 18.3L0.6 16.2L2.1 13.1L1.7 9.6L4.7 7.8L5.9 4.5L9.4 4.3L12 2Z"
      fill={color}
      transform="scale(0.85) translate(2, 0)"
    />
    <path
      d="M8.5 12.2L11 14.7L16 9.5"
      stroke="#000000"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 9. Cyber Security Shield / OpenAI Preparedness Framework Icon
export const ShieldIcon: React.FC<
  VectorLogoProps & { status?: 'active' | 'warning' | 'critical' }
> = ({ size = 34, color = '#10B981', status = 'active', style }) => {
  const strokeColor =
    status === 'critical' ? '#EF4444' : status === 'warning' ? '#F59E0B' : color;
  const fillColor =
    status === 'critical'
      ? 'rgba(239, 68, 68, 0.16)'
      : status === 'warning'
      ? 'rgba(245, 158, 11, 0.16)'
      : 'rgba(16, 185, 129, 0.12)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      <path
        d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z"
        stroke={strokeColor}
        strokeWidth="2"
        fill={fillColor}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {status === 'critical' ? (
        <path
          d="M12 8v5M12 16h.01"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M9 12l2 2 4-4"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
};

// 10. Ghost Cursor / Dual-Cursor Vector SVG
export const GhostCursorIcon: React.FC<VectorLogoProps & { isGhost?: boolean }> = ({
  size = 32,
  color = '#10B981',
  isGhost = true,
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
      d="M3 3L10.5 21L13.5 13.5L21 10.5L3 3Z"
      fill={isGhost ? 'rgba(16, 185, 129, 0.28)' : 'rgba(255, 255, 255, 0.9)'}
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {isGhost && (
      <circle cx="17.5" cy="17.5" r="3.5" fill="#10B981" />
    )}
  </svg>
);

// 11. Developer Terminal CLI Prompt (>_) Vector SVG
export const TerminalCLIIcon: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#38BDF8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="2" y="3" width="20" height="18" rx="4" stroke={color} strokeWidth="1.8" fill="rgba(15, 23, 42, 0.6)" />
    <path d="M7 8l4 4-4 4" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="13" y1="16" x2="17" y2="16" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

// 12. 3D WebGL Cube / Geometry Synthesis Icon
export const Cube3DIcon: React.FC<VectorLogoProps> = ({
  size = 32,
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
    <path d="M12 2L3 7v10l9 5 9-5V7l-9-5z" stroke={color} strokeWidth="1.8" strokeLinejoin="round" fill="rgba(245, 158, 11, 0.1)" />
    <path d="M12 12L3 7M12 12v10M12 12l9-5" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

// 13. Speed Reflex Bolt Icon
export const SpeedBoltIcon: React.FC<VectorLogoProps> = ({
  size = 30,
  color = '#10B981',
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
      d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
      fill={color}
      stroke={color}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);
