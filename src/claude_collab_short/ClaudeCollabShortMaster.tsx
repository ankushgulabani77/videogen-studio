import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  interpolate,
} from 'remotion';

import { PerspectiveGridBacking } from '../claude_mcp_short/components/PerspectiveGridBacking';
import { TactileWindowMockup } from '../claude_mcp_short/components/TactileWindowMockup';
import { KineticShortTitle } from '../claude_mcp_short/components/KineticShortTitle';
import { ClaudeMultiplayerEndCard } from './ClaudeMultiplayerEndCard';

export const CLAUDE_COLLAB_SHORT_DURATION = 2047; // 68.23s @ 30fps

export const ClaudeCollabShortMaster: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F7F6F3', overflow: 'hidden' }}>
      {/* Background with Grid, Floating Decorative 3D Tokens, and Channel Branding */}
      <PerspectiveGridBacking>
        {/* ========================================================
            SCENE 1: INSTANT HOOK & LIVE MULTIPLAYER CURSORS (Frames 0 to 360 / 0:00 - 0:12.0)
            "Claude now has real-time multiplayer. Instead of single-player chats,
             your whole team can now jump into live documents, slide decks,
             and dashboards together with visible live cursors."
            ======================================================== */}
        <Sequence from={0} durationInFrames={360}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'Anthropic Claude Launch', isEmphasis: false },
                { text: 'REAL-TIME MULTIPLAYER', isEmphasis: true, color: '#D97757' },
              ]}
              fontSize={56}
            />
            <TactileWindowMockup
              videoSrc="claude_collab_short/assets/footage/collab_hook_cursors.mp4"
              width={1020}
            />
            <KineticShortTitle
              lines={[
                { text: 'Docs, Slides & Dashboards with', isEmphasis: false },
                { text: 'Live Teammate Cursors', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={54}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 2: 5 ROLES & THE CONTRIBUTOR TIER (Frames 360 to 730 / 0:12.0 - 0:24.3)
            "And Anthropic solved the biggest enterprise issue with five distinct roles:
             viewers, commenters, editors, and a new Contributor role that lets people
             check off tasks without breaking the underlying code."
            ======================================================== */}
        <Sequence from={360} durationInFrames={370}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: '5 Distinct Permission Roles', isEmphasis: false },
                { text: 'THE CONTRIBUTOR TIER', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={56}
            />
            <TactileWindowMockup
              videoSrc="claude_collab_short/assets/footage/collab_roles_dropdown.mp4"
              width={1020}
            />
            <KineticShortTitle
              lines={[
                { text: 'Check off tasks & enter data', isEmphasis: false },
                { text: 'Zero Risk Of Breaking Code', isEmphasis: true, color: '#2E7D32' },
              ]}
              fontSize={54}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 3: INLINE EXECUTION — SEND TO CLAUDE (Frames 730 to 1290 / 0:24.3 - 0:43.0)
            "The killer feature is inline execution. If someone highlights a task and asks
             to change how overdue items are calculated, they just check Send to Claude
             in the comment bubble. Claude reads the thread and rewrites the code live,
             keeping all existing data and checkmarks completely intact."
            ======================================================== */}
        <Sequence from={730} durationInFrames={560}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'The Killer Feature', isEmphasis: false },
                { text: 'SEND TO CLAUDE IN COMMENTS', isEmphasis: true, color: '#D97757' },
              ]}
              fontSize={54}
            />
            <TactileWindowMockup
              videoSrc="claude_collab_short/assets/footage/collab_send_to_claude.mp4"
              width={1020}
            />
            <KineticShortTitle
              lines={[
                { text: 'Rewrites code & layout live', isEmphasis: false },
                { text: 'All Checkmarks Stay Intact', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={54}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 4: PERSISTENT STATE & CONNECTORS (Frames 1290 to 1720 / 0:43.0 - 0:57.3)
            "Because it's backed by persistent cloud storage, checkmarks and inputs stay saved
             even when you close the tab. You can even toggle Slack and Google Drive connectors
             so Claude drafts trackers from your actual meeting notes."
            ======================================================== */}
        <Sequence from={1290} durationInFrames={430}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'Backed by persistent storage', isEmphasis: false },
                { text: 'ALWAYS SAVED ACROSS SESSIONS', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={54}
            />
            <TactileWindowMockup
              videoSrc="claude_collab_short/assets/footage/collab_persistent_state.mp4"
              width={1020}
            />
            <KineticShortTitle
              lines={[
                { text: 'Slack & Google Drive Connectors', isEmphasis: false },
                { text: 'Automated Team Sprints', isEmphasis: true, color: '#71717A' },
              ]}
              fontSize={52}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 5: THE FORENSIC LEAK — OPUS 5.5 (Frames 1720 to 1930 / 0:57.3 - 1:04.3)
            "And if you look at the model picker at the bottom of the screen,
             Anthropic just leaked what's running it: Opus 5.5."
            ======================================================== */}
        <Sequence from={1720} durationInFrames={210}>
          <AbsoluteFill
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-evenly',
              alignItems: 'center',
              padding: '150px 30px 130px 30px',
            }}
          >
            <KineticShortTitle
              lines={[
                { text: 'Look at the model picker', isEmphasis: false },
                { text: 'ANTHROPIC LEAKED OPUS 5.5', isEmphasis: true, color: '#D97757' },
              ]}
              fontSize={54}
            />
            <TactileWindowMockup
              videoSrc="claude_collab_short/assets/footage/collab_opus_leak.mp4"
              width={1020}
            />
            <KineticShortTitle
              lines={[
                { text: 'Next-Gen Frontier Intelligence', isEmphasis: false },
                { text: 'Sub-Second Tool Reasoning', isEmphasis: true, color: '#18181B' },
              ]}
              fontSize={52}
            />
          </AbsoluteFill>
        </Sequence>

        {/* ========================================================
            SCENE 6: BESPOKE CLAUDE MULTIPLAYER END CARD (Frames 1930 to 2047 / 1:04.3 - 1:08.2)
            "Follow Dreams Untold for the full breakdown."
            ======================================================== */}
        <Sequence from={1930} durationInFrames={117}>
          <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center' }}>
            <ClaudeMultiplayerEndCard />
          </AbsoluteFill>
        </Sequence>
      </PerspectiveGridBacking>

      {/* ========================================================
          MASTER VOICE OVER AUDIO (AndrewMultilingualNeural -14 LUFS)
          ======================================================== */}
      <Audio src={staticFile('claude_collab_short/audio/master_vo.mp3')} volume={1.0} />

      {/* Ambient Lo-Fi Background Score (Gentle ducked bed @ 0.08) */}
      <Audio
        src={staticFile('genie4/assets/audio/master_documentary_soundtrack.mp3')}
        volume={(f) => {
          if (f < 15) return interpolate(f, [0, 15], [0, 0.08]);
          if (f > CLAUDE_COLLAB_SHORT_DURATION - 25) {
            return interpolate(f, [CLAUDE_COLLAB_SHORT_DURATION - 25, CLAUDE_COLLAB_SHORT_DURATION], [0.08, 0]);
          }
          return 0.08;
        }}
      />
    </AbsoluteFill>
  );
};
