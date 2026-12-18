import { Easing, interpolate, spring } from 'remotion';

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** 0 sampai 1 dengan spring yang tenang, mulai di frame `delay`. */
export const pop = (frame: number, fps: number, delay = 0, damping = 200) =>
  spring({ frame: frame - delay, fps, config: { damping } });

/** Progres linear 0..1 antara dua frame, dengan easing keluar yang halus. */
export const prog = (frame: number, start: number, end: number, easing = EASE) =>
  interpolate(frame, [start, end], [0, 1], { ...CLAMP, easing });

/** Muncul naik + memudar, dipakai berulang untuk elemen pendukung. */
export const enter = (frame: number, fps: number, delay = 0, dist = 40) => {
  const p = pop(frame, fps, delay);
  return { opacity: p, translate: `0px ${(1 - p) * dist}px` } as const;
};

/** Memudar keluar di akhir scene. */
export const exitFade = (frame: number, duration: number, len = 12) =>
  interpolate(frame, [duration - len, duration], [1, 0], CLAMP);

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
