import { View2D, Txt, Rect, Video, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface HardCutProps {
  fromAsset: string;
  toAsset: string;
  duration?: number;
}

export function HardCut({
  fromAsset,
  toAsset,
  duration = 500,
}: HardCutProps) {
  const { getCurrentTime } = useScene();
  const fromOpacity = createSignal(1);
  const toOpacity = createSignal(0);

  const time = getCurrentTime();

  if (time >= 0 && time < duration) {
    const progress = time / duration;
    const eased = 1 - Math.pow(1 - progress, 3);
    fromOpacity(1 - eased);
    toOpacity(eased);
  } else if (time >= duration) {
    fromOpacity(0);
    toOpacity(1);
  }

  return (
    <View2D>
      <Video
        src={fromAsset}
        play={true}
        width={1920}
        height={1080}
        opacity={fromOpacity}
      />
      <Video
        src={toAsset}
        play={true}
        width={1920}
        height={1080}
        opacity={toOpacity}
      />
    </View2D>
  );
}