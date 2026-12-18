// Sketsa penempatan objek untuk layar placeholder. Koordinat dalam piksel kotak
// placeholder (w x h). Amber = subjek utama, putih = lingkungan, teks = arahan.
import React from 'react';

const AMB = '#F5A30F';
const WH = 'rgba(255,246,229,0.55)';
const sz = (w: number) => Math.max(16, 28 * (w / 1920));

const Label: React.FC<{ x: number; y: number; w: number; children: string; anchor?: 'start' | 'middle' | 'end'; color?: string }> = ({ x, y, w, children, anchor = 'start', color = '#FFF6E5' }) => (
  <text x={x} y={y} fill={color} fontSize={sz(w)} fontFamily="Atkinson Next, sans-serif" fontWeight={700} textAnchor={anchor} opacity={0.9}>
    {children}
  </text>
);

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; w: number }> = ({ x1, y1, x2, y2, color = AMB, w }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const L = 22 * (w / 1920) + 8;
  return (
    <g stroke={color} strokeWidth={Math.max(2, 4 * (w / 1920))} fill="none" strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray="12 10" />
      <polyline points={`${x2 - L * Math.cos(a - 0.5)},${y2 - L * Math.sin(a - 0.5)} ${x2},${y2} ${x2 - L * Math.cos(a + 0.5)},${y2 - L * Math.sin(a + 0.5)}`} />
    </g>
  );
};

const Sidewalk = (w: number, h: number, vx = 0.55, vy = 0.36) => (
  <g stroke={WH} strokeWidth={3} fill="none">
    <line x1={0} y1={h * vy} x2={w} y2={h * vy} strokeDasharray="6 10" />
    <line x1={w * 0.08} y1={h} x2={w * vx - w * 0.05} y2={h * vy} />
    <line x1={w * 0.98} y1={h} x2={w * vx + w * 0.07} y2={h * vy} />
    {[0.55, 0.7, 0.86].map((t) => (
      <line key={t} x1={w * (0.08 + (vx - 0.13) * (1 - t) * 1.0)} y1={h * (vy + (1 - vy) * t)} x2={w * (0.98 - (0.98 - vx - 0.07) * (1 - t))} y2={h * (vy + (1 - vy) * t)} />
    ))}
  </g>
);

export const povRoda = (w: number, h: number) => (
  <g>
    {Sidewalk(w, h)}
    <polyline points={`${w * 0.52},${h * 0.62} ${w * 0.56},${h * 0.68} ${w * 0.54},${h * 0.73} ${w * 0.6},${h * 0.8}`} stroke={WH} strokeWidth={4} fill="none" />
    <circle cx={w * 0.17} cy={h * 0.8} r={h * 0.17} stroke={AMB} strokeWidth={5} fill="none" strokeDasharray="14 10" />
    <circle cx={w * 0.17} cy={h * 0.8} r={h * 0.05} stroke={AMB} strokeWidth={4} fill="none" />
    <Label x={w * 0.06} y={h * 0.56} w={w} color={AMB}>roda koper di sini</Label>
    <Label x={w * 0.06} y={h * 0.6} w={w}>kamera setinggi 30 cm</Label>
    <Arrow x1={w * 0.4} y1={h * 0.86} x2={w * 0.52} y2={h * 0.5} w={w} />
    <Label x={w * 0.62} y={h * 0.5} w={w}>gerak maju pelan, retakan di tengah frame</Label>
  </g>
);

export const trotoarGuiding = (w: number, h: number) => (
  <g>
    {Sidewalk(w, h)}
    <polygon points={`${w * 0.47},${h} ${w * 0.58},${h} ${w * 0.565},${h * 0.66} ${w * 0.5},${h * 0.66}`} fill="rgba(245,163,15,0.35)" stroke={AMB} strokeWidth={4} />
    <polygon points={`${w * 0.505},${h * 0.55} ${w * 0.555},${h * 0.55} ${w * 0.55},${h * 0.38} ${w * 0.52},${h * 0.38}`} fill="rgba(245,163,15,0.35)" stroke={AMB} strokeWidth={4} />
    <Label x={w * 0.62} y={h * 0.61} w={w} color={AMB}>guiding block terputus</Label>
    <Label x={w * 0.62} y={h * 0.65} w={w}>ambil dari arah jalan pejalan kaki</Label>
  </g>
);

export const trotoarMotor = (w: number, h: number) => (
  <g>
    {Sidewalk(w, h)}
    <g stroke={AMB} strokeWidth={5} fill="none">
      <circle cx={w * 0.46} cy={h * 0.72} r={h * 0.07} />
      <circle cx={w * 0.68} cy={h * 0.72} r={h * 0.07} />
      <path d={`M${w * 0.46} ${h * 0.72} L${w * 0.52} ${h * 0.6} L${w * 0.64} ${h * 0.6} L${w * 0.68} ${h * 0.72}`} />
      <line x1={w * 0.52} y1={h * 0.6} x2={w * 0.5} y2={h * 0.52} />
    </g>
    <Label x={w * 0.42} y={h * 0.47} w={w} color={AMB}>motor parkir menutup trotoar</Label>
    <Arrow x1={w * 0.3} y1={h * 0.95} x2={w * 0.12} y2={h * 0.6} w={w} color={WH} />
    <Label x={w * 0.03} y={h * 0.55} w={w}>jalur pejalan terdorong ke jalan</Label>
    <Label x={w * 0.42} y={h * 0.93} w={w}>plat nomor diblur saat edit</Label>
  </g>
);

export const trotoarKerb = (w: number, h: number) => (
  <g>
    <path d={`M0 ${h * 0.78} L${w * 0.45} ${h * 0.78} L${w * 0.45} ${h * 0.58} L${w} ${h * 0.58}`} stroke={AMB} strokeWidth={6} fill="none" />
    <line x1={w * 0.42} y1={h * 0.58} x2={w * 0.42} y2={h * 0.78} stroke={WH} strokeWidth={3} />
    <Label x={w * 0.3} y={h * 0.7} w={w} anchor="end">± 20 cm</Label>
    <Label x={w * 0.05} y={h * 0.85} w={w}>badan jalan</Label>
    <Label x={w * 0.6} y={h * 0.53} w={w}>trotoar</Label>
    <Label x={w * 0.5} y={h * 0.36} w={w} color={AMB}>kerb tanpa ramp, dari samping setinggi lutut</Label>
  </g>
);

export const trotoarPejalan = (w: number, h: number) => (
  <g>
    <line x1={0} y1={h * 0.62} x2={w} y2={h * 0.62} stroke={WH} strokeWidth={4} />
    <Label x={w * 0.05} y={h * 0.58} w={w}>trotoar (terhalang)</Label>
    <Label x={w * 0.05} y={h * 0.7} w={w}>badan jalan</Label>
    <rect x={w * 0.34} y={h * 0.44} width={w * 0.16} height={h * 0.16} stroke={WH} strokeWidth={3} fill="none" strokeDasharray="8 8" />
    <Arrow x1={w * 0.2} y1={h * 0.52} x2={w * 0.62} y2={h * 0.76} w={w} />
    <Label x={w * 0.6} y={h * 0.84} w={w} color={AMB}>orang turun ke jalan, dari belakang, wajah tidak jelas</Label>
  </g>
);

export const trotoarWide = (w: number, h: number) => (
  <g>
    {Sidewalk(w, h, 0.7, 0.42)}
    <rect x={w * 0.1} y={h * 0.12} width={w * 0.5} height={h * 0.22} stroke={AMB} strokeWidth={3} fill="none" strokeDasharray="10 8" />
    <Label x={w * 0.12} y={h * 0.25} w={w} color={AMB}>area teks, biarkan kosong (langit/pagar)</Label>
    <Label x={w * 0.55} y={h * 0.9} w={w}>trotoar memanjang ke sepertiga kanan</Label>
  </g>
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

export const overShoulderPhone = (w: number, h: number) => (
  <g>
    {Sidewalk(w, h, 0.4, 0.42)}
    <path d={`M0 ${h * 0.55} C${w * 0.18} ${h * 0.5}, ${w * 0.3} ${h * 0.62}, ${w * 0.34} ${h}`} stroke={WH} strokeWidth={5} fill="none" strokeDasharray="12 10" />
    <Label x={w * 0.03} y={h * 0.5} w={w}>bahu Satria</Label>
    <rect x={w * 0.56} y={h * 0.3} width={w * 0.13} height={h * 0.5} rx={18} stroke={AMB} strokeWidth={6} fill="rgba(245,163,15,0.12)" />
    <Label x={w * 0.71} y={h * 0.36} w={w} color={AMB}>HP di sepertiga kanan</Label>
    <Label x={w * 0.71} y={h * 0.4} w={w}>layar terbaca, kecerahan penuh</Label>
  </g>
);

export const kerbAndPhone = (w: number, h: number) => (
  <g>
    <path d={`M0 ${h * 0.8} L${w * 0.3} ${h * 0.8} L${w * 0.3} ${h * 0.62} L${w * 0.55} ${h * 0.62}`} stroke={AMB} strokeWidth={6} fill="none" />
    <Label x={w * 0.04} y={h * 0.9} w={w} color={AMB}>kerb tanpa ramp</Label>
    <rect x={w * 0.66} y={h * 0.18} width={w * 0.2} height={h * 0.66} rx={20} stroke={WH} strokeWidth={4} fill="none" strokeDasharray="12 10" />
    <Label x={w * 0.6} y={h * 0.14} w={w}>layar form ditempel grafis di sini</Label>
  </g>
);

export const stbMacro = (w: number, h: number) => (
  <g>
    <polygon points={`${w * 0.2},${h * 0.6} ${w * 0.6},${h * 0.6} ${w * 0.72},${h * 0.48} ${w * 0.32},${h * 0.48}`} stroke={AMB} strokeWidth={5} fill="rgba(245,163,15,0.12)" />
    <polygon points={`${w * 0.2},${h * 0.6} ${w * 0.6},${h * 0.6} ${w * 0.6},${h * 0.7} ${w * 0.2},${h * 0.7}`} stroke={AMB} strokeWidth={5} fill="none" />
    <circle cx={w * 0.55} cy={h * 0.65} r={10} fill={AMB} />
    <path d={`M${w * 0.6} ${h * 0.66} C${w * 0.75} ${h * 0.7}, ${w * 0.78} ${h * 0.85}, ${w * 0.95} ${h * 0.9}`} stroke={WH} strokeWidth={4} fill="none" />
    <Label x={w * 0.56} y={h * 0.76} w={w} color={AMB}>fokus ke LED menyala</Label>
    <Label x={w * 0.2} y={h * 0.4} w={w}>makro pelan dari kiri ke kanan, latar gelap</Label>
  </g>
);

export const validasiTangan = (w: number, h: number) => (
  <g>
    <line x1={0} y1={h * 0.7} x2={w} y2={h * 0.7} stroke={WH} strokeWidth={3} strokeDasharray="6 10" />
    <rect x={w * 0.42} y={h * 0.2} width={w * 0.16} height={h * 0.62} rx={20} stroke={AMB} strokeWidth={6} fill="rgba(245,163,15,0.12)" />
    <circle cx={w * 0.5} cy={h * 0.7} r={34} stroke={AMB} strokeWidth={5} fill="none" strokeDasharray="8 8" />
    <Label x={w * 0.61} y={h * 0.7} w={w} color={AMB}>jempol menekan Konfirmasi</Label>
    <Label x={w * 0.61} y={h * 0.3} w={w}>lokasi lain dari Satria, latar berbeda</Label>
  </g>
);

export const penutupPin = (w: number, h: number) => (
  <g>
    {Sidewalk(w, h, 0.6, 0.4)}
    <circle cx={w * 0.5} cy={h * 0.66} r={42} stroke={AMB} strokeWidth={5} fill="none" strokeDasharray="10 8" />
    <Label x={w * 0.54} y={h * 0.62} w={w} color={AMB}>pin laporan muncul di titik ini</Label>
    <Label x={w * 0.05} y={h * 0.2} w={w}>sudut sama dengan shot pembuka 1.2</Label>
  </g>
);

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
