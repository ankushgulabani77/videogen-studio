import { View2D, Txt, Rect, Video, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface SplitCompareProps {
  leftAsset: string;
  rightAsset: string;
  leftLabel: string;
  rightLabel: string;
  leftColor?: string;
  rightColor?: string;
  startTime?: number;
  duration?: number;
}

export function SplitCompare({
  leftAsset,
  rightAsset,
  leftLabel,
  rightLabel,
  leftColor = '#10B981',
  rightColor = '#E11D48',
  startTime = 0,
  duration = 4000,
}: SplitCompareProps) {
  const { getCurrentTime } = useScene();
  const dividerX = createSignal(-960);
  const leftOpacity = createSignal(0);
  const rightOpacity = createSignal(0);
  const labelOpacities = { left: createSignal(0), right: createSignal(0) };

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    // Divider slides from left to center
    if (time < duration * 0.5) {
      const progress = time / (duration * 0.5);
      const eased = 1 - Math.pow(1 - progress, 3);
      dividerX(-960 + 960 * eased);
    } else {
      dividerX(0);
    }

    // Fade in left side
    if (time >= 500 && time < 1500) {
      const progress = Math.min(1, (time - 500) / 1000);
      leftOpacity(1 - Math.pow(1 - progress, 3));
    } else if (time >= 1500) {
      leftOpacity(1);
    }

    // Fade in right side
    if (time >= 1500 && time < 2500) {
      const progress = Math.min(1, (time - 1500) / 1000);
      rightOpacity(1 - Math.pow(1 - progress, 3));
    } else if (time >= 2500) {
      rightOpacity(1);
    }

    // Labels
    if (time >= 2000 && time < 3000) {
      const progress = Math.min(1, (time - 2000) / 1000);
      labelOpacities.left(1 - Math.pow(1 - progress, 3));
    } else if (time >= 3000) {
      labelOpacities.left(1);
      labelOpacities.right(1);
    }
  }

  return (
    <View2D width={1920} height={1080}>
      {/* Left side */}
      <View2D
        x={-960}
        y={0}
        width={960}
        height={1080}
        opacity={leftOpacity}
        overflow="hidden"
      >
        {leftAsset.endsWith('.mp4') ? (
          <Video src={leftAsset} width={960} height={1080} play={true} />
        ) : (
          <Img src={leftAsset} width={960} height={1080} />
        )}
        <Rect
          x={0}
          y={0}
          width={960}
          height={1080}
          fill="rgba(0,0,0,0.3)"
        />
        <View2D x={480} y={900} opacity={labelOpacities.left}>
          <Rect
            width={300}
            height={60}
            radius={8}
            fill={leftColor}
            shadowBlur={12}
            shadowColor={leftColor}
          />
          <Txt
            text={leftLabel}
            fontSize={22}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill="#080C14"
            x={150}
            y={30}
            anchor="center"
          />
        </View2D>
      </View2D>

      {/* Right side */}
      <View2D
        x={960}
        y={0}
        width={960}
        height={1080}
        opacity={rightOpacity}
        overflow="hidden"
      >
        {rightAsset.endsWith('.mp4') ? (
          <Video src={rightAsset} width={960} height={1080} play={true} />
        ) : (
          <Img src={rightAsset} width={960} height={1080} />
        )}
        <Rect
          x={0}
          y={0}
          width={960}
          height={1080}
          fill="rgba(0,0,0,0.3)"
        />
        <View2D x={480} y={900} opacity={labelOpacities.right}>
          <Rect
            width={300}
            height={60}
            radius={8}
            fill={rightColor}
            shadowBlur={12}
            shadowColor={rightColor}
          />
          <Txt
            text={rightLabel}
            fontSize={22}
            fontWeight={700}
            fontFamily="JetBrains Mono"
            fill="#080C14"
            x={150}
            y={30}
            anchor="center"
          />
        </View2D>
      </View2D>

      {/* Divider line */}
      <View2D x={dividerX} y={0}>
        <Rect width={4} height={1080} fill="#FFC800" shadowBlur={20} shadowColor="#FFC800" />
      </View2D>
    </View2D>
  );
}