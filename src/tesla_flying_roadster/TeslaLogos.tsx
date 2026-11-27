import React from 'react';
import { TESLA_TOKENS } from './types';

/** Authentic Tesla "T" Shield Logo in pure vector SVG */
export const TeslaLogo: React.FC<{
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ size = 48, color = TESLA_TOKENS.TESLA_RED, style }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    {/* Tesla Upper Arch */}
    <path
      d="M50 16.5C36.8 16.5 24.8 19.8 15 25.5C18.2 29.8 21.8 33.2 25.6 35.8C33 32.2 41.2 30.2 50 30.2C58.8 30.2 67 32.2 74.4 35.8C78.2 33.2 81.8 29.8 85 25.5C75.2 19.8 63.2 16.5 50 16.5Z"
      fill={color}
    />
    {/* Tesla T Center Pillar & Wings */}
    <path
      d="M50 33.8C42.2 33.8 35 35.5 28.5 38.6L44.2 83.5H55.8L71.5 38.6C65 35.5 57.8 33.8 50 33.8Z"
      fill={color}
    />
  </svg>
);

/** Authentic SpaceX Stylized Vector Logo */
export const SpaceXLogo: React.FC<{
  width?: number;
  height?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ width = 140, height = 28, color = TESLA_TOKENS.WHITE, style }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 200 40"
    fill="none"
    style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
  >
    {/* S */}
    <path
      d="M10 28C10 23.5 13.5 21 19 20L28 18C32 17 34 15.5 34 13C34 10 31 8 26 8C20 8 16 10 13 13L9 9C13 5 19 3 26 3C36 3 42 7.5 42 14C42 18.5 38.5 21 33 22L24 24C20 25 18 26.5 18 29C18 32 21 34 26 34C32 34 37 32 40 28L44 32C40 37 34 39 26 39C16 39 10 34.5 10 28Z"
      fill={color}
    />
    {/* P */}
    <path
      d="M48 5H64C72 5 77 9 77 16C77 23 72 27 64 27H56V37H48V5ZM56 12V20H63C67 20 69 18.5 69 16C69 13.5 67 12 63 12H56Z"
      fill={color}
    />
    {/* A */}
    <path
      d="M93 5H102L114 37H105L102.5 30H92.5L90 37H81L93 5ZM97.5 16L94.5 24H100.5L97.5 16Z"
      fill={color}
    />
    {/* C */}
    <path
      d="M140 12L135 15C132 10.5 127 8 121 8C112 8 106 14 106 21C106 28 112 34 121 34C127 34 132 31.5 135 27L140 30C136 36 129 39 121 39C108 39 98 29.5 98 21C98 12.5 108 3 121 3C129 3 136 6 140 12Z"
      fill={color}
    />
    {/* E */}
    <path
      d="M145 5H170V11H153V18H167V24H153V31H170V37H145V5Z"
      fill={color}
    />
    {/* X with Hypersonic Swoop */}
    <path
      d="M172 5H180L188 17L196 5H204L193 21L205 37H197L188 24L179 37H171L183 21L172 5Z"
      fill={color}
    />
    <path
      d="M150 37C172 26 190 14 200 3C188 16 168 28 150 37Z"
      fill={TESLA_TOKENS.TESLA_RED}
    />
  </svg>
);

/** Authentic Tesla Uppercase Tracking Wordmark */
export const TeslaWordmark: React.FC<{
  fontSize?: number;
  color?: string;
  letterSpacing?: string;
  style?: React.CSSProperties;
}> = ({
  fontSize = 32,
  color = TESLA_TOKENS.WHITE,
  letterSpacing = '0.35em',
  style,
}) => (
  <span
    style={{
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      fontSize,
      fontWeight: 800,
      letterSpacing,
      color,
      textTransform: 'uppercase',
      display: 'inline-block',
      ...style,
    }}
  >
    TESLA
  </span>
);
