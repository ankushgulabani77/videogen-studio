import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';

const COMPANIES = [
  { id: 'apple',     logo: 'blackrock/logos/apple_logo.svg',     color: '#A2AAAD', bg: '#1C1C1E' },
  { id: 'microsoft', logo: 'blackrock/logos/microsoft_logo.svg', color: '#00A4EF', bg: '#1A1D2E' },
  { id: 'nvidia',    logo: 'blackrock/logos/nvidia_logo.svg',    color: '#76B900', bg: '#181E10' },
  { id: 'amazon',    logo: 'blackrock/logos/amazon_logo.svg',    color: '#FF9900', bg: '#1E1800' },
  { id: 'google',    logo: 'blackrock/logos/google_logo.svg',    color: '#4285F4', bg: '#14182A' },
  { id: 'meta',      logo: 'blackrock/logos/meta_logo.svg',      color: '#0081FB', bg: '#111828' },
  { id: 'tesla',     logo: 'blackrock/logos/tesla_logo.svg',     color: '#E82127', bg: '#1E1111' },
  { id: 'jpmorgan',  logo: 'blackrock/logos/jpmorgan_logo.svg',  color: '#38BDF8', bg: '#101A20' },
];

export const OfficialThumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        fontFamily: '"Inter", "Arial Black", -apple-system, BlinkMacSystemFont, sans-serif',
        overflow: 'hidden',
        backgroundColor: '#060C1A',
      }}
    >
      {/* LEFT HALF — CINEMATIC PHOTO */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: 890, height: 1080, overflow: 'hidden' }}>
        <Img
          src={staticFile('blackrock/images/larry_fink_bloomberg_real.jpg')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '30% center',
            filter: 'contrast(1.35) brightness(0.78) saturate(0.85)',
          }}
        />
        {/* Orange-red film grade */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(175deg, rgba(255,80,30,0.18) 0%, rgba(180,60,0,0.10) 40%, transparent 70%)' }} />
        {/* Deep vignette */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 35% 45%, transparent 28%, rgba(4,8,20,0.55) 65%, rgba(4,8,20,0.90) 100%)' }} />
        {/* Right merge */}
        <div style={{ position: 'absolute', top: 0, right: 0, width: 320, height: '100%', background: 'linear-gradient(to right, transparent 0%, rgba(6,12,26,0.96) 100%)' }} />
        {/* Bottom merge */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(to top, rgba(6,12,26,1) 0%, transparent 100%)' }} />
        {/* Dreams Untold badge */}
        <div style={{ position: 'absolute', top: 38, left: 42, display: 'flex', alignItems: 'center', gap: 10, zIndex: 20 }}>
          <div style={{ width: 42, height: 42, borderRadius: '50%', overflow: 'hidden', border: '2.5px solid #FF6B4A', boxShadow: '0 0 14px rgba(255,107,74,0.60)', flexShrink: 0 }}>
            <Img src={staticFile('blackrock/images/dreams_untold_logo.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <span style={{ color: 'rgba(255,255,255,0.90)', fontSize: 16, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', textShadow: '0 2px 8px rgba(0,0,0,0.9)' }}>
            Dreams Untold
          </span>
        </div>
      </div>

      {/* RIGHT PANEL — GIANT HEADLINE */}
      <div
        style={{
          position: 'absolute', right: 0, top: 0, width: 1090, height: 1080,
          backgroundColor: '#060C1A',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '0 72px 0 60px',
        }}
      >
        {/* Left accent line */}
        <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 2, height: '60%', background: 'linear-gradient(to bottom, transparent, #FF6B4A, transparent)', opacity: 0.7 }} />

        {/* Headline */}
        <div style={{ position: 'relative', zIndex: 10 }}>
          <div style={{ color: '#FFFFFF', fontSize: 116, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.04em', textTransform: 'uppercase', textShadow: '0 6px 30px rgba(0,0,0,0.95)' }}>
            ONE
          </div>
          <div style={{ color: '#FFFFFF', fontSize: 116, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.04em', textTransform: 'uppercase', textShadow: '0 6px 30px rgba(0,0,0,0.95)' }}>
            COMPANY
          </div>
          <div style={{ color: '#FFFFFF', fontSize: 164, fontWeight: 900, lineHeight: 0.88, letterSpacing: '-0.05em', textTransform: 'uppercase', textShadow: '0 8px 40px rgba(0,0,0,0.95)', marginTop: 6 }}>
            OWNS
          </div>
          <div style={{ color: '#FF5020', fontSize: 108, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.04em', textTransform: 'uppercase', textShadow: '0 0 60px rgba(255,80,32,0.60), 0 6px 30px rgba(0,0,0,0.95)', marginTop: 8 }}>
            EVERYTHING
          </div>
        </div>

        {/* Logo row */}
        <div style={{ position: 'relative', zIndex: 10, marginTop: 44 }}>
          <div style={{ width: '100%', height: 1, backgroundColor: 'rgba(255,255,255,0.10)', marginBottom: 24 }} />
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            {COMPANIES.map((company) => (
              <div key={company.id} style={{ flex: 1, aspectRatio: '1 / 1', backgroundColor: company.bg, border: `1.5px solid ${company.color}55`, borderTop: `3px solid ${company.color}`, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
                <Img src={staticFile(company.logo)} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
            ))}
          </div>
          {/* BlackRock attribution */}
          <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Img src={staticFile('blackrock/logos/blackrock_logo_white.svg')} style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 0.8 }} />
            </div>
            <span style={{ color: '#FF7A50', fontSize: 18, fontWeight: 800, letterSpacing: '0.04em' }}>BlackRock</span>
            <span style={{ color: 'rgba(255,255,255,0.40)', fontSize: 18, fontWeight: 600 }}>·</span>
            <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 16, fontWeight: 700, letterSpacing: '0.02em' }}>$10.6 TRILLION UNDER MANAGEMENT</span>
          </div>
        </div>
      </div>

      {/* Top coral accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'linear-gradient(to right, #FF5020, #FF8A50, #FF5020)', zIndex: 50 }} />
    </AbsoluteFill>
  );
};
