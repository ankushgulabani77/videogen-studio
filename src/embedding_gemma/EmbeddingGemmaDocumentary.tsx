import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Series,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import { SCENE_DURATIONS } from './constants';
import { Scene0_ColdOpenUnmuted } from './scenes/Scene0_ColdOpenUnmuted';
import { Scene1_TitleAndHook } from './scenes/Scene1_TitleAndHook';
import { Scene2_Act1IntroUnmuted } from './scenes/Scene2_Act1IntroUnmuted';
import { Scene3_Act1Silos } from './scenes/Scene3_Act1Silos';
import { Scene4_Act1CatVector } from './scenes/Scene4_Act1CatVector';
import { Scene5_Act2ArchitectureUnmuted } from './scenes/Scene5_Act2ArchitectureUnmuted';
import { Scene6_Act2MatryoshkaMath } from './scenes/Scene6_Act2MatryoshkaMath';
import { Scene7_Act2PhoneRam } from './scenes/Scene7_Act2PhoneRam';
import { Scene8_Act3VideoMoments } from './scenes/Scene8_Act3VideoMoments';
import { Scene9_Act3ForesightAgent } from './scenes/Scene9_Act3ForesightAgent';
import { Scene10_Act4ReleaseUnmuted } from './scenes/Scene10_Act4ReleaseUnmuted';
import { Scene11_Act4VerdictOutro } from './scenes/Scene11_Act4VerdictOutro';

export const EmbeddingGemmaDocumentary: React.FC = () => {
  const frame = useCurrentFrame();

  // Precise dynamic audio ducking across unmuted scenes vs narration
  const s0End = SCENE_DURATIONS.scene0_cold_open;
  const s1End = s0End + SCENE_DURATIONS.scene1_title_hook;
  const s2End = s1End + SCENE_DURATIONS.scene2_act1_intro;
  const s3End = s2End + SCENE_DURATIONS.scene3_act1_silos;
  const s4End = s3End + SCENE_DURATIONS.scene4_act1_cat;
  const s5End = s4End + SCENE_DURATIONS.scene5_act2_arch;
  const s6End = s5End + SCENE_DURATIONS.scene6_act2_matryoshka;
  const s7End = s6End + SCENE_DURATIONS.scene7_act2_phone_ram;
  const s8End = s7End + SCENE_DURATIONS.scene8_act3_gallery_video;
  const s9End = s8End + SCENE_DURATIONS.scene9_act3_foresight;
  const s10End = s9End + SCENE_DURATIONS.scene10_act4_release;

  const isUnmuted0 = frame >= 0 && frame < s0End;
  const isUnmuted2 = frame >= s1End && frame < s2End;
  const isUnmuted5 = frame >= s4End && frame < s5End;
  const isUnmuted10 = frame >= s9End && frame < s10End;

  const isUnmuted = isUnmuted0 || isUnmuted2 || isUnmuted5 || isUnmuted10;

  // Background music volume: 0.018 during live engineer unmuted speech, 0.06 during narrator VO (low volume, subtle bed)
  const bgMusicVolume = isUnmuted ? 0.018 : 0.06;

  return (
    <AbsoluteFill style={{ backgroundColor: '#060C1A' }}>
      {/* Background ambient music track with intelligent ducking */}
      <Audio
        src={staticFile('embedding_gemma/assets/audio/bg_music.mp3')}
        volume={bgMusicVolume}
        loop
      />

      <Series>
        {/* Scene 0: Cold Open Unmuted Shock (601 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene0_cold_open}>
          <Scene0_ColdOpenUnmuted />
        </Series.Sequence>

        {/* Scene 1: Title Slam & Hook Narration (1004 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene1_title_hook}>
          <Scene1_TitleAndHook />
        </Series.Sequence>

        {/* Scene 2: Sebastian Russo unmuted intro (225 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene2_act1_intro}>
          <Scene2_Act1IntroUnmuted />
        </Series.Sequence>

        {/* Scene 3: Act 1 Part 1 — The Three Silos (737 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene3_act1_silos}>
          <Scene3_Act1Silos />
        </Series.Sequence>

        {/* Scene 4: Act 1 Part 2 — The Cat Experiment (737 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene4_act1_cat}>
          <Scene4_Act1CatVector />
        </Series.Sequence>

        {/* Scene 5: Act 2 Unmuted Architecture — Sahil Dua (541 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene5_act2_arch}>
          <Scene5_Act2ArchitectureUnmuted />
        </Series.Sequence>

        {/* Scene 6: Act 2 Part 1 — Matryoshka Math (834 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene6_act2_matryoshka}>
          <Scene6_Act2MatryoshkaMath />
        </Series.Sequence>

        {/* Scene 7: Act 2 Part 2 — Running in 191 MB (597 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene7_act2_phone_ram}>
          <Scene7_Act2PhoneRam />
        </Series.Sequence>

        {/* Scene 8: Act 3 Part 1 — Video Moment Finder (901 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene8_act3_gallery_video}>
          <Scene8_Act3VideoMoments />
        </Series.Sequence>

        {/* Scene 9: Act 3 Part 2 — Foresight Ambient Agent (952 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene9_act3_foresight}>
          <Scene9_Act3ForesightAgent />
        </Series.Sequence>

        {/* Scene 10: Act 4 Unmuted Release (256 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene10_act4_release}>
          <Scene10_Act4ReleaseUnmuted />
        </Series.Sequence>

        {/* Scene 11: Act 4 Part 2 — Verdict & Outro (1056 frames) */}
        <Series.Sequence durationInFrames={SCENE_DURATIONS.scene11_act4_verdict}>
          <Scene11_Act4VerdictOutro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
