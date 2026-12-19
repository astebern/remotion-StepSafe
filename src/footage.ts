// Peta semua bahan video. Untuk rekaman sendiri, taruh berkasnya di
// public/footage/ lalu isi `file` dengan nama berkasnya (misalnya 'fc-3-1-satria.mp4').
// Selama `file` masih null, video menampilkan layar placeholder beserta panduan
// penempatan objeknya.
//
// Shot tanpa Satria atau Evan tidak lagi memakai klip video: pembuka dan penutup
// memakai foto sekitar kampus ITB (public/itb) dengan aktor motion graphic,
// lihat components/PhotoShot.tsx dan components/Actors.tsx.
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
export const footageSrc = (file: string) => `footage/${file}`;

export const FOOTAGE: Record<string, FootageEntry> = {
  // 2. Kenalan
  'th-2-1-satria': { file: null },
  'th-2-1-evan': { file: null },
  'th-2-2-satria': { file: null },
  'th-2-2-evan': { file: null },
  // 3. Lapor di lokasi: kotak wajah Satria (layar aplikasi dari Figma)
  'fc-3-1-satria': { file: null },
  'fc-3-2-satria': { file: null },
  'fc-3-3-satria': { file: null },
  'fc-3-4-satria': { file: null },
  // 4. Dari HP ke STB
  'th-4-evan': { file: null },
  'rec-4-2-terminal': { file: null },
  'rec-4-3-swagger': { file: null },
  // 5. Kenapa 2 akun
  'fc-5-1-evan': { file: null },
  'th-5-evan': { file: null },
  'th-5-3-satria': { file: null },
  // 6. Rencana makan
  'rec-6-4-log': { file: null },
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
  // 9. Penutup
  'th-9-satria': { file: null },
  'th-9-2-evan': { file: null },
};
