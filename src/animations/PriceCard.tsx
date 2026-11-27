import { View2D, Txt, Rect, Video, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface PriceCardProps {
  price: string;
  label?: string;
  startTime?: number;
  duration?: number;
}

export function PriceCard({
  price = '$500/MONTH',
  label = 'RENTAL',
  startTime = 0,
  duration = 3000,
}: PriceCardProps) {
  const { getCurrentTime } = useScene();
  const cardScale = createSignal(0);
  const cardOpacity = createSignal(0);
  const priceOpacity = createSignal(0);
  const labelOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    const progress = time / duration;
    
    if (progress < 0.3) {
      const p = progress / 0.3;
      const eased = 1 - Math.pow(1 - p, 3);
      cardScale(eased);
      cardOpacity(eased);
    } else {
      cardScale(1);
      cardOpacity(1);
    }

    if (progress >= 0.3 && progress < 0.6) {
      const p = (progress - 0.3) / 0.3;
      const eased = 1 - Math.pow(1 - p, 3);
      // priceOpacity would be here
    }

    if (progress >= 0.6) {
      // labelOpacity would be here
    }
  }

  return (
    <View2D opacity={cardOpacity} scale={cardScale}>
      <Rect
        width={350}
        height={180}
        radius={16}
        fill="#0E1620"
        stroke="#FFC800"
        strokeWidth={3}
        shadowBlur={24}
        shadowColor="#FFC800"
      />
      
      <View2D y={-40}>
        <Txt
          text={label}
          fontSize={14}
          fontWeight={500}
          fontFamily="Inter"
          fill="#94A3B8"
          x={0}
          y={-20}
          anchor="center"
        />
        <Txt
          text={price}
          fontSize={48}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={20}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}