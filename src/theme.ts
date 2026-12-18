// Palet dan tipografi video, diambil dari tema aplikasi StepSafe (frontend/src/theme)
// dan variabel "StepSafe" di Figma. Ubah di sini agar seluruh video ikut berubah.
export const C = {
  amber: '#F5A30F',
  amberDark: '#E69500',
  amberDeep: '#8C5200',
  amberSoft: '#FFE7B8',
  ink: '#111111',
  navy: '#13233A',
  navySoft: '#1E3354',
  cream: '#FFF6E5',
  card: '#FFFFFF',
  surface: '#F3EAD7',
  divider: '#E6D9BF',
  muted: '#4A4A4A',
  danger: '#B91C1C',
  dangerSoft: '#FFD0D0',
  success: '#1E7B3A',
  successSoft: '#C9F2D3',
  info: '#1D4ED8',
  infoSoft: '#D6E4FF',
  accent: '#C2410C',
  accentSoft: '#FFD9C2',
  // Khusus placeholder syuting (bukan warna brand).
  ph: '#2A2A2A',
  phLine: '#5A5A5A',
} as const;

/** Warna latar scene alur, satu per peran (seperti video MuaraNadi). */
export const TINT = {
  pelapor: '#FFEFD0',
  validator: '#E3EBFF',
  pengguna: '#FFE5D6',
} as const;

export const FONT = "'Atkinson Next', 'Atkinson Hyperlegible Next', sans-serif";
export const MONO = "'Atkinson Mono', 'Atkinson Hyperlegible Mono', monospace";

/** Kartu neo-brutalist: putih, garis tinta tebal, bayangan tegas tanpa blur. */
export const brutal = (shadow = 10, radius = 28): React.CSSProperties => ({
  backgroundColor: C.card,
  border: `5px solid ${C.ink}`,
  borderRadius: radius,
  boxShadow: `${shadow}px ${shadow}px 0px 0px ${C.ink}`,
});
