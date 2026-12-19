import React from 'react';
import { Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Node, Packet, Wire } from '../components/Flow';
import { Highlight, Tap } from '../components/Phone';
import { Fade, Frame, FULL, maxScroll, onScreen, Push, Scroll } from '../components/Figma';
import { FlowStage, focus, REST } from '../components/FlowStage';
import { Pip } from '../components/Pip';
import { ShootPlaceholder } from '../components/Placeholder';
import { GuideTag, VoNote } from '../components/VoNote';
import { C, FONT, MONO, TINT } from '../theme';

const ROWS = [
  { label: 'Skor awal', val: '100', d: 5.2 },
  { label: 'Tidak ada ramp · 4 × 4 × 1,5', val: '−24', d: 6.0 },
  { label: 'Permukaan rusak · 3 × 4', val: '−12', d: 6.8 },
  { label: 'AQI 74 (≥ 50)', val: '−8', d: 7.6 },
];
const LABELS = [
  { t: 'Sangat Layak', r: '≥ 80' }, { t: 'Layak', r: '≥ 60' }, { t: 'Cukup', r: '≥ 40' }, { t: 'Kurang Layak', r: '≥ 20' }, { t: 'Tidak Layak', r: '< 20' },
];
const R = REST.left;
const CLAMP = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const EASE = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const hl = (frame: number, fps: number, a: number, b: number) => prog(frame, a * fps, a * fps + 14) * (1 - prog(frame, b * fps - 10, b * fps));
const tr = (frame: number, fps: number, a: number, d = 0.35) => prog(frame, a * fps, (a + d) * fps, EASE);

/** 6.1 Membaca skor area */
export const S6_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const at = (s: number) => pop(frame, fps, s * fps);
  const END = maxScroll('C01');
  const scroll = interpolate(t, [8.8, 9.8], [0, END], { ...CLAMP, easing: EASE });
  const pending = at(10.0);
  const after = at(11.4);
  const panel = at(4.8) * (1 - prog(frame, 16.8 * fps, 17.4 * fps));
  return (
    <FlowStage
      role="Pengguna" who="Satria" faceId="fc-6-1-satria" faceTitle="Satria: membaca skor area" tint={TINT.pengguna}
      screen={<Scroll id="C01" scroll={scroll} />}
      overlay={
        <>
          <Highlight x={16} y={126} w={358} h={130} progress={hl(frame, fps, 1.4, 4.4)} />
          <Highlight x={34} y={onScreen(366, 0)} w={322} h={30} progress={hl(frame, fps, 7.6, 8.8)} />
          <Highlight x={16} y={onScreen(946, END)} w={358} h={117} progress={hl(frame, fps, 10.0, 13.4)} />
        </>
      }
      steps={[
        { at: 0, title: 'Ringkasan area', body: 'Skor dihitung dari laporan terverifikasi, cuaca, dan kualitas udara di radius 500 m.' },
        { at: 4.6, title: 'Cara skor dihitung', body: 'Mulai dari 100, dikurangi penalti tiap hambatan. Hambatan disabilitas dikali 1,5.' },
        { at: 8.8, title: 'Yang menunggu belum dihitung', body: 'Laporan berstatus Menunggu verifikasi baru masuk skor setelah dua konfirmasi.' },
        { at: 13.6, title: 'Lima label skor', body: 'Dari Sangat Layak sampai Tidak Layak, supaya angka mudah dibaca.' },
      ]}
      cam={[
        { t: 0, x: 2350, y: 600, s: 0.9, ry: -48, rx: 10, rz: 4 },
        { t: 1.2, ...R },
        { t: 1.5 },
        { t: 2.4, ...focus(195, 200, 1.5, R.x, 470), ry: -10 },
        { t: 4.0 },
        { t: 5.0, x: 990, y: 545, s: 0.9, ry: -8, rx: 3, rz: 0 },
        { t: 12.0 },
        { t: 12.4, ry: -4 },
        { t: 16.6 },
        { t: 17.5, ...R },
      ]}
    >
      <div style={{ position: 'absolute', left: 1225, top: 150, width: 640, fontFamily: FONT, opacity: panel, translate: `${(1 - panel) * 60}px 0px` }}>
        <Card style={{ padding: '22px 28px' }}>
          <div style={{ fontSize: 30, fontWeight: 800, marginBottom: 6 }}>Walkability Index · 500 m</div>
          {ROWS.map((r) => {
            const p = at(r.d);
            return (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 27, height: p * 54, overflow: 'hidden', borderTop: `${3 * Math.min(1, p * 3)}px solid ${C.divider}`, opacity: p, translate: `${(1 - p) * 30}px 0px` }}>
                <span>{r.label}</span><span style={{ fontFamily: MONO, fontWeight: 700 }}>{r.val}</span>
              </div>
            );
          })}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 25, padding: '0 12px', margin: '0 -12px', borderRadius: 12, border: `${4 * Math.min(1, pending * 3)}px dashed ${C.ink}`, opacity: pending, translate: `${(1 - pending) * 40}px 0px`, height: pending * 58, overflow: 'hidden', color: C.muted }}>
            <span style={{ fontWeight: 700 }}>Jalur terhalang · menunggu 1/2</span><span style={{ fontFamily: MONO, fontWeight: 700 }}>belum</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 12 * at(8.0), borderTop: `5px solid ${C.ink}`, paddingTop: 10 * at(8.0), height: at(8.0) * 112, overflow: 'hidden', opacity: at(8.0) }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>Hasil</span>
            <span><span style={{ fontSize: 86, fontWeight: 800, color: C.amberDeep }}>56</span><span style={{ fontSize: 34, fontWeight: 800, marginLeft: 14 }}>Cukup</span></span>
          </div>
          <div style={{ fontSize: 23, lineHeight: 1.3, padding: '10px 14px', marginTop: 10 * after, borderRadius: 14, backgroundColor: C.amberSoft, border: `3px solid ${C.ink}`, height: after * 92, overflow: 'hidden', opacity: after }}>
            Setelah 2/2: <b>4 × 4 × 1,5 = −24</b>
            <div>skor area menjadi <b>32 · Kurang Layak</b></div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 * at(13.8), height: at(13.8) * 84, overflow: 'hidden', opacity: at(13.8) }}>
            {LABELS.map((l) => <Chip key={l.t} size={19} bg={l.t === 'Cukup' ? C.amber : C.card}>{l.t} {l.r}</Chip>)}
          </div>
        </Card>
      </div>
      <GuideTag text="angka contoh dari data seed ITB" style={{ left: 1225, top: 96 }} />
      <VoNote who="Satria" text="cara skor area dihitung, laporan menunggu belum dihitung" bottom={16} />
    </FlowStage>
  );
};

/** 6.2 Mencari tempat makan */
export const S6_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sheet = prog(frame, 5.4 * fps, 6.0 * fps, EASE) * (1 - prog(frame, 13.3 * fps, 13.8 * fps, EASE));
  const src = pop(frame, fps, 1.5 * fps);
  return (
    <FlowStage
      role="Pengguna" who="Satria" faceId="fc-6-2-satria" faceTitle="Satria: mencari tempat makan" tint={TINT.pengguna}
      screen={
        <>
          <Fade p={tr(frame, fps, 13.4, 0.3)} from={<Frame id="G02" />} to={<Frame id="G04" />} />
          <div style={{ ...FULL, opacity: Math.min(1, sheet * 1.6) }}>
            <Frame id="G03" style={{ clipPath: 'inset(0 0 385px 0)' }} />
          </div>
          <div style={{ ...FULL, translate: `0px ${(1 - sheet) * 400}px` }}>
            <Frame id="G03" style={{ clipPath: 'inset(459px 0 0 0)' }} />
          </div>
        </>
      }
      mock={
        <>
          <Tap x={350} y={120} progress={prog(frame, 4.6 * fps, 5.4 * fps)} />
          <Tap x={284} y={796} progress={prog(frame, 12.6 * fps, 13.4 * fps)} />
        </>
      }
      overlay={
        <>
          <Highlight x={16} y={184} w={358} h={426} progress={hl(frame, fps, 0.9, 4.2)} />
          <Highlight x={22} y={536} w={346} h={134} progress={hl(frame, fps, 6.4, 8.6)} />
          <Highlight x={22} y={686} w={198} h={62} progress={hl(frame, fps, 8.9, 11.0)} />
        </>
      }
      steps={[
        { at: 0, title: 'Tempat makan ramah akses', body: 'Daftar dari CuliNear diambil sekali (maks. 100), lalu dicari dan disaring di HP.' },
        { at: 4.4, title: 'Filter aksesibilitas', body: 'Ramp, akses kursi roda, toilet luas, dan kursi bersandaran.' },
        { at: 8.6, title: 'Jarak maksimal', body: 'Jaraknya dihitung dengan rumus Haversine di layanan integrasi.', tags: ['Haversine'] },
        { at: 11.2, title: 'Kenapa disaring di HP?', body: 'Permintaan CuliNear: server mereka tanpa cache, jadi daftar cukup diambil sekali.' },
      ]}
      cam={[
        { t: 0, ...R },
        { t: 0.5 },
        { t: 1.2, ...focus(195, 400, 1.3, R.x), ry: -9 },
        { t: 3.8 },
        { t: 4.5, ...focus(300, 200, 1.3, R.x, 430), ry: -16, rz: -1.5 },
        { t: 5.6, ...R, ry: -12, rz: 0 },
        { t: 6.3, ...focus(195, 600, 1.42, R.x), ry: -9 },
        { t: 8.5 },
        { t: 9.1, ...focus(150, 717, 1.5, R.x, 600), ry: -12, rx: 6 },
        { t: 10.8 },
        { t: 11.6, ...R, ry: -18, rx: 3 },
        { t: 12.3, ...focus(284, 780, 1.3, R.x, 640), ry: -12, rx: 8 },
        { t: 13.6 },
        { t: 14.5, ...R },
      ]}
    >
      <div style={{ position: 'absolute', left: 1330, top: 930, opacity: src }}><Chip size={22} bg={C.card}>Data kuliner: CuliNear (K02 The Deadliners)</Chip></div>
      <VoNote who="Satria" text="mencari tempat makan ramah akses dari data CuliNear" />
    </FlowStage>
  );
};

/** 6.3 Kapan berangkat */
export const S6_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const END = maxScroll('H01');
  const scroll = interpolate(t, [4.0, 4.8, 9.0, 10.0], [0, 500, 500, END], { ...CLAMP, easing: EASE });
  const sum = pop(frame, fps, 15.0 * fps);
  const y = (contentY: number) => onScreen(contentY, scroll);
  return (
    <FlowStage
      role="Pengguna" who="Satria" faceId="fc-6-3-satria" faceTitle="Satria: rencana keberangkatan" tint={TINT.pengguna}
      screen={<Push p={tr(frame, fps, 0.5, 0.5)} from={<Frame id="G04" />} to={<Scroll id="H01" scroll={scroll} />} />}
      mock={
        <>
          <Tap x={195} y={290} progress={prog(frame, 0.1 * fps, 0.9 * fps)} />
          <Tap x={195} y={y(510)} progress={prog(frame, 3.2 * fps, 4.0 * fps)} />
        </>
      }
      overlay={
        <>
          <Highlight x={34} y={y(303)} w={322} h={167} progress={hl(frame, fps, 1.2, 3.2)} />
          <Highlight x={16} y={y(914)} w={358} h={252} progress={hl(frame, fps, 10.2, 12.0)} />
          <Highlight x={16} y={y(1182)} w={358} h={216} progress={hl(frame, fps, 12.3, 14.6)} />
          <Highlight x={16} y={y(1414)} w={358} h={32} progress={hl(frame, fps, 14.8, 17.0)} />
        </>
      }
      breakouts={[{ from: 6.1, to: 8.8, rect: [16, onScreen(568, 500), 358, 294], dx: 330, dy: -30, z: 220, k: 1.2, label: 'BerangkatPas' }]}
      steps={[
        { at: 0, title: 'Rencanakan keberangkatan', body: 'Isi jam tiba 15.30, pilih jalan kaki, lalu hitung.' },
        { at: 4.4, title: 'Berangkat 15.02', body: 'Dari BerangkatPas: rute OSRM 15 menit, tambahan cuaca 3 menit, dan cadangan 10 menit.' },
        { at: 9.0, title: 'Skor trotoar sekitar tujuan', body: 'Dari StepSafe sendiri: /walkability dan /insights.' },
        { at: 12.2, title: 'Ulasan pengguna disabilitas', body: 'Dari CuliNear: /partner/ulasan.' },
        { at: 14.8, title: 'Satu layar, tiga kelompok', body: 'Satu permintaan ke layanan integrasi, tiga sumber data.' },
      ]}
      cam={[
        { t: 0, ...R },
        { t: 0.6 },
        { t: 1.2, ...focus(195, 470, 1.4, R.x), ry: -9 },
        { t: 3.9 },
        { t: 4.6, ...R, ry: -16 },
        { t: 6.0, ry: -20 },
        { t: 8.6 },
        { t: 9.4, ...R },
        { t: 10.4, ...focus(195, 340, 1.45, R.x, 500), ry: -9 },
        { t: 11.8 },
        { t: 12.6, ...focus(195, 640, 1.35, R.x), ry: -12, rz: 1 },
        { t: 14.4 },
        { t: 15.2, x: 1010, y: 545, s: 0.92, ry: -6, rx: 3, rz: 0 },
      ]}
    >
      <div style={{ position: 'absolute', left: 1395, top: 250, width: 460, opacity: sum, translate: `${(1 - sum) * 50}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: '22px 26px' }}>
          <div style={{ fontSize: 30, fontWeight: 800 }}>Satu layar, tiga kelompok</div>
          {[['StepSafe (K01)', 'skor trotoar'], ['BerangkatPas (K02)', 'jam berangkat'], ['CuliNear (K02)', 'tempat dan ulasan']].map(([a, b], i) => {
            const q = pop(frame, fps, (15.4 + i * 0.4) * fps);
            return <div key={a} style={{ fontSize: 25, marginTop: 12, opacity: q }}><b>{a}</b><div style={{ color: C.muted }}>{b}</div></div>;
          })}
        </Card>
      </div>
      <VoNote who="Satria" text="rencana perjalanan: jam berangkat, skor trotoar, ulasan" />
    </FlowStage>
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
      <div style={{ position: 'absolute', inset: 0, opacity: 1 - prog(frame, 14.8 * fps, 15.2 * fps) }}>
        <Pip id="th-6-4-evan" who="Evan" title="Evan: layanan integrasi" x={640} y={140} w={400} delay={0.6 * fps} />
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
  const t = frame / fps;
  const card = pop(frame, fps, 15.0 * fps);
  const RR = REST.right;
  const P_END = maxScroll('I01');
  const H_END = maxScroll('H02');
  const sp = interpolate(t, [1.4, 2.2], [0, P_END], { ...CLAMP, easing: EASE });
  const sh = interpolate(t, [7.3, 7.8, 10.0, 10.8], [0, 400, 400, H_END], { ...CLAMP, easing: EASE });
  const yh = (contentY: number) => onScreen(contentY, sh);
  return (
    <FlowStage
      role="Pengguna" who="Satria" faceId="fc-6-5-satria" faceTitle="Satria: simulasi mitra mati" tint={TINT.pengguna} side="right"
      screen={
        <Push p={tr(frame, fps, 6.8, 0.5)}
          from={
            <Fade p={tr(frame, fps, 4.6, 0.3)}
              from={<Fade p={tr(frame, fps, 3.0, 0.2)} from={<Scroll id="I01" scroll={sp} />} to={<Scroll id="I04" scroll={sp} />} />}
              to={<Frame id="G05" />}
            />
          }
          to={<Scroll id="H02" scroll={sh} />}
        />
      }
      mock={
        <>
          <Tap x={338} y={onScreen(690, P_END)} progress={prog(frame, 2.6 * fps, 3.4 * fps)} />
          <Tap x={273} y={808} progress={prog(frame, 4.2 * fps, 5.0 * fps)} />
        </>
      }
      overlay={
        <>
          <Highlight x={16} y={onScreen(594, P_END)} w={358} h={143} progress={hl(frame, fps, 2.2, 4.4)} />
          <Highlight x={16} y={184} w={358} h={201} progress={hl(frame, fps, 5.1, 6.7)} />
          <Highlight x={34} y={yh(1170)} w={322} h={88} progress={hl(frame, fps, 10.9, 12.4)} />
          <Highlight x={16} y={yh(832)} w={358} h={142} progress={hl(frame, fps, 12.6, 14.6)} />
        </>
      }
      breakouts={[{ from: 7.9, to: 10.0, rect: [16, onScreen(568, 400), 358, 212], dx: -330, dy: -30, z: 220, k: 1.25, label: 'unavailable' }]}
      steps={[
        { at: 0, title: 'Mode uji ketahanan', body: 'Saklar Simulasikan API mitra mati di Profil, khusus untuk demo.' },
        { at: 4.6, title: 'Daftar tempat: Tidak tersedia', body: 'Pesan jelas dan tombol Coba lagi. Fitur lain tetap dapat dipakai.' },
        { at: 7.2, title: 'BerangkatPas: Tidak tersedia', body: 'Layanan integrasi tetap menjawab 200. Sumber yang gagal diberi tanda.' },
        { at: 10.0, title: 'CuliNear: Tersimpan', body: 'Ulasan dari cache tampil beserta waktu terakhir diperbarui.' },
        { at: 12.4, title: 'Skor StepSafe tetap tampil', body: 'Satu sumber gagal, aplikasi tidak ikut jatuh.' },
      ]}
      cam={[
        { t: 0, x: -450, y: 600, s: 0.9, ry: 48, rx: 10, rz: -4 },
        { t: 1.2, ...RR },
        { t: 1.6 },
        { t: 2.4, ...focus(300, 460, 1.45, RR.x, 560), ry: 8, rx: 4 },
        { t: 3.8 },
        { t: 4.5, ...focus(273, 790, 1.3, RR.x, 640), ry: 10, rx: 10 },
        { t: 5.3, ...focus(195, 290, 1.35, RR.x), ry: 9, rx: 3 },
        { t: 6.6 },
        { t: 7.4, ...RR, ry: 20, rx: 3 },
        { t: 9.9 },
        { t: 10.7, ...focus(195, 610, 1.4, RR.x), ry: 9 },
        { t: 12.2 },
        { t: 12.9, ...focus(195, 300, 1.4, RR.x, 470), ry: 11 },
        { t: 14.4 },
        { t: 15.2, x: 880, y: 545, s: 0.95, ry: 10, rx: 3 },
      ]}
    >
      <div style={{ position: 'absolute', left: 100, top: 330, width: 520, opacity: card, translate: `${(1 - card) * -40}px 0px`, fontFamily: FONT }}>
        <Card style={{ padding: '22px 26px' }} bg={C.successSoft}>
          <div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.15 }}>Satu sumber gagal, aplikasi tidak crash.</div>
          <div style={{ fontSize: 26, color: C.ink, marginTop: 8 }}>Kondisi gagal yang tertangani, sesuai syarat demo.</div>
        </Card>
      </div>
      <VoNote who="Satria" text="simulasi mitra mati, tampilan Tersimpan dan Tidak tersedia" />
    </FlowStage>
  );
};
