import React from 'react';
import { Composition, Folder } from 'remotion';
import './fonts';
import { FullVideo } from './parts/FullVideo';
import { PART_COMPONENTS } from './parts/parts';
import { SCENES } from './parts/registry';
import { FPS, HEIGHT, PARTS, WIDTH, partFrames, totalFrames } from './timeline';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StepSafe-Full" component={FullVideo} durationInFrames={totalFrames()} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Folder name="Bagian">
      {PARTS.map((p) => (
        <Composition key={p.id} id={`${p.id}-${p.title.replace(/[^A-Za-z0-9]+/g, '-')}`} component={PART_COMPONENTS[p.id]} durationInFrames={partFrames(p)} fps={FPS} width={WIDTH} height={HEIGHT} />
      ))}
    </Folder>
    {PARTS.map((p) => (
      <Folder key={p.id} name={`Scene-${p.id}`}>
        {p.scenes.filter((s) => SCENES[s.id]).map((s) => (
          <Composition key={s.id} id={s.id.replace('_', '-')} component={SCENES[s.id]} durationInFrames={s.frames} fps={FPS} width={WIDTH} height={HEIGHT} />
        ))}
      </Folder>
    ))}
  </>
);
