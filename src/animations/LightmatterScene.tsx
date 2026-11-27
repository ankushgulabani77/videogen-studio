import { View2D, Txt, Rect, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface LightmatterSceneProps {
  startTime?: number;
  duration?: number;
}

export function LightmatterScene({
  startTime = 0,
  duration = 6000,
}: LightmatterSceneProps) {
  const { getCurrentTime } = useScene();
  const chipScale = createSignal(0);
  const waveguideOpacity = createSignal(0);
  const badgeOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      chipScale(eased);
    } else {
      chipScale(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = (time - duration * 0.3) / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      waveguideOpacity(eased);
    } else if (time >= duration * 0.6) {
      waveguideOpacity(1);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      badgeOpacity(p);
    }
  }

  return (
    <View2D scale={chipScale}>
      {/* Lightmatter Passage die */}
      <Rect
        width={400}
        height={400}
        radius={12}
        fill="#0E1620"
        stroke="#FFC800"
        strokeWidth={3}
        shadowBlur={24}
        shadowColor="#FFC800"
      />
      
      {/* Waveguide mesh */}
      <View2D opacity={waveguideOpacity}>
        <Rect
          width={360}
          height={360}
          radius={8}
          fill="transparent"
          stroke="#FFC800"
          strokeWidth={1}
          strokeDasharray="20,10"
        />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Line
            key={i}
            x1={-180}
            y1={-180 + i * 72}
            x2={180}
            y2={-180 + i * 72}
            stroke="#FFC800"
            strokeWidth={1}
            opacity={0.5}
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Line
            key={i + 6}
            x1={-180 + i * 72}
            y1={-180}
            x2={-180 + i * 72}
            y2={180}
            stroke="#FFC800"
            strokeWidth={1}
            opacity={0.5}
          />
        ))}
      </View2D>

      {/* Title */}
      <View2D y={-250} opacity={chipScale}>
        <Txt text="LIGHTMATTER PASSAGE" fontSize={24} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFC800" x={0} y={0} anchor="center" />
        <Txt text="PHOTONIC 3D STACKING" fontSize={14} fontWeight={400} fontFamily="Inter" fill="#94A3B8" x={0} y={30} anchor="center" />
      </View2D>

      {/* Badge */}
      <View2D y={250} opacity={badgeOpacity}>
        <Rect width={280} height={60} radius={10} fill="#10B981" shadowBlur={20} shadowColor="#10B981" />
        <Txt text="1.6 Tbps • 10× EFFICIENCY" fontSize={20} fontWeight={700} fontFamily="JetBrains Mono" fill="#FFFFFF" x={0} y={0} anchor="center" />
      </View2D>
    </View2D>
  );
}