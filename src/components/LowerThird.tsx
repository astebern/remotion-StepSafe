import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { C, FONT } from '../theme';

/** Nama dan peran presenter, masuk dari kiri. */
export const LowerThird: React.FC<{ name: string; role: string; delay?: number; scale?: number; style?: React.CSSProperties }> = ({ name, role, delay = 0, scale = 1, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, fps, delay);
  const q = pop(frame, fps, delay + 6);
  return (
    <div style={{ position: 'absolute', fontFamily: FONT, opacity: p, translate: `${(1 - p) * -60}px 0px`, scale: String(scale), transformOrigin: '0 100%', ...style }}>
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        <div style={{ width: 22, backgroundColor: C.amber, border: `5px solid ${C.ink}`, borderRight: 'none', borderRadius: '14px 0 0 14px' }} />
        <div style={{ backgroundColor: C.card, border: `5px solid ${C.ink}`, borderRadius: '0 14px 14px 0', padding: '14px 28px', boxShadow: `8px 8px 0 ${C.ink}` }}>
          <div style={{ fontSize: 46, fontWeight: 800, color: C.ink, lineHeight: 1.05 }}>{name}</div>
          <div style={{ fontSize: 30, fontWeight: 600, color: C.muted, marginTop: 4, opacity: q }}>{role}</div>
        </div>
      </div>
    </div>
  );
};
