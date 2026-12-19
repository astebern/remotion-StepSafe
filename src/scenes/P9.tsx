import React from 'react';
import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card } from '../components/Brutal';
import { Logo } from '../components/Logo';
import { ShootPlaceholder } from '../components/Placeholder';
import { VoNote } from '../components/VoNote';
import { talkingHead } from '../sketches';
import { GaneshaScene } from '../components/Ganesha';
import { camAt, CamKey, FilmLook, PhotoShot } from '../components/PhotoShot';
import { C, FONT, MONO } from '../theme';

/** Kamera di trotoar Jl. Ganesha, sama dengan hambatan Jalur terhalang di pembuka. */
const CAM: CamKey[] = [{ t: 0, cx: 1000, cy: 2260, zw: 1920 }, { t: 3.3, cx: 1080, cy: 2230, zw: 1720 }];
/** Titik pin (piksel foto): di depan skuter tengah. */
const PIN = { x: 1450, y: 2500 };
const FREEZE_AT = 2.0;

/** 9.1 Kembali ke trotoar tadi */
export const S9_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const fz = FREEZE_AT * fps;
  const frozen = prog(frame, fz, fz + 0.6 * fps);
  const flash = interpolate(frame, [fz, fz + 2, fz + 10], [0, 0.75, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const push = interpolate(frame, [fz, 10 * fps], [1, 1.08], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const drop = pop(frame, fps, fz + 0.3 * fps, 11);
  const card = pop(frame, fps, fz + 1.0 * fps);
  const textIn = (FREEZE_AT + 2.4) * fps;
  // Posisi pin di layar saat kamera dibekukan, untuk titik pusat dorongan kamera.
  const c = camAt(CAM, FREEZE_AT);
  const k = width / c.zw;
  const pinScreen = { x: width / 2 + (PIN.x - c.cx) * k, y: height / 2 + (PIN.y - c.cy) * k };
  return (
    <AbsoluteFill style={{ backgroundColor: C.ink }}>
      <div style={{ position: 'absolute', inset: 0, scale: String(push), transformOrigin: `${pinScreen.x}px ${pinScreen.y}px`, filter: `saturate(${1 - 0.3 * frozen}) brightness(${1 - 0.08 * frozen})` }}>
        <PhotoShot src="ganesha.jpg" w={1920} h={3412} cam={CAM} freezeAt={FREEZE_AT}>
          {(t) => (
            <>
              <GaneshaScene t={t} walker={false} />
              <div style={{ position: 'absolute', left: PIN.x - 70, top: PIN.y - 180 + (1 - drop) * -420, opacity: Math.min(1, drop * 2) }}>
                <svg width={140} height={180} viewBox="0 0 46 60"><path d="M23 58 C8 39 3 31 3 21 a20 20 0 1 1 40 0 C43 31 38 39 23 58 Z" fill={C.amber} stroke={C.ink} strokeWidth={3} /><circle cx={23} cy={21} r={8} fill="#fff" stroke={C.ink} strokeWidth={3} /></svg>
              </div>
            </>
          )}
        </PhotoShot>
        <FilmLook />
      </div>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(17,17,17,0.72) 0%, rgba(17,17,17,0.25) 34%, rgba(17,17,17,0) 52%)', opacity: frozen }} />
      <AbsoluteFill style={{ backgroundColor: '#FFFFFF', opacity: flash }} />
      <div style={{ position: 'absolute', left: 150, top: 560, width: 560, opacity: card, translate: `${(1 - card) * 40}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: '18px 24px' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.success }}>✓ TERVERIFIKASI · 2/2</div>
          <div style={{ fontSize: 40, fontWeight: 800, marginTop: 2 }}>Jalur terhalang</div>
          <div style={{ fontSize: 24, color: C.muted, marginTop: 4 }}>Keparahan 4 · hambatan disabilitas · berlaku 7 hari</div>
        </Card>
      </div>
      <Interactive.Div
        name="Kalimat penutup"
        style={{
          position: 'absolute', left: 120, top: 96, width: 1150, fontFamily: FONT, fontWeight: 800, fontSize: 78, lineHeight: 1.1, color: '#FFF6E5',
          textShadow: '0 4px 24px rgba(0,0,0,0.6)',
          opacity: interpolate(frame, [textIn, textIn + 0.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          translate: interpolate(frame, [textIn, textIn + 0.8 * fps], ['0px 30px', '0px 0px'], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }),
        }}
      >
        Satu laporan. Satu trotoar jadi lebih jelas.
      </Interactive.Div>
      <VoNote who="Satria" text="menutup cerita di trotoar yang sama dengan pembuka" />
    </AbsoluteFill>
  );
};

const CONTRIB = [
  { who: 'Evan Nathanael Tanuri', role: 'Backend & Bisnis (TST)', id: 'th-9-2-evan', items: ['DDD dan makalah Tugas 1', 'Core service, PostgreSQL, JWT dan API key', 'Docker di STB dan Cloudflare Tunnel', 'Layanan integrasi, failover, CI/CD'] },
  { who: 'Satria Guna Darma', role: 'Mobile Developer (PWAM)', id: 'th-9-satria', items: ['Desain UI/UX dan sembilan layar', 'Navigasi, state, form, ApiService', 'Integrasi API dan penanganan error', '171 test Jest, APK rilis, branding'] },
];

const LINKS = ['github.com/evantanuri/StepSafe', 'stepsafe.stei.fun/api/docs', 'stepsafe-int.stei.fun/api/docs', 'APK rilis: tautan di deskripsi video'];

/** 9.2 Siapa mengerjakan apa */
export const S9_2: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={9 * fps} name="Kontribusi">
        <Contributions />
      </Sequence>
      <Sequence from={9 * fps} name="End card">
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};

const Contributions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Backdrop>
      {CONTRIB.map((c, i) => {
        const p = pop(frame, fps, i * 6);
        return (
          <div key={c.who} style={{ position: 'absolute', left: 80 + i * 900, top: 150, width: 860, opacity: p, translate: `0px ${(1 - p) * 40}px`, fontFamily: FONT }}>
            <div style={{ position: 'relative', height: 430, border: `6px solid ${C.ink}`, borderRadius: 28, overflow: 'hidden', boxShadow: `12px 12px 0 ${C.ink}` }}>
              <ShootPlaceholder id={c.id} kind="talking" width={848} height={418} sketch={talkingHead('center')} title={`${c.who.split(' ')[0]}: kontribusi dan penutup`} infoPos="top" />
            </div>
            <Card style={{ marginTop: 26, padding: '16px 24px' }}>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{c.who}</div>
              <div style={{ fontSize: 24, color: C.muted }}>{c.role}</div>
              {c.items.map((it, j) => {
                const q = pop(frame, fps, (1 + j * 0.6 + i * 0.3) * fps);
                return <div key={it} style={{ fontSize: 26, marginTop: 6, opacity: q }}>• {it}</div>;
              })}
            </Card>
          </div>
        );
      })}
    </Backdrop>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Backdrop tone="navy">
      <div style={{ position: 'absolute', left: 160, top: 250 }}>
        <Logo width={300} hopFrom={0} />
      </div>
      <div style={{ position: 'absolute', left: 540, top: 250, fontFamily: FONT, color: C.cream }}>
        <div style={{ fontSize: 120, fontWeight: 800, lineHeight: 1, opacity: pop(frame, fps, 10) }}>StepSafe</div>
        <div style={{ fontSize: 44, color: C.amber, marginTop: 10, opacity: pop(frame, fps, 16) }}>Step out · Stay safe</div>
        <div style={{ marginTop: 40 }}>
          {LINKS.map((l, i) => {
            const p = pop(frame, fps, 22 + i * 5);
            return <div key={l} style={{ fontFamily: MONO, fontSize: 34, marginTop: 12, opacity: p, translate: `${(1 - p) * 30}px 0px` }}>→ {l}</div>;
          })}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 160, right: 160, bottom: 110, fontFamily: FONT, color: C.cream, opacity: pop(frame, fps, 45) }}>
        <div style={{ fontSize: 30, fontWeight: 700 }}>K01 · II3160 Teknologi Sistem Terintegrasi × II3140 Pengembangan Aplikasi Web dan Mobile · STEI ITB 2026</div>
        <div style={{ fontSize: 22, opacity: 0.75, marginTop: 8 }}>Data: Open-Meteo · © OpenStreetMap contributors · CuliNear (K02 The Deadliners) · BerangkatPas (K02)</div>
        <div style={{ fontSize: 22, opacity: 0.75, marginTop: 4 }}>Foto kampus ITB: A2613, Wikimedia Commons, CC BY-SA 4.0 (dipotong dan diwarnai ulang)</div>
      </div>
    </Backdrop>
  );
};
