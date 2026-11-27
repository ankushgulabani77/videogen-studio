import { View2D, Txt, Rect } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface DeepSeekSceneProps {
  startTime?: number;
  duration?: number;
}

export function DeepSeekScene({
  startTime = 0,
  duration = 3000,
}: DeepSeekSceneProps) {
  const { getCurrentTime } = useScene();
  const logoScale = createSignal(0);
  const logoOpacity = createSignal(0);
  const textScale = createSignal(0);
  const textOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.4) {
      const p = time / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      logoScale(eased);
      logoOpacity(eased);
    } else {
      logoScale(1);
      logoOpacity(1);
    }

    if (time >= duration * 0.4) {
      const p = Math.min(1, (time - duration * 0.4) / (duration * 0.6));
      const eased = 1 - Math.pow(1 - p, 3);
      textScale(eased);
      textOpacity(eased);
    }
  }

  return (
    <View2D>
      <View2D scale={logoScale} opacity={logoOpacity}>
        <Rect width={200} height={200} radius={20} fill="#0E1620" stroke="#FFC800" strokeWidth={3} />
        <Txt text="🐋" fontSize={80} x={0} y={-10} anchor="center" />
        <Txt text="DEEPSEEK" fontSize={20} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={70} anchor="center" />
      </View2D>

      <View2D scale={textScale} opacity={textOpacity} y={150}>
        <Rect width={500} height={80} radius={12} fill="#E11D48" shadowBlur={24} shadowColor="#E11D48" />
        <Txt
          text="INFERENCE IS THE WAR NOW"
          fontSize={28}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFFFFF"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}