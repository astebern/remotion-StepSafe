import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { C } from '../theme';

const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/**
 * Transisi antarbagian: lajur ubin pemandu (bergaris) dipasang dari bawah satu
 * per satu, lalu terus naik keluar layar. Di tengah durasi layar tertutup
 * penuh, sehingga titik potong antarbagian tidak terlihat.
 */
export const PartWipe: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const t = frame / (durationInFrames - 1);
  const W = 160;
  const n = Math.ceil(width / W);
  const e = Easing.bezier(0.65, 0, 0.35, 1);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {Array.from({ length: n }, (_, i) => {
        const d = (i / (n - 1)) * 0.22;
        const y = interpolate(t, [d, d + 0.23, 0.55 + d, 0.78 + d], [height + 40, 0, 0, -height - 40], { ...CLAMP, easing: e });
        return (
          <div
            key={i}
            style={{
              position: 'absolute', left: i * W, top: 0, width: W, height, translate: `0px ${y}px`,
              backgroundColor: C.amber, borderLeft: `3px solid ${C.ink}`, borderRight: `3px solid ${C.ink}`, boxSizing: 'border-box',
              backgroundImage: `repeating-linear-gradient(90deg, transparent 0 22px, ${C.amberDark} 22px 26px, #FFD27A 26px 40px, ${C.amberDark} 40px 44px, transparent 44px 53px)`,
              backgroundPosition: '6px 0px',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
