import React from 'react';

/**
 * 100% Authentic Vector Brand & Telemetry SVGs for Claude Duet & Autonomous Agents
 * Rule: ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * Zero emojis, zero raw typed text in generic boxes.
 * Pure inline SVG vectors for instant zero-latency rendering at 1080p/4K retina.
 */

export interface VectorLogoProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

// 1. Official Anthropic Claude Spark / Starburst Emblem (Authentic Terracotta #D97757)
export const ClaudeSparkLogo: React.FC<VectorLogoProps> = ({
  size = 44,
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
      {/* 8-pointed balanced Anthropic starburst emblem */}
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
        {/* Core central hub */}
        <circle cx="0" cy="0" r="5.5" fill={color === '#D97757' ? `url(#${gradId})` : color} />
      </g>
    </svg>
  );
};

// 2. Official Anthropic Geometric 'A' Vector SVG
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
    <path
      d="M14.12 4.5H17.18L22.5 19.5H19.34L15.65 8.65L11.96 19.5H8.8L14.12 4.5ZM6.82 4.5H10.02L15.34 19.5H12.18L11.08 16.12H5.76L4.66 19.5H1.5L6.82 4.5ZM6.68 13.3H10.16L8.42 7.82L6.68 13.3Z"
      fill={color}
    />
  </svg>
);

// 3. Official Claude Duet Full Brand Lockup
export const ClaudeDuetLockup: React.FC<{
  height?: number;
  subtitle?: string;
  style?: React.CSSProperties;
}> = ({ height = 38, subtitle = 'OPUS 5.5', style }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(height * 0.32),
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  >
    <ClaudeSparkLogo size={height} />
    <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            fontFamily: 'system-ui, -apple-system, "SF Pro Display", Inter, sans-serif',
            fontSize: Math.round(height * 0.72),
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            lineHeight: 1,
          }}
        >
          Claude Duet
        </span>
        {subtitle && (
          <span
            style={{
              fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace',
              fontSize: Math.max(10, Math.round(height * 0.34)),
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: '#D97757',
              backgroundColor: 'rgba(217, 119, 87, 0.16)',
              border: '1px solid rgba(217, 119, 87, 0.36)',
              borderRadius: 4,
              padding: '2px 6px',
              lineHeight: 1,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  </div>
);

// 4. Official OpenAI Blossom Vector SVG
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

// 5. Official Meta Infinity Loop Vector SVG (Royal Blue Gradient)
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

// 6. Official Multi-Color Google 'G' Vector SVG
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

// 7. Official Stripe Vector Logo & Link Card Icon
export const StripeLogo: React.FC<VectorLogoProps> = ({
  size = 36,
  color = '#635BFF',
  style,
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.8)}
    viewBox="0 0 60 25"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M59.64 14.28c0-4.59-2.26-7.89-6.61-7.89-4.38 0-7.01 3.3-7.01 7.85 0 5.4 3.07 7.76 7.58 7.76 2.21 0 3.88-.49 5.14-1.2l-.76-2.39c-1.07.57-2.45.92-4.11.92-2.36 0-3.99-1.03-4.22-3.14h10c.01-.62-.01-1.25-.01-1.91zm-10.05-1.57c.13-1.89 1.44-2.83 3.43-2.83 1.94 0 3.23.94 3.39 2.83h-6.82zm-8.83-6.32c-1.39 0-2.3.65-2.84 1.25l-.18-1.03h-3.03v20.47l3.49-.74.02-4.88c.57.51 1.39 1.05 2.54 1.05 2.86 0 5.6-2.27 5.6-8.08-.01-5.24-2.73-8.04-5.6-8.04zm-1.05 13.06c-1.33 0-2.12-.51-2.61-1.07l-.02-6.04c.54-.64 1.34-1.13 2.63-1.13 1.99 0 3.26 1.83 3.26 4.1 0 2.37-1.25 4.14-3.26 4.14zm-13.68-6.74v8.83h3.5v-8.83c0-2.36 1.54-3.37 3.02-3.37.5 0 .97.07 1.31.2l.94-3.15c-.47-.19-1.11-.29-1.88-.29-1.74 0-3.04.91-3.66 2.38l-.16-2.16h-3.07v13.31h3.5v-7.02l-.5-.9zm-7.66-8.49l-3.5.74-.02 3.65h-2.32v2.79h2.32v7.86c0 2.5 1.52 4.09 4.05 4.09 1.13 0 2.01-.2 2.45-.45l-.46-2.68c-.37.15-.9.27-1.51.27-1.07 0-1.55-.56-1.55-1.74v-7.35h3.04v-2.79h-3.04l.54-4.39zm-13.88 5.7c-3.41 0-5.88 1.78-5.88 4.67 0 4.54 6.24 3.82 6.24 5.78 0 .77-.67 1.28-1.78 1.28-1.56 0-3.56-.63-4.71-1.42l-.99 2.76c1.24.77 3.39 1.35 5.48 1.35 3.65 0 6.07-1.8 6.07-4.77 0-4.88-6.26-4.04-6.26-5.88 0-.64.55-1.16 1.55-1.16 1.31 0 3.04.48 4.22 1.13l1.01-2.7c-1.25-.66-3.09-1.04-4.95-1.04z"
      fill={color}
    />
  </svg>
);

export const StripeLinkCardIcon: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#635BFF',
  style,
}) => (
  <svg
    width={size}
    height={Math.round(size * 0.72)}
    viewBox="0 0 32 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="1" y="2" width="30" height="20" rx="4" stroke={color} strokeWidth="2" fill="rgba(99, 91, 255, 0.12)" />
    <path d="M1 8h30" stroke={color} strokeWidth="2" />
    <rect x="5" y="14" width="6" height="4" rx="1" fill={color} />
    <circle cx="23" cy="16" r="2" fill="#00D4B2" />
  </svg>
);

// 8. Authentic Developer Terminal CLI Prompt (>_) Vector SVG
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

// 9. Enterprise Security Shield Vector SVG (Guardrail / Permission Gate)
export const ShieldIcon: React.FC<
  VectorLogoProps & { status?: 'active' | 'warning' | 'locked' }
> = ({ size = 34, color = '#10B981', status = 'active', style }) => {
  const strokeColor =
    status === 'warning' ? '#F59E0B' : status === 'locked' ? '#EF4444' : color;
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
        fill="rgba(16, 185, 129, 0.12)"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {status === 'active' && (
        <path
          d="M9 12l2 2 4-4"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {status === 'locked' && (
        <rect x="9" y="10" width="6" height="5" rx="1" stroke={strokeColor} strokeWidth="1.8" />
      )}
      {status === 'warning' && (
        <circle cx="12" cy="12" r="1.5" fill={strokeColor} />
      )}
    </svg>
  );
};

// 10. Cloud VM Datacenter Server Rack SVG
export const CloudVMServerIcon: React.FC<VectorLogoProps & { active?: boolean }> = ({
  size = 32,
  color = '#D97757',
  active = true,
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="2" y="3" width="20" height="7" rx="2" stroke={color} strokeWidth="1.8" fill="rgba(217, 119, 87, 0.12)" />
    <rect x="2" y="14" width="20" height="7" rx="2" stroke={color} strokeWidth="1.8" fill="rgba(217, 119, 87, 0.12)" />
    <circle cx="6" cy="6.5" r="1.2" fill={active ? '#10B981' : '#64748B'} />
    <circle cx="10" cy="6.5" r="1.2" fill={active ? '#10B981' : '#64748B'} />
    <circle cx="6" cy="17.5" r="1.2" fill={active ? '#10B981' : '#64748B'} />
    <circle cx="10" cy="17.5" r="1.2" fill={active ? '#10B981' : '#64748B'} />
    <line x1="15" y1="6.5" x2="19" y2="6.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <line x1="15" y1="17.5" x2="19" y2="17.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// 11. Smartphone Sleep Mode / 0% Battery Drain SVG
export const PhoneSleepIcon: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#94A3B8',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <rect x="5" y="2" width="14" height="20" rx="3" stroke={color} strokeWidth="1.8" fill="rgba(15, 23, 42, 0.4)" />
    <circle cx="12" cy="18" r="1" fill={color} />
    <line x1="9" y1="5" x2="15" y2="5" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
    {/* Zzz sleep mark */}
    <path
      d="M10 9h3l-3 3h3"
      stroke="#38BDF8"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 12. Official YouTube Play Button Vector SVG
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

// 13. YouTube Notification Bell Icon Vector SVG
export interface YouTubeBellIconProps {
  size?: number;
  active?: boolean;
  angle?: number;
  style?: React.CSSProperties;
}

export const YouTubeBellIcon: React.FC<YouTubeBellIconProps> = ({
  size = 28,
  active = false,
  angle = 0,
  style,
}) => (
  <div
    style={{
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      transform: `rotate(${angle}deg)`,
      transformOrigin: 'top center',
      ...style,
    }}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      <path
        d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
        fill={active ? '#FFD700' : '#FFFFFF'}
      />
    </svg>
  </div>
);

// 14. Verification Checkmark SVG
export const CheckIcon: React.FC<VectorLogoProps> = ({ size = 24, color = '#10B981', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path d="M5 13l4 4L19 7" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// 15. Dismiss Cross Icon SVG
export const CrossIcon: React.FC<VectorLogoProps> = ({ size = 24, color = '#EF4444', style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path d="M6 18L18 6M6 6l12 12" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
