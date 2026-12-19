// Urutan dan durasi seluruh video. Ubah durasi scene (dalam frame, 30 fps) di sini:
// komposisi bagian dan video penuh menghitung ulang panjangnya sendiri.
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
/** Crossfade antarscene di dalam satu bagian. */
export const SCENE_FADE = 12;
/** Panjang sapuan panel di antara bagian (tidak memotong durasi). */
export const PART_WIPE = 30;

export type SceneDef = { id: string; title: string; frames: number };
export type PartDef = { id: string; number: string; title: string; tag: string | null; scenes: SceneDef[] };

export const PARTS: PartDef[] = [
  { id: 'P1', number: '01', title: 'Pembuka', tag: null, scenes: [
    { id: 'S1_1', title: '1.1 Roda di trotoar rusak', frames: 150 },
    { id: 'S1_2', title: '1.2 Hambatan satu per satu', frames: 216 },
    { id: 'S1_3', title: '1.3 Pertanyaan di layar', frames: 165 },
    { id: 'S1_4', title: '1.4 Logo StepSafe', frames: 165 },
  ] },
  { id: 'P2', number: '02', title: 'Kenalan', tag: 'Tentang StepSafe', scenes: [
    { id: 'S2_1', title: '2.1 Satria dan Evan', frames: 360 },
    { id: 'S2_2', title: '2.2 StepSafe dalam satu menit', frames: 900 },
  ] },
  { id: 'P3', number: '03', title: 'Lapor di lokasi', tag: 'Aplikasi mobile', scenes: [
    { id: 'S3_1', title: '3.1 Buka aplikasi di lokasi', frames: 420 },
    { id: 'S3_2', title: '3.2 Peta dan skor area', frames: 540 },
    { id: 'S3_3', title: '3.3 Isi laporan', frames: 600 },
    { id: 'S3_4', title: '3.4 Terkirim, status pending', frames: 480 },
  ] },
  { id: 'P4', number: '04', title: 'Dari HP ke STB', tag: 'Implementasi & deployment', scenes: [
    { id: 'S4_1', title: '4.1 Request menuju STB', frames: 390 },
    { id: 'S4_2', title: '4.2 STB yang sebenarnya', frames: 660 },
    { id: 'S4_3', title: '4.3 Penjaga gerbang', frames: 660 },
    { id: 'S4_4', title: '4.4 Kalau STB mati', frames: 540 },
  ] },
  { id: 'P5', number: '05', title: 'Kenapa 2 akun', tag: 'Perancangan sistem', scenes: [
    { id: 'S5_1', title: '5.1 Evan memvalidasi', frames: 600 },
    { id: 'S5_2', title: '5.2 Peta konteks', frames: 720 },
    { id: 'S5_3', title: '5.3 Inti yang dibangun sendiri', frames: 660 },
    { id: 'S5_4', title: '5.4 Arsitektur utuh', frames: 600 },
  ] },
  { id: 'P6', number: '06', title: 'Rencana makan', tag: 'Demonstrasi integrasi', scenes: [
    { id: 'S6_1', title: '6.1 Membaca skor area', frames: 540 },
    { id: 'S6_2', title: '6.2 Mencari tempat makan', frames: 450 },
    { id: 'S6_3', title: '6.3 Kapan berangkat', frames: 600 },
    { id: 'S6_4', title: '6.4 Satu request, lima panggilan', frames: 720 },
    { id: 'S6_5', title: '6.5 Mitra dimatikan', frames: 540 },
  ] },
  { id: 'P7', number: '07', title: 'Soal mitra', tag: 'Tanggapan layanan mitra', scenes: [
    { id: 'S7_1', title: '7.1 Untuk BerangkatPas', frames: 1050 },
    { id: 'S7_2', title: '7.2 Untuk CuliNear', frames: 1050 },
  ] },
  { id: 'P8', number: '08', title: 'Dibuktikan', tag: 'Hasil pengujian', scenes: [
    { id: 'S8_1', title: '8.1 171 test lulus', frames: 480 },
    { id: 'S8_2', title: '8.2 Uji fungsional dan NFR', frames: 660 },
    { id: 'S8_3', title: '8.3 Semua kondisi layar', frames: 360 },
  ] },
  { id: 'P9', number: '09', title: 'Penutup', tag: null, scenes: [
    { id: 'S9_1', title: '9.1 Kembali ke trotoar tadi', frames: 300 },
    { id: 'S9_2', title: '9.2 Siapa mengerjakan apa', frames: 540 },
  ] },
];

export const partFrames = (p: PartDef) =>
  p.scenes.reduce((s, sc) => s + sc.frames, 0) - SCENE_FADE * (p.scenes.length - 1);

export const totalFrames = () => PARTS.reduce((s, p) => s + partFrames(p), 0);
