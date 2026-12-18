// Panggung untuk scene alur aplikasi, mengikuti gaya scene flow video MuaraNadi:
// layar aplikasi sebagai konten utama di HP 3D, teks singkat di sampingnya,
// dan kotak wajah presenter. Kamera bergerak lewat keyframe `cam`: masuk,
// mendorong ke bagian layar yang sedang dipakai, memiringkan HP saat layar
// berganti, lalu kembali. Elemen UI bisa keluar dari layar (breakout) di momen penting.
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Video } from '@remotion/media';
import { pop, prog } from '../anim';
import { FOOTAGE, footageSrc } from '../footage';
import { SHOW_GUIDES } from '../guides';
import { talkingHeadMini } from '../sketches';
import { C, FONT } from '../theme';
import { Chip } from './Brutal';
import { ShootPlaceholder } from './Placeholder';

export const NATIVE_W = 390;
export const NATIVE_H = 844;

export type Pose = { x: number; y: number; s: number; ry: number; rx: number; rz: number };
/** Keyframe kamera. `t` dalam detik. Properti yang tidak diisi meneruskan nilai keyframe sebelumnya. */
export type CamKey = { t: number } & Partial<Pose>;
export type FlowStep = { at: number; title: string; body?: string; tags?: string[] };
/** Bagian layar (koordinat 390 x 844) yang terangkat keluar dari HP antara `from` dan `to` detik. */
export type Breakout = {
  from: number; to: number; rect: [number, number, number, number];
  dx?: number; dy?: number; z?: number; k?: number; label?: string;
};
export type FaceKey = { t: number; x?: number; y?: number; w?: number };
export type Side = 'left' | 'right';

/** Tinggi layar HP saat skala kamera 1. */
export const SCREEN_H = 800;
const K = SCREEN_H / NATIVE_H;
const SCREEN_W = NATIVE_W * K;
const BEZEL = 14 * K * 1.6;
export const PHONE_W = SCREEN_W + BEZEL * 2;
export const PHONE_H = SCREEN_H + BEZEL * 2;

/** Pose istirahat HP, menghadap sedikit ke arah kolom teks. */
export const REST: Record<Side, Pose> = {
  left: { x: 1150, y: 540, s: 1, ry: -12, rx: 3, rz: 0 },
  right: { x: 770, y: 540, s: 1, ry: 12, rx: 3, rz: 0 },
};

/** Pose dengan titik layar (nx, ny) jatuh di (tx, ty) pada skala s. */
export const focus = (nx: number, ny: number, s: number, tx: number, ty = 540): Pick<Pose, 'x' | 'y' | 's'> => ({
  x: tx - (nx - NATIVE_W / 2) * K * s,
  y: ty - (ny - NATIVE_H / 2) * K * s,
  s,
});

const CAM_EASE = Easing.bezier(0.65, 0, 0.35, 1);
const PROPS: (keyof Pose)[] = ['x', 'y', 's', 'ry', 'rx', 'rz'];

export const poseAt = (keys: CamKey[], t: number, base: Pose): Pose => {
  const full: (Pose & { t: number })[] = [];
  let cur: Pose = { ...base };
  for (const k of [...keys].sort((a, b) => a.t - b.t)) {
    cur = { ...cur, ...Object.fromEntries(Object.entries(k).filter(([, v]) => v !== undefined)) } as Pose;
    full.push({ ...cur, t: k.t });
  }
  if (full.length === 0) return base;
  if (t <= full[0].t) return full[0];
  if (t >= full[full.length - 1].t) return full[full.length - 1];
  let i = 0;
  while (t > full[i + 1].t) i++;
  const a = full[i];
  const b = full[i + 1];
  const e = CAM_EASE((t - a.t) / (b.t - a.t));
  const out = {} as Pose;
  for (const p of PROPS) out[p] = a[p] + (b[p] - a[p]) * e;
  return out;
};

/** Gerak kecil terus-menerus supaya HP tidak terasa ditempel. */
const drift = (t: number): Pose => ({ x: 0, y: Math.sin(t * 1.1) * 5, s: 0, ry: Math.sin(t * 0.7) * 1.6, rx: Math.cos(t * 0.9) * 1.1, rz: Math.sin(t * 0.5) * 0.4 });

type ScreenProps = {
  screen?: React.ReactNode;
  mock?: React.ReactNode;
  recId?: string;
};

/** Isi layar dalam koordinat asli: rekaman APK bila sudah ada, selain itu layar Figma dan mock. */
const ScreenContent: React.FC<ScreenProps> = ({ screen, mock, recId }) => {
  const { fps } = useVideoConfig();
  const rec = recId ? FOOTAGE[recId] : undefined;
  if (rec?.file) {
    return (
      <Video src={staticFile(footageSrc(rec.file))} trimBefore={Math.round((rec.trimBefore ?? 0) * fps)} muted objectFit="cover"
        style={{ position: 'absolute', left: 0, top: 0, width: NATIVE_W, height: NATIVE_H }} />
    );
  }
  return (
    <>
      {screen}
      {mock}
    </>
  );
};

// Setiap lapisan HP adalah elemen datar sendiri dengan transform perspective() yang sama
// (titik asal di tengah HP), tanpa transform-style: preserve-3d. Dengan begitu crossfade
// antarscene (opacity pada induk) tidak merusak komposit 3D saat render.
const PERSP = 2600;
const tf = (p: Pose, tail = '') => `perspective(${PERSP}px) scale(${p.s}) rotateX(${p.rx}deg) rotateY(${p.ry}deg) rotateZ(${p.rz}deg) ${tail}`;

const Phone3D: React.FC<ScreenProps & { pose: Pose; overlay?: React.ReactNode; breakouts?: Breakout[] }> = ({ pose, overlay, breakouts = [], ...screen }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const R = 58 * K * 1.3;
  const recorded = Boolean(screen.recId && FOOTAGE[screen.recId]?.file);
  const live = breakouts.map((b) => {
    const p = prog(frame, b.from * fps, b.from * fps + 14, Easing.bezier(0.2, 1.3, 0.4, 1)) * (1 - prog(frame, b.to * fps - 12, b.to * fps, CAM_EASE));
    return { b, p: Math.max(0, p) };
  });
  const layer = (tail: string): React.CSSProperties => ({
    position: 'absolute', left: pose.x - PHONE_W / 2, top: pose.y - PHONE_H / 2, width: PHONE_W, height: PHONE_H, transformOrigin: '50% 50%', transform: tf(pose, tail),
  });
  return (
    <>
      {/* bayangan tegas dan tebal bodi, dari belakang ke depan */}
      <div style={{ ...layer('translate3d(18px, 18px, -26px)'), borderRadius: R, backgroundImage: 'linear-gradient(rgba(17,17,17,0.9), rgba(17,17,17,0.9))' }} />
      {Array.from({ length: 6 }, (_, j) => {
        const i = 5 - j;
        const c = i % 2 === 1 ? '#383838' : '#222222';
        return <div key={i} style={{ ...layer(`translateZ(${-(i + 1) * 3.2}px)`), borderRadius: R, backgroundImage: `linear-gradient(${c}, ${c})` }} />;
      })}
      <div style={layer('')}>
        <div style={{ position: 'absolute', inset: 0, borderRadius: R, backgroundColor: C.ink }} />
        <div style={{ position: 'absolute', left: BEZEL, top: BEZEL, width: SCREEN_W, height: SCREEN_H, borderRadius: 40 * K * 1.2, overflow: 'hidden', backgroundColor: C.cream }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: NATIVE_W, height: NATIVE_H, scale: String(K), transformOrigin: '0 0' }}>
            <ScreenContent {...screen} />
            {live.map(({ b, p }) => (p > 0.001 ? (
              <div key={`h${b.from}`} style={{ position: 'absolute', left: b.rect[0], top: b.rect[1], width: b.rect[2], height: b.rect[3], borderRadius: 12, backgroundColor: `rgba(17,17,17,${0.28 * p})` }} />
            ) : null))}
            {overlay}
          </div>
          {/* kilau kaca yang ikut berputar */}
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(${115 + pose.ry * 2}deg, rgba(255,255,255,0) 35%, rgba(255,255,255,${0.10 + Math.abs(pose.ry) * 0.004}) 48%, rgba(255,255,255,0) 62%)` }} />
        </div>
        <div style={{ position: 'absolute', left: '50%', top: BEZEL + 10 * K, width: 110 * K, height: 32 * K, marginLeft: -55 * K, borderRadius: 999, backgroundColor: C.ink }} />
      </div>
      {/* breakout: bagian layar yang terangkat keluar dari HP */}
      {live.map(({ b, p }) => {
        if (p <= 0.001) return null;
        const [bx, by, bw, bh] = b.rect;
        const rcx = BEZEL + (bx + bw / 2) * K - PHONE_W / 2;
        const rcy = BEZEL + (by + bh / 2) * K - PHONE_H / 2;
        const k = 1 + ((b.k ?? 1.25) - 1) * p;
        const tail = `translate3d(${rcx + (b.dx ?? 0) * K * p}px, ${rcy + (b.dy ?? 0) * K * p}px, ${(b.z ?? 160) * p}px) rotateY(${-pose.ry * 0.6 * p}deg) scale(${k}) translate(${-rcx}px, ${-rcy}px)`;
        return (
          <div key={`b${b.from}`} style={layer(tail)}>
            <div style={{ position: 'absolute', left: BEZEL + bx * K, top: BEZEL + by * K, width: bw * K, height: bh * K, overflow: 'hidden', borderRadius: 12 * K, border: `${2.5 * p}px solid ${C.ink}`, boxShadow: `${7 * p}px ${7 * p}px 0 ${C.ink}`, backgroundColor: C.cream }}>
              <div style={{ position: 'absolute', left: -bx * K, top: -by * K, width: NATIVE_W, height: NATIVE_H, scale: String(K), transformOrigin: '0 0' }}>
                <ScreenContent {...screen} />
              </div>
            </div>
            {b.label ? (
              <div style={{ position: 'absolute', left: BEZEL + bx * K, top: BEZEL + (by + bh) * K + 12, scale: String(K), transformOrigin: '0 0', opacity: prog(frame, b.from * fps + 8, b.from * fps + 18) }}>
                <Chip size={15} bg={C.amber}>{b.label}</Chip>
              </div>
            ) : null}
          </div>
        );
      })}
      {!recorded && SHOW_GUIDES ? (
        <div style={{ ...layer('translateZ(30px)'), left: pose.x - PHONE_W / 2 - 40, width: PHONE_W + 80 }}>
          <div style={{ position: 'absolute', right: 10, top: 40, rotate: '6deg', whiteSpace: 'nowrap', textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 17, lineHeight: 1.2, color: C.ink, backgroundColor: C.amberSoft, border: `3px dashed ${C.ink}`, borderRadius: 12, padding: '4px 10px' }}>
            LAYAR FIGMA
            <div style={{ fontWeight: 600, fontSize: 13 }}>ganti: {screen.recId ?? 'rekaman APK'}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};

const TextColumn: React.FC<{ role: string; who: string; steps: FlowStep[]; side: Side; hide: number; end: number }> = ({ role, who, steps, side, hide, end }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const left = side === 'left' ? 100 : 1190;
  const head = pop(frame, fps, 4);
  return (
    <div style={{ position: 'absolute', left, top: 168, width: 640, fontFamily: FONT, color: C.ink, opacity: 1 - hide, translate: `${(side === 'left' ? -40 : 40) * hide}px 0px` }}>
      <div style={{ opacity: head, translate: `0px ${(1 - head) * 20}px`, display: 'flex', alignItems: 'center', gap: 16 }}>
        <Chip size={24} bg={C.amber}>{role} · {who}</Chip>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 22, width: 560, opacity: head }}>
        {steps.map((s, i) => {
          const from = s.at;
          const to = i + 1 < steps.length ? steps[i + 1].at : end;
          const f = Math.max(0, Math.min(1, (t - from) / Math.max(0.1, to - from)));
          return (
            <div key={s.title} style={{ flex: 1, height: 14, border: `3px solid ${C.ink}`, borderRadius: 999, backgroundColor: C.card, overflow: 'hidden' }}>
              <div style={{ width: `${f * 100}%`, height: '100%', backgroundColor: t >= to ? C.ink : C.amber }} />
            </div>
          );
        })}
      </div>
      <div style={{ position: 'relative', marginTop: 34, height: 420 }}>
        {steps.map((s, i) => {
          const next = i + 1 < steps.length ? steps[i + 1].at : 1e9;
          const pin = pop(frame, fps, s.at * fps + (i === 0 ? 6 : 0), 18);
          const pout = interpolate(frame, [next * fps - 8, next * fps + 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: CAM_EASE });
          const o = Math.min(1, pin * 1.4) * (1 - pout);
          if (o <= 0.001) return null;
          return (
            <div key={s.title} style={{ position: 'absolute', left: 0, top: 0, width: 640, opacity: o, translate: `0px ${(1 - pin) * 46 - pout * 30}px` }}>
              <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.04, letterSpacing: -0.5 }}>{s.title}</div>
              {s.body ? <div style={{ fontSize: 31, fontWeight: 500, lineHeight: 1.36, color: C.muted, marginTop: 18, maxWidth: 600 }}>{s.body}</div> : null}
              {s.tags?.length ? (
                <div style={{ display: 'flex', gap: 10, marginTop: 20, flexWrap: 'wrap' }}>
                  {s.tags.map((g, j) => {
                    const q = pop(frame, fps, s.at * fps + 10 + j * 4);
                    return <div key={g} style={{ opacity: q, scale: String(0.85 + 0.15 * q) }}><Chip size={22} bg={C.card}>{g}</Chip></div>;
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FaceBox: React.FC<{ id: string; who: string; title: string; notes?: string[]; x: number; y: number; w: number; delay: number }> = ({ id, who, title, notes, x, y, w, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, fps, delay);
  const h = Math.round((w * 9) / 16);
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: p, scale: String(0.85 + 0.15 * p), transformOrigin: '0% 100%' }}>
      <div style={{ position: 'absolute', inset: 0, border: `5px solid ${C.ink}`, borderRadius: 26, overflow: 'hidden', boxShadow: `10px 10px 0 ${C.ink}`, backgroundColor: C.ph }}>
        <ShootPlaceholder id={id} kind="talking" title={title} notes={notes} width={w - 10} height={h - 10} sketch={talkingHeadMini} compact />
      </div>
      <div style={{ position: 'absolute', left: 20, bottom: -22, backgroundColor: C.amber, border: `4px solid ${C.ink}`, borderRadius: 999, padding: '3px 16px', fontFamily: FONT, fontWeight: 800, fontSize: 24 }}>{who}</div>
    </div>
  );
};

type Props = ScreenProps & {
  role: string;
  who: string;
  /** Kunci kotak wajah di footage.ts. */
  faceId: string;
  faceTitle: string;
  faceNotes?: string[];
  /** Posisi kotak wajah dari waktu ke waktu (opsional). */
  face?: FaceKey[];
  tint: string;
  side?: Side;
  steps: FlowStep[];
  cam: CamKey[];
  overlay?: React.ReactNode;
  breakouts?: Breakout[];
  /** Sembunyikan kolom teks di rentang detik ini, misalnya saat panel kode tampil. */
  hideText?: [number, number];
  /** Grafis tambahan di koordinat video, di atas HP. */
  children?: React.ReactNode;
  /** Grafis tambahan di koordinat video, di belakang HP. */
  under?: React.ReactNode;
};

export const FlowStage: React.FC<Props> = ({
  role, who, faceId, faceTitle, faceNotes, face, tint, side = 'left', steps, cam, overlay, breakouts, hideText, children, under, ...screen
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const rest = REST[side];
  const base = poseAt(cam, t, rest);
  // gerak kecil memudar di awal dan akhir scene, supaya pose di sambungan antarscene sama persis
  const env = Math.min(1, t / 1.0, (durationInFrames / fps - t) / 1.0);
  const d0 = drift(t);
  const d: Pose = { x: 0, y: d0.y * env, s: 0, ry: d0.ry * env, rx: d0.rx * env, rz: d0.rz * env };
  const pose: Pose = { x: base.x + d.x, y: base.y + d.y, s: base.s, ry: base.ry + d.ry, rx: base.rx + d.rx, rz: base.rz + d.rz };
  const hide = hideText ? prog(frame, hideText[0] * fps, hideText[0] * fps + 14, CAM_EASE) * (1 - prog(frame, hideText[1] * fps - 14, hideText[1] * fps, CAM_EASE)) : 0;
  const fx0 = side === 'left' ? 100 : 1260;
  const facePose = poseFace(face ?? [], t, { x: fx0, y: 656, w: 560 });
  // latar bergeser berlawanan arah kamera supaya dorongan kamera terasa
  const px = -(base.x - rest.x) * 0.12 + t * 6;
  const py = -(base.y - rest.y) * 0.12;
  const zoom = 44 * (1 + (base.s - 1) * 0.35);
  return (
    <AbsoluteFill style={{ backgroundColor: tint, overflow: 'hidden' }}>
      <AbsoluteFill style={{ backgroundImage: 'radial-gradient(rgba(17,17,17,0.12) 2.2px, transparent 2.6px)', backgroundSize: `${zoom}px ${zoom}px`, backgroundPosition: `${px}px ${py}px` }} />
      <div style={{ position: 'absolute', left: side === 'left' ? 760 : -220, top: -300, width: 1400, height: 1700, rotate: '14deg', translate: `${px * 1.6}px ${py * 1.6}px`, backgroundColor: 'rgba(255,255,255,0.38)', borderLeft: `4px solid rgba(17,17,17,0.08)` }} />
      {under}
      <Phone3D pose={pose} overlay={overlay} breakouts={breakouts} {...screen} />
      <TextColumn role={role} who={who} steps={steps} side={side} hide={hide} end={durationInFrames / fps} />
      <FaceBox id={faceId} who={who} title={faceTitle} notes={faceNotes} x={facePose.x} y={facePose.y} w={facePose.w} delay={10} />
      {children}
    </AbsoluteFill>
  );
};

const poseFace = (keys: FaceKey[], t: number, base: { x: number; y: number; w: number }) => {
  if (keys.length === 0) return base;
  const p = poseAt(keys.map((k) => ({ t: k.t, x: k.x, y: k.y, s: k.w })), t, { x: base.x, y: base.y, s: base.w, ry: 0, rx: 0, rz: 0 });
  return { x: p.x, y: p.y, w: p.s };
};

/** Gambar layar dari public/screens dengan header (dan footer) tetap saat digulir. */
export const ScrollScreen: React.FC<{ src: string; scroll: number; height?: number; headerH?: number; footerFrom?: number; below?: React.ReactNode; belowTop?: number }> = ({
  src, scroll, height = NATIVE_H, headerH = 100, footerFrom, below, belowTop = 0,
}) => {
  const img = staticFile(`screens/${src}`);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: NATIVE_W, height: NATIVE_H, backgroundColor: C.cream, overflow: 'hidden' }}>
      <Img src={img} style={{ position: 'absolute', left: 0, top: -scroll, width: NATIVE_W, height }} />
      {below ? <div style={{ position: 'absolute', left: 0, top: belowTop - scroll, width: NATIVE_W }}>{below}</div> : null}
      <div style={{ position: 'absolute', left: 0, top: 0, width: NATIVE_W, height: headerH, overflow: 'hidden' }}>
        <Img src={img} style={{ position: 'absolute', left: 0, top: 0, width: NATIVE_W, height }} />
      </div>
      {footerFrom !== undefined ? (
        <div style={{ position: 'absolute', left: 0, top: footerFrom, width: NATIVE_W, height: NATIVE_H - footerFrom, overflow: 'hidden' }}>
          <Img src={img} style={{ position: 'absolute', left: 0, top: -footerFrom, width: NATIVE_W, height }} />
        </div>
      ) : null}
    </div>
  );
};
