# Catatan pengujian Raisa 1.0.0

Tanggal uji 18 Desember 2026. [Sumber aplikasi yang dibangun](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/tree/3276544e7b017017ba7fa3ce0f392cdfa78f17de). Data dalam pengujian bersifat sintetis.

## Fungsi aplikasi

[Log dan tangkapan layar uji antarmuka](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/actions/runs/50233794142) mencakup `npm run check`, `npm test`, `python tests/parity.py`, `npm run build` dan `node tests/ui.mjs`.

| Yang diperiksa | Hasil |
| --- | --- |
| Tipe TypeScript dan kompilasi aset | Lulus |
| Tujuh pengujian domain | Lulus. Mencakup jawaban kosong, angka desimal, pilihan ganda, duplikasi, batas penilaian, pengacakan, model hilang, pemetaan rekomendasi, dan cadangan rusak. |
| Reproduksi demo proyek asal | 120 dari 120 label sama dengan keluaran langsung scikit-learn pada contoh sintetis. |
| Konversi StandardScaler dan DecisionTreeClassifier | 505 dari 505 prediksi sama pada data uji sintetis. |
| Konversi StandardScaler dan LogisticRegression | 505 dari 505 prediksi sama pada data uji sintetis. |
| Chromium | Lulus pada 1280 × 800 dan 390 × 844. |
| WebKit | Lulus pada 1024 × 680 dan 360 × 760. |

Skenario interaksi membuka beranda, membaca modul pertama, menandai materi, menangani jawaban kosong, menyimpan jawaban saat halaman dimuat ulang, mengisi keempat jenis soal, memeriksa nilai 100 dan membuka modul kedua dari rekomendasi. Skenario juga mengubah tema, menambah, mengedit serta menghapus soal, mengganti batas tuntas, menyunting label model, menjalankan prediksi uji, mengekspor cadangan, mereset progres dan memulihkan nilai.

## Pemasang native

- [Hasil pembuatan paket dan pemeriksaan tanda tangan](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/actions/runs/50233794146)
- [Uji ketiga pemasang dan navigasi Android](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/actions/runs/50235414486)
- [Build, instalasi pacman, pemeriksaan dependensi Arch, dan verifikasi unduhan publik](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/actions/runs/50239493557)

Tes instalasi memeriksa SHA-256 setiap berkas sebelum pemasangan. Screenshot menampilkan beranda awal dengan progres kosong. Hasil pengujian paket terbatas pada sistem berikut.

| Sistem uji | Pemeriksaan |
| --- | --- |
| Ubuntu 24.04 x64 | Pasang DEB, jalankan Raisa pada desktop virtual dan periksa jendela utama. |
| Windows Server 2025 x64 di GitHub Actions | Pasang EXE, periksa proses dan tampilan isi beranda pada jendela aplikasi. |
| Emulator Android 15 API 35 x86-64 | Pasang dan jalankan APK, periksa bilah navigasi tiga tombol dan buka menu bawah. |
| Arch Linux x86_64 resmi di container | Bangun PKGBUILD, pasang paket dengan pacman, periksa kelengkapan berkas, dan pastikan biner serta plugin GStreamer tidak memiliki pustaka yang hilang. |

**Perbaikan selama pengujian.** Versi awal menempatkan menu bawah di belakang tombol Android. Paket ini memakai batas tampilan native untuk tombol sistem dan papan ketik. Pada beberapa komputer uji, jendela muncul sebelum WebView menampilkan materi. Tes Windows kini menunggu area isi beranda. Tes Android menunggu penanda tab aktif sebelum mengetuk menu berikutnya sehingga waktu mulai emulator tidak disamakan dengan waktu siap aplikasi.

## Batas bukti

- Uji kesetaraan hanya memeriksa perilaku mesin inferensi. Akurasi dan metrik lain memerlukan model Tugas 4 serta dataset evaluasi asli.
- Pengujian antarmuka otomatis terpisah dari uji pemasangan. Pemilih dokumen native, variasi merek ponsel dan perangkat ARM fisik masih perlu diuji langsung.
- Belum ada tanggapan pengguna nyata. Lakukan [uji kemudahan penggunaan](USABILITY.md) dengan minimal 10 responden sebelum menyusun kesimpulan proyek.

## SHA-256 berkas pemasang

Checksum semua pemasang di prarilis—termasuk paket Arch—tersedia di aset `SHA256SUMS.txt`. Berikut tiga checksum dari build native awal:

```text
555fd3814ba53afe3359f83bffd0c00362f6a1ed8f4375c984fc4c0bf5658425  Raisa-windows-x64.exe
d73cccbdb5825b9acd699fd5e5ea3bab9b0e10b44cef1668db1b78e9f9c74a21  Raisa-linux-amd64.deb
998077e332ea1583815cc0bdaf2f953d48333c4e1b4e59932a1ceb8211c49fe7  Raisa-android.apk
```
