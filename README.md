# Video demonstrasi StepSafe

Video demonstrasi tugas besar II3160 TST × II3140 PWAM kelompok StepSafe (K01), dibuat dengan [Remotion](https://www.remotion.dev). Semua animasi ditulis sebagai kode React, jadi teks, posisi, warna, dan timing bisa diubah langsung di Remotion Studio.

Alurnya mengikuti storyboard alur A: satu laporan trotoar diikuti dari lokasi sampai server. Ada 9 bagian dan 30 scene, total sekitar 8 menit 49 detik.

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

1. Taruh berkas video di `public/footage/`, misalnya `public/footage/fc-3-1-satria.mp4`.
2. Buka `src/footage.ts`, lalu isi `file` pada kunci yang tertulis di placeholder:
   ```ts
   'fc-3-1-satria': { file: 'fc-3-1-satria.mp4', trimBefore: 1.5 },
   ```
   `trimBefore` (detik) memotong awal klip. `volume` mengatur suara klip. `playbackRate` di bawah 1 memperlambat klip.
3. Placeholder di semua scene yang memakai kunci itu otomatis berganti menjadi rekaman asli.

Jenis kunci di `footage.ts`:

| Awalan | Isi | Siapa |
| --- | --- | --- |
| `th-*` | Talking head: wajah dan suara presenter, tanpa layar HP di frame | Satria atau Evan, masing-masing |
| `fc-*` | Kotak wajah di scene alur aplikasi. Presenter menjelaskan sambil menghadap kamera, layar tidak ikut direkam kamera | Satria atau Evan |
| `rec-*` | Rekaman layar langsung dari HP (screen recorder) atau laptop: APK, terminal, Swagger, log | Sesuai bagian |
| `hook-*`, `hambatan-*`, `trotoar-*` | Footage tanpa presenter, sudah diisi klip stok | Tidak perlu direkam |

Tidak ada shot yang merekam layar HP dengan kamera. Layar aplikasi selalu berasal dari rekaman layar (`rec-*`) yang ditampilkan di HP 3D.

## Scene alur aplikasi

Scene 3.1 sampai 3.4, 5.1, 6.1 sampai 6.3, dan 6.5 memakai komponen `FlowStage` (`src/components/FlowStage.tsx`), mengikuti gaya scene flow video MuaraNadi:

- HP 3D sebagai konten utama. Isinya layar Figma (berlabel **LAYAR FIGMA**) sampai kunci `rec-*` diisi rekaman APK.
- Kolom teks di samping HP: peran, bar progres, judul langkah, satu kalimat penjelas. Diatur lewat prop `steps` (`at` dalam detik).
- Kotak wajah presenter (kunci `fc-*`).
- Kamera lewat prop `cam`: keyframe posisi, skala, dan kemiringan HP. Fungsi `focus(x, y, skala, ...)` mendorong kamera ke titik di layar (koordinat layar asli 390 × 844).
- `breakouts`: bagian layar yang terangkat keluar dari HP di momen penting.

Setelah rekaman APK masuk, sesuaikan waktu `steps`, `cam`, dan `breakouts` dengan rekaman karena tap dan sorotan di mock tidak lagi ditampilkan.

## Footage stok

Shot tanpa Satria atau Evan memakai klip gratis dari [Mixkit](https://mixkit.co) dan [Coverr](https://coverr.co) yang boleh dipakai tanpa atribusi. Klipnya sudah dipotong dan dikonversi ke 1080p 30 fps di `public/stock/` dan ikut masuk Git:

| Berkas | Scene | Sumber |
| --- | --- | --- |
| `kursi-roda-penyeberangan.mp4` | 1.1 | Mixkit #13053 |
| `tidak-ada-ramp.mp4` | 1.2, 9.1 | Mixkit #13055 |
| `jalur-terhalang.mp4` | 1.2 | Coverr "Indian pedestrians" |
| `tergenang-air.mp4` | 1.2 | Mixkit #6797 |
| `penerangan-kurang.mp4` | 1.2 | Mixkit #27750 |
| `kursi-roda-kosong.mp4` | 1.3 | Mixkit #4618 |

Klip ini bukan lokasi ITB, jadi video tidak menyebut nama jalan. STB di scene 4.2 digambar sebagai ilustrasi (`src/components/Stb.tsx`).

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

`remotion.config.ts` memakai renderer GL `swangle` dan satu tab render (`setConcurrency(1)`). Dengan beberapa tab sekaligus, sebagian frame scene alur sempat tertangkap sebelum lapisan HP 3D selesai digambar, hasilnya HP hitam atau teks hilang. Render jadi lebih lambat, tapi setiap frame lengkap.

## Struktur

```
src/
  Root.tsx          daftar komposisi
  timeline.ts       urutan dan durasi scene
  footage.ts        peta rekaman asli
  theme.ts          warna dan font (sama dengan aplikasi)
  scenes/P1..P9     isi tiap scene
  components/       FlowStage (scene alur), HP, placeholder, kartu, terminal, logo, STB, dll.
  sketches/         sketsa penempatan objek untuk placeholder
public/
  stock/            klip stok untuk shot tanpa presenter
  screens/          layar dari Figma StepSafe-UI-Mobile
  fonts/            Atkinson Hyperlegible Next dan Mono
```

Logo 9 balok di `components/Logo.tsx` diporting dari `frontend/src/components/brand` di repo StepSafe, jadi bentuk dan animasi lompatnya sama dengan splash aplikasi.
