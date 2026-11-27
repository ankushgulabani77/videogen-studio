import { View2D, Txt, Rect } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface TitleStampProps {
  text: string;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
  backgroundColor?: string;
  startTime?: number;
  duration?: number;
  shake?: boolean;
}

export function TitleStamp({
  text = 'ARCHITECTURE',
  fontSize = 72,
  fontWeight = 800,
  color = '#FFFFFF',
  backgroundColor = '#E11D48',
  startTime = 0,
  duration = 1500,
  shake = false,
}: TitleStampProps) {
  const { getCurrentTime } = useScene();
  const scale = createSignal(0);
  const rotation = createSignal(shake ? -0.3 : 0);
  const opacity = createSignal(0);
  const shakeX = createSignal(0);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    const progress = time / duration;
    const eased = 1 - Math.pow(1 - progress, 3);
    scale(eased);
    opacity(eased);
    
    if (shake) {
      rotation(eased * -0.3);
      // Add shake effect after stamp
      if (progress > 0.7) {
        const shakeProgress = (progress - 0.7) / 0.3;
        shakeX(Math.sin(shakeProgress * 20) * 10 * (1 - shakeProgress));
      }
    }
  } else if (time >= duration) {
    scale(1);
    opacity(1);
    rotation(0);
    shakeX(0);
  }

  return (
    <View2D x={shakeX} opacity={opacity} scale={scale} rotation={rotation}>
      <Rect
        width={text.length * fontSize * 0.6 + 40}
        height={fontSize + 24}
        radius={8}
        fill={backgroundColor}
        shadowBlur={20}
        shadowColor={backgroundColor}
      />
      <Txt
        text={text}
        fontSize={fontSize}
        fontWeight={fontWeight}
        fontFamily="JetBrains Mono"
        fill={color}
        x={0}
        y={0}
        anchor="center"
      />
    </View2D>
  );
}