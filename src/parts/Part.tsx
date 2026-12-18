import React from 'react';
import { AbsoluteFill } from 'remotion';
import { linearTiming, TransitionSeries } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { ChapterTag } from '../components/ChapterTag';
import { PartDef, SCENE_FADE } from '../timeline';
import { SCENES } from './registry';

const Missing: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#333' }} />;

/** Satu bagian video: scene-scene berurutan dengan crossfade, plus penanda bagian. */
export const makePart = (part: PartDef): React.FC => {
  const PartComp: React.FC = () => (
    <AbsoluteFill>
      <TransitionSeries>
        {part.scenes.flatMap((sc, i) => {
          const Scene = SCENES[sc.id] ?? Missing;
          const seq = (
            <TransitionSeries.Sequence key={sc.id} name={sc.title} durationInFrames={sc.frames}>
              <Scene />
            </TransitionSeries.Sequence>
          );
          return i === 0
            ? [seq]
            : [<TransitionSeries.Transition key={`${sc.id}-t`} presentation={fade()} timing={linearTiming({ durationInFrames: SCENE_FADE })} />, seq];
        })}
      </TransitionSeries>
      {part.tag ? <ChapterTag number={part.number} label={part.tag} /> : null}
    </AbsoluteFill>
  );
  PartComp.displayName = `Part${part.id}`;
  return PartComp;
};
