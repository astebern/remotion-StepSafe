// Peta semua bahan yang belum direkam. Setelah direkam, taruh berkasnya di
// public/footage/ lalu isi `file` dengan nama berkasnya (misalnya 'pov-roda.mp4').
// Selama `file` masih null, video menampilkan layar placeholder beserta panduan
// penempatan objeknya. `trimBefore` dalam detik, untuk memotong awal klip.
export type FootageEntry = {
  file: string | null;
  trimBefore?: number;
  volume?: number;
};

export const FOOTAGE: Record<string, FootageEntry> = {
  // 1. Pembuka
  'pov-roda': { file: null },
  'trotoar-guiding': { file: null },
  'trotoar-motor': { file: null },
  'trotoar-kerb': { file: null },
  'trotoar-pejalan': { file: null },
  'trotoar-wide': { file: null },
  // 2. Kenalan
  'th-2-1-satria': { file: null },
  'th-2-1-evan': { file: null },
  'th-2-2-satria': { file: null },
  'th-2-2-evan': { file: null },
  // 3. Lapor di lokasi
  'lapor-ots': { file: null },
  'lapor-kerb': { file: null },
  'th-3-satria': { file: null },
  'rec-3-1-login': { file: null },
  'rec-3-2-peta': { file: null },
  'rec-3-3-lapor': { file: null },
  'rec-3-4-kirim': { file: null },
  // 4. Dari HP ke STB
  'th-4-evan': { file: null },
  'stb-makro': { file: null },
  'rec-4-2-terminal': { file: null },
  'rec-4-3-swagger': { file: null },
  // 5. Kenapa 2 akun
  'validasi-evan': { file: null },
  'rec-5-1-validasi': { file: null },
  'th-5-evan': { file: null },
  'th-5-3-satria': { file: null },
  // 6. Rencana makan
  'th-6-satria': { file: null },
  'th-6-4-evan': { file: null },
  'rec-6-1-ringkasan': { file: null },
  'rec-6-2-tujuan': { file: null },
  'rec-6-3-detail': { file: null },
  'rec-6-4-log': { file: null },
  'rec-6-5-mitra-mati': { file: null },
  // 7. Tanggapan
  'th-7-1-evan': { file: null },
  'th-7-1-satria': { file: null },
  'th-7-2-satria': { file: null },
  'th-7-2-evan': { file: null },
  // 8. Pengujian
  'rec-8-1-jest': { file: null },
  'th-8-satria': { file: null },
  'th-8-2-evan': { file: null },
  // 9. Penutup
  'trotoar-penutup': { file: null },
  'th-9-satria': { file: null },
  'th-9-2-evan': { file: null },
};
