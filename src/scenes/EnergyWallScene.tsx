import { makeScene2D, View2D, Txt, Video, Rect } from '@revideo/2d';
import { GlobeStats } from '../animations/GlobeStats';
import { CrisisTitle } from '../animations/CrisisTitle';
import { useScene } from 'revideo/core';

export function EnergyWallScene() {
  return makeScene2D(function* (view) {
    // 17-20s: Crisis title
    yield* view.add(
      <View2D>
        <Video src="/assets/video/hook_05_video_005.mp4" play={true} width={1920} height={1080} />
        <Video src="/assets/video/hook_05_video_006.mp4" play={true} width={1920} height={1080} />
        <CrisisTitle text="THE ENERGY WALL" startTime={0} duration={3000} />
      </View2D>
    );
    
    yield* view.waitFor(3);
    
    // 20-23s: Globe stats - 3%, 945 TWh, $500B
    yield* view.add(
      <View2D>
        <Video src="/assets/video/act1_03_video_008.mp4" play={true} width={1920} height={1080} />
        <Video src="/assets/video/act1_03_video_009.mp4" play={true} width={1920} height={1080} />
        <GlobeStats
          stats={[
            { label: '3%', value: 'GLOBAL ELECTRICITY', color: '#E11D48', position: 'top' },
            { label: '945 TWh/yr', value: 'BY 2030', color: '#FFC800', position: 'right' },
            { label: '$500B', value: 'INVESTED 2024', color: '#FFC800', position: 'bottom' },
          ]}
          startTime={0}
          duration={5000}
        />
      </View2D>
    );
    
    yield* view.waitFor(5);
    
    // 23-26s: Grid conflict - US map, AC vs server rack
    yield* view.add(
      <View2D>
        <Video src="/assets/video/act1_03_video_008.mp4" play={true} width={1920} height={1080} />
        <Video src="/assets/video/act1_03_video_009.mp4" play={true} width={1920} height={1080} />
        <Txt
          text="DATA > HEAVY INDUSTRY"
          fontSize={64}
          fontWeight={800}
          fontFamily="JetBrains Mono"
          fill="#FFC800"
          x={0}
          y={0}
          anchor="center"
        />
      </View2D>
    );
  );
}