import { View2D, Txt, Rect, Img } from '@revideo/2d';
import { createSignal } from 'revideo/core';
import { useScene } from 'revideo/core';

interface ChannelEndProps {
  logo?: string;
  channelName?: string;
  subscribeText?: string;
  startTime?: number;
  duration?: number;
}

export function ChannelEnd({
  logo,
  channelName = 'Dreams Untold',
  subscribeText = 'SUBSCRIBE',
  startTime = 0,
  duration = 5000,
} {
  const { getCurrentTime } = useScene();
  const logoScale = createSignal(0);
  const logoOpacity = createSignal(0);
  const nameOpacity = createSignal(0);
  const subscribeScale = createSignal(0);
  const subscribeOpacity = createSignal(0);
  const pulseScale = createSignal(1);

  const time = getCurrentTime() - startTime;

  if (time >= 0 && time < duration) {
    if (time < duration * 0.3) {
      const p = time / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      logoScale(eased);
      logoOpacity(eased);
    } else {
      logoScale(1);
      logoOpacity(1);
    }

    if (time >= duration * 0.3 && time < duration * 0.6) {
      const p = (time - duration * 0.3) / (duration * 0.3);
      const eased = 1 - Math.pow(1 - p, 3);
      // nameOpacity would be here
    } else if (time >= duration * 0.6) {
      // nameOpacity = 1
    }

    if (time >= duration * 0.6) {
      const p = Math.min(1, (time - duration * 0.6) / (duration * 0.4));
      const eased = 1 - Math.pow(1 - p, 3);
      subscribeScale(eased);
      subscribeOpacity(eased);
    }

    // Pulse animation for subscribe button
    const pulseTime = (Date.now() / 1000) % 2;
    pulseScale(1 + 0.1 * Math.sin(pulseTime * Math.PI));
  }

  return (
    <View2D>
      {logo && (
        <View2D y={-150} scale={logoScale} opacity={logoOpacity}>
          <Img src={logo} width={200} height={200} x={0} y={0} anchor="center" />
        </View2D>
      )}

      <View2D y={80} opacity={nameOpacity}>
        <Txt
          text={channelName}
          fontSize={48}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFFFFF"
          x={0}
          y={0}
          anchor="center"
        />
        <Txt
          text="The turning points in human progress — told through the people who risked everything."
          fontSize={18}
          fontWeight={400}
          fontFamily="Inter"
          fill="#94A3B8"
          x={0}
          y={50}
          anchor="center"
        />
      </View2D>

      <View2D y={150} opacity={subscribeOpacity} scale={subscribeScale}>
        <View2D scale={pulseScale}>
          <Rect
            width={300}
            height={70}
            radius={12}
            fill="#FFC800"
            shadowBlur={24}
            shadowColor="#FFC800"
          />
          <Txt
            text={subscribeText}
            fontSize={28}
            fontWeight={800}
            fontFamily="JetBrains Mono"
            fill="#080C14"
            x={0}
            y={0}
            anchor="center"
          />
        </View2D>
      </View2D>
    </View2D>
  );
}