import React from 'react';
import { useCurrentFrame, spring, useVideoConfig, staticFile, Img } from 'remotion';

export interface LowerThirdProps {
  name: string;
  title: string;
  logo?: string;
  accentColor?: string;
  from?: number;
  bottom?: number;
}

function resolveLogoAndAccent(name: string, title: string, explicitLogo?: string, explicitAccent?: string) {
  if (explicitLogo) {
    return { logo: explicitLogo, accent: explicitAccent || '#FF6B4A' };
  }
  const combined = `${name} ${title}`.toLowerCase();
  if (combined.includes('satya') || combined.includes('nadella') || combined.includes('microsoft') || combined.includes('azure')) {
    return { logo: 'ai_bubble/logos/microsoft_logo.svg', accent: explicitAccent || '#00A4EF' };
  }
  if (combined.includes('jensen') || combined.includes('huang') || combined.includes('nvidia')) {
    return { logo: 'ai_bubble/logos/nvidia_logo.svg', accent: explicitAccent || '#76B900' };
  }
  if (combined.includes('zuckerberg') || combined.includes('meta')) {
    return { logo: 'ai_bubble/logos/meta_logo.svg', accent: explicitAccent || '#0668E1' };
  }
  if (combined.includes('altman') || combined.includes('openai')) {
    return { logo: 'ai_bubble/logos/openai_logo.svg', accent: explicitAccent || '#10B981' };
  }
  if (combined.includes('covello') || combined.includes('goldman')) {
    return { logo: 'ai_bubble/logos/goldman_sachs_logo.svg', accent: explicitAccent || '#729FCF' };
  }
  if (combined.includes('zitron') || combined.includes('substack')) {
    return { logo: 'ai_bubble/logos/substack_logo.svg', accent: explicitAccent || '#FF6719' };
  }
  if (combined.includes('google') || combined.includes('alphabet')) {
    return { logo: 'ai_bubble/logos/google_cloud_logo.svg', accent: explicitAccent || '#4285F4' };
  }
  if (combined.includes('amazon') || combined.includes('aws')) {
    return { logo: 'ai_bubble/logos/aws_logo.svg', accent: explicitAccent || '#FF9900' };
  }
  return { logo: undefined, accent: explicitAccent || '#FF6B4A' };
}

export const LowerThird: React.FC<LowerThirdProps> = ({
  name,
  title,
  logo,
  accentColor,
  from = 0,
  bottom = 185,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - from);

  const slide = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 180 } });
  const { logo: resolvedLogo, accent } = resolveLogoAndAccent(name, title, logo, accentColor);

  return (
    <div
      style={{
        position: 'absolute',
        bottom,
        left: 80,
        zIndex: 35,
        transform: `translateX(${(1 - slide) * -60}px)`,
        opacity: slide,
        background: 'rgba(255, 255, 255, 0.22)',
        backdropFilter: 'blur(30px) saturate(190%)',
        WebkitBackdropFilter: 'blur(30px) saturate(190%)',
        border: '1.5px solid rgba(255, 255, 255, 0.55)',
        borderLeft: `6px solid ${accent}`,
        padding: '12px 24px',
        borderRadius: 16,
        boxShadow: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 18,
        maxWidth: 780,
      }}
    >
      {resolvedLogo && (
        <>
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.16)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              borderRadius: 12,
              padding: '6px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 52,
              minWidth: 64,
              boxSizing: 'border-box',
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile(resolvedLogo)}
              style={{
                height: 38,
                width: 'auto',
                maxWidth: 145,
                objectFit: 'contain',
              }}
            />
          </div>
          <div
            style={{
              width: 2,
              height: 48,
              backgroundColor: 'rgba(255, 255, 255, 0.30)',
              flexShrink: 0,
            }}
          />
        </>
      )}

      <div style={{ whiteSpace: 'nowrap' }}>
        <div
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 900,
            fontSize: 34,
            color: '#FFFFFF',
            letterSpacing: '-0.01em',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
            lineHeight: 1.15,
          }}
        >
          {name}
        </div>
        <div
          style={{
            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 700,
            fontSize: 20,
            color: '#FF7A59',
            marginTop: 4,
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.4)',
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
      </div>
    </div>
  );
};
