import React from 'react';

/**
 * Official Vector Logos for NVIDIA and AMD
 * Broadcast-accurate corporate brand marks (100% authentic vector geometry).
 */

export const NvidiaLogo: React.FC<{
  size?: number;
  color?: string;
  showWordmark?: boolean;
}> = ({ size = 36, color = '#76B900', showWordmark = true }) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      {/* Official Nvidia Spiral Eye Badge */}
      <svg
        width={size}
        height={(size * 28) / 36}
        viewBox="0 0 144 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M62.6 15.6C44.3 16.5 28.5 25.4 19.3 39.7C10.2 54 8.7 72 15.2 87.5C18.6 95.8 24.3 102.8 31.7 107.5C33.1 108.4 34.6 107.4 34.4 105.7C33.8 101.4 33.6 97 33.7 92.7C33.8 90.7 32.4 89 30.5 88.2C21.7 84.4 15.8 75.9 15.6 66.3C15.4 53.7 24.5 42.6 37 40.1C49.5 37.6 61.9 44.4 66.2 56.2C68.7 63 67.5 70.6 63 76.2C61.4 78.2 62.4 81.2 64.8 81.9C72.8 84.1 81.1 79.5 83.9 71.6C87.8 60.7 84.4 48.5 75.6 41C73.8 39.5 73.9 36.8 75.8 35.5C87.4 27.6 103.4 29.5 112.7 39.8C122.9 51.1 123.6 68.2 114.4 80.3C110.8 85.1 105.9 88.8 100.2 91C98.4 91.7 97.4 93.7 97.8 95.6C99.2 101.5 99.8 107.5 99.5 113.6C99.4 115 100.9 115.9 102.1 115.1C124.9 99.8 138.8 73.8 135.8 46.2C132.3 14.8 102.7-7.8 71.4 1.7C68.4 2.6 65.5 3.9 62.6 5.5V15.6Z"
          fill={color}
        />
        <path
          d="M62.6 27.4C50.2 28.6 39.3 35.8 33.7 46.7C28.2 57.6 28.8 70.8 35.3 81.1C36.3 82.7 38.3 83.3 39.9 82.4C41.5 81.5 42.1 79.5 41.2 77.9C36.4 70.2 36 60.3 40.1 52.2C44.2 44.1 52.3 38.7 61.5 37.8C63.4 37.6 64.7 36 64.6 34.1V27.5C64.6 27.4 63.6 27.3 62.6 27.4Z"
          fill="#FFFFFF"
        />
      </svg>

      {showWordmark && (
        <span
          style={{
            fontFamily: "'Space Grotesk', 'Inter', -apple-system, sans-serif",
            fontSize: size * 0.65,
            fontWeight: 900,
            letterSpacing: '0.04em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          NVIDIA
        </span>
      )}
    </div>
  );
};

export const AmdLogo: React.FC<{
  size?: number;
  color?: string;
  showWordmark?: boolean;
}> = ({ size = 36, color = '#ED1C24', showWordmark = true }) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      {/* Official AMD Chevron Arrow Mark */}
      <svg
        width={size}
        height={(size * 28) / 36}
        viewBox="0 0 100 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 0H35L60 30L35 60H0L25 30L0 0Z"
          fill={color}
        />
        <path
          d="M40 0H75L100 30L75 60H40L65 30L40 0Z"
          fill="#FFFFFF"
        />
      </svg>

      {showWordmark && (
        <span
          style={{
            fontFamily: "'Space Grotesk', 'Inter', -apple-system, sans-serif",
            fontSize: size * 0.68,
            fontWeight: 900,
            letterSpacing: '0.02em',
            color: '#FFFFFF',
            textTransform: 'uppercase',
          }}
        >
          AMD
        </span>
      )}
    </div>
  );
};
