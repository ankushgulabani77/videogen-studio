import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Video,
  Audio,
  staticFile,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { RapidPhotoTickSequence } from '../components/RapidPhotoTickSequence';
import { KineticWordPunch } from '../components/KineticWordPunch';
import { EditorialChyron } from '../components/EditorialChyron';
import { UnmutedSpeechBadge } from '../components/UnmutedSpeechBadge';

export const SCENE_5_DURATION = 1983;

export const Scene5_Moratorium: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#070C16' }}>
      {/* ─────────────────────────────────────────────────────────────
          AUDIO TRACKS: VO + MUSIC DUCKING SYSTEM
          vo_act5.mp3: 1647 frames (0 -> 1647)
          Unmuted Hochul: 336 frames (1647 -> 1983)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={0} durationInFrames={1647}>
        <Audio src={staticFile('ai_tax/audio/vo_act5.mp3')} volume={1.0} />
      </Sequence>

      {/* Cinematic Tension Music: Ducks from 0.20 down to 0.08 during unmuted clip */}
      <Audio
        src={staticFile('ai_tax/audio/music_architecture.mp3')}
        volume={(f) => {
          if (f >= 1630 && f <= 1983) {
            return interpolate(f, [1630, 1647, 1970, 1983], [0.20, 0.08, 0.08, 0.20], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
          }
          return 0.20;
        }}
      />

      {/* ─────────────────────────────────────────────────────────────
          PHASE 1: 142 PROTESTS ACROSS 42 STATES (0 -> 750 frames)
          VO: "Citizens around the world are drawing a line in the dirt. In July 2026, 142 separate community protests..."
          Authentic WUSA9 CBS News Broadcast of Virginia Data Center Protests
          ───────────────────────────────────────────────────────────── */}
      {/* 0 -> 750: Virginia Residents & Planning Commission Protests (750 frames) */}
      <Sequence from={0} durationInFrames={750}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/virginia_datacenter_residents_protest.mp4')}
            startFrom={0}
            endAt={750}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>

        <Sequence from={20} durationInFrames={180}>
          <KineticWordPunch
            word="142 PROTESTS"
            color="#DC2626"
            subtext="ACROSS 42 STATES · FARMERS & RESIDENTS BAND TOGETHER"
            transparentBg={true}
            fontSize={110}
            duration={180}
          />
        </Sequence>

        <Sequence from={420} durationInFrames={300}>
          <EditorialChyron
            lines={[
              'Grassroots Community Backlash',
              'Farmers, water boards, and school districts demand immediate permitting freeze',
            ]}
            accentColor="#DC2626"
            exitAtFrame={280}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 2: THE $68 BILLION FREEZE (750 -> 1647 frames)
          VO: "Governor Kathy Hochul enacted the first statewide moratorium on data center construction exceeding fifty megawatts..."
          CNBC Broadcast on AI Energy Crisis & Infrastructure Halted
          ───────────────────────────────────────────────────────────── */}
      {/* 750 -> 1200: CNBC AI Energy Crisis Broadcast */}
      <Sequence from={750} durationInFrames={450}>
        <AbsoluteFill style={{ overflow: 'hidden' }}>
          <Video
            src={staticFile('ai_tax/assets/footage/cnbc_ai_energy_crisis.mp4')}
            startFrom={0}
            endAt={450}
            muted
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transform: 'scale(1.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 280,
              background: 'linear-gradient(to top, rgba(7, 12, 22, 0.8) 0%, transparent 100%)',
            }}
          />
        </AbsoluteFill>
        <Sequence from={30} durationInFrames={180}>
          <KineticWordPunch
            word="$68 BILLION"
            color="#D97706"
            subtext="SPECULATIVE DATA CENTER PERMITS FROZEN OVERNIGHT"
            transparentBg={true}
            fontSize={115}
            duration={180}
          />
        </Sequence>
      </Sequence>

      {/* 1200 -> 1647: Authentic NY State Capitol & Executive Order Moratorium */}
      <Sequence from={1200} durationInFrames={447}>
        <RapidPhotoTickSequence
          photos={[
            'ai_tax/assets/real_images/ny_capitol_albany_exterior_t45.jpg',
            'ai_tax/assets/real_images/hochul_executive_moratorium_t22.jpg',
            'ai_tax/assets/real_images/cancelled_datacenter_site_t20.jpg',
            'ai_tax/assets/real_images/community_protest_hd.jpg',
          ]}
          framesPerPhoto={112}
          totalFrames={447}
        />
        <Sequence from={20} durationInFrames={380}>
          <EditorialChyron
            lines={[
              'Historic Statewide Moratorium · July 14, 2026',
              'New York halts all data center facilities drawing over 50 megawatts',
            ]}
            accentColor="#D97706"
            exitAtFrame={360}
          />
        </Sequence>
      </Sequence>

      {/* ─────────────────────────────────────────────────────────────
          PHASE 3: UNMUTED PROOF — GOVERNOR KATHY HOCHUL (1647 -> 1983 frames)
          Live press conference: 11.2 seconds (336 frames)
          ───────────────────────────────────────────────────────────── */}
      <Sequence from={1647} durationInFrames={336}>
        <AbsoluteFill>
          <Video
            src={staticFile('ai_tax/assets/footage/hochul_unmuted_clean.mp4')}
            startFrom={0}
            endAt={336}
            volume={1.0}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </AbsoluteFill>

        {/* Top-Right Authentic Evidence Badge */}
        <UnmutedSpeechBadge
          speakerName="GOVERNOR KATHY HOCHUL"
          role="Press Conference // New York State Capitol"
        />

        {/* Word-for-word Synchronized Subtitle Strip */}
        <div
          style={{
            position: 'absolute',
            bottom: 200,
            left: 120,
            right: 120,
            textAlign: 'center',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(20, 23, 31, 0.88)',
              backdropFilter: 'blur(20px)',
              padding: '16px 28px',
              borderRadius: 14,
              border: '1.5px solid rgba(255, 255, 255, 0.22)',
              borderLeft: '5px solid #FF6B4A',
              maxWidth: 1040,
            }}
          >
            <span
              style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: 23,
                fontStyle: 'italic',
                color: '#FAF7F0',
                lineHeight: 1.4,
                textShadow: '0 2px 10px rgba(0,0,0,0.9)',
              }}
            >
              &ldquo;Companies have decided that they would sort of flood the zone. All of America, they're putting in more and more applications, taxing local resources in terms of small towns in particular.&rdquo;
            </span>
          </div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
