import React from 'react';
import { C, FONT } from '../theme';

/** Kotak diagram neo-brutalist yang diposisikan absolut. */
export const Node: React.FC<{ x: number; y: number; w: number; h: number; title: string; sub?: string; bg?: string; color?: string; p?: number; icon?: React.ReactNode; size?: number; dashed?: boolean }> = ({ x, y, w, h, title, sub, bg = C.card, color = C.ink, p = 1, icon, size = 34, dashed }) => (
  <div
    style={{
      position: 'absolute', left: x, top: y, width: w, height: h, backgroundColor: bg, color, border: `5px ${dashed ? 'dashed' : 'solid'} ${C.ink}`, borderRadius: 22,
      boxShadow: `8px 8px 0 ${C.ink}`, fontFamily: FONT, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center',
      opacity: p, scale: String(0.85 + 0.15 * p), padding: 12, boxSizing: 'border-box',
    }}
  >
    {icon}
    <div style={{ fontSize: size, fontWeight: 800, lineHeight: 1.1 }}>{title}</div>
    {sub ? <div style={{ fontSize: size * 0.68, fontWeight: 600, opacity: 0.8, marginTop: 6, lineHeight: 1.2 }}>{sub}</div> : null}
  </div>
);

type Pt = [number, number];
const lenOf = (pts: Pt[]) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
export const pointAt = (pts: Pt[], t: number): Pt => {
  const total = lenOf(pts);
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (d <= seg) {
      const r = seg === 0 ? 0 : d / seg;
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * r, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * r];
    }
    d -= seg;
  }
  return pts[pts.length - 1];
};

/** Garis penghubung yang tergambar bertahap, dengan kepala panah opsional. */
export const Wire: React.FC<{ pts: Pt[]; p: number; color?: string; width?: number; dashed?: boolean; head?: boolean; label?: string; labelAt?: Pt }> = ({ pts, p, color = C.ink, width = 6, dashed, head = true, label, labelAt }) => {
  const total = lenOf(pts);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join(' ');
  const end = pointAt(pts, p);
  const prev = pointAt(pts, Math.max(0, p - 0.02));
  const a = Math.atan2(end[1] - prev[1], end[0] - prev[0]);
  const L = 22;
  return (
    <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? '16 14' : `${total} ${total}`} strokeDashoffset={dashed ? 0 : total * (1 - p)} opacity={dashed ? p : 1} />
      {head && p > 0.05 ? (
        <polygon points={`${end[0]},${end[1]} ${end[0] - L * Math.cos(a - 0.45)},${end[1] - L * Math.sin(a - 0.45)} ${end[0] - L * Math.cos(a + 0.45)},${end[1] - L * Math.sin(a + 0.45)}`} fill={color} />
      ) : null}
      {label && labelAt && p > 0.6 ? (
        <text x={labelAt[0]} y={labelAt[1]} fill={C.ink} fontFamily={FONT} fontWeight={700} fontSize={26} textAnchor="middle" opacity={(p - 0.6) / 0.4}>{label}</text>
      ) : null}
    </svg>
  );
};

/** Paket data yang bergerak di sepanjang jalur. */
export const Packet: React.FC<{ pts: Pt[]; t: number; color?: string; size?: number; label?: string }> = ({ pts, t, color = C.amber, size = 34, label }) => {
  if (t <= 0 || t >= 1) return null;
  const [x, y] = pointAt(pts, t);
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: 8, backgroundColor: color, border: `4px solid ${C.ink}`, rotate: '45deg' }}>
      {label ? <div style={{ position: 'absolute', left: size + 6, top: -34, rotate: '-45deg', fontFamily: FONT, fontWeight: 800, fontSize: 24, whiteSpace: 'nowrap' }}>{label}</div> : null}
    </div>
  );
};
