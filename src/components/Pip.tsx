import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { talkingHeadMini } from '../sketches';
import { C, FONT } from '../theme';
import { ShootPlaceholder } from './Placeholder';

/** Jendela kecil talking head di pojok, untuk presenter yang bicara di atas grafis. */
export const Pip: React.FC<{ id: string; who: string; title: string; notes?: string[]; x?: number; y?: number; w?: number; delay?: number }> = ({ id, who, title, notes, x = 1440, y = 700, w = 400, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, fps, delay);
  const h = Math.round((w * 9) / 16);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, scale: String(0.8 + 0.2 * p), transformOrigin: '100% 100%' }}>
      <div style={{ position: 'absolute', inset: 0, border: `5px solid ${C.ink}`, borderRadius: 22, overflow: 'hidden', boxShadow: `10px 10px 0 ${C.ink}` }}>
        <ShootPlaceholder id={id} kind="talking" title={title} notes={notes} width={w - 10} height={h - 10} sketch={talkingHeadMini} compact />
      </div>
      <div style={{ position: 'absolute', left: 18, bottom: -22, backgroundColor: C.amber, border: `4px solid ${C.ink}`, borderRadius: 999, padding: '4px 16px', fontFamily: FONT, fontWeight: 800, fontSize: 24 }}>{who}</div>
    </div>
  );
};
