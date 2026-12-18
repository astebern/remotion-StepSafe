import React from 'react';
import { Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Callout } from '../components/Callout';
import { Node, Packet, Wire } from '../components/Flow';
import { Highlight, Phone, phonePt, Tap } from '../components/Phone';
import { ShootPlaceholder } from '../components/Placeholder';
import { GuideTag, VoNote } from '../components/VoNote';
import { C, FONT, MONO } from '../theme';

const ROWS = [
  { label: 'Skor awal', val: '100', d: 1.0 },
  { label: 'Tidak ada ramp · 4 × 4 × 1,5', val: '−24', d: 2.2 },
  { label: 'Paving rusak · 3 × 4', val: '−12', d: 3.4 },
  { label: 'AQI 74 (≥ 50)', val: '−8', d: 4.6 },
];
const LABELS = [
  { t: 'Sangat Layak', r: '≥ 80' }, { t: 'Layak', r: '≥ 60' }, { t: 'Cukup', r: '≥ 40' }, { t: 'Kurang Layak', r: '≥ 20' }, { t: 'Tidak Layak', r: '< 20' },
];

/** 6.1 Skor turun */
export const S6_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (s: number) => pop(frame, fps, s * fps);
  const score = Math.round(interpolate(frame, [10 * fps, 12 * fps], [56, 32], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) }));
  const label = score >= 40 ? 'Cukup' : 'Kurang Layak';
  const newRow = at(8.5);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: 120, top: 140, opacity: at(0) }}>
        <Phone screen="ringkasan.png" recId="rec-6-1-ringkasan" height={790}>
          <Highlight x={16} y={150} w={358} h={145} progress={prog(frame, 0.8 * fps, 1.4 * fps) * (1 - prog(frame, 5.5 * fps, 6 * fps))} />
        </Phone>
      </div>
      <div style={{ position: 'absolute', left: 700, top: 160, width: 1140, fontFamily: FONT, opacity: at(0.5) }}>
        <Card style={{ padding: '24px 34px' }}>
          <div style={{ fontSize: 36, fontWeight: 800, marginBottom: 6 }}>Walkability Index, radius 500 m</div>
          {ROWS.map((r) => {
            const p = at(r.d);
            return (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34, padding: '10px 0', borderTop: `3px solid ${C.divider}`, opacity: p, translate: `${(1 - p) * 30}px 0px` }}>
                <span>{r.label}</span><span style={{ fontFamily: MONO, fontWeight: 700 }}>{r.val}</span>
              </div>
            );
          })}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34, padding: '10px 14px', margin: '0 -14px', borderRadius: 12, backgroundColor: C.amber, border: `4px solid ${C.ink}`, opacity: newRow, translate: `${(1 - newRow) * 40}px 0px`, height: newRow * 64, overflow: 'hidden' }}>
            <span style={{ fontWeight: 700 }}>Laporan Satria terverifikasi · 4 × 4 × 1,5</span><span style={{ fontFamily: MONO, fontWeight: 700 }}>−24</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 14, borderTop: `5px solid ${C.ink}`, paddingTop: 14, opacity: at(5.6) }}>
            <span style={{ fontSize: 34, fontWeight: 700 }}>Hasil</span>
            <span><span style={{ fontSize: 96, fontWeight: 800, color: C.amberDeep }}>{score}</span><span style={{ fontSize: 40, fontWeight: 800, marginLeft: 16 }}>{label}</span></span>
          </div>
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 700, top: 870, display: 'flex', gap: 12, opacity: at(13) }}>
        {LABELS.map((l) => <Chip key={l.t} size={24} bg={l.t === label ? C.amber : C.card}>{l.t} {l.r}</Chip>)}
      </div>
      <GuideTag text="angka contoh dari data seed ITB · samakan dengan hasil saat rekaman" style={{ left: 700, top: 960 }} />
      <VoNote who="Satria" text="laporan terverifikasi ikut dihitung, skor area turun" bottom={16} />
    </Backdrop>
  );
};

/** 6.2 Mencari tempat makan */
export const S6_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PX = 200, PY = 140, PH = 790;
  const P = (nx: number, ny: number) => phonePt(PX, PY, PH, nx, ny);
  const sheet = interpolate(frame, [6 * fps, 6.6 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const why = pop(frame, fps, 11.5 * fps);
  const list = P(260, 300), chips = P(200, 575), dist = P(240, 680);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0) }}>
        <Phone screen="tujuan.png" recId="rec-6-2-tujuan" height={PH}>
          <Tap x={355} y={90} progress={prog(frame, 5 * fps, 5.9 * fps)} />
          <Img src={staticFile('screens/tujuan-filter.png')} style={{ position: 'absolute', inset: 0, width: 390, height: 844, opacity: sheet }} />
          <Tap x={270} y={765} progress={prog(frame, 12.5 * fps, 13.4 * fps)} />
        </Phone>
      </div>
      <Sequence durationInFrames={6 * fps} name="Callout daftar">
        <Callout x={list[0]} y={list[1]} lx={760} ly={230} width={520} delay={1.2 * fps} title="Daftar dari CuliNear" body="Diambil sekali (maks. 100), lalu dicari dan disaring di HP" />
      </Sequence>
      <Callout x={chips[0]} y={chips[1]} lx={760} ly={440} width={520} delay={7 * fps} title="Fasilitas aksesibilitas" body="Ramp, akses kursi roda, toilet luas" />
      <Callout x={dist[0]} y={dist[1]} lx={760} ly={660} width={520} delay={9 * fps} title="Jarak maksimal" body="Dihitung dengan Haversine di layanan integrasi" />
      <div style={{ position: 'absolute', left: 1350, top: 230, width: 490, opacity: why, translate: `${(1 - why) * 40}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: '22px 26px' }}>
          <div style={{ fontSize: 32, fontWeight: 800 }}>Kenapa disaring di HP?</div>
          <div style={{ fontSize: 26, color: C.muted, marginTop: 8, lineHeight: 1.35 }}>Permintaan CuliNear: server mereka tanpa cache, jadi daftar cukup diambil sekali.</div>
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 760, top: 900, opacity: pop(frame, fps, 2 * fps) }}><Chip size={24} bg={C.card}>Data kuliner: CuliNear (K02 The Deadliners)</Chip></div>
      <VoNote who="Satria" text="mencari tempat makan ramah akses dari data CuliNear" />
    </Backdrop>
  );
};

/** 6.3 Kapan berangkat */
export const S6_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PX = 200, PY = 140, PH = 790;
  const scroll = interpolate(frame, [4.5 * fps, 6 * fps, 9 * fps, 10.5 * fps], [0, 420, 420, 870], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const P = (nx: number, ny: number, sc: number) => phonePt(PX, PY, PH, nx, ny, sc);
  const form = P(300, 360, 0), dep = P(120, 640, 420), score = P(300, 1110, 870), rev = P(300, 1420, 870);
  const sum = pop(frame, fps, 14.5 * fps);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0) }}>
        <Phone screen="detail-tujuan.png" recId="rec-6-3-detail" height={PH} scroll={scroll}>
          <Tap x={195} y={515} progress={prog(frame, 3.2 * fps, 4.1 * fps)} />
        </Phone>
      </div>
      <Sequence durationInFrames={4.6 * fps} name="Callout jam tiba">
        <Callout x={form[0]} y={form[1]} lx={760} ly={260} width={520} delay={0.8 * fps} title="Jam tiba 12:00, jalan kaki" body="Pengguna isi jam tiba dan moda" />
      </Sequence>
      <Sequence from={6 * fps} durationInFrames={3.2 * fps} name="Callout jam berangkat">
        <Callout x={dep[0]} y={dep[1]} lx={760} ly={300} width={520} delay={0} title="Berangkat 11.32" body="Dari BerangkatPas: rute OSRM + buffer cuaca" />
      </Sequence>
      <Sequence from={10.5 * fps} name="Callout skor">
        <Callout x={score[0]} y={score[1]} lx={760} ly={300} width={520} delay={0} title="Skor trotoar sekitar tujuan" body="Dari StepSafe: /walkability dan /insights" />
      </Sequence>
      <Sequence from={12 * fps} name="Callout ulasan">
        <Callout x={rev[0]} y={rev[1]} lx={760} ly={620} width={520} delay={0} title="Ulasan pengguna disabilitas" body="Dari CuliNear: /partner/ulasan" />
      </Sequence>
      <div style={{ position: 'absolute', left: 1350, top: 300, width: 490, opacity: sum, translate: `${(1 - sum) * 40}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: '22px 26px' }}>
          <div style={{ fontSize: 32, fontWeight: 800 }}>Satu layar, tiga kelompok</div>
          {[['StepSafe (K01)', 'skor trotoar'], ['BerangkatPas (K02)', 'jam berangkat'], ['CuliNear (K02)', 'tempat dan ulasan']].map(([a, b]) => (
            <div key={a} style={{ fontSize: 26, marginTop: 10 }}><b>{a}</b> <span style={{ color: C.muted }}>· {b}</span></div>
          ))}
        </Card>
      </div>
      <VoNote who="Satria" text="rencana perjalanan: jam berangkat, skor trotoar, ulasan" />
    </Backdrop>
  );
};

const SOURCES = [
  { title: 'StepSafe /walkability', state: 'live', y: 170 },
  { title: 'StepSafe /insights', state: 'live', y: 330 },
  { title: 'BerangkatPas /preview', state: 'live', y: 490 },
  { title: 'CuliNear /partner/tempat', state: 'cached', y: 650 },
  { title: 'CuliNear /partner/ulasan', state: 'stale_cache', y: 810 },
];
const STATE_BG: Record<string, string> = { live: C.successSoft, cached: C.infoSoft, stale_cache: C.amberSoft, unavailable: C.dangerSoft };

/** 6.4 Satu request, lima panggilan */
export const S6_4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (s: number) => pop(frame, fps, s * fps);
  const req = interpolate(frame, [4.5 * fps, 6 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const fan = interpolate(frame, [6.3 * fps, 7.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const res = interpolate(frame, [11 * fps, 12.5 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) });
  const log = pop(frame, fps, 15 * fps);
  const wire = (y: number): [number, number][] => [[1000, 520], [1120, 520], [1120, y + 65], [1250, y + 65]];
  return (
    <Backdrop>
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - 0.75 * log }}>
        <Node x={80} y={440} w={260} h={160} title="Aplikasi" sub="Detail Tujuan" bg={C.amber} p={at(0.5)} />
        <Node x={620} y={400} w={380} h={240} title="Layanan integrasi" sub="POST /api/trip-plan · VM Argos" bg={C.infoSoft} p={at(1)} />
        <Wire pts={[[340, 520], [620, 520]]} p={prog(frame, 1.5 * fps, 2.2 * fps)} />
        {SOURCES.map((s, i) => (
          <React.Fragment key={s.title}>
            <Wire pts={wire(s.y)} p={prog(frame, (2.4 + i * 0.25) * fps, (3 + i * 0.25) * fps)} width={5} />
            <Node x={1250} y={s.y} w={590} h={130} title={s.title} p={at(2 + i * 0.3)} size={30} dashed={i > 1} />
            <div style={{ position: 'absolute', left: 1560, top: s.y + 86, opacity: at(8.5 + i * 0.3) }}><Chip size={22} bg={STATE_BG[s.state]}>{s.state}</Chip></div>
          </React.Fragment>
        ))}
        <Packet pts={[[340, 520], [620, 520]]} t={req} label="trip-plan" />
        {SOURCES.map((s) => <Packet key={s.title} pts={wire(s.y)} t={fan} size={26} />)}
        <Packet pts={[[620, 560], [340, 560]]} t={res} color={C.successSoft} label={res > 0.4 ? '200 OK + sources' : undefined} />
        <div style={{ position: 'absolute', left: 620, top: 680, width: 380, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 26, opacity: at(6.3) }}>Promise.allSettled · paralel</div>
        <div style={{ position: 'absolute', left: 80, top: 760, width: 920, opacity: at(12.5), fontFamily: FONT }}>
          <Card style={{ padding: '18px 26px' }}>
            <div style={{ fontSize: 30, fontWeight: 800 }}>Timeout 8 detik · cache 15 menit</div>
            <div style={{ fontSize: 26, color: C.muted, marginTop: 6 }}>Mitra gagal? Pakai stale cache atau tandai unavailable. Endpoint tetap menjawab 200.</div>
          </Card>
        </div>
      </div>
      <Sequence from={15 * fps} name="Placeholder log">
        <div style={{ position: 'absolute', left: 300, top: 190, width: 1320, height: 720, opacity: log, scale: String(0.92 + 0.08 * log) }}>
          <div style={{ position: 'absolute', inset: 0, border: `6px solid ${C.ink}`, borderRadius: 26, overflow: 'hidden', boxShadow: `16px 16px 0 ${C.ink}` }}>
            <ShootPlaceholder id="rec-6-4-log" kind="terminal" width={1308} height={708} title="Log pemanggilan asli dari layanan integrasi"
              shot="Rekam terminal VM Argos (journalctl stepsafe-integration atau log Express) saat aplikasi memanggil /trip-plan. Ini bukti integrasi yang diminta guideline."
              notes={['Tunjukkan panggilan ke CuliNear dan BerangkatPas berstatus 200', 'Sensor API key bila muncul di log']} />
          </div>
        </div>
      </Sequence>
      <VoNote who="Evan" text="layanan integrasi memanggil lima sumber paralel, bukti log" />
    </Backdrop>
  );
};

/** 6.5 Mitra dimatikan */
export const S6_5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PX = 200, PY = 140, PH = 790;
  const P = (nx: number, ny: number) => phonePt(PX, PY, PH, nx, ny);
  const on = frame > 3.3 * fps;
  const swap = interpolate(frame, [6 * fps, 6.6 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bp = P(293, 143), cn = P(303, 393), sc = P(63, 718), tog = P(300, 700);
  const card = pop(frame, fps, 13 * fps);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: PX, top: PY, opacity: pop(frame, fps, 0) }}>
        <Phone screen="profil.png" recId="rec-6-5-mitra-mati" height={PH}>
          {on ? (
            <div style={{ position: 'absolute', left: 302, top: 685, width: 50, height: 30, borderRadius: 15, backgroundColor: C.amber, border: `2px solid ${C.ink}` }}>
              <div style={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: 10, backgroundColor: C.ink }} />
            </div>
          ) : null}
          <Highlight x={20} y={660} w={350} h={85} progress={prog(frame, 1 * fps, 1.5 * fps) * (1 - prog(frame, 5.2 * fps, 5.6 * fps))} />
          <Tap x={326} y={700} progress={prog(frame, 2.6 * fps, 3.5 * fps)} />
          <Img src={staticFile('screens/mitra-mati.png')} style={{ position: 'absolute', left: 0, top: 0, width: 390, height: 'auto', opacity: swap }} />
        </Phone>
      </div>
      <Sequence durationInFrames={6 * fps} name="Callout saklar">
        <Callout x={tog[0]} y={tog[1]} lx={760} ly={560} width={520} delay={1 * fps} title="Simulasikan API mitra mati" body="Mode uji untuk demo ketahanan" />
      </Sequence>
      <Callout x={bp[0]} y={bp[1]} lx={760} ly={190} width={520} delay={7 * fps} title="BerangkatPas: Tidak tersedia" body="Pesan jelas dan tombol Coba lagi" />
      <Callout x={cn[0]} y={cn[1]} lx={760} ly={430} width={520} delay={8.5 * fps} title="CuliNear: Tersimpan" body="Menampilkan data cache beserta waktunya" />
      <Callout x={sc[0]} y={sc[1]} lx={760} ly={700} width={520} delay={10 * fps} title="Skor StepSafe tetap tampil" body="Sumber lain tidak ikut jatuh" />
      <div style={{ position: 'absolute', left: 1350, top: 300, width: 490, opacity: card, translate: `${(1 - card) * 40}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: '22px 26px' }} bg={C.successSoft}>
          <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15 }}>Satu sumber gagal, aplikasi tidak crash.</div>
          <div style={{ fontSize: 26, color: C.ink, marginTop: 8 }}>Kondisi gagal yang tertangani, sesuai syarat demo.</div>
        </Card>
      </div>
      <VoNote who="Satria" text="simulasi mitra mati, tampilan Tersimpan dan Tidak tersedia" />
    </Backdrop>
  );
};
