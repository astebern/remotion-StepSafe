import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { exitFade, pop } from '../anim';
import { C, FONT } from '../theme';

/** Penanda bagian di kiri atas, menyebut isi wajib yang sedang dibahas. */
export const ChapterTag: React.FC<{ number: string; label: string; dark?: boolean }> = ({ number, label, dark }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const p = pop(frame, fps, 14);
  const out = exitFade(frame, durationInFrames, 10);
  return (
    <div style={{ position: 'absolute', left: 72, top: 56, display: 'flex', alignItems: 'center', fontFamily: FONT, opacity: p * out, translate: `0px ${(1 - p) * -30}px` }}>
      <div style={{ backgroundColor: C.amber, color: C.ink, fontWeight: 800, fontSize: 30, width: 64, height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `4px solid ${C.ink}`, borderRadius: 14 }}>
        {number}
      </div>
      <div style={{ marginLeft: -4, backgroundColor: dark ? C.navySoft : C.card, color: dark ? C.cream : C.ink, fontWeight: 800, fontSize: 28, letterSpacing: 1.5, height: 64, display: 'flex', alignItems: 'center', padding: '0 24px', border: `4px solid ${C.ink}`, borderRadius: '0 14px 14px 0' }}>
        {label.toUpperCase()}
      </div>
    </div>
  );
};
