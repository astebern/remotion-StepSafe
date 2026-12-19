// Foto sekitar ITB dengan gerak kamera halus. Anak komponen digambar di koordinat
// piksel foto, jadi aktor ikut bergerak bersama kamera.
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../theme';

export type CamKey = { t: number; cx: number; cy: number; zw: number };

const EASE = Easing.bezier(0.45, 0, 0.25, 1);

/** Posisi kamera (pusat dan lebar jendela dalam piksel foto) pada detik t. */
export const camAt = (keys: CamKey[], t: number) => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const e = EASE((t - a.t) / (b.t - a.t));
      return { t, cx: a.cx + (b.cx - a.cx) * e, cy: a.cy + (b.cy - a.cy) * e, zw: a.zw + (b.zw - a.zw) * e };
    }
  }
  return keys[keys.length - 1];
};

type Props = {
  /** Nama berkas di public/itb. */
  src: string;
  w: number;
  h: number;
  cam: CamKey[];
  /** Detik ke-0 kamera (untuk scene yang dipotong di tengah). */
  t0?: number;
  /** Bekukan waktu kamera dan aktor di detik ini (untuk efek freeze). */
  freezeAt?: number;
  filter?: string;
  children?: (t: number) => React.ReactNode;
};

export const PhotoShot: React.FC<Props> = ({ src, w, h, cam, t0 = 0, freezeAt, filter, children }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  let t = t0 + frame / fps;
  if (freezeAt !== undefined) t = Math.min(t, freezeAt);
  const c = camAt(cam, t);
  const k = width / c.zw;
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#111' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: h, transformOrigin: '0 0', transform: `translate(${width / 2 - c.cx * k}px, ${height / 2 - c.cy * k}px) scale(${k})`, filter }}>
        <Img src={staticFile(`itb/${src}`)} style={{ position: 'absolute', left: 0, top: 0, width: w, height: h }} />
        {children ? children(t) : null}
      </div>
    </AbsoluteFill>
  );
};

/** Butiran film dan vinyet tipis agar semua foto terasa satu gaya. */
export const FilmLook: React.FC<{ vignette?: number }> = ({ vignette = 0.42 }) => {
  const frame = useCurrentFrame();
  const seed = (frame * 7) % 97;
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 48%, rgba(17,17,17,0) 52%, rgba(17,17,17,${vignette}) 100%)` }} />
      <AbsoluteFill style={{ opacity: 0.11, mixBlendMode: 'overlay' }}>
        <svg width="100%" height="100%">
          <filter id={`grain${seed}`}>
            <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={seed} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
        </svg>
      </AbsoluteFill>
    </>
  );
};

/** Label lokasi kecil di kiri bawah. */
export const PlaceTag: React.FC<{ text: string; p: number }> = ({ text, p }) => (
  <div style={{ position: 'absolute', left: 72, bottom: 64, opacity: p, translate: `${(1 - p) * -24}px 0px`, display: 'flex', alignItems: 'center', gap: 14, fontFamily: FONT, fontWeight: 700, fontSize: 30, color: '#FFF6E5', textShadow: '0 2px 12px rgba(0,0,0,0.6)' }}>
    <svg width={26} height={34} viewBox="0 0 46 60"><path d="M23 58 C8 39 3 31 3 21 a20 20 0 1 1 40 0 C43 31 38 39 23 58 Z" fill="#F5A30F" stroke="#111" strokeWidth={4} /><circle cx={23} cy={21} r={8} fill="#fff" stroke="#111" strokeWidth={4} /></svg>
    {text}
  </div>
);

export const interp = (t: number, a: number[], b: number[]) => interpolate(t, a, b, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
