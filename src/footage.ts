// Peta semua bahan video. Untuk rekaman sendiri, taruh berkasnya di
// public/footage/ lalu isi `file` dengan nama berkasnya (misalnya 'fc-3-1-satria.mp4').
// Selama `file` masih null, video menampilkan layar placeholder beserta panduan
// penempatan objeknya.
//
// Shot tanpa Satria atau Evan memakai klip stok gratis di public/stock/
// (Mixkit dan Coverr, boleh dipakai tanpa atribusi). Nilai `file` yang diawali
// 'stock/' diambil dari folder itu. Kalau nanti punya footage sendiri, cukup
// ganti nilainya.
//
// `trimBefore` dalam detik, untuk memotong awal klip. `playbackRate` di bawah 1
// memperlambat klip.
export type FootageEntry = {
  file: string | null;
  trimBefore?: number;
  volume?: number;
  playbackRate?: number;
};

/** Path di dalam public/ untuk nilai `file`. */
export const footageSrc = (file: string) => (file.startsWith('stock/') ? file : `footage/${file}`);

export const FOOTAGE: Record<string, FootageEntry> = {
  // 1. Pembuka (stok)
  'hook-kursi-roda': { file: 'stock/kursi-roda-penyeberangan.mp4', trimBefore: 0.2 },
  'hambatan-ramp': { file: 'stock/tidak-ada-ramp.mp4', trimBefore: 0.2 },
  'hambatan-terhalang': { file: 'stock/jalur-terhalang.mp4', trimBefore: 2.0 },
  'hambatan-genangan': { file: 'stock/tergenang-air.mp4', trimBefore: 2.3 },
  'hambatan-gelap': { file: 'stock/penerangan-kurang.mp4', trimBefore: 1.2 },
  'trotoar-kursi-kosong': { file: 'stock/kursi-roda-kosong.mp4', trimBefore: 0.3 },
  // 2. Kenalan
  'th-2-1-satria': { file: null },
  'th-2-1-evan': { file: null },
  'th-2-2-satria': { file: null },
  'th-2-2-evan': { file: null },
  // 3. Lapor di lokasi: rekaman layar APK + kotak wajah Satria
  'rec-3-1-login': { file: null },
  'rec-3-2-peta': { file: null },
  'rec-3-3-lapor': { file: null },
  'rec-3-4-kirim': { file: null },
  'fc-3-1-satria': { file: null },
  'fc-3-2-satria': { file: null },
  'fc-3-3-satria': { file: null },
  'fc-3-4-satria': { file: null },
  // 4. Dari HP ke STB
  'th-4-evan': { file: null },
  'rec-4-2-terminal': { file: null },
  'rec-4-3-swagger': { file: null },
  // 5. Kenapa 2 akun
  'rec-5-1-validasi': { file: null },
  'fc-5-1-evan': { file: null },
  'th-5-evan': { file: null },
  'th-5-3-satria': { file: null },
  // 6. Rencana makan
  'rec-6-1-ringkasan': { file: null },
  'rec-6-2-tujuan': { file: null },
  'rec-6-3-detail': { file: null },
  'rec-6-4-log': { file: null },
  'rec-6-5-mitra-mati': { file: null },
  'fc-6-1-satria': { file: null },
  'fc-6-2-satria': { file: null },
  'fc-6-3-satria': { file: null },
  'th-6-4-evan': { file: null },
  'fc-6-5-satria': { file: null },
  // 7. Tanggapan
  'th-7-1-evan': { file: null },
  'th-7-1-satria': { file: null },
  'th-7-2-satria': { file: null },
  'th-7-2-evan': { file: null },
  // 8. Pengujian
  'rec-8-1-jest': { file: null },
  'th-8-satria': { file: null },
  'th-8-2-evan': { file: null },
  // 9. Penutup (stok, trotoar yang sama dengan pembuka)
  'trotoar-penutup': { file: 'stock/tidak-ada-ramp.mp4', trimBefore: 0, playbackRate: 0.5 },
  'th-9-satria': { file: null },
  'th-9-2-evan': { file: null },
};
