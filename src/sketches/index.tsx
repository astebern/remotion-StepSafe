// Sketsa penempatan objek untuk layar placeholder. Koordinat dalam piksel kotak
// placeholder (w x h). Amber = subjek utama, teks = arahan.
import React from 'react';

const AMB = '#F5A30F';
const sz = (w: number) => Math.max(16, 28 * (w / 1920));

const Label: React.FC<{ x: number; y: number; w: number; children: string; anchor?: 'start' | 'middle' | 'end'; color?: string }> = ({ x, y, w, children, anchor = 'start', color = '#FFF6E5' }) => (
  <text x={x} y={y} fill={color} fontSize={sz(w)} fontFamily="Atkinson Next, sans-serif" fontWeight={700} textAnchor={anchor} opacity={0.9}>
    {children}
  </text>
);

/** Panduan framing talking head. `side` menentukan posisi kepala. */
export const talkingHead = (side: 'left' | 'center' | 'right') => (w: number, h: number) => {
  const cx = side === 'left' ? w / 3 : side === 'right' ? (2 * w) / 3 : w / 2;
  const headR = Math.min(w, h) * 0.13;
  const eyeY = h / 3;
  const headCy = eyeY + headR * 0.15;
  return (
    <g>
      <line x1={0} y1={eyeY} x2={w} y2={eyeY} stroke={AMB} strokeWidth={3} strokeDasharray="16 10" />
      <ellipse cx={cx} cy={headCy} rx={headR * 0.82} ry={headR} stroke={AMB} strokeWidth={5} fill="none" strokeDasharray="14 10" />
      <path d={`M${cx - headR * 2.4} ${h} C${cx - headR * 2.2} ${headCy + headR * 1.9}, ${cx - headR * 0.9} ${headCy + headR * 1.4}, ${cx} ${headCy + headR * 1.35} C${cx + headR * 0.9} ${headCy + headR * 1.4}, ${cx + headR * 2.2} ${headCy + headR * 1.9}, ${cx + headR * 2.4} ${h}`} stroke={AMB} strokeWidth={5} fill="none" strokeDasharray="14 10" />
      <Label x={Math.min(w - 20, cx + headR * 1.1)} y={eyeY - 14} w={w} color={AMB}>mata di garis ini</Label>
      <Label x={20} y={headCy - headR - 16} w={w}>ruang kepala secukupnya</Label>
    </g>
  );
};

/** Versi ringkas tanpa teks, untuk jendela PiP kecil. */
export const talkingHeadMini = (w: number, h: number) => {
  const cx = w / 2;
  const headR = Math.min(w, h) * 0.16;
  const eyeY = h * 0.42;
  return (
    <g>
      <line x1={0} y1={eyeY} x2={w} y2={eyeY} stroke={AMB} strokeWidth={2} strokeDasharray="8 6" />
      <ellipse cx={cx} cy={eyeY + headR * 0.15} rx={headR * 0.82} ry={headR} stroke={AMB} strokeWidth={3} fill="none" strokeDasharray="8 6" />
      <path d={`M${cx - headR * 2.3} ${h} C${cx - headR * 2} ${eyeY + headR * 2}, ${cx - headR * 0.9} ${eyeY + headR * 1.5}, ${cx} ${eyeY + headR * 1.5} C${cx + headR * 0.9} ${eyeY + headR * 1.5}, ${cx + headR * 2} ${eyeY + headR * 2}, ${cx + headR * 2.3} ${h}`} stroke={AMB} strokeWidth={3} fill="none" strokeDasharray="8 6" />
    </g>
  );
};
