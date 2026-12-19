import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../theme';
import { Logo } from './Logo';

/**
 * Sapuan panel amber lalu navy di antara bagian. Di tengah durasi kedua panel
 * menutup layar penuh, sehingga titik potong antarbagian tidak terlihat.
 */
export const PartWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const t = frame / (durationInFrames - 1);
  const e = Easing.bezier(0.65, 0, 0.35, 1);
  const x = (keys: number[]) =>
    interpolate(t, keys, [-1.6 * width, 0, 0, 1.6 * width], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
  const panel = (keys: number[], color: string, z: number, logo?: boolean) => (
    <div
      style={{
        position: 'absolute', top: -300, height: height + 600, left: -0.2 * width, width: 1.4 * width, backgroundColor: color, zIndex: z,
        translate: `${x(keys)}px 0px`, rotate: '-6deg', borderLeft: `12px solid ${C.ink}`, borderRight: `12px solid ${C.ink}`,
      }}
    >
      {logo ? (
        <div style={{ position: 'absolute', left: 0.7 * width - 70, top: 300 + height / 2 - 95, rotate: '6deg' }}>
          <Logo width={140} hopFrom={0} />
        </div>
      ) : null}
    </div>
  );
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {panel([0, 0.4, 0.62, 1], C.amber, 1)}
      {panel([0.06, 0.44, 0.56, 0.94], C.navy, 2, true)}
    </AbsoluteFill>
  );
};
