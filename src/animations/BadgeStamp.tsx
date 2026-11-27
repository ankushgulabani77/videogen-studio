import { View2D, Txt, Rect } from '@revideo/2d';
import { tween, easeInOutCubic, createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface BadgeStampProps {
  badges: { text: string; color?: string }[];
  stampText: string;
  stampColor?: string;
  startTime?: number;
  duration?: number;
}

export function BadgeStamp({
  badges = [
    { text: '40% AREA', color: '#FFC800' },
    { text: '46% POWER', color: '#FFC800' },
  ],
  stampText = 'SUBVERSIVE',
  stampColor = '#E11D48',
  startTime = 0,
  duration = 3000,
}: BadgeStampProps) {
  const { getCurrentTime } = useScene();
  const badgeScales = badges.map(() => createSignal(0));
  const badgeOpacities = badges.map(() => createSignal(0));
  const stampScale = createSignal(0);
  const stampRotation = createSignal(-0.3);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    const badgeDelay = 400;
    badges.forEach((_, i) => {
      const badgeStart = i * badgeDelay;
      if (time >= badgeStart && time < badgeStart + 600) {
        const progress = Math.min(1, (time - badgeStart) / 600);
        const eased = 1 - Math.pow(1 - progress, 3);
        badgeScales[i](eased);
        badgeOpacities[i](eased);
      } else if (time >= badgeStart + 600) {
        badgeScales[i](1);
        badgeOpacities[i](1);
      }
    });

    const stampStart = badges.length * 400 + 200;
    if (time >= stampStart && time < stampStart + 500) {
      const progress = Math.min(1, (time - stampStart) / 500);
      const eased = 1 - Math.pow(1 - progress, 3);
      stampScale(eased);
      stampRotation(eased * 0.3);
    } else if (time >= stampStart + 500) {
      stampScale(1);
      stampRotation(0);
    }
  }

  return (
    <View2D>
      <View2D x={-300} y={-100}>
        {badges.map((badge, i) => (
          <View2D key={i} y={i * 80} scale={badgeScales[i]} opacity={badgeOpacities[i]}>
            <Rect
              width={280}
              height={56}
              radius={8}
              fill={badge.color || '#FFC800'}
              shadowBlur={12}
              shadowColor={badge.color || '#FFC800'}
            />
            <Txt
              text={badge.text}
              fontSize={24}
              fontWeight={700}
              fontFamily="JetBrains Mono"
              fill="#080C14"
              x={140}
              y={28}
              anchor="center"
            />
          </View2D>
        ))}
      </View2D>
      <View2D x={300} y={0} scale={stampScale} rotation={stampRotation}>
        <Rect
          width={240}
          height={80}
          radius={10}
          fill={stampColor || '#E11D48'}
          shadowBlur={20}
          shadowColor={stampColor || '#E11D48'}
        />
        <Txt
          text={stampText}
          fontSize={28}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFFFFF"
          x={120}
          y={40}
          anchor="center"
        />
      </View2D>
    </View2D>
  );
}