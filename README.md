# Video demonstrasi StepSafe

Video demonstrasi tugas besar II3160 TST × II3140 PWAM kelompok StepSafe (K01), dibuat dengan [Remotion](https://www.remotion.dev). Semua animasi ditulis sebagai kode React, jadi teks, posisi, warna, dan timing bisa diubah langsung di Remotion Studio.

Alurnya mengikuti storyboard alur A: satu laporan trotoar diikuti dari lokasi sampai server. Ada 9 bagian dan 30 scene, total sekitar 8 menit 50 detik.

## Menjalankan

Butuh Node.js 20 atau lebih baru.

```bash
npm install
npm run dev
```

Remotion Studio terbuka di browser. Di panel kiri:

- `StepSafe-Full`: video lengkap.
- Folder `Bagian`: tiap bagian (01 Pembuka sampai 09 Penutup).
- Folder `Scene-P1` sampai `Scene-P9`: tiap scene dengan timeline sendiri. Klik dua kali bagian atau scene di timeline video lengkap untuk membukanya.

Teks dan elemen yang dibungkus `Interactive` bisa dipilih, digeser, dan diubah gaya atau keyframe-nya di Studio, lalu tersimpan kembali ke kode.

## Mengganti placeholder dengan rekaman asli

Bagian yang belum direkam tampil sebagai layar abu-abu bertanda **BELUM DIREKAM**. Layar ini berisi garis bantu sepertiga, sketsa penempatan objek, dan keterangan apa yang perlu direkam.

1. Taruh berkas video di `public/footage/`, misalnya `public/footage/pov-roda.mp4`.
2. Buka `src/footage.ts`, lalu isi `file` pada kunci yang tertulis di placeholder:
   ```ts
   'pov-roda': { file: 'pov-roda.mp4', trimBefore: 1.5 },
   ```
   `trimBefore` (detik) memotong awal klip. `volume` mengatur suara klip.
3. Placeholder di semua scene yang memakai kunci itu otomatis berganti menjadi rekaman asli.

Jenis kunci di `footage.ts`:

| Awalan | Isi | Siapa |
| --- | --- | --- |
| `trotoar-*`, `pov-roda`, `lapor-*`, `validasi-evan`, `stb-makro` | Footage lapangan dan B-roll | Satria atau Evan |
| `th-*` | Talking head (wajah dan suara presenter) | Satria atau Evan, masing-masing |
| `rec-*` | Rekaman layar APK, terminal, Swagger, log | Sesuai bagian |

Layar HP yang masih memakai gambar Figma diberi label **LAYAR FIGMA**. Isi kunci `rec-*` yang tertera di label itu untuk menggantinya dengan rekaman APK rilis.

Berkas video di `public/footage/` tidak ikut masuk Git karena ukurannya besar.

## Durasi

Durasi tiap scene ada di `src/timeline.ts` (dalam frame, 30 fps). Ubah di sana setelah suara presenter direkam. Durasi bagian dan video lengkap dihitung ulang otomatis.

## Catatan produksi

`src/guides.ts` berisi `SHOW_GUIDES`. Selama `true`, video menampilkan catatan produksi: pita **VO** (siapa bicara dan tentang apa), label angka contoh, dan label layar Figma. Ubah ke `false` untuk render final.

## Render

```bash
npm run render
```

Hasilnya `out/stepsafe.mp4` (1920 × 1080, 30 fps).

## Struktur

```
src/
  Root.tsx          daftar komposisi
  timeline.ts       urutan dan durasi scene
  footage.ts        peta rekaman asli
  theme.ts          warna dan font (sama dengan aplikasi)
  scenes/P1..P9     isi tiap scene
  components/       HP, placeholder, kartu, callout, terminal, logo, dll.
  sketches/         sketsa penempatan objek untuk placeholder
public/
  screens/          layar dari Figma StepSafe-UI-Mobile
  fonts/            Atkinson Hyperlegible Next dan Mono
```

Logo 9 balok di `components/Logo.tsx` diporting dari `frontend/src/components/brand` di repo StepSafe, jadi bentuk dan animasi lompatnya sama dengan splash aplikasi.
