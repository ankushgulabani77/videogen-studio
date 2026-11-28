import React from 'react';
import { GitHubLogo, LinearLogo } from '../motion_master/patterns/workflows/Icons';
import { MicrosoftLogo, NotionAppIcon } from '../motion_master/shared/BrandLogos';

export { GitHubLogo, LinearLogo, MicrosoftLogo, NotionAppIcon };

export interface BrandLogoProps {
  size?: number;
  color?: string;
}

/** Crisp 12-ray Claude terracotta starburst cleanly fitted inside 24x24 viewBox */
export const ClaudeMark: React.FC<BrandLogoProps> = ({ size = 28, color = '#D97757' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <g transform="translate(12 12)">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
        <rect
          key={deg}
          x={-1.15}
          y={idx % 2 === 0 ? -10.5 : -8.8}
          width={2.3}
          height={idx % 2 === 0 ? 10.5 : 8.8}
          rx={1.15}
          fill={color}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx={0} cy={0} r={2.4} fill={color} />
    </g>
  </svg>
);

export const NotionLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => <NotionAppIcon size={size} />;

export const FigmaLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M8.5 2H12V9H8.5C6.57 9 5 7.43 5 5.5C5 3.57 6.57 2 8.5 2Z" fill="#F24E1E" />
    <path d="M12 2H15.5C17.43 2 19 3.57 19 5.5C19 7.43 17.43 9 15.5 9H12V2Z" fill="#FF7262" />
    <path d="M12 9H15.5C17.43 9 19 10.57 19 12.5C19 14.43 17.43 16 15.5 16C13.57 16 12 14.43 12 12.5V9Z" fill="#1ABCFE" />
    <path d="M5 12.5C5 10.57 6.57 9 8.5 9H12V16H8.5C6.57 16 5 14.43 5 12.5Z" fill="#A259FF" />
    <path d="M5 19.5C5 17.57 6.57 16 8.5 16H12V19.5C12 21.43 10.43 23 8.5 23C6.57 23 5 21.43 5 19.5Z" fill="#0ACF83" />
  </svg>
);

export const AsanaLogo: React.FC<BrandLogoProps> = ({ size = 24, color = '#F06A6A' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx={12} cy={7} r={3.6} fill={color} />
    <circle cx={6.4} cy={16.6} r={3.6} fill={color} />
    <circle cx={17.6} cy={16.6} r={3.6} fill={color} />
  </svg>
);

export const SlackLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M6 14.5a2 2 0 11-2-2h2v2zm1 0a2 2 0 114 0v5a2 2 0 11-4 0v-5z" fill="#E01E5A" />
    <path d="M9.5 6a2 2 0 112-2v2h-2zm0 1a2 2 0 110 4h-5a2 2 0 110-4h5z" fill="#36C5F0" />
    <path d="M18 9.5a2 2 0 112 2h-2v-2zm-1 0a2 2 0 11-4 0v-5a2 2 0 114 0v5z" fill="#2EB67D" />
    <path d="M14.5 18a2 2 0 11-2 2v-2h2zm0-1a2 2 0 110-4h5a2 2 0 110 4h-5z" fill="#ECB22E" />
  </svg>
);

export const AmplitudeLogo: React.FC<BrandLogoProps> = ({ size = 24, color = '#1E61F0' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx={12} cy={12} r={10} fill={color} />
    <path
      d="M7.5 16L11.2 7.2C11.5 6.5 12.5 6.5 12.8 7.2L16.5 16M9.1 13H14.9"
      stroke="#FFFFFF"
      strokeWidth={2.1}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CanvaLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="canvaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00C4CC" />
        <stop offset="0.55" stopColor="#3B82F6" />
        <stop offset="1" stopColor="#7D2AE8" />
      </linearGradient>
    </defs>
    <circle cx={12} cy={12} r={10.5} fill="url(#canvaGrad)" />
    <path
      d="M15.6 9.3C14.8 8.3 13.7 7.8 12.5 7.8C9.9 7.8 8.2 9.9 8.2 12.4C8.2 14.9 9.8 16.5 12.2 16.5C13.7 16.5 14.8 15.8 15.6 14.7"
      stroke="#FFFFFF"
      strokeWidth={2.2}
      strokeLinecap="round"
    />
  </svg>
);

export const ExcelLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x={6} y={3} width={15} height={18} rx={2.2} fill="#185C37" />
    <rect x={14} y={3} width={7} height={9} rx={1} fill="#21A366" />
    <rect x={14} y={12} width={7} height={9} rx={1} fill="#107C41" />
    <rect x={2} y={6} width={11} height={12} rx={2} fill="#107C41" />
    <path d="M5.2 9.2L9.8 14.8M9.8 9.2L5.2 14.8" stroke="#FFFFFF" strokeWidth={1.8} strokeLinecap="round" />
  </svg>
);

export const PowerPointLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx={13} cy={12} r={9} fill="#D24726" />
    <path d="M13 3A9 9 0 0122 12H13V3Z" fill="#F3704B" />
    <rect x={2} y={6} width={11} height={12} rx={2} fill="#B7472A" />
    <path d="M5.8 14.8V9.2H8C9.1 9.2 9.8 9.8 9.8 10.8C9.8 11.8 9.1 12.5 8 12.5H5.8" stroke="#FFFFFF" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const DriveLogo: React.FC<BrandLogoProps> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M8.5 4L2 15.2L5.2 20.5L11.7 9.3L8.5 4Z" fill="#0F9D58" />
    <path d="M15.5 4H8.5L15 15.2H22L15.5 4Z" fill="#F4B400" />
    <path d="M5.2 20.5H18.8L22 15.2H8.4L5.2 20.5Z" fill="#4285F4" />
  </svg>
);

export type CompanyBrandId =
  | 'claude'
  | 'anthropic'
  | 'notion'
  | 'figma'
  | 'asana'
  | 'slack'
  | 'amplitude'
  | 'canva'
  | 'excel'
  | 'powerpoint'
  | 'drive'
  | 'github'
  | 'linear'
  | 'microsoft';

export const BrandLogoById: React.FC<{ id: CompanyBrandId; size?: number }> = ({ id, size = 22 }) => {
  switch (id) {
    case 'claude':
    case 'anthropic':
      return <ClaudeMark size={size} />;
    case 'notion':
      return <NotionLogo size={size} />;
    case 'figma':
      return <FigmaLogo size={size} />;
    case 'asana':
      return <AsanaLogo size={size} />;
    case 'slack':
      return <SlackLogo size={size} />;
    case 'amplitude':
      return <AmplitudeLogo size={size} />;
    case 'canva':
      return <CanvaLogo size={size} />;
    case 'excel':
      return <ExcelLogo size={size} />;
    case 'powerpoint':
      return <PowerPointLogo size={size} />;
    case 'drive':
      return <DriveLogo size={size} />;
    case 'github':
      return <GitHubLogo size={size} color="#FFFFFF" />;
    case 'linear':
      return <LinearLogo size={size} />;
    case 'microsoft':
      return <MicrosoftLogo size={size} />;
  }
};
