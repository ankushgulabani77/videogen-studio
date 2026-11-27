import React from 'react';

export interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const ClaudeLogo: React.FC<IconProps> = ({ size = 32, color = '#D97757', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M13.8 2.5L12 7.2L10.2 2.5C10 -1.5 8 -1.5 7.8 2.5L7.2 7.8L2.5 6C-1.5 5.8-1.5 7.8 2.5 8L7.8 8.6L2.5 10.4C-1.5 10.6-1.5 12.6 2.5 12.8L7.8 13.4L2.5 15.2C-1.5 15.4-1.5 17.4 2.5 17.6L7.8 18.2L6 22.5C5.8 26.5 7.8 26.5 8 22.5L8.6 17.2L10.4 22.5C10.6 26.5 12.6 26.5 12.8 22.5L13.4 17.2L15.2 22.5C15.4 26.5 17.4 26.5 17.6 22.5L18.2 17.2L22.5 19C26.5 19.2 26.5 17.2 22.5 17L17.2 16.4L22.5 14.6C26.5 14.4 26.5 12.4 22.5 12.2L17.2 11.6L22.5 9.8C26.5 9.6 26.5 7.6 22.5 7.4L17.2 6.8L19 2.5C19.2 -1.5 17.2 -1.5 17 2.5L15.8 7.2L13.8 2.5Z"
      fill={color}
    />
  </svg>
);

export const TerminalIcon: React.FC<IconProps> = ({ size = 28, color = '#22C55E', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <rect width="24" height="24" rx="6" fill="rgba(255,255,255,0.06)" />
    <path d="M6 8L10 12L6 16" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 16H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const GoogleDocsLogo: React.FC<IconProps> = ({ size = 32, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" fill="#4285F4" />
    <path d="M14 2V8H20L14 2Z" fill="#A1C2FA" />
    <path d="M8 12H16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 15H16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 18H13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const CursorArrow: React.FC<IconProps> = ({ size = 32, color = '#0F172A', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M5 3L19 12L12 14L9 21L5 3Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

export const VercelLogo: React.FC<IconProps> = ({ size = 28, color = '#FFFFFF', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path d="M12 2L23 21H1L12 2Z" fill={color} />
  </svg>
);

export const SupabaseLogo: React.FC<IconProps> = ({ size = 28, style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M13.5 2L3 14.5H11.5L10.5 22L21 9.5H12.5L13.5 2Z"
      fill="url(#supabaseGradWf)"
    />
    <defs>
      <linearGradient id="supabaseGradWf" x1="3" y1="2" x2="21" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#3ECF8E" />
        <stop offset="1" stopColor="#1E8E5A" />
      </linearGradient>
    </defs>
  </svg>
);

export const GitHubLogo: React.FC<IconProps> = ({ size = 28, color = '#FFFFFF', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={style}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const LinearLogo: React.FC<IconProps> = ({ size = 28, color = '#5E6AD2', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <path
      d="M3.2 4.2C3 4.4 3 4.8 3.2 5L19 20.8C19.2 21 19.6 21 19.8 20.8L20.8 19.8C21 19.6 21 19.2 20.8 19L5 3.2C4.8 3 4.4 3 4.2 3.2L3.2 4.2Z"
      fill={color}
    />
    <path d="M3 10L14 21" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const ReactLogo: React.FC<IconProps> = ({ size = 28, color = '#61DAFB', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke={color} strokeWidth="1.5" transform="rotate(0 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke={color} strokeWidth="1.5" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke={color} strokeWidth="1.5" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="2" fill={color} />
  </svg>
);

export const DockerLogo: React.FC<IconProps> = ({ size = 28, color = '#2496ED', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}>
    <rect x="2" y="10" width="3" height="3" rx="0.5" fill={color} />
    <rect x="6" y="10" width="3" height="3" rx="0.5" fill={color} />
    <rect x="10" y="10" width="3" height="3" rx="0.5" fill={color} />
    <rect x="6" y="6" width="3" height="3" rx="0.5" fill={color} />
    <rect x="10" y="6" width="3" height="3" rx="0.5" fill={color} />
    <path
      d="M2 13C2 17.5 5.5 20 12 20C18.5 20 22 17.5 22 13C20.5 13 19 14 17 14C15 14 13.5 13 12 13C10.5 13 9 14 7 14C5 14 3.5 13 2 13Z"
      fill={color}
    />
  </svg>
);

export const CodeIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

export const BrainIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-5.04z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-5.04z" />
  </svg>
);

export const RocketIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ size = 24, color = '#10B981', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);
