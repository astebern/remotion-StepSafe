import React from 'react';
import { Interactive, interpolate, Sequence, useCurrentFrame, useVideoConfig } from 'remotion';
import { pop, prog } from '../anim';
import { Backdrop } from '../components/Backdrop';
import { Card, Chip } from '../components/Brutal';
import { Node, Wire } from '../components/Flow';
import { DetailLaporan } from '../components/MockScreens';
import { Tap } from '../components/Phone';
import { FlowStage, focus, REST } from '../components/FlowStage';
import { Pip } from '../components/Pip';
import { GuideTag, VoNote } from '../components/VoNote';
import { C, FONT, TINT } from '../theme';

/** 5.1 Evan memvalidasi */
export const S5_1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const confirms = t < 4.4 ? 0 : t < 8.6 ? 1 : 2;
  const verified = confirms === 2;
  const mode = (t >= 4.4 && t < 6.8) || t >= 8.6 ? 'done' : 'validator';
  const pressed = (t > 3.8 && t < 4.3) || (t > 8.0 && t < 8.5);
  const swap = prog(frame, 6.6 * fps, 7.1 * fps);
  const toast = prog(frame, 7.0 * fps, 7.4 * fps) * (1 - prog(frame, 9.0 * fps, 9.4 * fps));
  const rep = (d: number) => pop(frame, fps, d * fps);
  const RR = REST.right;
  const RULES = [
    { k: '400', v: 'Validasi laporan sendiri', d: 14.9 },
    { k: '409', v: 'Validasi dua kali dari akun yang sama', d: 15.5 },
    { k: '2/2', v: 'Dua konfirmasi dari akun berbeda → terverifikasi', d: 16.1 },
  ];
  return (
    <FlowStage
      role="Validator" who="Evan" faceId="fc-5-1-evan" faceTitle="Evan: memvalidasi laporan Satria" tint={TINT.validator} side="right"
      recId="rec-5-1-validasi"
      screen={
        <div style={{ position: 'absolute', inset: 0, translate: `${-swap * 0}px 0px` }}>
          <DetailLaporan confirms={confirms} verified={verified} mode={mode} pressed={pressed} />
        </div>
      }
      mock={
        <>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: C.cream, opacity: swap * (1 - prog(frame, 7.1 * fps, 7.5 * fps)) }} />
          <div style={{ position: 'absolute', left: 16, right: 16, top: 112, opacity: toast, translate: `0px ${(1 - toast) * -16}px`, backgroundColor: C.infoSoft, border: `2px solid ${C.ink}`, borderRadius: 12, boxShadow: `3px 3px 0 ${C.ink}`, padding: '9px 12px', fontFamily: FONT, fontSize: 13, color: C.ink }}>
            Masuk sebagai <b>demo@stepsafe.test</b>
          </div>
          <Tap x={195} y={512} progress={prog(frame, 3.6 * fps, 4.5 * fps)} />
          <Tap x={195} y={512} progress={prog(frame, 7.9 * fps, 8.8 * fps)} />
        </>
      }
      breakouts={[{ from: 9.0, to: 11.6, rect: [16, 300, 358, 156], dx: -320, dy: -60, z: 210, k: 1.3, label: 'Terverifikasi' }]}
      steps={[
        { at: 0, title: 'Buka laporan Satria', body: 'Laporan baru masih Menunggu verifikasi dan belum dihitung dalam skor.' },
        { at: 3.2, title: 'Masih terjadi?', body: 'Evan mengonfirmasi dari akunnya sendiri. Satu akun hanya bisa memvalidasi sekali.', tags: ['1/2'] },
        { at: 6.8, title: 'Akun kedua ikut mengonfirmasi', body: 'Akun demo@stepsafe.test menekan Masih terjadi. Dua dari dua: Terverifikasi.', tags: ['2/2'] },
        { at: 11.6, title: 'Reputasi bertambah', body: 'Pelapor mendapat +10, setiap validator mendapat +2.' },
        { at: 14.6, title: 'Aturan di server', body: 'Validasi laporan sendiri ditolak 400. Validasi dua kali ditolak 409.' },
      ]}
      cam={[
        { t: 0, x: -450, y: 600, s: 0.9, ry: 48, rx: 10, rz: -4 },
        { t: 1.3, ...RR },
        { t: 2.6 },
        { t: 3.4, ...focus(195, 512, 1.45, RR.x, 600), ry: 8 },
        { t: 5.6 },
        { t: 6.4, ...RR, ry: 18 },
        { t: 7.0 },
        { t: 7.7, ...focus(195, 512, 1.35, RR.x, 600), ry: 9 },
        { t: 8.6 },
        { t: 9.0, ...RR, ry: 20 },
        { t: 11.4 },
        { t: 12.2, x: 880, y: 545, s: 0.95, ry: 10, rx: 3, rz: 0 },
      ]}
    >
      <div style={{ position: 'absolute', left: 100, top: 210, display: 'flex', flexDirection: 'column', gap: 18, alignItems: 'flex-start' }}>
        <div style={{ opacity: rep(12.2), translate: `${(1 - rep(12.2)) * -30}px 0px` }}><Chip size={34} bg={C.successSoft}>+10 reputasi pelapor</Chip></div>
        <div style={{ opacity: rep(12.8), translate: `${(1 - rep(12.8)) * -30}px 0px` }}><Chip size={34} bg={C.successSoft}>+2 validator</Chip></div>
      </div>
      <div style={{ position: 'absolute', left: 100, top: 430, width: 520, display: 'flex', flexDirection: 'column', gap: 16, fontFamily: FONT }}>
        {RULES.map((r) => {
          const p = rep(r.d);
          return (
            <div key={r.k} style={{ opacity: p, translate: `${(1 - p) * -30}px 0px` }}>
              <Card style={{ padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 18 }} shadow={8} radius={20}>
                <div style={{ fontSize: 34, fontWeight: 800, minWidth: 74 }}>{r.k}</div>
                <div style={{ fontSize: 25, lineHeight: 1.25 }}>{r.v}</div>
              </Card>
            </div>
          );
        })}
      </div>
      <GuideTag text="layar Detail Laporan digambar ulang (belum ada di Figma)" style={{ left: 560, top: 70 }} />
      <VoNote who="Evan" text="memvalidasi laporan Satria, kenapa butuh 2 akun" />
    </FlowStage>
  );
};

/** 5.2 Peta konteks */
export const S5_2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (s: number) => pop(frame, fps, s * fps);
  const w = (a: number, b: number) => prog(frame, a * fps, b * fps);
  const legend = at(17);
  return (
    <Backdrop>
      <Interactive.Div name="Judul" style={{ position: 'absolute', left: 80, top: 140, fontFamily: FONT, fontWeight: 800, fontSize: 60, color: '#111111', opacity: interpolate(frame, [0.2 * fps, 0.8 * fps], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }}>
        Bounded context
      </Interactive.Div>
      <div style={{ position: 'absolute', left: 80, top: 240, width: 1220, height: 740, border: `5px dashed ${C.ink}`, borderRadius: 34, backgroundColor: 'rgba(245,163,15,0.06)', opacity: at(0.5) }}>
        <div style={{ position: 'absolute', left: 26, top: 14, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.amberDeep }}>StepSafe (K01)</div>
      </div>
      <Wire pts={[[650, 400], [730, 400]]} p={w(4.5, 5.2)} width={6} />
      <div style={{ position: 'absolute', left: 560, top: 502, width: 260, textAlign: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 22, opacity: w(5, 5.4) }}>laporan verified ↑</div>
      <Node x={130} y={300} w={520} h={190} title="Community Reporting" sub="laporan, validasi silang, TTL 7 hari" bg={C.amber} p={at(1.5)} />
      <Node x={730} y={300} w={520} h={190} title="Walkability & Insight" sub="skor 0–100, isu dominan, rasio disabilitas" bg={C.amber} p={at(3)} />
      <Node x={130} y={560} w={520} h={160} title="Identity & Access" sub="JWT, reputasi, API key mitra" bg={C.surface} p={at(6)} />
      <Node x={730} y={560} w={520} h={160} title="Layanan integrasi (ACL)" sub="nama → name, jenis → category" bg={C.infoSoft} p={at(8)} />
      <Node x={730} y={780} w={520} h={160} title="Environmental ACL" sub="Open-Meteo → EnvironmentalConditions" bg={C.infoSoft} p={at(13)} />
      <div style={{ position: 'absolute', left: 130, top: 800, width: 520, opacity: at(16), fontFamily: FONT }}>
        <Card style={{ padding: '14px 20px' }} bg={C.cream}>
          <div style={{ fontSize: 26, fontWeight: 800 }}>Supplier bagi kelompok lain</div>
          <div style={{ fontSize: 22, color: C.muted, marginTop: 4 }}>/walkability, /insights, /reports lewat X-API-Key</div>
        </Card>
      </div>
      <Node x={1390} y={420} w={450} h={140} title="CuliNear" sub="K02 The Deadliners" p={at(9)} dashed />
      <Node x={1390} y={600} w={450} h={140} title="BerangkatPas" sub="K02" p={at(10)} dashed />
      <Node x={1390} y={790} w={450} h={140} title="Open-Meteo" sub="cuaca dan AQI" p={at(14)} dashed />
      <Wire pts={[[1390, 490], [1320, 490], [1320, 620], [1250, 620]]} p={w(11, 11.8)} width={5} />
      <Wire pts={[[1390, 670], [1320, 670], [1320, 660], [1250, 660]]} p={w(11.3, 12)} width={5} />
      <Wire pts={[[1390, 860], [1250, 860]]} p={w(15, 15.6)} width={5} />
      <div style={{ position: 'absolute', left: 1390, top: 970, display: 'flex', gap: 12, opacity: legend }}>
        <Chip size={22} bg={C.amber}>core</Chip><Chip size={22} bg={C.infoSoft}>ACL</Chip><Chip size={22} bg={C.surface}>generic</Chip>
      </div>
      <Pip id="th-5-evan" who="Evan" title="Evan: bounded context" x={1450} y={150} w={380} />
    </Backdrop>
  );
};

const COLS = [
  { head: 'Core', bg: C.amber, items: ['Walkability Scoring & Area Insight', 'Crowdsourced Sidewalk Reporting & Consensus'], d: 3 },
  { head: 'Supporting', bg: C.amberSoft, items: ['Environmental Context Integration', 'Departure Planning Integration', 'Accessible Destination Discovery'], d: 6 },
  { head: 'Generic', bg: C.surface, items: ['Identity & API Key Management'], d: 9 },
];
const RULES = [
  { big: '2', unit: 'konfirmasi', body: 'dari akun berbeda, bukan pelapor → verified', d: 3.5 },
  { big: '7', unit: 'hari', body: 'masa berlaku laporan, lalu expired', d: 6 },
  { big: '×1,5', unit: '', body: 'penalti untuk hambatan disabilitas', d: 8.5 },
  { big: '+10', unit: '/ +2 / −5', body: 'reputasi pelapor, validator, laporan ditolak', d: 11 },
];

/** 5.3 Inti yang dibangun sendiri */
export const S5_3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (s: number) => pop(frame, fps, s * fps);
  const story = at(15);
  return (
    <Backdrop>
      <Node x={250} y={170} w={680} h={110} title="Pedestrian Mobility and Accessibility" sub="domain utama" bg={C.navy} color={C.cream} p={at(0.6)} size={32} />
      <Wire pts={[[590, 280], [590, 320], [250, 320], [250, 360]]} p={prog(frame, 2 * fps, 2.8 * fps)} width={5} head={false} />
      <Wire pts={[[590, 320], [620, 320], [620, 360]]} p={prog(frame, 2 * fps, 2.8 * fps)} width={5} head={false} />
      <Wire pts={[[590, 320], [990, 320], [990, 360]]} p={prog(frame, 2 * fps, 2.8 * fps)} width={5} head={false} />
      {COLS.map((col, ci) => (
        <div key={col.head} style={{ position: 'absolute', left: 80 + ci * 370, top: 360, width: 340, fontFamily: FONT }}>
          <div style={{ opacity: at(col.d), translate: `0px ${(1 - at(col.d)) * 20}px` }}><Chip size={28} bg={col.bg}>{col.head}</Chip></div>
          {col.items.map((it, ii) => {
            const p = at(col.d + 0.6 + ii * 0.5);
            return (
              <div key={it} style={{ marginTop: 16, opacity: p, translate: `0px ${(1 - p) * 30}px` }}>
                <Card style={{ padding: '14px 18px', minHeight: 70 }} bg={col.bg === C.amber ? C.amberSoft : C.card} shadow={7} radius={20}>
                  <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.2 }}>{it}</div>
                </Card>
              </div>
            );
          })}
        </div>
      ))}
      <div style={{ position: 'absolute', left: 1220, top: 170, width: 620, fontFamily: FONT, opacity: at(2.5) }}>
        <Card style={{ padding: '22px 28px' }}>
          <div style={{ fontSize: 36, fontWeight: 800, marginBottom: 6 }}>Aturan bisnis inti</div>
          {RULES.map((r) => {
            const p = at(r.d);
            return (
              <div key={r.big} style={{ display: 'flex', alignItems: 'baseline', gap: 16, borderTop: `3px solid ${C.divider}`, paddingTop: 12, marginTop: 12, opacity: p, translate: `${(1 - p) * 30}px 0px` }}>
                <div style={{ fontSize: 50, fontWeight: 800, color: C.amberDeep, minWidth: 250, whiteSpace: 'nowrap' }}>{r.big}<span style={{ fontSize: 22, color: C.ink, marginLeft: 8 }}>{r.unit}</span></div>
                <div style={{ fontSize: 24, color: C.muted, lineHeight: 1.25 }}>{r.body}</div>
              </div>
            );
          })}
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 80, top: 830, width: 1100, opacity: story, translate: `0px ${(1 - story) * 30}px`, fontFamily: FONT }}>
        <Card style={{ padding: '18px 26px' }} bg={C.infoSoft}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.info }}>USER STORY US-04</div>
          <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.3, marginTop: 4 }}>Sebagai penyandang disabilitas, saya ingin tahu hambatan akses di area tujuan dan tempat makan yang ramah kursi roda.</div>
        </Card>
      </div>
      <Sequence durationInFrames={15 * fps} name="PiP Evan">
        <Pip id="th-5-evan" who="Evan" title="Evan: subdomain dan aturan" x={1460} y={780} w={360} />
      </Sequence>
      <Sequence from={15 * fps} name="PiP Satria">
        <Pip id="th-5-3-satria" who="Satria" title="Satria: user story" x={1460} y={780} w={360} />
      </Sequence>
    </Backdrop>
  );
};

/** 5.4 Arsitektur utuh */
export const S5_4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const at = (s: number) => pop(frame, fps, s * fps);
  const w = (a: number) => prog(frame, a * fps, (a + 0.7) * fps);
  return (
    <Backdrop>
      <div style={{ position: 'absolute', left: 760, top: 170, width: 1080, height: 390, border: `5px dashed ${C.ink}`, borderRadius: 30, backgroundColor: 'rgba(19,35,58,0.05)', opacity: at(2) }}>
        <div style={{ position: 'absolute', left: 22, top: 12, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.navy }}>STB · Docker · mem_limit total 576 MB</div>
      </div>
      <div style={{ position: 'absolute', left: 760, top: 640, width: 700, height: 340, border: `5px dashed ${C.ink}`, borderRadius: 30, backgroundColor: 'rgba(29,78,216,0.05)', opacity: at(8) }}>
        <div style={{ position: 'absolute', left: 22, top: 12, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.info }}>VM Argos (bukan di STB)</div>
      </div>
      <Node x={80} y={430} w={280} h={180} title="Aplikasi Android" sub="Expo · React Native" bg={C.amber} p={at(0.5)} />
      <Node x={430} y={250} w={260} h={130} title="Cloudflare" sub="HTTPS" bg={C.infoSoft} p={at(1.3)} size={30} />
      <Node x={790} y={240} w={240} h={130} title="Nginx" sub="gateway" p={at(2.6)} size={30} />
      <Node x={1070} y={240} w={250} h={130} title="core-service" sub="Node · Express" bg={C.amberSoft} p={at(3.2)} size={30} />
      <Node x={1360} y={240} w={220} h={130} title="PostgreSQL" sub="internal" p={at(3.8)} size={30} />
      <Node x={1610} y={420} w={230} h={120} title="Open-Meteo" sub="lewat ACL" p={at(5)} size={28} dashed />
      <Node x={790} y={720} w={300} h={130} title="Layanan integrasi" sub="stepsafe-int.stei.fun" bg={C.infoSoft} p={at(8.6)} size={30} />
      <Node x={1120} y={720} w={300} h={130} title="Warm standby" sub="salinan stack STB" p={at(9.4)} size={30} />
      <Node x={1540} y={640} w={300} h={120} title="CuliNear" sub="K02" p={at(10.4)} size={30} dashed />
      <Node x={1540} y={820} w={300} h={120} title="BerangkatPas" sub="K02" p={at(10.8)} size={30} dashed />
      <Node x={80} y={760} w={280} h={150} title="Nominatim + OSM" sub="cari lokasi, peta" p={at(13)} size={28} dashed />
      <Wire pts={[[360, 470], [395, 470], [395, 315], [430, 315]]} p={w(1.6)} />
      <Wire pts={[[690, 315], [790, 305]]} p={w(2.9)} />
      <Wire pts={[[1030, 305], [1070, 305]]} p={w(3.4)} />
      <Wire pts={[[1320, 305], [1360, 305]]} p={w(4)} />
      <Wire pts={[[1195, 370], [1195, 480], [1610, 480]]} p={w(5.4)} />
      <Wire pts={[[360, 570], [560, 570], [560, 785], [790, 785]]} p={w(9)} />
      <Wire pts={[[940, 720], [940, 600], [1195, 600], [1195, 370]]} p={w(11.5)} dashed />
      <Wire pts={[[1090, 760], [1110, 760], [1110, 700], [1540, 700]]} p={w(11)} />
      <Wire pts={[[1090, 820], [1110, 820], [1110, 880], [1540, 880]]} p={w(11.2)} />
      <Wire pts={[[220, 610], [220, 760]]} p={w(13.3)} />
      <div style={{ position: 'absolute', left: 80, top: 150, width: 330, opacity: at(15), fontFamily: FONT }}>
        <Card style={{ padding: '18px 24px' }}>
          <div style={{ fontSize: 30, fontWeight: 800 }}>Kunci API mitra tidak ada di APK</div>
          <div style={{ fontSize: 24, color: C.muted, marginTop: 4 }}>Aplikasi hanya memanggil layanan integrasi, yang menyimpan kunci di .env</div>
        </Card>
      </div>
      <VoNote who="Evan" text="arsitektur utuh: STB, VM Argos, mitra, API publik" />
    </Backdrop>
  );
};
