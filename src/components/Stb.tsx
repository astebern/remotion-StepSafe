// Ilustrasi STB (set-top box Armbian) dengan empat container Docker yang turun ke
// dalamnya. Pengganti footage makro STB, digambar dengan gaya neo-brutalist video.
import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop } from '../anim';
import { C, FONT, MONO } from '../theme';

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);

type P3 = [number, number, number];

const box = (o: P3, w: number, d: number, h: number, iso: (p: P3) => [number, number]) => {
  const [x, y, z] = o;
  const pt = (a: P3) => iso(a).join(',');
  return {
    top: [pt([x, y, z + h]), pt([x + w, y, z + h]), pt([x + w, y + d, z + h]), pt([x, y + d, z + h])].join(' '),
    left: [pt([x, y + d, z]), pt([x + w, y + d, z]), pt([x + w, y + d, z + h]), pt([x, y + d, z + h])].join(' '),
    right: [pt([x + w, y, z]), pt([x + w, y + d, z]), pt([x + w, y + d, z + h]), pt([x + w, y, z + h])].join(' '),
  };
};

const CONTAINERS = [
  { name: 'core-service', color: C.amber, at: 0.8 },
  { name: 'db', color: '#9FC3FF', at: 1.3 },
  { name: 'gateway', color: C.successSoft, at: 1.8 },
  { name: 'tunnel', color: C.accentSoft, at: 2.3 },
];

export const StbIllustration: React.FC<{ width: number; height: number }> = ({ width, height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const S = 1.05;
  const cx = width * 0.5;
  const cy = height * 0.6;
  const iso = ([x, y, z]: P3): [number, number] => [cx + (x - y) * COS * S, cy + (x + y) * SIN * S - z * S];
  const body = box([-130, -90, 0], 260, 180, 46, iso);
  const lan = Math.floor(t * 6) % 3 !== 0;
  const act = Math.sin(t * 23) > 0.2;
  const wire = interpolate(frame, [0, 0.8 * fps], [0, 1], { extrapolateRight: 'clamp' });
  const led = (x: number, on: boolean, color: string) => {
    const [px, py] = iso([x, 90, 22]);
    return (
      <g key={x}>
        {on ? <circle cx={px} cy={py} r={13} fill={color} opacity={0.35} /> : null}
        <circle cx={px} cy={py} r={6} fill={on ? color : '#444'} stroke={C.ink} strokeWidth={2} />
      </g>
    );
  };
  const [cax, cay] = iso([130, 0, 20]);
  return (
    <div style={{ position: 'absolute', inset: 0, backgroundColor: C.navy, backgroundImage: 'radial-gradient(rgba(255,246,229,0.08) 2px, transparent 2.4px)', backgroundSize: '36px 36px', overflow: 'hidden' }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {/* kabel LAN dan daya */}
        <path d={`M${cax} ${cay} C ${cax + 90} ${cay + 10}, ${cax + 120} ${cay + 120}, ${width + 20} ${cay + 150}`} stroke={C.amber} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - wire)} />
        <path d={`M${iso([100, 90, 10]).join(' ')} C ${cx + 60} ${height * 0.95}, ${cx - 120} ${height * 0.98}, -20 ${height * 0.92}`} stroke="#E8E2D4" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray={1200} strokeDashoffset={1200 * (1 - wire)} />
        {/* bayangan */}
        <ellipse cx={cx} cy={cy + 40} rx={250} ry={70} fill="rgba(0,0,0,0.28)" />
        <polygon points={body.left} fill="#2B2B2B" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <polygon points={body.right} fill="#1E1E1E" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        <polygon points={body.top} fill="#3A3A3A" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
        {led(-90, true, '#57D97A')}
        {led(-60, lan, C.amber)}
        {led(-30, act, '#7FB2FF')}
        {/* container Docker yang turun ke STB */}
        {CONTAINERS.map((c, i) => ({ c, i, gx: -112 + (i % 2) * 122, gy: -82 + Math.floor(i / 2) * 86 }))
          .sort((a, b) => a.gx + a.gy - (b.gx + b.gy))
          .map(({ c, i, gx, gy }) => {
          const p = pop(frame, fps, c.at * fps, 13);
          const bob = Math.sin(t * 1.6 + i) * 4;
          const z = 46 + 8 + (1 - p) * 260 + bob * p;
          const b = box([gx, gy, z], 90, 62, 34, iso);
          const [lx, ly] = iso([gx + 45, gy + 31, z + 34]);
          return (
            <g key={c.name} opacity={Math.min(1, p * 2)}>
              <polygon points={b.left} fill={c.color} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" style={{ filter: 'brightness(0.82)' }} />
              <polygon points={b.right} fill={c.color} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" style={{ filter: 'brightness(0.68)' }} />
              <polygon points={b.top} fill={c.color} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
              <text x={lx} y={ly + 6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={14} fill={C.ink}>{c.name}</text>
            </g>
          );
        })}
      </svg>
      <div style={{ position: 'absolute', left: 28, top: 24, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.cream }}>STB · Armbian</div>
      <div style={{ position: 'absolute', left: 28, top: 64, fontFamily: FONT, fontWeight: 500, fontSize: 22, color: 'rgba(255,246,229,0.75)' }}>aml-s9xx-box · arm64 · RAM 1,87 GB</div>
      <div style={{ position: 'absolute', right: 26, top: 30, display: 'flex', gap: 14, fontFamily: FONT, fontSize: 18, color: 'rgba(255,246,229,0.8)' }}>
        <span><span style={{ color: '#57D97A' }}>●</span> daya</span>
        <span><span style={{ color: C.amber }}>●</span> LAN</span>
        <span><span style={{ color: '#7FB2FF' }}>●</span> aktivitas</span>
      </div>
    </div>
  );
};
