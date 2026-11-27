import { View2D, Txt, Rect, Circle } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface AlphaFoldSceneProps {
  startTime?: number;
  duration?: number;
}

export function AlphaFoldScene({
  startTime = 0,
  duration = 6000,
}: AlphaFoldSceneProps) {
  const { getCurrentTime } = useScene();
  const proteinScale = createSignal(0);
  const counterScale = createSignal(0);
  const phaseScale = createSignal(0);
  const taglineOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      proteinScale(eased);
    } else {
      proteinScale(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = (time - duration * 0.3) / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      // counterScale would be here
    } else if (time >= duration * 0.6) {
      // counterScale = 1
    }

    if (time >= duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.6) / (duration * 0.4));
      const eased = 1 - Math.pow(1 - p, 3);
      // phaseScale would be here
    }

    if (time >= duration * 0.8) {
      const p = Math.min(1, (time - duration * 0.8) / (duration * 0.2));
      taglineOpacity(p);
    }
  }

  return (
    <View2D>
      {/* Protein cloud */}
      <View2D scale={proteinScale}>
        <Txt text="214M" fontSize={72} fontWeight={900} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={-100} anchor="center" />
        <Txt text="PROTEINS" fontSize={24} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={0} y={40} anchor="center" />
        <Txt text="MAPPED OVERNIGHT" fontSize={18} fontWeight={500} fontFamily="Inter" fill="#94A3B8" x={0} y={80} anchor="center" />
      </View2D>

      {/* Counter */}
      <View2D y={150}>
        <Txt text="21 DAYS" fontSize={64} fontWeight={900} fontFamily="JetBrains Mono" fill="#E11D48" x={0} y={0} anchor="center" />
        <Txt text="DRUG DESIGN" fontSize={20} fontWeight={600} fontFamily="JetBrains Mono" fill="#94A3B8" x={0} y={50} anchor="center" />
        <Txt text="vs 3 YEARS TRADITIONAL" fontSize={16} fontWeight={500} fontFamily="Inter" fill="#94A3B8" x={0} y={90} anchor="center" />
      </View2D>

      {/* Phase I badge */}
      <View2D y={200}>
        <Rect width={200} height={60} radius={10} fill="#10B981" shadowBlur={20} shadowColor="#10B981" />
        <Txt text="PHASE I • 2026" fontSize={24} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
      </View2D>

      <View2D y={200} opacity={taglineOpacity}>
        <Txt text="BIOLOGY SHOWS THE FRONTIER. WE ENGINEER TOWARD IT." fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}