import { View2D, Txt, Rect, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface TeaserCardProps {
  title: string;
  subtitle: string;
  icon?: string;
  stampText?: string;
  startTime?: number;
  duration?: number;
}

export function TeaserCard({
  title = 'NEXT: THE OICW',
  subtitle = 'PROCUREMENT DISASTER',
  icon = '🔫',
  stampText = 'PROCUREMENT DISASTER',
  startTime = 0,
  duration = 4000,
} {
  const { getCurrentTime } = useScene();
  const cardScale = createSignal(0);
  const cardOpacity = createSignal(0);
  const titleOpacity = createSignal(0);
  const stampScale = createSignal(0);
  const stampOpacity = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      cardScale(eased);
      cardOpacity(eased);
    } else {
      cardScale(1);
      cardOpacity(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = (time - duration * 0.3) / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      titleOpacity(eased);
    } else if (time >= duration * 0.6) {
      titleOpacity(1);
    }

    if (time >= duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.6) / (duration * 0.4));
      const eased = 1 - Math.pow(1 - p, 3);
      stampScale(eased);
      stampOpacity(eased);
    }
  }

  return (
    <View2D opacity={cardOpacity} scale={cardScale}>
      <Rect
        width={600}
        height={350}
        radius={20}
        fill="#0E1620"
        stroke="#E11D48"
        strokeWidth={3}
        shadowBlur={24}
        shadowColor="#E11D48"
      />
      
      {icon && (
        <View2D y={-100} opacity={titleOpacity}>
          <Txt text={icon} fontSize={80} x={0} y={0} anchor="center" />
        </View2D>
      )}

      <View2D y={-20} opacity={titleOpacity}>
        <Txt
          text={title}
          fontSize={32}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={0}
          anchor="center"
        />
        <Txt
          text={subtitle}
          fontSize={24}
          fontWeight={700}
          fontFamily="JetBrains Mono"
          fill="#E11D48"
          x={0}
          y={40}
          anchor="center"
        />
      </View2D>

      <View2D y={120} opacity={stampOpacity} scale={stampScale}>
        <Rect
          width={300}
          height={70}
          radius={12}
          fill="#E11D48"
          shadowBlur={20}
          shadowColor="#E11D48"
        />
        <Txt
          text={stampText}
          fontSize={22}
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