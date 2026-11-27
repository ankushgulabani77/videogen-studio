import { View2D, Txt, Rect, Circle, Line } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface DesignSpecProps {
  startTime?: number;
  duration?: number;
}

export function DesignSpec({
  startTime = 0,
  duration = 5000,
}: DesignSpecProps) {
  const { getCurrentTime } = useScene();
  const specScale = createSignal(0);
  const specOpacity = createSignal(0);
  const counterValue = createSignal(0);
  const counterOpacity = createSignal(0);
  const taxLabelOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      specScale(eased);
      specOpacity(eased);
    } else {
      specScale(1);
      specOpacity(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.7) {
      const p = (time - duration * 0.3) / (duration * 0.4);
      const eased = 1 - Math.pow(1 - p, 3);
      counterValue(Math.floor(50e9 * eased));
      counterOpacity(eased);
    } else if (time >= duration * 0.7) {
      counterValue(50e9);
      counterOpacity(1);
    }

    if (time >= duration * 0.7) {
      const p = Math.min(1, (time - duration * 0.7) / (duration * 0.3));
      taxLabelOpacity(p);
    }
  }

  return (
    <View2D opacity={specOpacity} scale={specScale}>
      <Rect
        width={500}
        height={300}
        radius={16}
        fill="#0E1620"
        stroke="#FFC800"
        strokeWidth={3}
        shadowBlur={24}
        shadowColor="#FFC800"
      />
      
      <View2D y={-80}>
        <Txt
          text="20W = DESIGN SPEC"
          fontSize={36}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>

      <View2D y={40} opacity={counterOpacity}>
        <Txt
          text={`TAX ON FUTURE: $${(counterValue() / 1e9).toFixed(1)}B`}
          fontSize={28}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#E11D48"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>

      <View2D y={120} opacity={taxLabelOpacity}>
        <Txt
          text="EVERY GW BURNED = FUTURE DEBT"
          fontSize={18}
          fontWeight={600}
          fontFamily="JetBrains Mono"
          fill="#94A3B8"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}