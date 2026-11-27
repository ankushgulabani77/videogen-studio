import React from 'react';

export const AppleLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 170 170" fill={color}>
    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.08-7.5-7.79-11.44-14.14-6.42-10.42-11.2-22.18-14.34-35.29-3.14-13.1-4.71-25.07-4.71-35.91 0-15.67 4.04-28.74 12.12-39.22 8.08-10.48 18.23-15.82 30.45-16.02 5.08 0 10.5 1.25 16.27 3.75 5.77 2.5 9.77 3.82 12 3.96 1.76-.14 5.92-1.54 12.48-4.21 6.56-2.67 11.85-3.87 15.88-3.61 14.75.98 26.24 6.27 34.46 15.88-12.98 7.84-19.34 18.49-19.07 31.94.27 10.66 4.38 19.64 12.33 26.94 7.95 7.3 17.5 11.33 28.65 12.1-2.4 7.3-5.34 14.8-8.83 22.51zM119.22 33.15c0-7.3 2.66-14.28 7.98-20.93 5.32-6.65 11.89-10.87 19.71-12.65.27 1.22.4 2.44.4 3.66 0 7.3-2.73 14.38-8.19 21.24-5.46 6.86-12.15 11.16-20.07 12.9-0.13-1.42-.2-2.82-.2-4.22z" />
  </svg>
);

export const GoogleLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.65v3h3.88c2.27-2.09 3.665-5.17 3.665-9.09z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.1C3.28 21.44 7.34 24 12 24z" />
    <path fill="#FBBC05" d="M5.28 14.32c-.25-.72-.38-1.49-.38-2.32s.13-1.6.38-2.32V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.1z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.28 2.56 1.25 6.58l4.03 3.1c.95-2.83 3.6-4.93 6.72-4.93z" />
  </svg>
);

export const MicrosoftLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="1" y="1" width="10" height="10" fill="#F25022" />
    <rect x="13" y="1" width="10" height="10" fill="#7FBA00" />
    <rect x="1" y="13" width="10" height="10" fill="#00A4EF" />
    <rect x="13" y="13" width="10" height="10" fill="#FFB900" />
  </svg>
);

export const NvidiaLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#76B900' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M8.88 4.2c-2.35.48-4.3 1.95-5.26 3.96C2.65 10.2 2.9 12.3 4.2 14c.2.26.23.47.1.72-.34.62-.77 1.2-1.2 1.77-.1.14-.2.17-.37.06-2.02-1.35-3.2-3.32-3.46-5.74-.3-2.8 1.05-5.5 3.52-7.05C4.7 2.56 7.02 1.94 9.4 2.1c.2 0 .3.07.35.26.15.58.3 1.16.48 1.74.05.15 0 .22-.15.25-.4.07-.8.15-1.2.25zM12 6.5c-3.1 0-5.6 2.4-5.6 5.5 0 2.2 1.3 4.1 3.2 4.9.2.1.2.2.1.4-.3.6-.6 1.2-.9 1.8-.1.2-.2.2-.4.1-2.9-1.2-4.8-4-4.8-7.2 0-4.3 3.5-7.8 7.8-7.8 2.7 0 5.1 1.4 6.5 3.6.1.2.1.3-.1.4-.5.4-1 .8-1.5 1.2-.1.1-.3.1-.4-.1-1-1.6-2.7-2.8-4.9-2.8z" />
  </svg>
);

export const ClaudeLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#D97757' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M13.8 2.5L12 7.2L10.2 2.5C10 -1.5 8 -1.5 7.8 2.5L7.2 7.8L2.5 6C-1.5 5.8-1.5 7.8 2.5 8L7.8 8.6L2.5 10.4C-1.5 10.6-1.5 12.6 2.5 12.8L7.8 13.4L2.5 15.2C-1.5 15.4-1.5 17.4 2.5 17.6L7.8 18.2L6 22.5C5.8 26.5 7.8 26.5 8 22.5L8.6 17.2L10.4 22.5C10.6 26.5 12.6 26.5 12.8 22.5L13.4 17.2L15.2 22.5C15.4 26.5 17.4 26.5 17.6 22.5L18.2 17.2L22.5 19C26.5 19.2 26.5 17.2 22.5 17L17.2 16.4L22.5 14.6C26.5 14.4 26.5 12.4 22.5 12.2L17.2 11.6L22.5 9.8C26.5 9.6 26.5 7.6 22.5 7.4L17.2 6.8L19 2.5C19.2 -1.5 17.2 -1.5 17 2.5L15.8 7.2L13.8 2.5Z"
      fill={color}
    />
  </svg>
);

export const OpenAILogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M22.28 9.37a5.98 5.98 0 00-.52-4.9 6.07 6.07 0 00-6.52-2.9 6.05 6.05 0 00-4.66-2.07 6.13 6.13 0 00-5.87 4.24 6.04 6.04 0 00-4.04 2.94 6.12 6.12 0 00.7 7.02 5.98 5.98 0 00.52 4.9 6.07 6.07 0 006.52 2.9 6.05 6.05 0 004.66 2.07 6.13 6.13 0 005.87-4.24 6.04 6.04 0 004.04-2.94 6.12 6.12 0 00-.7-7.02zm-8.86 11.85a4.57 4.57 0 01-3.15-1.28l.12-.07 5.23-3.02a.8.8 0 00.4-.69v-7.39l2.22 1.28v6.18a4.6 4.6 0 01-4.82 4.99zm-7.6-3.83a4.57 4.57 0 01-.6-3.35l.13.08 5.23 3.02a.8.8 0 00.8 0l6.4-3.7v2.56l-5.35 3.09a4.6 4.6 0 01-6.61-1.7zm-2.17-8.32a4.57 4.57 0 012.55-2.07v6.2a.8.8 0 00.4.69l6.4 3.7-2.22 1.28-5.35-3.09a4.6 4.6 0 01-1.78-6.71zm13.1-2.48l-5.23 3.02a.8.8 0 00-.4.69v7.39l-2.22-1.28V10.3a4.6 4.6 0 017.97-3.7l-.12-.08zm4.35 5.54a4.57 4.57 0 01-.6 3.35l-.13-.08-5.23-3.02a.8.8 0 00-.8 0l-6.4 3.7V12.6l5.35-3.09a4.6 4.6 0 016.61 1.7zm-6.27-1.12l-2.96 1.71-2.96-1.71 2.96-1.71 2.96 1.71z" />
  </svg>
);

export const TerminalIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = '#22C55E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#1E293B" />
    <path d="M6 8L10 12L6 16" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 16H18" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const OpenRouterLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#6366F1' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#1E1B4B" />
    <path d="M7 12H17M12 7L17 12L12 17" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TelegramLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#229ED9' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
  </svg>
);

export const WisprLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#F43F5E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#2E0815" />
    <path d="M12 4V20M8 8V16M16 8V16M4 11V13M20 11V13" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const TriggerDevLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#22C55E' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#052E16" />
    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill={color} />
  </svg>
);

export const LinuxLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="6" fill="#18181B" />
    <path d="M12 3C9.79 3 8 4.79 8 7V12C8 14.21 9.79 16 12 16C14.21 16 16 14.21 16 12V7C16 4.79 14.21 3 12 3Z" fill="#FACC15" />
    <circle cx="10" cy="8" r="1" fill="#000000" />
    <circle cx="14" cy="8" r="1" fill="#000000" />
    <path d="M11 11H13" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const GeminiLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
      fill="url(#geminiGrad)"
    />
    <defs>
      <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1BA1E3" />
        <stop offset="0.5" stopColor="#5B7FE8" />
        <stop offset="1" stopColor="#9B72CB" />
      </linearGradient>
    </defs>
  </svg>
);

export const DeepSeekLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#1D72F2' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M4.5 14.5C3.5 12 4 8.5 6.5 6.5C9 4.5 13 4.5 16 7C19 9.5 20.5 13.5 19.5 16.5C18.5 19.5 15.5 21 12 20C8.5 19 5.5 17 4.5 14.5Z"
      stroke={color}
      strokeWidth="2"
      fill={`${color}22`}
    />
    <path d="M12 9C13 10 14 12 13 14" stroke={color} strokeWidth="2" strokeLinecap="round" />
    <circle cx="8" cy="10" r="1.5" fill={color} />
  </svg>
);

export const CursorLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2L3 7L12 12L21 7L12 2Z" stroke={color} strokeWidth="2" fill={`${color}18`} />
    <path d="M3 7V17L12 22V12L3 7Z" stroke={color} strokeWidth="2" fill={`${color}0A`} />
    <path d="M21 7V17L12 22V12L21 7Z" stroke={color} strokeWidth="2" fill={`${color}28`} />
  </svg>
);

export const MidjourneyLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M4 18L12 4L20 18L12 15L4 18Z" stroke={color} strokeWidth="2" strokeLinejoin="round" fill={`${color}20`} />
    <path d="M12 4V15" stroke={color} strokeWidth="2" />
  </svg>
);

export const ZapierLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FF4A00' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M4.93 19.07L19.07 4.93" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// =============================================================================
// NATIVE MACOS & FRONTIER AI EXPANDED LOGOS (LEMO-OPUSCAR / NATE HERK STANDARD)
// =============================================================================

export const OllamaLogo: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="#FACC15" />
    <path
      d="M32 30C32 26 35 23 39 23C43 23 46 26 46 30V48H54V30C54 26 57 23 61 23C65 23 68 26 68 30V62C68 72 60 78 50 78C40 78 32 72 32 62V30Z"
      fill="#000000"
    />
    <circle cx="43" cy="52" r="3.5" fill="#FFFFFF" />
    <circle cx="57" cy="52" r="3.5" fill="#FFFFFF" />
    <ellipse cx="50" cy="62" rx="4" ry="2.5" fill="#FFFFFF" />
  </svg>
);

export const CopilotLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

export const VercelLogo: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = '#FFFFFF' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M12 2L23 21H1L12 2Z" fill={color} />
  </svg>
);

export const PhotosAppIcon: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="#FFFFFF" />
    <g transform="translate(50, 50)">
      <ellipse cx="0" cy="-22" rx="10" ry="18" fill="#FF2D55" />
      <ellipse cx="16" cy="-16" rx="10" ry="18" fill="#FF9500" transform="rotate(45)" />
      <ellipse cx="22" cy="0" rx="10" ry="18" fill="#FFCC00" transform="rotate(90)" />
      <ellipse cx="16" cy="16" rx="10" ry="18" fill="#4CD964" transform="rotate(135)" />
      <ellipse cx="0" cy="22" rx="10" ry="18" fill="#5AC8FA" transform="rotate(180)" />
      <ellipse cx="-16" cy="16" rx="10" ry="18" fill="#007AFF" transform="rotate(225)" />
      <ellipse cx="-22" cy="0" rx="10" ry="18" fill="#5856D6" transform="rotate(270)" />
      <ellipse cx="-16" cy="-16" rx="10" ry="18" fill="#AF52DE" transform="rotate(315)" />
      <circle cx="0" cy="0" r="10" fill="#FFFFFF" />
    </g>
  </svg>
);

export const NotionAppIcon: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="#FFFFFF" />
    <path
      d="M26 24L70 20C73 20 74 22 74 25V74C74 77 72 79 69 79L25 75C22 75 21 73 21 70V29C21 26 23 24 26 24Z"
      fill="#000000"
    />
    <path
      d="M36 34V66L47 66L58 46V66H67V34H56L45 54V34H36Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const AppStoreAppIcon: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="url(#appStoreGrad)" />
    <defs>
      <linearGradient id="appStoreGrad" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#1E9DF7" />
        <stop offset="1" stopColor="#0B63E5" />
      </linearGradient>
    </defs>
    <path
      d="M45 22C46 20 48 19 50 19C52 19 54 20 55 22L78 68C79 70 78 73 76 75C74 76 71 76 69 74L63 62H37L31 74C29 76 26 76 24 75C22 73 21 70 22 68L45 22ZM41 53H59L50 34L41 53Z"
      fill="#FFFFFF"
    />
  </svg>
);

export const SettingsAppIcon: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="#71717A" />
    <circle cx="50" cy="50" r="30" fill="#A1A1AA" />
    <circle cx="50" cy="50" r="16" fill="#71717A" />
    <path
      d="M46 12H54V22H46V12ZM46 78H54V88H46V78ZM12 46H22V54H12V46ZM78 46H88V54H78V46ZM23 23L30 30L24 36L17 29L23 23ZM70 70L77 77L71 83L64 76L70 70ZM23 77L17 71L24 64L30 70L23 77ZM70 30L64 24L71 17L77 23L70 30Z"
      fill="#A1A1AA"
    />
  </svg>
);

export const FinalCutAppIcon: React.FC<{ size?: number }> = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <rect width="100" height="100" rx="22" fill="#18181B" />
    {/* Clapperboard striped top */}
    <path d="M15 22H85L80 40H10L15 22Z" fill="#3F3F46" />
    <path d="M22 22L17 40H27L32 22H22Z" fill="#F43F5E" />
    <path d="M40 22L35 40H45L50 22H40Z" fill="#38BDF8" />
    <path d="M58 22L53 40H63L68 22H58Z" fill="#FACC15" />
    <path d="M76 22L71 40H81L85 24C85 23 84 22 83 22H76Z" fill="#A855F7" />
    {/* Slate body */}
    <rect x="10" y="44" width="80" height="42" rx="8" fill="#27272A" />
    <circle cx="50" cy="65" r="10" fill="#38BDF8" />
  </svg>
);
