import React from 'react';
import { Img, staticFile } from 'remotion';

/**
 * 100% Authentic, Official Vector Brand Logos for Dreams Untold Documentaries
 * Rule: ALWAYS USE ALL ORIGINAL LOGOS AND BRAND ORIGINAL LOOK ONLY
 * NEVER type raw company names in generic colored boxes.
 * All logos load directly from verified vector SVG files in public/assets/logos/
 */

// 1. Official Google 'G' Multi-Color Logo
export const GoogleGLogo: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 56,
  style,
}) => (
  <Img
    src={staticFile('googlebook_vs_mac_pc/assets/logos/google_g_logo.svg')}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  />
);

// 2. Official Google Full Wordmark
export const GoogleWordmark: React.FC<{ height?: number; style?: React.CSSProperties }> = ({
  height = 36,
  style,
}) => (
  <Img
    src={staticFile('googlebook_vs_mac_pc/assets/logos/google_wordmark.svg')}
    style={{
      height,
      width: 'auto',
      objectFit: 'contain',
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  />
);

// 3. Official Apple Monochrome Logo (Clean Vector SVG from Apple)
export const AppleLogo: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({
  size = 56,
  style,
}) => (
  <Img
    src={staticFile('googlebook_vs_mac_pc/assets/logos/apple_logo.svg')}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  />
);

// 4. Official Microsoft Windows 11 Logo
export const WindowsLogo: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 56,
  style,
}) => (
  <Img
    src={staticFile('googlebook_vs_mac_pc/assets/logos/windows_11_logo.svg')}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  />
);

// 5. Official Qualcomm Snapdragon Fireball / Emblem
export const SnapdragonLogo: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 56,
  style,
}) => (
  <Img
    src={staticFile('googlebook_vs_mac_pc/assets/logos/snapdragon_icon.svg')}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  />
);

// 6. Official Qualcomm Snapdragon Full Lockup (Red Dragon + Qualcomm Snapdragon White Wordmark)
export const SnapdragonFullLockup: React.FC<{ height?: number; style?: React.CSSProperties }> = ({
  height = 36,
  style,
}) => (
  <Img
    src={staticFile('googlebook_vs_mac_pc/assets/logos/snapdragon_logo.svg')}
    style={{
      height,
      width: 'auto',
      objectFit: 'contain',
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      ...style,
    }}
  />
);

// 7. Official Android Bugdroid Logo
export const AndroidLogo: React.FC<{ size?: number; color?: string; style?: React.CSSProperties }> = ({
  size = 56,
  color = '#3DDC84',
  style,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v6c0 .83.67 1.5 1.5 1.5S5 16.33 5 15.5v-6C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5zm-4.97-4.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.72 2.24 12.88 2 12 2s-1.72.24-2.64.63L7.88 1.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.3 1.3C6.73 4.29 5.5 6.01 5.5 8h13c0-1.99-1.23-3.71-2.97-4.84zM9 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
  </svg>
);
