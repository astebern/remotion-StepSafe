import React from 'react';
import { AbsoluteFill, Easing, Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Node, Packet, Wire } from '../components/Flow';
import { Pip } from '../components/Pip';
import { ShootPlaceholder } from '../components/Placeholder';
import { Terminal } from '../components/Terminal';
import { GuideTag, VoNote } from '../components/VoNote';
import { stbMacro } from '../sketches';
import { C, FONT, MONO } from '../theme';

const bump = (frame: number, at: number) => 1 + 0.08 * Math.max(0, 1 - Math.abs(frame - at) / 8);

/** 4.1 Request menuju STB */
export const S4_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = 470;
  const path: [number, number][] = [[320, y], [410, y], [690, y], [810, y], [1110, y], [1180, y], [1480, y], [1550, y]];
  const t = interpolate(frame, [2.5 * fps, 6.5 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const back = interpolate(frame, [7.5 * fps, 10 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const at = (i: number) => 2.5 * fps + (i / 7) * 4 * fps;
  const nodes = [
    { x: 90, w: 230, title: 'HP (APK)', sub: 'POST /api/reports', bg: C.card, d: 0.2, hit: at(0) },
    { x: 410, w: 280, title: 'Cloudflare Tunnel', sub: 'HTTPS stepsafe.stei.fun', bg: C.infoSoft, d: 0.5, hit: at(2) },
    { x: 810, w: 300, title: 'Nginx gateway', sub: 'rate limit 10 r/s', bg: C.card, d: 0.9, hit: at(3.5) },
    { x: 1180, w: 300, title: 'core-service', sub: 'JWT · Zod · aturan domain', bg: C.amberSoft, d: 1.1, hit: at(5) },
    { x: 1550, w: 270, title: 'PostgreSQL 16', sub: 'tanpa port publik', bg: C.card, d: 1.3, hit: at(7) },
  ];
  const notes = [
    { x: 410, w: 280, text: 'STB tidak perlu IP publik', d: 4.0 },
    { x: 810, w: 300, text: 'Lebih dari 10 r/s dijawab 429', d: 4.8 },
    { x: 1180, w: 300, text: 'Simpan laporan berstatus pending', d: 5.6 },
  ];
  const stb = pop(frame, fps, 0.7 * fps);
  return (
    <Backdrop>
      <Interactive.Div name="Judul" style={{ position: 'absolute', left: 80, top: 150, fontFamily: FONT, fontWeight: 800, fontSize: 64, color: '#111111', opacity: interpolate(frame, [0.2 * fps, 0.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        Satu laporan, dari HP sampai database
      </Interactive.Div>
      <div style={{ position: 'absolute', left: 770, top: 260, width: 1080, height: 460, border: `5px dashed ${C.ink}`, borderRadius: 30, backgroundColor: 'rgba(19,35,58,0.06)', opacity: stb }}>
        <div style={{ position: 'absolute', left: 24, top: 16, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.navy }}>STB aml-s9xx-box · arm64 · RAM 2 GB · Docker Compose</div>
      </div>
      <Wire pts={path} p={prog(frame, 1.5 * fps, 2.5 * fps)} width={6} head={false} />
      {nodes.map((n) => (
        <div key={n.title} style={{ scale: String(bump(frame, n.hit)), transformOrigin: `${n.x + n.w / 2}px ${y}px`, position: 'absolute', inset: 0 }}>
          <Node x={n.x} y={y - 80} w={n.w} h={160} title={n.title} sub={n.sub} bg={n.bg} p={pop(frame, fps, n.d * fps)} size={32} />
        </div>
      ))}
      <Packet pts={path} t={t} label={t > 0.02 && t < 0.25 ? 'laporan baru' : undefined} />
      <Packet pts={[...path].reverse()} t={back} color={C.successSoft} label={back > 0.6 ? '201 Created' : undefined} />
      {notes.map((n) => {
        const p = pop(frame, fps, n.d * fps);
        return <div key={n.text} style={{ position: 'absolute', left: n.x, top: 580, width: n.w, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.ink, opacity: p, translate: `0px ${(1 - p) * 20}px` }}>{n.text}</div>;
      })}
      <Pip id="th-4-evan" who="Evan" title="Evan: alur request ke STB" x={1450} y={790} w={380} delay={0.5 * fps} />
    </Backdrop>
  );
};

const TERM = [
  { text: '$ docker compose ps', at: 30, typed: true, color: '#F5A30F' },
  { text: 'NAME                      STATUS', at: 62, color: '#8F8A80' },
  { text: 'stepsafe-core-service-1   Up (healthy)', at: 66 },
  { text: 'stepsafe-db-1             Up (healthy)', at: 70 },
  { text: 'stepsafe-gateway-1        Up', at: 74 },
  { text: 'stepsafe-tunnel-1         Up', at: 78 },
  { text: '$ docker stats --no-stream', at: 120, typed: true, color: '#F5A30F' },
  { text: 'NAME           MEM USAGE / LIMIT', at: 160, color: '#8F8A80' },
  { text: 'core-service   26.68MiB / 256MiB', at: 164 },
  { text: 'db             25.05MiB / 192MiB', at: 168 },
  { text: 'gateway         2.90MiB /  64MiB', at: 172 },
  { text: 'tunnel         23.19MiB /  64MiB', at: 176 },
];
const MEM = [
  { name: 'core-service', use: 26.68, lim: 256 },
  { name: 'db (PostgreSQL)', use: 25.05, lim: 192 },
  { name: 'gateway (Nginx)', use: 2.9, lim: 64 },
  { name: 'tunnel', use: 23.19, lim: 64 },
];

/** 4.2 STB yang sebenarnya */
export const S4_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chart = pop(frame, fps, 12.5 * fps);
  const grow = prog(frame, 13 * fps, 15 * fps);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: 80, top: 170, width: 820, height: 560, opacity: pop(frame, fps, 0) }}>
        <div style={{ position: 'absolute', inset: 0, border: `6px solid ${C.ink}`, borderRadius: 28, overflow: 'hidden', boxShadow: `14px 14px 0 ${C.ink}` }}>
          <ShootPlaceholder id="stb-makro" kind="footage" width={808} height={548} sketch={stbMacro} title="Makro STB yang menyala" shot="STB di meja, LED menyala, kabel LAN dan daya. Gerak pelan, latar gelap." />
        </div>
      </div>
      <Terminal title="evan@stb: /www/stepsafe" lines={TERM} width={880} height={560} fontSize={24} style={{ left: 960, top: 170, opacity: pop(frame, fps, 0.3 * fps) }} />
      <GuideTag text="isi terminal dari laporan Bab III · ganti rekaman asli (rec-4-2-terminal)" style={{ left: 980, top: 750 }} />
      <div style={{ position: 'absolute', left: 80, top: 790, width: 1760, opacity: chart, translate: `0px ${(1 - chart) * 40}px`, fontFamily: FONT }}>
        <Card style={{ padding: '20px 30px', display: 'flex', gap: 34, alignItems: 'center' }}>
          {MEM.map((m) => (
            <div key={m.name} style={{ flex: 1 }}>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{m.name}</div>
              <div style={{ marginTop: 8, height: 26, border: `4px solid ${C.ink}`, borderRadius: 8, backgroundColor: C.surface, overflow: 'hidden' }}>
                <div style={{ width: `${(m.use / m.lim) * 100 * grow}%`, height: '100%', backgroundColor: C.success }} />
              </div>
              <div style={{ fontSize: 22, color: C.muted, marginTop: 4, fontFamily: MONO }}>{m.use.toFixed(2).replace('.', ',')} / {m.lim} MiB</div>
            </div>
          ))}
          <div style={{ width: 300, borderLeft: `4px solid ${C.ink}`, paddingLeft: 26 }}>
            <div style={{ fontSize: 50, fontWeight: 800, lineHeight: 1 }}>77,82 MiB</div>
            <div style={{ fontSize: 24, color: C.muted, marginTop: 6 }}>dari batas 576 MB · RAM STB 1,87 GB</div>
          </div>
        </Card>
      </div>
      <VoNote who="Evan" text="Docker multi-stage, mem_limit tiap container, restart unless-stopped" />
    </Backdrop>
  );
};

const JsonBox: React.FC<{ lines: string[]; color: string }> = ({ lines, color }) => (
  <div style={{ fontFamily: MONO, fontSize: 22, lineHeight: 1.45, color: '#E8E2D4', backgroundColor: '#1C1C1C', borderRadius: 12, padding: '12px 16px', borderLeft: `8px solid ${color}`, whiteSpace: 'pre' }}>
    {lines.join('\n')}
  </div>
);

/** 4.3 Penjaga gerbang */
export const S4_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r1 = pop(frame, fps, 1.5 * fps);
  const r2 = pop(frame, fps, 6 * fps);
  const auth = pop(frame, fps, 10 * fps);
  const rate = pop(frame, fps, 14 * fps);
  const t0 = 14.6 * fps;
  const dots = Array.from({ length: 34 }, (_, i) => {
    const f = frame - (t0 + i * 3);
    if (f < 0) return null;
    const pass = i < 22;
    const GX = 1480;
    const x = pass ? interpolate(f, [0, 26], [1090, 1800], { extrapolateRight: 'clamp' }) : f < 14 ? interpolate(f, [0, 14], [1090, GX - 30]) : interpolate(f, [14, 30], [GX - 30, 1150], { extrapolateRight: 'clamp' });
    const op = pass ? interpolate(f, [20, 26], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : interpolate(f, [24, 30], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const yy = 790 + ((i * 37) % 70) - 35;
    return <div key={i} style={{ position: 'absolute', left: x - 12, top: yy - 12, width: 24, height: 24, borderRadius: 12, border: `3px solid ${C.ink}`, backgroundColor: pass ? C.success : C.danger, opacity: op }} />;
  });
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: 80, top: 170, width: 900, fontFamily: FONT, opacity: pop(frame, fps, 0) }}>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 24px', borderBottom: `4px solid ${C.ink}`, backgroundColor: C.infoSoft }}>
            <Chip size={26} bg={C.info} color="#fff">GET</Chip>
            <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 700 }}>/api/walkability?lat=-6.8915&amp;lng=107.6107&amp;radius=500</div>
          </div>
          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ opacity: r1, translate: `0px ${(1 - r1) * 20}px` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}><Chip size={24} bg={C.danger} color="#fff">401</Chip><span style={{ fontSize: 28, fontWeight: 700 }}>Tanpa header autentikasi</span></div>
              <JsonBox color={C.danger} lines={['{', '  "error": "UNAUTHORIZED",', '  "message": "Diperlukan header Authorization', '             (Bearer JWT) atau X-API-Key yang valid."', '}']} />
            </div>
            <div style={{ opacity: r2, translate: `0px ${(1 - r2) * 20}px` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}><Chip size={24} bg={C.success} color="#fff">200</Chip><span style={{ fontSize: 28, fontWeight: 700 }}>X-API-Key: ••••••••••</span></div>
              <JsonBox color={C.success} lines={['{ "score": 56, "label": "Cukup",', '  "verified_report_count": 2,', '  "disability_barrier_count": 1, ... }']} />
            </div>
          </div>
        </Card>
      </div>
      <GuideTag text="tampilan Swagger dibuat ulang · ganti rekaman asli (rec-4-3-swagger)" style={{ left: 100, top: 920 }} />
      <div style={{ position: 'absolute', left: 1040, top: 170, width: 800, opacity: auth, translate: `${(1 - auth) * 50}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: 26 }}>
          <div style={{ fontSize: 36, fontWeight: 800 }}>Siapa boleh apa</div>
          {[
            { who: 'Pengguna aplikasi', how: 'Bearer JWT · berlaku 7 hari', what: 'lapor, validasi, baca' },
            { who: 'Kelompok mitra', how: 'X-API-Key per kelompok', what: 'baca saja, bisa dicabut lewat is_active' },
          ].map((r) => (
            <div key={r.who} style={{ marginTop: 16, borderTop: `3px solid ${C.divider}`, paddingTop: 14 }}>
              <div style={{ fontSize: 30, fontWeight: 800 }}>{r.who}</div>
              <div style={{ fontSize: 26, color: C.muted, marginTop: 2 }}>{r.how} · {r.what}</div>
            </div>
          ))}
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 1040, top: 640, width: 800, height: 290, opacity: rate, fontFamily: FONT }}>
        <Card style={{ position: 'absolute', inset: 0 }}>
          <div style={{ position: 'absolute', left: 26, top: 18, fontSize: 32, fontWeight: 800 }}>Rate limit Nginx</div>
          <div style={{ position: 'absolute', left: 26, top: 60, fontSize: 24, color: C.muted }}>10 request/detik per IP, burst 20</div>
        </Card>
        <div style={{ position: 'absolute', left: 1480 - 1040 - 18, top: 100, width: 36, height: 170, backgroundColor: C.amber, border: `5px solid ${C.ink}`, borderRadius: 10 }} />
        <div style={{ position: 'absolute', left: 560, top: 230, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.danger, opacity: frame > t0 + 22 * 3 ? 1 : 0 }}>429</div>
      </div>
      <AbsoluteFill style={{ pointerEvents: 'none' }}>{dots}</AbsoluteFill>
      <VoNote who="Evan" text="JWT untuk pengguna, API key per kelompok, pencabutan key, rate limit" />
    </Backdrop>
  );
};

/** 4.4 Kalau STB mati */
export const S4_4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const down = frame >= 5 * fps && frame < 12 * fps;
  const toVm = frame >= 9 * fps && frame < 12.5 * fps;
  const secs = Math.round(interpolate(frame, [5.5 * fps, 9 * fps], [0, 20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const counter = pop(frame, fps, 5.5 * fps) * (1 - prog(frame, 11.5 * fps, 12 * fps));
  const pass = pop(frame, fps, 14 * fps);
  const stbX = 260, vmX = 1180;
  return (
    <Backdrop>
      <Node x={820} y={180} w={300} h={140} title="Cloudflare" sub="stepsafe.stei.fun" bg={C.infoSoft} p={pop(frame, fps, 0.2 * fps)} />
      <Wire pts={[[920, 320], [920, 400], [stbX + 230, 400], [stbX + 230, 470]]} p={prog(frame, 1.5 * fps, 2.3 * fps)} color={toVm ? C.divider : C.amberDark} width={7} />
      <Wire pts={[[1020, 320], [1020, 400], [vmX + 230, 400], [vmX + 230, 470]]} p={toVm ? prog(frame, 9 * fps, 9.6 * fps) : 0} color={C.amberDark} width={7} />
      <div style={{ position: 'absolute', inset: 0, filter: down ? 'grayscale(1)' : undefined, opacity: down ? 0.55 : 1 }}>
        <Node x={stbX} y={470} w={460} h={200} title="STB utama" sub="Docker Compose · 4 container" bg={C.amberSoft} p={pop(frame, fps, 0.5 * fps)} />
      </div>
      {down ? <div style={{ position: 'absolute', left: stbX + 170, top: 500, fontSize: 140, fontWeight: 800, color: C.danger, fontFamily: FONT }}>×</div> : null}
      <Node x={vmX} y={470} w={460} h={200} title="VM Argos" sub="warm standby · salinan stack yang sama" bg={toVm ? C.successSoft : C.card} p={pop(frame, fps, 0.8 * fps)} />
      <Wire pts={[[stbX + 460, 570], [vmX, 570]]} p={prog(frame, 2 * fps, 2.8 * fps)} dashed head={false} />
      <div style={{ position: 'absolute', left: stbX + 470, top: 586, width: vmX - stbX - 480, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 26, opacity: prog(frame, 2.5 * fps, 3 * fps) }}>NetBird VPN + watchdog</div>
      <Node x={760} y={800} w={400} h={130} title="GitHub Actions" sub="typecheck, build, deploy" p={pop(frame, fps, 3 * fps)} />
      <Wire pts={[[860, 800], [860, 740], [stbX + 230, 740], [stbX + 230, 680]]} p={prog(frame, 3.3 * fps, 4 * fps)} width={5} />
      <Wire pts={[[1060, 800], [1060, 740], [vmX + 230, 740], [vmX + 230, 680]]} p={prog(frame, 3.3 * fps, 4 * fps)} width={5} />
      <div style={{ position: 'absolute', left: 80, top: 170, opacity: counter, fontFamily: FONT }}>
        <Card style={{ padding: '18px 26px' }} bg={C.dangerSoft}>
          <div style={{ fontSize: 28, fontWeight: 700 }}>STB mati, failover</div>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1 }}>± {secs} detik</div>
        </Card>
      </div>
      {toVm ? <div style={{ position: 'absolute', left: vmX + 120, top: 690, opacity: prog(frame, 9.6 * fps, 10.2 * fps) }}><Chip size={28} bg={C.success} color="#fff">/api/health 200</Chip></div> : null}
      <div style={{ position: 'absolute', left: 80, top: 180, opacity: pass, translate: `0px ${(1 - pass) * 30}px` }}>
        <Chip size={28} bg={C.successSoft}>TC-07 · Pass · failover dan failback otomatis</Chip>
      </div>
      <GuideTag text="animasi · rekaman ulang failover butuh rencana risiko dulu" style={{ left: 1180, top: 960 }} />
      <Sequence name="PiP Evan">
        <Pip id="th-4-evan" who="Evan" title="Evan: failover ke VM Argos" x={1450} y={150} w={380} />
      </Sequence>
    </Backdrop>
  );
};
