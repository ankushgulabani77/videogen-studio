import React from 'react';

import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  OffthreadVideo,
} from 'remotion';
import { TechAmbientBackdrop } from '../components_v2/TechAmbientBackdrop';
import { FeaturePillBanner } from '../components_v2/FeaturePillBanner';
import { RapidFeatureMicroPill } from '../components_v3/RapidFeatureMicroPill';
import { ProfessionalSplitScreenDuel } from '../components_v3/ProfessionalSplitScreenDuel';

export const SCENE_2_FRAMES = 2048; // 68.28s

export const Scene2ScreenBuild_v3: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      <TechAmbientBackdrop accentColor="#38BDF8" intensity={0.35} />

      {/* =========================================================================
          CALIBRATED CUT EDITING TIMELINE (11 CUTS · 4.7s TO 10.3s · ZERO REPEATS)
          Voiceover Clause Synchronized & Action Completion Mandate Guaranteed
         ========================================================================= */}

      {/* Cut 1 (0 - 160 / 5.33s): CNC aluminum unibody handling & zero deck flex */}
      <Sequence from={0} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_04_dell_xps_chassis_unibody.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <FeaturePillBanner
            title="FLAGSHIP BUILD QUALITY"
            highlightMetric="AEROSPACE ALUMINUM"
            subtitle="CNC UNIBODY · ZERO DECK FLEX"
            accentColor="#38BDF8"
            logo="none"
          />
        </div>
      </Sequence>

      {/* Cut 2 (160 - 320 / 5.33s): Precision backlit keyboard & edge-to-edge glass */}
      <Sequence from={160} durationInFrames={160}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_02_dell_xps_backlit_touchscreen.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 3 (320 - 500 / 6.00s): ACTION COMPLETION: Digital scale settled on 2.2 lbs */}
      <Sequence from={320} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_02_dell_xps_ultralight_floating_profile.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="2.2 LBS (0.99 KG) CHASSIS"
            subtitle="0.5 LBS LIGHTER THAN MACBOOK AIR"
            badgeText="ULTRALIGHT"
            logo="google"
            durationInFrames={180}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 4 (500 - 635 / 4.50s): Smooth 1-finger open balance & razor thin profile */}
      <Sequence from={500} durationInFrames={135}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clip25_apple_macbook_air_unibody_flyover.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 5 (635 - 800 / 5.50s): 2.8K OLED subpixel macro & high-speed fluid scroll */}
      <Sequence from={635} durationInFrames={165}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_03_dell_xps_touchscreen_edge_glare.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="2.8K OLED PANEL · 120Hz"
            subtitle="DEEP INKY BLACKS · 100% DCI-P3"
            badgeText="120Hz OLED"
            logo="display"
            durationInFrames={165}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 6 (800 - 980 / 6.00s): 1,000 nits peak HDR brightness studio test */}
      <Sequence from={800} durationInFrames={180}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/primary_05_google_glowbar_led_pulsing.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 7 (980 - 1120 / 4.67s): True inky blacks & anti-reflective matte coating */}
      <Sequence from={980} durationInFrames={140}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/clean_11_googlebook_desktop_screencast.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* Cut 8 (1120 - 1310 / 6.33s): ACTION COMPLETION: OLED multi-touch app drawer & launch */}
      <Sequence from={1120} durationInFrames={190}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_09_googlebook_os_app_drawer_desktop.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="MULTI-TOUCH OLED TOUCHSCREEN"
            subtitle="APPLE STILL REFUSES TOUCH ON MAC"
            badgeText="TOUCHSCREEN"
            logo="google"
            durationInFrames={190}
            accentColor="#10B981"
          />
        </div>
      </Sequence>

      {/* Cut 9 (1310 - 1520 / 7.00s): Apple MacBook Air 60Hz LCD notch scrutiny */}
      <Sequence from={1310} durationInFrames={210}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/feature_23_apple_liquid_retina_display_bezel.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="60Hz LCD REFRESH CEILING"
            subtitle="500 NITS MAX · PROMINENT NOTCH"
            badgeText="APPLE LIMIT"
            logo="apple"
            durationInFrames={210}
            accentColor="#EF4444"
          />
        </div>
      </Sequence>

      {/* Cut 10 (1520 - 1740 / 7.33s): BROADCAST SPLIT SCREEN: 60Hz LCD vs 120Hz Touch OLED */}
      <Sequence from={1520} durationInFrames={220}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <ProfessionalSplitScreenDuel
            leftVideoSrc="googlebook_vs_mac_pc/assets/footage/clip27_apple_macbook_air_display_keyboard.mp4"
            rightVideoSrc="googlebook_vs_mac_pc/assets/footage/primary_03_dell_xps_touchscreen_backlit.mp4"
            leftTitle="M3 MACBOOK AIR"
            leftMetric="60Hz LCD · 500 NITS"
            leftLogo="apple"
            leftCategory="APPLE BASELINE"
            rightTitle="GOOGLEBOOK 14"
            rightMetric="120Hz TOUCH OLED · 1000 NITS"
            rightLogo="google"
            rightCategory="NEXT-GEN OLED"
            durationInFrames={220}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 11a (1740 - 1890 / 5.00s): Full I/O Ports: Dual USB-C + HDMI Side Profile */}
      <Sequence from={1740} durationInFrames={150}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_22_asus_chromebook_plus_hdmi_usbc_ports.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
          <RapidFeatureMicroPill
            title="FULL I/O: DUAL USB-C + USB-A + HDMI"
            subtitle="ZERO $70 DONGLE TAX REQUIRED"
            badgeText="PORT FREEDOM"
            logo="none"
            durationInFrames={150}
            accentColor="#38BDF8"
          />
        </div>
      </Sequence>

      {/* Cut 11b (1890 - 2048 / 5.27s): Legacy USB-A & Charging Port Freedom */}
      <Sequence from={1890} durationInFrames={158}>
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <OffthreadVideo
            src={staticFile('googlebook_vs_mac_pc/assets/footage/safe_23_chromebook_plus_usba_port_freedom.mp4')}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            muted
          />
        </div>
      </Sequence>

      {/* =========================================================================
          AUDIO TRACK: FULL CHAPTER STUDIO NARRATION (SYNCHRONIZED ZERO DROPS)
         ========================================================================= */}
      <Sequence from={0} durationInFrames={SCENE_2_FRAMES}>
        <Audio
          src={staticFile('googlebook_vs_mac_pc/assets/audio/vo_ch2_screen_build.mp3')}
          volume={1.0}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
