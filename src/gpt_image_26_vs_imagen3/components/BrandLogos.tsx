import React from 'react';

export interface VectorLogoProps {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}

/**
 * 1. Official OpenAI Blossom Vector SVG
 */
export const OpenAILogo: React.FC<VectorLogoProps> = ({
  size = 32,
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

/**
 * 2. Official Google Multi-Color 'G' Vector Logo
 */
export const GoogleGLogo: React.FC<VectorLogoProps> = ({ size = 32, style }) => (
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

/**
 * 3. Official Google Cloud / Vertex AI Multi-Color Vector Logo
 */
export const GoogleCloudLogo: React.FC<VectorLogoProps> = ({ size = 32, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z"
      fill="#4285F4"
    />
  </svg>
);

/**
 * 4. Google Imagen 3 Photorealism Spark
 */
export const ImagenSparkLogo: React.FC<VectorLogoProps> = ({
  size = 32,
  color = '#4285F4',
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
      d="M12 1L14.4 8.6L22 11L14.4 13.4L12 21L9.6 13.4L2 11L9.6 8.6L12 1Z"
      fill={color}
    />
    <circle cx="12" cy="11" r="2.5" fill="#FFFFFF" fillOpacity="0.8" />
  </svg>
);

/**
 * 5. Flare Speed Bolt (OpenAI Flare Velocity Engine)
 */
export const FlareSpeedBolt: React.FC<VectorLogoProps> = ({
  size = 28,
  color = '#FFB800',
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
      d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
      fill={color}
      stroke={color}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * 6. Sunburst Spatial Reasoning Emblem (OpenAI Sunburst)
 */
export const SunburstGlyph: React.FC<VectorLogoProps> = ({
  size = 28,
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
    <circle cx="12" cy="12" r="4.5" fill={color} />
    <path
      d="M12 2V5M12 19V22M2 12H5M19 12H22M4.93 4.93L7.05 7.05M16.95 16.95L19.07 19.07M4.93 19.07L7.05 16.95M16.95 7.05L19.07 4.93"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 7. Bézier Vector Pen Tool (Native XML SVG Generation)
 */
export const VectorBezierIcon: React.FC<VectorLogoProps> = ({
  size = 26,
  color = '#00D1FF',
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
      d="M3 17C6 11 10 7 14 7C18 7 21 11 21 17"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect x="12" y="5" width="4" height="4" fill="#FFFFFF" stroke={color} strokeWidth="1.5" />
    <circle cx="3" cy="17" r="2.5" fill={color} />
    <circle cx="21" cy="17" r="2.5" fill={color} />
  </svg>
);

/**
 * 8. Looping GIF / Spritesheet Animation Icon
 */
export const LoopingGifIcon: React.FC<VectorLogoProps> = ({
  size = 26,
  color = '#A855F7',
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
      d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C15.3014 3 18.1884 4.77661 19.7542 7.42468"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <polyline points="20 3 20 8 15 8" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * 9. Interactive Pencil / Apple Pencil Markup Icon
 */
export const PencilMarkupIcon: React.FC<VectorLogoProps> = ({
  size = 26,
  color = '#EF4444',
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
      d="M17 3A2.828 2.828 0 1 1 21 7L7.5 20.5 2 22 3.5 16.5 17 3Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="7" stroke={color} strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
  </svg>
);

/**
 * 10. Authentic YouTube Play Button Badge
 */
export const YouTubeLogo: React.FC<VectorLogoProps> = ({ size = 28, style }) => (
  <svg
    width={size}
    height={size * 0.72}
    viewBox="0 0 28 20"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path
      d="M27.41 3.09C27.09 1.88 26.13 0.92 24.93 0.6C22.75 0 14 0 14 0C14 0 5.25 0 3.07 0.6C1.87 0.92 0.91 1.88 0.59 3.09C0 5.29 0 9.87 0 9.87C0 9.87 0 14.45 0.59 16.65C0.91 17.86 1.87 18.82 3.07 19.14C5.25 19.74 14 19.74 14 19.74C14 19.74 22.75 19.74 24.93 19.14C26.13 18.82 27.09 17.86 27.41 16.65C28 14.45 28 9.87 28 9.87C28 9.87 28 5.29 27.41 3.09Z"
      fill="#FF0000"
    />
    <polygon points="11.2,14.1 18.5,9.9 11.2,5.6" fill="#FFFFFF" />
  </svg>
);

/**
 * 11. Verified Channel Badge Icon
 */
export const VerifiedBadgeIcon: React.FC<VectorLogoProps> = ({
  size = 18,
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
      d="M12 2L14.7 4.5L18.4 4.9L19.8 8.4L22.6 10.9L21.7 14.5L22.6 18.1L19.8 20.6L18.4 24.1L14.7 24.5L12 27L9.3 24.5L5.6 24.1L4.2 20.6L1.4 18.1L2.3 14.5L1.4 10.9L4.2 8.4L5.6 4.9L9.3 4.5L12 2Z"
      fill={color}
      transform="scale(0.85) translate(2, 2)"
    />
    <path
      d="M9 12.5L11 14.5L15.5 10"
      stroke="#0B0F19"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * 12. YouTube Bell Icon
 */
export const YouTubeBellIcon: React.FC<VectorLogoProps> = ({
  size = 20,
  color = '#FFFFFF',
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
      d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21S18 15 18 8Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.73 21A2 2 0 0 1 10.27 21"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
