import { View2D, Txt, Rect } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface FPGABadgeSceneProps {
  startTime?: number;
  duration?: number;
}

export function FPGABadgeScene({
  startTime = 0,
  duration = 6000,
}: FPGABadgeSceneProps) {
  const { getCurrentTime } = useScene();
  const lutScale = createSignal(0);
  const badgeScales = [createSignal(0), createSignal(0)];
  const stampScale = createSignal(0);
  const stampOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      lutScale(eased);
    } else {
      lutScale(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.5) {
      const p = (time - duration * 0.3) / (duration * 0.2);
      const eased = 1 - Math.pow(1 - p, 3);
      badgeScales[0](eased);
    } else if (time >= duration * 0.5) {
      badgeScales[0](1);
    }

    if (time >= duration * 0.5 && time < duration * 0.7) {
      const p = (time - duration * 0.5) / (duration * 0.2);
      const eased = 1 - Math.pow(1 - p, 3);
      badgeScales[1](eased);
    } else if (time >= duration * 0.7) {
      badgeScales[1](1);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      const eased = 1 - Math.pow(1 - p, 3);
      stampScale(eased);
      stampOpacity(eased);
    }
  }

  return (
    <View2D>
      {/* 6-LUT */}
      <View2D y={-150} scale={lutScale}>
        <Rect width={300} height={200} radius={12} fill="#0E1620" stroke="#FFC800" strokeWidth={3} />
        <Txt text="6-INPUT LUT" fontSize={28} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={-80} anchor="center" />
        <Txt text="FPGA ARCHITECTURE" fontSize={16} fontWeight={500} fontFamily="Inter" fill="#94A3B8" x={0} y={-50} anchor="center" />
        
        <View2D y={40}>
          <Rect width={180} height={40} radius={6} fill="#1E2A3A" stroke="#FFC800" strokeWidth={2} />
          <Txt text="6 INPUTS" fontSize={14} fontWeight={600} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
        </View2D>
      </View2D>

      {/* Badges */}
      <View2D y={100}>
        <View2D x={-180} scale={badgeScales[0]}>
          <Rect width={220} height={50} radius={8} fill="#FFC800" shadowBlur={12} shadowColor="#FFC800" />
          <Txt text="40% AREA SAVINGS" fontSize={16} fontWeight={700} fontFamily="JetBrains Mono" fill="#080C14" x={0} y={0} anchor="center" />
        </View2D>
        
        <View2D x={180} scale={badgeScales[1]}>
          <Rect width={220} height={50} radius={8} fill="#FFC800" shadowBlur={12} shadowColor="#FFC800" />
          <Txt text="46% POWER REDUCTION" fontSize={16} fontWeight={700} fontFamily="JetBrains Mono" fill="#080C14" x={0} y={0} anchor="center" />
        </View2D>
      </View2D>

      {/* SUBVERSIVE stamp */}
      <View2D y={200} scale={stampScale} opacity={stampOpacity}>
        <Rect width={280} height={70} radius={12} fill="#E11D48" shadowBlur={20} shadowColor="#E11D48" />
        <Txt text="SUBVERSIVE" fontSize={24} fontWeight={800} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}