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
| `rec-*` | Rekaman layar laptop: terminal, Swagger, log, Jest | Sesuai bagian |

Tidak ada shot yang merekam layar HP dengan kamera. Layar aplikasi di HP 3D adalah layar final dari Figma (lihat bagian berikut), bukan rekaman APK.

## Scene alur aplikasi

Scene 3.1 sampai 3.4, 5.1, 6.1 sampai 6.3, dan 6.5 memakai komponen `FlowStage` (`src/components/FlowStage.tsx`), mengikuti gaya scene flow video MuaraNadi:

- HP 3D sebagai konten utama. Isinya layar final dari Figma StepSafe-UI-Mobile, halaman **APK 1.1.0**, mengikuti alur prototipenya.
- Kolom teks di samping HP: peran, bar progres, judul langkah, satu kalimat penjelas. Diatur lewat prop `steps` (`at` dalam detik).
- Kotak wajah presenter (kunci `fc-*`).
- Kamera lewat prop `cam`: keyframe posisi, skala, dan kemiringan HP. Fungsi `focus(x, y, skala, ...)` mendorong kamera ke titik di layar (koordinat layar asli 390 × 844).
- `breakouts`: bagian layar yang terangkat keluar dari HP di momen penting.

Layar disusun lewat `src/components/Figma.tsx`:

- `Frame`: satu frame utuh, misalnya `<Frame id="B01" />`.
- `Scroll`: layar yang digulir. Header dan tab bar tetap di tempat, isinya bergeser. Fungsi `onScreen(y, scroll)` mengubah posisi di isi menjadi posisi di layar untuk tap dan sorotan.
- `Patch`: potongan dari isi layar lain, dipakai untuk chip dan saklar yang berubah terpilih saat diketuk.
- `Dialog`: dialog Android dari frame D02 dan F02, lengkap dengan scrim.
- `Push` dan `Fade`: pindah ke halaman detail (geser dari kanan) dan pergantian tab atau isi (crossfade).

Berkasnya ada di `public/figma/`:

| Berkas | Isi |
| --- | --- |
| `<ID>.png` | Frame utuh 390 × 844 hasil ekspor Figma, misalnya `A01.png` sampai `I04.png` |
| `<ID>-isi.png` | Isi layar panjang yang di Figma terpotong oleh frame (C01, D01, F01, F03, F04, H01, H02, I01, I04). Dirender dari kode frame Content di Figma dengan font aplikasi |
| `D01pre-isi.png` | Form Lapor sebelum chip Jalur terhalang, 4 Berat, dan saklar hambatan disabilitas dipilih |
| `<ID>-kaki.png` | Tab bar dan tombol + |
| `D02-dialog.png`, `F02-dialog.png` | Dialog Kirim laporan dan Konfirmasi validasi |

Kalau frame di Figma berubah, ekspor ulang frame dengan ID yang sama. Berkas `-isi` perlu dirender ulang dari kode frame Content-nya.

## Foto sekitar ITB dan aktor motion graphic

Pembuka (1.1 sampai 1.3) dan penutup (9.1) tidak memakai klip video. Latarnya foto sekitar kampus ITB Ganesha, dan orang di dalamnya digambar sebagai aktor motion graphic, jadi tidak ada wajah orang asli yang perlu diburamkan.

Semua foto karya A2613 di Wikimedia Commons, lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Kreditnya ada di kartu akhir. Karena lisensinya share-alike, versi foto yang sudah diolah di `public/itb/` juga berlisensi CC BY-SA 4.0.

| Berkas | Scene | Hambatan | Asal di Commons |
| --- | --- | --- | --- |
| `gerbang.jpg` | 1.1 | | Monumen "Institut Teknologi Bandung" di gerbang depan |
| `jalan-kampus.jpg` | 1.2 | Tidak ada jalur pemandu | Jalan kampus dari gerbang depan (IMG_20250729_170222) |
| `ganesha.jpg` | 1.2, 1.3, 9.1 | Jalur terhalang | Trotoar Jl. Ganesha di depan gerbang (Gerbang depan 3) |
| `terowongan-malam.jpg` | 1.2 | Penerangan kurang | Terowongan pejalan kaki, diubah jadi suasana malam |
| `cc-barat.jpg` | 1.2 | Tidak ada ramp | Tangga CC Barat |

Pengolahan foto (dipotong, satu grading yang sama untuk semua foto supaya seragam):
- kontras sedikit dinaikkan, hitam diangkat tipis, saturasi 0,9, highlight agak hangat, bayangan agak dingin, lalu sedikit dipertajam
- pelat nomor mobil di `gerbang.jpg` diburamkan
- satu orang di foto terowongan dihapus, lalu foto digelapkan menjadi malam dengan satu cahaya lampu

Komponen terkait:
- `components/PhotoShot.tsx`: menggerakkan kamera (geser dan zoom) di atas foto. Aktor digambar dalam koordinat piksel foto, jadi tetap menempel di tanah saat kamera bergerak. `FilmLook` menambah grain dan vignette.
- `components/Actors.tsx`: aktor tampak belakang yang berjalan (tunanetra dengan tongkat, pejalan kaki berhijab, pejalan malam dengan senter HP), kursi roda tampak samping, motor tampak belakang, ikon tanya atau seru, dan garis putus-putus penanda hambatan.
- `components/Ganesha.tsx`: susunan trotoar Jl. Ganesha dengan motor yang parkir di jalur pemandu, dipakai bersama oleh 1.2, 1.3, dan 9.1.

Pergantian antarhambatan di 1.2 memakai whip pan (geser cepat dengan blur horizontal).

STB di scene 4.2 digambar sebagai ilustrasi (`src/components/Stb.tsx`).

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
  components/       FlowStage (scene alur), Figma (layar aplikasi), HP, placeholder, kartu, terminal, logo, STB, dll.
  sketches/         sketsa penempatan objek untuk placeholder
public/
  itb/              foto sekitar kampus ITB untuk pembuka dan penutup
  icons/            ikon hambatan dari Figma
  figma/            layar final dari Figma StepSafe-UI-Mobile (halaman APK 1.1.0)
  fonts/            Atkinson Hyperlegible Next dan Mono
```

Logo 9 balok di `components/Logo.tsx` diporting dari `frontend/src/components/brand` di repo StepSafe, jadi bentuk dan animasi lompatnya sama dengan splash aplikasi.
