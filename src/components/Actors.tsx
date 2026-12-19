// Aktor motion graphic di atas foto sekitar ITB. Semua digambar dalam satuan
// tinggi badan 100 (kaki di y = 0), lalu diskalakan sesuai kedalaman foto.
import React from 'react';
import { FONT } from '../theme';

const INK = '#111111';
const SKIN = '#C98E5B';
const SKIN_DARK = '#A8713F';
const HAIR = '#1E1A17';

export type Look = {
  shirt: string;
  pants: string;
  shoe?: string;
  hair?: string;
  hijab?: string;
  backpack?: string;
  bag?: string;
};

/** Gelapkan warna hex (untuk aktor di adegan malam). */
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * k), g = Math.round(((n >> 8) & 255) * k), b = Math.round((n & 255) * k);
  return `rgb(${r},${g},${b})`;
};

let uid = 0;
const useUid = (p: string) => React.useMemo(() => `${p}${++uid}`, [p]);

/** Garis tebal bertepi tinta (dua goresan bertumpuk). */
const Limb: React.FC<{ x1: number; y1: number; x2: number; y2: number; w: number; color: string; ink?: string }> = ({ x1, y1, x2, y2, w, color, ink = INK }) => (
  <>
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={ink} strokeWidth={w + 2} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={w} strokeLinecap="round" />
  </>
);

/** Tepi putih ala stiker dan bayangan kontak di tanah, dipakai semua aktor. */
const StickerDefs: React.FC<{ id: string; edge: string }> = ({ id, edge }) => (
  <defs>
    <filter id={`${id}s`} x="-30%" y="-30%" width="160%" height="160%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={1.3} result="d" />
      <feFlood floodColor={edge} />
      <feComposite in2="d" operator="in" result="o" />
      <feMerge>
        <feMergeNode in="o" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id={`${id}b`} x="-50%" y="-200%" width="200%" height="500%">
      <feGaussianBlur stdDeviation={2.2} />
    </filter>
  </defs>
);

type Placed = {
  /** Posisi kaki di koordinat induk (piksel foto). */
  x: number;
  y: number;
  /** Tinggi badan dalam piksel. */
  h: number;
  /** Cermin horizontal. */
  flip?: boolean;
  night?: boolean;
  style?: React.CSSProperties;
};

/** Bungkus SVG berukuran tetap: satuan aktor 100 = tinggi h piksel. */
const Stage: React.FC<Placed & { id: string; w?: number; children: React.ReactNode; under?: React.ReactNode; shadowW?: number }> = ({ x, y, h, flip, night, style, id, w = 120, children, under, shadowW = 30 }) => {
  const k = h / 100;
  const W = w * k, H = 150 * k;
  return (
    <svg width={W} height={H} viewBox={`${-w / 2} -125 ${w} 150`} style={{ position: 'absolute', left: x - W / 2, top: y - (125 / 150) * H, overflow: 'visible', ...style }}>
      <StickerDefs id={id} edge={night ? 'rgba(255,255,255,0.45)' : '#FFFFFF'} />
      <ellipse cx={0} cy={0.5} rx={shadowW} ry={4} fill="rgba(0,0,0,0.38)" filter={`url(#${id}b)`} />
      {under}
      <g filter={`url(#${id}s)`} transform={flip ? 'scale(-1 1)' : undefined}>{children}</g>
    </svg>
  );
};

type WalkerProps = Placed & {
  look: Look;
  /** Fase langkah dalam radian (bertambah saat berjalan). */
  phase: number;
  /** 0 = diam, 1 = berjalan penuh. */
  walk?: number;
  cane?: boolean;
  phone?: boolean;
};

/** Pejalan kaki dilihat dari belakang (berjalan menjauhi kamera). */
export const BackWalker: React.FC<WalkerProps> = (p) => {
  const id = useUid('bw');
  const { look, phase, walk = 1, cane, phone, night } = p;
  const c = (hex: string) => (night ? shade(hex, 0.42) : hex);
  const s = Math.sin(phase) * walk;
  const sway = s * 1.3;
  const bob = walk * 1.1 * (1 - Math.cos(2 * phase)) * 0.5;
  const liftL = Math.max(0, s) * 5.5;
  const liftR = Math.max(0, -s) * 5.5;
  const footL = { x: -6 + liftL * 0.25, y: -liftL };
  const footR = { x: 6 - liftR * 0.25, y: -liftR };
  const hipY = -46 + bob;
  const shY = -81 + bob;
  const headY = -91.5 + bob;
  const armSwing = -s * 2.4;
  // Ujung tongkat menyapu kiri kanan, sedikit di depan kaki (lebih tinggi di gambar).
  const tipX = 30 * Math.sin(phase * 1.0) * Math.max(0.35, walk);
  const tipY = -33;
  const hand = { x: 13 + sway, y: -57 + bob };
  const shoe = c(look.shoe ?? '#2B2B2B');
  const under = (
    <>
      {phone ? (
        <g style={{ mixBlendMode: 'screen' }}>
          <defs>
            <radialGradient id={`${id}l`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF1C4" stopOpacity={0.95} />
              <stop offset="60%" stopColor="#FFD77A" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#FFD77A" stopOpacity={0} />
            </radialGradient>
            <linearGradient id={`${id}g`} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#FFF1C4" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#FFF1C4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon points={`${10 + sway},-60 ${-30 + sway},-40 ${46 + sway},-40`} fill={`url(#${id}g)`} />
          <ellipse cx={8 + sway} cy={-38} rx={58} ry={15} fill={`url(#${id}l)`} />
          <ellipse cx={8 + sway} cy={-38} rx={26} ry={7} fill="#FFF6D8" opacity={0.55} />
        </g>
      ) : null}
    </>
  );
  return (
    <Stage {...p} id={id} under={under}>
      {cane ? (
        <g>
          <Limb x1={hand.x} y1={hand.y} x2={tipX} y2={tipY} w={2.3} color="#F7F7F7" />
          <line x1={tipX} y1={tipY} x2={tipX + (hand.x - tipX) * 0.1} y2={tipY + (hand.y - tipY) * 0.1} stroke="#D64545" strokeWidth={2.3} strokeLinecap="round" />
          <line x1={tipX + (hand.x - tipX) * 0.18} y1={tipY + (hand.y - tipY) * 0.18} x2={tipX + (hand.x - tipX) * 0.27} y2={tipY + (hand.y - tipY) * 0.27} stroke="#D64545" strokeWidth={2.3} />
          <circle cx={tipX} cy={tipY} r={1.6} fill={INK} />
          <ellipse cx={tipX} cy={tipY + 0.6} rx={4} ry={1} fill="rgba(0,0,0,0.3)" />
        </g>
      ) : null}
      {/* kaki */}
      <Limb x1={-5 + sway * 0.4} y1={hipY} x2={footL.x} y2={footL.y - 3} w={8} color={c(look.pants)} />
      <Limb x1={5 + sway * 0.4} y1={hipY} x2={footR.x} y2={footR.y - 3} w={8} color={c(look.pants)} />
      {[footL, footR].map((f, i) => {
        const lift = i === 0 ? liftL : liftR;
        return (
          <g key={i}>
            <rect x={f.x - 4.6} y={f.y - 4} width={9.2} height={5.2} rx={2.4} fill={shoe} stroke={INK} strokeWidth={1} />
            {lift > 1.2 ? <rect x={f.x - 3.8} y={f.y - 0.8} width={7.6} height={1.6} rx={0.8} fill={night ? '#777' : '#E9E2D3'} /> : null}
          </g>
        );
      })}
      {/* badan */}
      <path d={`M ${-14 + sway} ${shY + 4} Q ${-14.5 + sway} ${shY - 1.5} ${-8 + sway} ${shY - 2.5} L ${8 + sway} ${shY - 2.5} Q ${14.5 + sway} ${shY - 1.5} ${14 + sway} ${shY + 4} Q ${12.5 + sway * 0.7} ${hipY - 12} ${12 + sway * 0.6} ${hipY + 1} L ${-12 + sway * 0.6} ${hipY + 1} Q ${-12.5 + sway * 0.7} ${hipY - 12} ${-14 + sway} ${shY + 4} Z`} fill={c(look.shirt)} stroke={INK} strokeWidth={1} strokeLinejoin="round" />
      <path d={`M ${6 + sway} ${shY - 1.5} Q ${13 + sway} ${shY} ${13 + sway} ${shY + 6} Q ${11.5 + sway * 0.7} ${hipY - 12} ${11 + sway * 0.6} ${hipY} L ${7 + sway * 0.6} ${hipY} Q ${9 + sway} ${hipY - 14} ${6 + sway} ${shY - 1.5} Z`} fill="rgba(0,0,0,0.13)" />
      {/* lengan */}
      <Limb x1={-13.5 + sway} y1={shY + 1} x2={-16 + sway} y2={-56 + bob + armSwing} w={5.2} color={c(look.shirt)} />
      <circle cx={-16 + sway} cy={-55 + bob + armSwing} r={2.6} fill={c(SKIN)} stroke={INK} strokeWidth={0.9} />
      {cane || phone ? (
        <>
          <Limb x1={13.5 + sway} y1={shY + 1} x2={hand.x} y2={hand.y} w={5.2} color={c(look.shirt)} />
          <circle cx={hand.x} cy={hand.y + 1} r={2.6} fill={c(SKIN)} stroke={INK} strokeWidth={0.9} />
        </>
      ) : (
        <>
          <Limb x1={13.5 + sway} y1={shY + 1} x2={16 + sway} y2={-56 + bob - armSwing} w={5.2} color={c(look.shirt)} />
          <circle cx={16 + sway} cy={-55 + bob - armSwing} r={2.6} fill={c(SKIN)} stroke={INK} strokeWidth={0.9} />
        </>
      )}
      {look.backpack ? (
        <g>
          <line x1={-8 + sway} y1={shY - 1} x2={-9 + sway} y2={shY + 8} stroke={INK} strokeWidth={2.2} />
          <line x1={8 + sway} y1={shY - 1} x2={9 + sway} y2={shY + 8} stroke={INK} strokeWidth={2.2} />
          <rect x={-10.5 + sway} y={shY + 3} width={21} height={26} rx={5} fill={c(look.backpack)} stroke={INK} strokeWidth={1} />
          <rect x={-7 + sway} y={shY + 16} width={14} height={9} rx={3} fill={c(shade(look.backpack, 0.8))} stroke={INK} strokeWidth={0.8} />
        </g>
      ) : null}
      {look.bag ? <rect x={-20 + sway} y={-62 + bob} width={9} height={13} rx={2} fill={c(look.bag)} stroke={INK} strokeWidth={1} /> : null}
      {/* kepala */}
      <rect x={-3 + sway} y={headY + 5} width={6} height={6} fill={c(SKIN_DARK)} />
      {look.hijab ? (
        <>
          <path d={`M ${-9 + sway} ${headY - 1} Q ${sway} ${headY - 12.5} ${9 + sway} ${headY - 1} Q ${11 + sway} ${headY + 6} ${16 + sway} ${shY + 6} Q ${8 + sway} ${shY + 14} ${sway} ${shY + 20} Q ${-8 + sway} ${shY + 14} ${-16 + sway} ${shY + 6} Q ${-11 + sway} ${headY + 6} ${-9 + sway} ${headY - 1} Z`} fill={c(look.hijab)} stroke={INK} strokeWidth={1} strokeLinejoin="round" />
          <path d={`M ${-3 + sway} ${headY + 4} Q ${-1 + sway} ${shY + 8} ${sway} ${shY + 17}`} stroke="rgba(0,0,0,0.25)" strokeWidth={1.2} fill="none" />
          <path d={`M ${-5 + sway} ${headY - 7} Q ${sway} ${headY - 9.5} ${5 + sway} ${headY - 7}`} stroke="rgba(255,255,255,0.3)" strokeWidth={1.4} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx={-8.3 + sway} cy={headY + 0.5} rx={1.8} ry={2.6} fill={c(SKIN)} stroke={INK} strokeWidth={0.8} />
          <ellipse cx={8.3 + sway} cy={headY + 0.5} rx={1.8} ry={2.6} fill={c(SKIN)} stroke={INK} strokeWidth={0.8} />
          <circle cx={sway} cy={headY} r={8.4} fill={c(SKIN)} stroke={INK} strokeWidth={1} />
          <path d={`M ${-8.4 + sway} ${headY + 0.5} A 8.4 8.4 0 1 1 ${8.4 + sway} ${headY + 0.5} Q ${7 + sway} ${headY + 5.5} ${4 + sway} ${headY + 6} Q ${sway} ${headY + 4.6} ${-4 + sway} ${headY + 6} Q ${-7 + sway} ${headY + 5.5} ${-8.4 + sway} ${headY + 0.5} Z`} fill={c(look.hair ?? HAIR)} stroke={INK} strokeWidth={1} strokeLinejoin="round" />
          <path d={`M ${-4.5 + sway} ${headY - 6} Q ${sway} ${headY - 8.2} ${4.5 + sway} ${headY - 6}`} stroke="rgba(255,255,255,0.28)" strokeWidth={1.4} fill="none" strokeLinecap="round" />
          {cane ? (
            <>
              <line x1={-8.2 + sway} y1={headY - 0.5} x2={-6 + sway} y2={headY - 1.5} stroke="#000" strokeWidth={1.1} />
              <line x1={8.2 + sway} y1={headY - 0.5} x2={6 + sway} y2={headY - 1.5} stroke="#000" strokeWidth={1.1} />
            </>
          ) : null}
        </>
      )}
    </Stage>
  );
};

/** Pengguna kursi roda dilihat dari samping, menghadap kanan. */
export const WheelchairSide: React.FC<Placed & { look: Look; dist: number; push: number }> = (p) => {
  const id = useUid('wc');
  const { look, dist, push, night } = p;
  const c = (hex: string) => (night ? shade(hex, 0.42) : hex);
  // Satuan: roda belakang jari-jari 17 (tinggi badan duduk sekitar 72).
  const R = 17;
  const ang = dist / R;
  const wheel = { x: -2, y: -R };
  const spokes = Array.from({ length: 8 }, (_, i) => ang + (i * Math.PI) / 4);
  // Tangan mendorong pelek dari atas-belakang ke depan, lalu kembali.
  const cyc = push - Math.floor(push);
  const a = cyc < 0.6 ? -2.4 + (cyc / 0.6) * 1.5 : -0.9 - ((cyc - 0.6) / 0.4) * 1.5;
  const lift = cyc < 0.6 ? 0 : Math.sin(((cyc - 0.6) / 0.4) * Math.PI) * 4;
  const hand = { x: wheel.x + 14.5 * Math.cos(a), y: wheel.y + 14.5 * Math.sin(a) - lift };
  const sh = { x: -3, y: -58 };
  // Siku dari dua ruas lengan 13 + 13.
  const dx = hand.x - sh.x, dy = hand.y - sh.y;
  const d = Math.min(25.5, Math.hypot(dx, dy));
  const mid = { x: sh.x + dx / 2, y: sh.y + dy / 2 };
  const off = Math.sqrt(Math.max(0, 13 * 13 - (d / 2) ** 2));
  const elbow = { x: mid.x - (dy / Math.hypot(dx, dy)) * off * -1, y: mid.y + (dx / Math.hypot(dx, dy)) * off * -1 };
  const frame = night ? '#3A3A3A' : '#2B2B2B';
  return (
    <Stage {...p} id={id} w={110} shadowW={30}>
      {/* rangka dan sandaran */}
      <Limb x1={-6} y1={-28} x2={-10} y2={-58} w={2.4} color={frame} />
      <Limb x1={-10} y1={-58} x2={-17} y2={-57} w={2.2} color={frame} />
      <Limb x1={-6} y1={-28} x2={20} y2={-28} w={2.4} color={frame} />
      <Limb x1={20} y1={-28} x2={24} y2={-7} w={2.2} color={frame} />
      <Limb x1={20} y1={-28} x2={29} y2={-9} w={2.2} color={frame} />
      <rect x={26} y={-10} width={10} height={2.6} rx={1} fill={frame} stroke={INK} strokeWidth={0.6} />
      <circle cx={24} cy={-4.5} r={4.5} fill="#222" stroke={INK} strokeWidth={1} />
      <circle cx={24} cy={-4.5} r={1.4} fill="#888" />
      {/* orang */}
      <Limb x1={1} y1={-32} x2={20} y2={-33} w={9} color={c(look.pants)} />
      <Limb x1={20} y1={-33} x2={27} y2={-13} w={7.5} color={c(look.pants)} />
      <rect x={24} y={-15} width={12} height={5.5} rx={2.6} fill={c(look.shoe ?? '#2B2B2B')} stroke={INK} strokeWidth={1} />
      <path d="M -9 -60 Q -11 -42 -5 -30 L 8 -30 Q 9 -46 4 -60 Z" fill={c(look.shirt)} stroke={INK} strokeWidth={1} strokeLinejoin="round" />
      <rect x={-3.4} y={-65} width={6} height={6} fill={c(SKIN_DARK)} />
      <circle cx={-1} cy={-70} r={7.6} fill={c(SKIN)} stroke={INK} strokeWidth={1} />
      <path d="M -8.6 -70.5 Q -8.4 -79 -0.5 -78.6 Q 6.6 -78.4 7 -72 Q 3 -74.5 -2 -73.5 Q -5 -72.5 -5.6 -68 Z" fill={c(look.hair ?? HAIR)} stroke={INK} strokeWidth={0.8} />
      <circle cx={4.2} cy={-70.2} r={0.9} fill={INK} />
      {/* roda belakang di depan badan */}
      <circle cx={wheel.x} cy={wheel.y} r={R} fill="none" stroke={INK} strokeWidth={3.6} />
      <circle cx={wheel.x} cy={wheel.y} r={R} fill="none" stroke="#3B3B3B" strokeWidth={2.2} />
      <circle cx={wheel.x} cy={wheel.y} r={14.5} fill="none" stroke="#9AA3AD" strokeWidth={1.1} />
      {spokes.map((t, i) => (
        <line key={i} x1={wheel.x} y1={wheel.y} x2={wheel.x + 15.5 * Math.cos(t)} y2={wheel.y + 15.5 * Math.sin(t)} stroke="#B9C0C7" strokeWidth={0.7} />
      ))}
      <circle cx={wheel.x} cy={wheel.y} r={2.2} fill="#666" stroke={INK} strokeWidth={0.8} />
      {/* lengan mendorong */}
      <Limb x1={sh.x} y1={sh.y} x2={elbow.x} y2={elbow.y} w={5} color={c(look.shirt)} />
      <Limb x1={elbow.x} y1={elbow.y} x2={hand.x} y2={hand.y} w={4.4} color={c(SKIN)} />
      <circle cx={hand.x} cy={hand.y} r={2.4} fill={c(SKIN)} stroke={INK} strokeWidth={0.8} />
    </Stage>
  );
};

/** Skuter parkir dilihat dari belakang. */
export const ScooterBack: React.FC<Placed & { body?: string }> = (p) => {
  const id = useUid('sc');
  const body = p.body ?? '#E4E7EB';
  return (
    <Stage {...p} id={id} w={110} shadowW={26}>
      {/* setang dan spion */}
      <Limb x1={-22} y1={-98} x2={-31} y2={-114} w={1.4} color="#333" />
      <Limb x1={22} y1={-98} x2={31} y2={-114} w={1.4} color="#333" />
      <ellipse cx={-32} cy={-116} rx={5.5} ry={3.6} fill="#2B2B2B" stroke={INK} strokeWidth={1} />
      <ellipse cx={32} cy={-116} rx={5.5} ry={3.6} fill="#2B2B2B" stroke={INK} strokeWidth={1} />
      <Limb x1={-30} y1={-97} x2={30} y2={-97} w={3.2} color="#2B2B2B" />
      <rect x={-12} y={-103} width={24} height={10} rx={4} fill={body} stroke={INK} strokeWidth={1} />
      {/* ban */}
      <rect x={-7.5} y={-34} width={15} height={34} rx={6} fill="#1C1C1C" stroke={INK} strokeWidth={1} />
      {/* bodi belakang */}
      <path d="M -24 -78 Q -27 -48 -14 -34 L 14 -34 Q 27 -48 24 -78 Z" fill={body} stroke={INK} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M -24 -60 Q -20 -46 -12 -40 L 12 -40 Q 20 -46 24 -60 Z" fill="#2E3A48" stroke={INK} strokeWidth={0.8} />
      <rect x={-12} y={-66} width={24} height={7} rx={3} fill="#D64545" stroke={INK} strokeWidth={1} />
      <rect x={-9} y={-50} width={18} height={8} rx={1.4} fill="#FAFAFA" stroke={INK} strokeWidth={0.8} />
      {/* jok */}
      <path d="M -21 -80 Q -20 -88 0 -88 Q 20 -88 21 -80 Z" fill="#1E1E1E" stroke={INK} strokeWidth={1} />
      <rect x={-23} y={-81} width={46} height={4} rx={2} fill="#2B2B2B" stroke={INK} strokeWidth={0.8} />
    </Stage>
  );
};

/** Gelembung tanda seru atau tanya di atas kepala aktor. */
export const Emote: React.FC<{ x: number; y: number; size: number; p: number; mark?: string }> = ({ x, y, size, p, mark = '!' }) => {
  if (p <= 0) return null;
  const s = Math.min(1.15, p * 1.15) - Math.max(0, p - 0.87);
  return (
    <div style={{ position: 'absolute', left: x - size / 2, top: y - size, width: size, height: size, scale: String(s), transformOrigin: '50% 100%' }}>
      <svg width={size} height={size} viewBox="0 0 40 40">
        <path d="M 20 38 L 15 31 A 15 15 0 1 1 25 31 Z" fill="#F5A30F" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <text x={20} y={24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} fill={INK}>{mark}</text>
      </svg>
    </div>
  );
};

/**
 * Jalan lurus menjauhi kamera dengan perspektif satu titik. `u` = jarak tempuh 0..1.
 * Posisi kaki bergerak menuju titik hilang dan tinggi badan mengecil seperti di foto.
 */
export const perspective = (from: { x: number; y: number; h: number }, to: { x: number; y: number }, horizonY: number, u: number) => {
  const z1 = (from.y - horizonY) / (to.y - horizonY);
  const z = 1 + (z1 - 1) * u;
  const xv = (to.x * z1 - from.x) / (z1 - 1);
  return { x: xv + (from.x - xv) / z, y: horizonY + (from.y - horizonY) / z, h: from.h / z };
};

/** Garis putus-putus amber yang tergambar mengelilingi hambatan (koordinat foto). */
export const HazardOutline: React.FC<{ d: string; p: number; t: number; width?: number }> = ({ d, p, t, width = 8 }) => {
  if (p <= 0) return null;
  return (
    <svg style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }} width={1} height={1}>
      <path d={d} fill="rgba(245,163,15,0.12)" opacity={Math.min(1, p * 1.4)} />
      <path d={d} fill="none" stroke="#111" strokeWidth={width + 5} strokeDasharray={`${width * 3} ${width * 2}`} strokeLinejoin="round" strokeDashoffset={-t * width * 9} style={{ opacity: Math.min(1, p * 1.4) }} />
      <path d={d} fill="none" stroke="#F5A30F" strokeWidth={width} strokeDasharray={`${width * 3} ${width * 2}`} strokeLinejoin="round" strokeDashoffset={-t * width * 9} style={{ opacity: Math.min(1, p * 1.4) }} />
    </svg>
  );
};
