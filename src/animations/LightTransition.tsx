import { View2D, Txt, Rect, Video, Img, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface LightTransitionProps {
  startTime?: number;
  duration?: number;
}

export function LightTransition({
  startTime = 0,
  duration = 3000,
}: LightTransitionProps) {
  const { getCurrentTime } = useScene();
  const photonProgress = createSignal(0);
  const electronProgress = createSignal(0);
  const labelOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.5) {
      const p = time / (duration * 0.5);
      const eased = 1 - Math.pow(1 - p, 3);
      photonProgress(eased);
    } else {
      photonProgress(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.8) {
      const p = Math.min(1, (time - duration * 0.3) / (duration * 0.5));
      const eased = 1 - Math.pow(1 - p, 3);
      electronProgress(eased);
    } else if (time >= duration * 0.8) {
      // electronProgress = 1
    }

    if (time >= duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.6) / (duration * 0.4));
      labelOpacity(p);
    }
  }

  return (
    <View2D>
      {/* Race track */}
      <Rect x={-800} y={-100} width={1600} height={200} radius={8} fill="#1E2A3A" stroke="#334155" strokeWidth={2} />
      
      {/* Photon - yellow, travels at c */}
      <View2D x={-800 + 1600 * photonProgress()} y={-50} opacity={photonProgress() > 0 ? 1 : 0}>
        <Circle cx={0} cy={0} r={12} fill="#FFC800" shadowBlur={20} shadowColor="#FFC800" />
        <Txt text="PHOTON" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={30} anchor="center" />
      </View2D>

      {/* Electron - blue, slower */}
      <View2D x={-800 + 1600 * electronProgress()} y={50} opacity={electronProgress() > 0 ? 1 : 0}>
        <Circle cx={0} cy={0} r={12} fill="#3B82F6" shadowBlur={12} shadowColor="#3B82F6" />
        <Txt text="ELECTRON" fontSize={12} fontWeight={600} fontFamily="JetBrains Mono" fill="#3B82F6" x={0} y={30} anchor="center" />
      </View2D>

      {/* Resistance symbols on electron path */}
      <View2D opacity={electronProgress()}>
        {[0, 1, 2, 3, 4].map((i) => (
          <View2D key={i} x={-600 + i * 320} y={50}>
            <Rect x={-20} y={-20} width={40} height={40} radius={4} fill="#E11D48" opacity={0.7} />
            <Txt text="Ω" fontSize={20} fontWeight={700} fontFamily="JetBrains Mono" fill="#E11D48" x={0} y={0} anchor="center" />
          </View2D>
        ))}
      </View2D>

      {/* Labels */}
      <View2D y={200} opacity={labelOpacity}>
        <Rect width={400} height={60} radius={10} fill="#0E1620" stroke="#FFC800" strokeWidth={2} />
        <Txt text="LIGHT > ELECTRONS" fontSize={28} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}