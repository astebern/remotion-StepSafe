import React from 'react';
import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card } from '../components/Brutal';
import { LowerThird } from '../components/LowerThird';
import { Pip } from '../components/Pip';
import { ShootPlaceholder } from '../components/Placeholder';
import { talkingHead } from '../sketches';
import { C, FONT } from '../theme';

/** 2.1 Satria dan Evan */
export const S2_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = pop(frame, fps, 0);
  const b = pop(frame, fps, 6);
  const panel = (x: number, p: number, dir: number, node: React.ReactNode) => (
    <div style={{ position: 'absolute', left: x, top: 160, width: 860, height: 790, opacity: p, translate: `${(1 - p) * 80 * dir}px 0px` }}>
      <div style={{ position: 'absolute', inset: 0, border: `6px solid ${C.ink}`, borderRadius: 30, overflow: 'hidden', boxShadow: `14px 14px 0 ${C.ink}` }}>{node}</div>
    </div>
  );
  return (
    <Backdrop>
      {panel(80, a, -1,
        <ShootPlaceholder id="th-2-1-satria" kind="talking" width={848} height={778} sketch={talkingHead('center')} title="Satria memperkenalkan diri" infoPos="top"
          notes={['Nama dan NIM 18224011', 'Peran: Mobile Developer (PWAM)', 'Satu kalimat: StepSafe itu apa']} />)}
      {panel(980, b, 1,
        <ShootPlaceholder id="th-2-1-evan" kind="talking" width={848} height={778} sketch={talkingHead('center')} title="Evan memperkenalkan diri" infoPos="top"
          notes={['Nama dan NIM 18224019', 'Peran: Backend dan Bisnis (TST)', 'Kelompok K01, tema Smart City & Mobility']} />)}
      <LowerThird name="Satria Guna Darma" role="18224011 · Mobile Developer (PWAM)" delay={0.8 * fps} style={{ left: 120, top: 790 }} scale={0.9} />
      <LowerThird name="Evan Nathanael Tanuri" role="18224019 · Backend & Bisnis (TST)" delay={1.1 * fps} style={{ left: 1020, top: 790 }} scale={0.9} />
    </Backdrop>
  );
};

const PinIcon = () => (
  <svg width={130} height={130} viewBox="0 0 100 100">
    <ellipse cx={50} cy={90} rx={22} ry={6} fill="rgba(17,17,17,0.2)" />
    <path d="M50 88 C30 62 22 50 22 36 a28 28 0 1 1 56 0 C78 50 70 62 50 88 Z" fill={C.amber} stroke={C.ink} strokeWidth={5} />
    <circle cx={50} cy={36} r={11} fill={C.card} stroke={C.ink} strokeWidth={5} />
  </svg>
);
const ChecksIcon = () => (
  <svg width={170} height={130} viewBox="0 0 130 100">
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 56} ${i * 10})`}>
        <circle cx={36} cy={40} r={30} fill={i ? C.successSoft : C.card} stroke={C.ink} strokeWidth={5} />
        <polyline points="22,40 33,51 52,30" fill="none" stroke={C.success} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    ))}
  </svg>
);
const ScoreIcon: React.FC<{ value: number }> = ({ value }) => (
  <svg width={130} height={130} viewBox="0 0 100 100">
    <circle cx={50} cy={50} r={38} fill={C.card} stroke={C.surface} strokeWidth={12} />
    <circle cx={50} cy={50} r={38} fill="none" stroke={C.amberDeep} strokeWidth={12} strokeDasharray={`${(value / 100) * 238.8} 238.8`} transform="rotate(-90 50 50)" strokeLinecap="round" />
    <text x={50} y={58} textAnchor="middle" fontFamily="Atkinson Next" fontWeight={800} fontSize={26} fill={C.amberDeep}>{Math.round(value)}</text>
  </svg>
);

const StepCard: React.FC<{ x: number; delay: number; n: string; icon: React.ReactNode; title: string; body: string }> = ({ x, delay, n, icon, title, body }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop(frame, fps, delay);
  return (
    <div style={{ position: 'absolute', left: x, top: 340, width: 390, opacity: p, translate: `0px ${(1 - p) * 60}px` }}>
      <Card style={{ height: 430, padding: 28, boxSizing: 'border-box', position: 'relative' }}>
        <div style={{ position: 'absolute', right: 22, top: 18, fontSize: 30, fontWeight: 800, color: C.amberDeep }}>{n}</div>
        <div style={{ height: 132, display: 'flex', alignItems: 'center' }}>{icon}</div>
        <div style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.1, marginTop: 6 }}>{title}</div>
        <div style={{ fontSize: 27, fontWeight: 500, color: C.muted, lineHeight: 1.28, marginTop: 10 }}>{body}</div>
      </Card>
    </div>
  );
};

/** 2.2 StepSafe dalam satu menit */
export const S2_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const score = interpolate(frame, [10.5 * fps, 12.5 * fps], [100, 56], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const arrow = (x: number, d: number) => {
    const p = pop(frame, fps, d);
    return <div style={{ position: 'absolute', left: x, top: 520, fontSize: 60, fontWeight: 800, fontFamily: FONT, color: C.ink, opacity: p, translate: `${(1 - p) * -20}px 0px` }}>→</div>;
  };
  const partner = (y: number, d: number, name: string, body: string) => {
    const p = pop(frame, fps, d);
    return (
      <div style={{ position: 'absolute', left: 80, top: y, opacity: p, translate: `${(1 - p) * -60}px 0px`, display: 'flex', alignItems: 'center', gap: 20, fontFamily: FONT }}>
        <div style={{ backgroundColor: C.navy, color: C.cream, fontWeight: 800, fontSize: 36, padding: '10px 24px', borderRadius: 16, border: `5px solid ${C.ink}`, boxShadow: `6px 6px 0 ${C.ink}` }}>+ {name}</div>
        <div style={{ fontSize: 34, fontWeight: 600, color: C.ink }}>{body}</div>
      </div>
    );
  };
  const finale = pop(frame, fps, 23 * fps);
  return (
    <Backdrop>
      <Interactive.Div
        name="Judul"
        style={{
          position: 'absolute', left: 80, top: 170, fontFamily: FONT, fontWeight: 800, fontSize: 84, color: '#111111',
          opacity: interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        StepSafe dalam satu menit
      </Interactive.Div>
      <StepCard x={80} delay={2 * fps} n="01" icon={<PinIcon />} title="Warga melapor" body="Lokasi, kategori, keparahan 1–5, dan tanda hambatan disabilitas" />
      {arrow(490, 5.5 * fps)}
      <StepCard x={560} delay={6 * fps} n="02" icon={<ChecksIcon />} title="2 akun lain memvalidasi" body="Laporan palsu tidak ikut dihitung" />
      {arrow(970, 9.5 * fps)}
      <StepCard x={1040} delay={10 * fps} n="03" icon={<ScoreIcon value={score} />} title="Walkability Index 0–100" body="Ditambah cuaca dan kualitas udara dari Open-Meteo" />
      {partner(810, 15.5 * fps, 'CuliNear', 'tempat makan ramah akses · K02 The Deadliners')}
      {partner(900, 17.5 * fps, 'BerangkatPas', 'rekomendasi jam berangkat · K02')}
      <AbsoluteFill style={{ backgroundColor: `rgba(255,246,229,${0.9 * finale})` }} />
      <div style={{ position: 'absolute', left: 160, top: 360, width: 1600, opacity: finale, scale: String(0.94 + 0.06 * finale), fontFamily: FONT }}>
        <Card style={{ padding: '50px 60px' }} shadow={16}>
          <div style={{ fontSize: 40, fontWeight: 700, color: C.amberDeep }}>Satu aplikasi menjawab</div>
          <div style={{ fontSize: 82, fontWeight: 800, lineHeight: 1.12, marginTop: 10 }}>ke mana, kapan berangkat, dan apakah jalannya bisa dilalui.</div>
        </Card>
      </div>
      <Sequence durationInFrames={15 * fps} name="PiP Satria">
        <Pip id="th-2-2-satria" who="Satria" title="Satria: masalah dan cara kerja" x={1440} y={150} w={400} />
      </Sequence>
      <Sequence from={15 * fps} name="PiP Evan">
        <Pip id="th-2-2-evan" who="Evan" title="Evan: skor, cuaca, dan mitra" x={1440} y={150} w={400} />
      </Sequence>
    </Backdrop>
  );
};
