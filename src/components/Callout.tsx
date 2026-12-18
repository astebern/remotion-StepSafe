import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { C, FONT } from '../theme';

type Props = {
  /** Titik yang ditunjuk (koordinat video). */
  x: number;
  y: number;
  /** Pojok kiri atas kotak label. */
  lx: number;
  ly: number;
  title: string;
  body?: string;
  delay: number;
  width?: number;
  /** Sisi kotak tempat garis keluar. */
  side?: 'left' | 'right';
};

/** Label berbingkai dengan garis penunjuk ke bagian layar. */
export const Callout: React.FC<Props> = ({ x, y, lx, ly, title, body, delay, width = 460, side = 'left' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [delay, delay + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const p = pop(frame, fps, delay + 6);
  const sx = side === 'left' ? lx : lx + width;
  const sy = ly + 40;
  const ex = sx + (x - sx) * draw;
  const ey = sy + (y - sy) * draw;
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
        <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={12 * draw} fill={C.amber} stroke={C.ink} strokeWidth={4} />
      </svg>
      <div style={{ position: 'absolute', left: lx, top: ly, width, opacity: p, scale: String(0.9 + 0.1 * p), transformOrigin: side === 'left' ? '0 0' : '100% 0', fontFamily: FONT }}>
        <div style={{ backgroundColor: C.card, border: `5px solid ${C.ink}`, borderRadius: 20, boxShadow: `8px 8px 0 ${C.ink}`, padding: '16px 22px' }}>
          <div style={{ fontSize: 38, fontWeight: 800, color: C.ink, lineHeight: 1.1 }}>{title}</div>
          {body ? <div style={{ fontSize: 28, fontWeight: 500, color: C.muted, marginTop: 6, lineHeight: 1.3 }}>{body}</div> : null}
        </div>
      </div>
    </>
  );
};
