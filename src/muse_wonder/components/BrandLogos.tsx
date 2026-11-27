import React from 'react';

/**
 * 100% Authentic Vector Brand & Developer Telemetry SVGs for Meta Muse Wonder
 * Rule: ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * Zero emojis, zero raw text in generic boxes.
 * Pure inline SVG vectors for instant zero-latency rendering at 1080p/4K.
 */

export interface VectorLogoProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

// 1. Official Meta Infinity Loop (∞) Vector SVG (Authentic Meta Royal Blue Gradient)
export const MetaInfinityLogo: React.FC<VectorLogoProps & { monochrome?: boolean }> = ({
  size = 44,
  color = '#0064E0',
  monochrome = false,
  style,
}) => {
  const gradId = React.useId();
  return (
    <svg
      width={size}
      height={Math.round(size * 0.68)}
      viewBox="0 0 64 44"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#0064E0" />
          <stop offset="52%" stopColor="#0082FB" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <path
        d="M17.5 6C10.2 6 4 12.6 4 21.8C4 29.8 9.1 36 16.2 36C21.6 36 25.8 32.3 30.8 24.3L33.2 20.4C37.1 14.2 40.2 11.4 44.8 11.4C49.8 11.4 53.6 15.4 53.6 21.4C53.6 27.4 49.8 30.6 45.4 30.6C41.8 30.6 39.2 28.4 36.5 24.4L33.4 29.3C36.9 33.9 40.8 36 46.2 36C54.1 36 60 29.8 60 21.2C60 12.2 53.9 6 45.9 6C39.6 6 35.1 9.8 30.4 17.3L28 21.2C24.2 27.3 21.2 30.4 16.9 30.4C12.3 30.4 9.4 26.8 9.4 21.6C9.4 15.9 13 11.6 18.1 11.6C21.5 11.6 24.3 13.7 27.1 17.8L30.2 12.9C26.7 8.3 22.8 6 17.5 6Z"
        fill={monochrome ? color : `url(#${gradId})`}
      />
    </svg>
  );
};

// 2. Official Meta Full Lockup (∞ + Meta Wordmark)
export const MetaBrandLockup: React.FC<{ height?: number; style?: React.CSSProperties }> = ({
  height = 36,
  style,
}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(height * 0.28),
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  >
    <MetaInfinityLogo size={Math.round(height * 1.25)} />
    <span
      style={{
        fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
        fontSize: Math.round(height * 0.85),
        fontWeight: 800,
        letterSpacing: '-0.025em',
        color: '#FFFFFF',
        lineHeight: 1,
      }}
    >
      Meta
    </span>
  </div>
);

// 3. Official Muse Agent Emblem & Active Memory Constellation SVG
export const MuseAgentEmblem: React.FC<VectorLogoProps & { pulseProgress?: number }> = ({
  size = 44,
  color = '#38BDF8',
  pulseProgress = 0.5,
  style,
}) => {
  const gradId = React.useId();
  const spokeR = 17 + pulseProgress * 2.5;
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#0064E0" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </radialGradient>
      </defs>

      {/* Outer Active Memory Constellation Spokes & Nodes */}
      {angles.map((deg, idx) => {
        const rad = (deg * Math.PI) / 180;
        const x2 = 24 + Math.cos(rad) * spokeR;
        const y2 = 24 + Math.sin(rad) * spokeR;
        const isPrimary = idx % 2 === 0;
        return (
          <g key={deg}>
            <line
              x1="24"
              y1="24"
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={isPrimary ? '1.6' : '1.2'}
              strokeOpacity={isPrimary ? 0.75 : 0.45}
            />
            <circle
              cx={x2}
              cy={y2}
              r={isPrimary ? 2.8 : 2.1}
              fill="#0B1120"
              stroke={color}
              strokeWidth="1.6"
            />
          </g>
        );
      })}

      {/* Core Muse Sphere + Architectural 'M' Monogram */}
      <circle cx="24" cy="24" r="11.5" fill={`url(#${gradId})`} stroke="#7DD3FC" strokeWidth="1.4" />
      <path
        d="M18.2 28.5V19.5L24 25.2L29.8 19.5V28.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

// 4. Official Anthropic (A / Claude Spark) Vector SVG
export const AnthropicLogo: React.FC<VectorLogoProps> = ({
  size = 36,
  color = '#D97757',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    {/* Authentic Anthropic A + Slash Geometry */}
    <path
      d="M14.12 4.5H17.18L22.5 19.5H19.34L15.65 8.65L11.96 19.5H8.8L14.12 4.5ZM6.82 4.5H10.02L15.34 19.5H12.18L11.08 16.12H5.76L4.66 19.5H1.5L6.82 4.5ZM6.68 13.3H10.16L8.42 7.82L6.68 13.3Z"
      fill={color}
    />
  </svg>
);

// 5. Official OpenAI Blossom Vector SVG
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

// 6. Official Multi-Color Google 'G' Vector SVG
export const GoogleGLogo: React.FC<VectorLogoProps> = ({
  size = 36,
  style,
}) => (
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

// 7. Authentic Developer Icon: Git Worktree Branch Fork SVG
export const GitWorktreeIcon: React.FC<VectorLogoProps> = ({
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
    <circle cx="6" cy="6" r="3" stroke={color} strokeWidth="2.2" />
    <circle cx="18" cy="6" r="3" stroke="#8B5CF6" strokeWidth="2.2" />
    <circle cx="6" cy="18" r="3" stroke="#10B981" strokeWidth="2.2" />
    <path
      d="M6 9v6M18 9a6 6 0 0 1-6 6H6"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 8. Authentic Developer Icon: Terminal CLI Prompt (>_) SVG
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
    <rect
      x="2"
      y="3"
      width="20"
      height="18"
      rx="3.5"
      fill="rgba(15, 23, 42, 0.85)"
      stroke={color}
      strokeWidth="2.1"
    />
    <path
      d="M6.5 9l3.5 3-3.5 3"
      stroke="#10B981"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.5 15h5"
      stroke={color}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

// 9. Authentic Security Icon: Muse Secure VM / Sentinel Shield Lock SVG
export const SentinelShieldIcon: React.FC<VectorLogoProps> = ({
  size = 32,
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
      d="M12 2.5L4 6v5.8c0 5.3 3.4 10.1 8 11.7 4.6-1.6 8-6.4 8-11.7V6l-8-3.5z"
      fill="rgba(16, 185, 129, 0.14)"
      stroke={color}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M8.5 12.2l2.4 2.4 4.8-4.8"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 10. Authentic FinTech Icon: Stripe Link One-Time Virtual Card SVG
export const StripeLinkCardIcon: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#635BFF',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect
      x="2"
      y="5"
      width="20"
      height="14"
      rx="3"
      fill="rgba(99, 91, 255, 0.18)"
      stroke={color}
      strokeWidth="2.2"
    />
    <line x1="2" y1="10" x2="22" y2="10" stroke={color} strokeWidth="2.2" />
    <rect x="6" y="13.5" width="5" height="2.2" rx="1" fill="#38BDF8" />
    <circle cx="17.5" cy="14.6" r="1.6" fill="#10B981" />
  </svg>
);

// 11. Active Focus Obstacle Navigation Ring Icon (Inspired by Meta frame_038.jpg)
export const ActiveFocusRingIcon: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#0064E0',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="2" y="3" width="6" height="6" rx="1.2" fill="rgba(148, 163, 184, 0.35)" />
    <rect x="16" y="15" width="6" height="6" rx="1.2" fill="rgba(148, 163, 184, 0.35)" />
    <ellipse
      cx="12"
      cy="12"
      rx="7.5"
      ry="5.2"
      transform="rotate(-24 12 12)"
      stroke={color}
      strokeWidth="2.6"
    />
    <circle cx="12" cy="12" r="2.2" fill="#38BDF8" />
  </svg>
);
