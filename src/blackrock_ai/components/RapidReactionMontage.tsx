import React from 'react';
import { useCurrentFrame, useVideoConfig, interpolate, Img, staticFile, Audio, Sequence } from 'remotion';

export const RapidReactionMontage: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: '#0B0F19', overflow: 'hidden' }}>

      {/* =========================================================================
          CUT 1: Frames 0 to 70 (2.3s) — Jensen Huang Keynote Stage
          ========================================================================= */}
      <Sequence from={0} durationInFrames={70}>
        <Audio src={staticFile('blackrock/audio/camera_shutter_tick.wav')} volume={0.4} />
        {(() => {
          const zoom = interpolate(frame, [0, 70], [1.0, 1.10], { extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', transform: `scale(${zoom})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Img
                  src={staticFile('blackrock/montage/unique/pool_jensen_huang_portrait.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 45,
                  left: 55,
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  border: '2px solid rgba(255, 255, 255, 0.75)',
                  borderLeft: '6px solid #FF6B4A',
                  color: '#FFFFFF',
                  padding: '14px 32px',
                  borderRadius: 999,
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.06em',
                  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FF6B4A', flexShrink: 0 }} />
                NVIDIA ARCHITECTURE · AI COMPUTATIONAL REVOLUTION
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* =========================================================================
          CUT 2: Frames 70 to 140 (2.3s) — Real 2008 Lehman Brothers Archival Shock
          ========================================================================= */}
      <Sequence from={70} durationInFrames={70}>
        <Audio src={staticFile('blackrock/audio/camera_shutter_tick.wav')} volume={0.4} />
        {(() => {
          const localF = frame - 70;
          const zoom = interpolate(localF, [0, 70], [1.0, 1.10], { extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', transform: `scale(${zoom})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Img
                  src={staticFile('blackrock/montage/unique/hook_lehman_collapse.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 45,
                  left: 55,
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  border: '2px solid rgba(255, 255, 255, 0.75)',
                  borderLeft: '6px solid #FF6B4A',
                  borderRadius: 16,
                  padding: '14px 32px',
                  color: '#FFFFFF',
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.06em',
                  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FF6B4A', flexShrink: 0 }} />
                FINANCIAL CRISIS ARCHIVE · SYSTEMIC DEBT SPIKE
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* =========================================================================
          CUT 3: Frames 140 to 210 (2.3s) — First Point-Contact Transistor 1948
          ========================================================================= */}
      <Sequence from={140} durationInFrames={70}>
        <Audio src={staticFile('blackrock/audio/camera_shutter_tick.wav')} volume={0.4} />
        {(() => {
          const localF = frame - 140;
          const zoom = interpolate(localF, [0, 70], [1.0, 1.10], { extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', transform: `scale(${zoom})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Img
                  src={staticFile('blackrock/montage/unique/pool_first_transistor_1948.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 45,
                  right: 55,
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  border: '2px solid rgba(255, 255, 255, 0.75)',
                  borderLeft: '6px solid #FF6B4A',
                  color: '#FFFFFF',
                  padding: '14px 32px',
                  borderRadius: 16,
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.06em',
                  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FF6B4A', flexShrink: 0 }} />
                SILICON FOUNDATIONS · BELL LABS ARCHIVE
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* =========================================================================
          CUT 4: Frames 210 to 280 (2.3s) — Pat Gelsinger Semiconductor Leadership
          ========================================================================= */}
      <Sequence from={210} durationInFrames={70}>
        <Audio src={staticFile('blackrock/audio/cinematic_sub_boom.wav')} volume={0.45} />
        {(() => {
          const localF = frame - 210;
          const zoom = interpolate(localF, [0, 70], [1.0, 1.10], { extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', transform: `scale(${zoom})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Img
                  src={staticFile('blackrock/montage/unique/pool_pat_gelsinger.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 45,
                  left: 55,
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  border: '2px solid rgba(255, 255, 255, 0.75)',
                  borderLeft: '6px solid #FF6B4A',
                  color: '#FFFFFF',
                  padding: '14px 32px',
                  borderRadius: 999,
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.06em',
                  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FF6B4A', flexShrink: 0 }} />
                CHIP MANUFACTURING · GLOBAL SUPPLY CAPEX
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* =========================================================================
          CUT 5: Frames 280 to 350 (2.3s) — Satya Nadella Microsoft Cloud Keynote
          ========================================================================= */}
      <Sequence from={280} durationInFrames={70}>
        <Audio src={staticFile('blackrock/audio/camera_shutter_tick.wav')} volume={0.4} />
        {(() => {
          const localF = frame - 280;
          const zoom = interpolate(localF, [0, 70], [1.0, 1.12], { extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', transform: `scale(${zoom})` }}>
                <Img
                  src={staticFile('blackrock/montage/unique/real_satya_nadella_portrait.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 45,
                  left: 55,
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  border: '2px solid rgba(255, 255, 255, 0.75)',
                  borderLeft: '6px solid #FF6B4A',
                  borderRadius: 16,
                  padding: '14px 32px',
                  color: '#FFFFFF',
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.04em',
                  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FF6B4A', flexShrink: 0 }} />
                Satya Nadella · Chairman & CEO, Microsoft Corp.
              </div>
            </div>
          );
        })()}
      </Sequence>

      {/* =========================================================================
          CUT 6: Frames 350 to 420 (2.3s) — NVIDIA Endeavor Corporate Headquarters
          ========================================================================= */}
      <Sequence from={350} durationInFrames={70}>
        <Audio src={staticFile('blackrock/audio/camera_shutter_tick.wav')} volume={0.4} />
        {(() => {
          const localF = frame - 350;
          const zoom = interpolate(localF, [0, 70], [1.0, 1.10], { extrapolateRight: 'clamp' });
          return (
            <div style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ width: '100%', height: '100%', transform: `scale(${zoom})` }}>
                <Img
                  src={staticFile('blackrock/montage/unique/real_hudson_yards_aerial.jpg')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div
                style={{
                  position: 'absolute',
                  top: 45,
                  left: 55,
                  backgroundColor: 'rgba(255, 255, 255, 0.22)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  border: '2px solid rgba(255, 255, 255, 0.75)',
                  borderLeft: '6px solid #FF6B4A',
                  borderRadius: 16,
                  padding: '14px 32px',
                  color: '#FFFFFF',
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '0.04em',
                  boxShadow: '0 6px 28px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: '#FF6B4A', flexShrink: 0 }} />
                50 Hudson Yards, Manhattan · BlackRock Global Headquarters
              </div>
            </div>
          );
        })()}
      </Sequence>

    </div>
  );
};
