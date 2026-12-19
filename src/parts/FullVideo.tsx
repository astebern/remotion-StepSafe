import React from 'react';
import { AbsoluteFill } from 'remotion';
import { TransitionSeries } from '@remotion/transitions';
import { PartWipe } from '../components/PartWipe';
import { PARTS, PART_WIPE, partFrames } from '../timeline';
import { PART_COMPONENTS } from './parts';

/** Video lengkap: sembilan bagian dengan transisi lajur ubin pemandu di setiap pergantian bagian. */
export const FullVideo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#111111' }}>
    <TransitionSeries>
      {PARTS.flatMap((p, i) => {
        const Comp = PART_COMPONENTS[p.id];
        const seq = (
          <TransitionSeries.Sequence key={p.id} name={`${p.number} ${p.title}`} durationInFrames={partFrames(p)}>
            <Comp />
          </TransitionSeries.Sequence>
        );
        return i === 0 ? [seq] : [<TransitionSeries.Overlay key={`${p.id}-w`} durationInFrames={PART_WIPE}><PartWipe /></TransitionSeries.Overlay>, seq];
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
