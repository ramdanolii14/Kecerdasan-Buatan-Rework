# Raisa · Ruang Belajar Adaptif

Aplikasi pembelajaran **Basis Data** berbahasa Indonesia untuk Linux, Windows, dan Android. Siswa belajar melalui contoh katalog perpustakaan sekolah di Gorontalo, mencoba kuis, lalu membuka materi atau latihan yang direkomendasikan. Data contoh bersifat rekaan. Jenjang, sekolah, dan kurikulum dapat diisi pengajar.

<img src="docs/beranda-linux.png" alt="Beranda Raisa pada Linux" width="70%"> <img src="docs/beranda-android.png" alt="Beranda pada emulator Android 15" width="19%">

## Pasang dan mulai

Unduh satu pemasang sesuai perangkat dari [prarilis v1.0.0](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/tag/v1.0.0) atau gunakan tautan langsung berikut. Aset `SHA256SUMS.txt` pada halaman prarilis mencakup semua pemasang.

| Sistem | Unduhan | Cara menjalankan |
| --- | --- | --- |
| Arch Linux x86_64 | [Raisa-archlinux-x86_64.pkg.tar.zst](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-archlinux-x86_64.pkg.tar.zst) | Dari folder unduhan, jalankan `sudo pacman -U ./Raisa-archlinux-x86_64.pkg.tar.zst`. Pacman memasang dependensi resmi yang diperlukan. |
| Debian atau Ubuntu x64 | [Raisa-linux-amd64.deb](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-linux-amd64.deb) | Dari folder unduhan, jalankan `sudo apt install ./Raisa-linux-amd64.deb` lalu buka Raisa. Paket memerlukan GTK 3 dan WebKitGTK 4.1. |
| Windows 10 atau 11 x64 | [Raisa-windows-x64.exe](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-windows-x64.exe) | Buka `Raisa-windows-x64.exe`, pasang untuk pengguna saat ini, lalu buka Raisa dari Start. Pemasang belum memiliki sertifikat penerbit. |
| Android ARM64, ARMv7 atau x86-64 | [Raisa-android.apk](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-android.apk) | Buka `Raisa-android.apk` dari pengelola berkas. Gunakan Android System WebView yang mutakhir. |

Aplikasi bekerja luring. Instalasi awal mungkin memerlukan jaringan untuk dependensi sistem atau WebView2. Aset `SHA256SUMS.txt` di prarilis memuat checksum semua pemasang, termasuk Arch; berkas [checksum sumber](docs/SHA256SUMS.txt) mencakup tiga pemasang awal. APK prototipe ditandatangani dengan kunci uji sementara yang berbeda untuk tiap build. Sebelum mengganti APK, **ekspor cadangan lebih dahulu**. Android bisa meminta versi lama dihapus jika tanda tangan berbeda. Untuk distribusi produksi gunakan kunci rilis tetap milik pengembang dan simpan di luar repositori.

### Alur siswa

1. Tekan **Mulai belajar**, baca modul dan tandai sudah dibaca.
2. Pilih **Mulai evaluasi**. Coba pilihan tunggal, pilihan jamak, isian singkat, dan angka. Jawaban tersimpan otomatis saat sesi berlangsung. Gunakan **Jeda** untuk kembali nanti.
3. Kirim semua jawaban. Di **Hasil Belajar**, periksa perhitungan nilai, sumber rekomendasi, dan pembahasan. Tekan **Baca materi** atau **Kerjakan latihan** untuk mengikuti saran.
4. Di **Progres**, buka riwayat untuk meninjau percobaan sebelumnya. Modul tuntas jika pernah mencapai nilai minimum yang berlaku saat evaluasi.

### Kustomisasi pengajar

Gunakan **Pengaturan**. Selesaikan atau batalkan dulu kuis yang aktif agar perubahan kunci tidak mengubah sesi berjalan.

| Bagian | Yang bisa diubah |
| --- | --- |
| Materi | Topik, sasaran, identitas sekolah, kurikulum, urutan, tujuan, isi, contoh, ringkasan, dan sumber modul |
| Bank soal | Modul, jenis isian, opsi, satu atau beberapa kunci, sinonim, aturan kapitalisasi, toleransi angka, bobot, pembahasan, urutan dan duplikasi soal |
| Penilaian | Bobot per soal atau setara, kredit parsial, penalti, pembulatan, nilai tuntas, dua batas rekomendasi, pengacakan, jumlah soal dan visibilitas kunci |
| Model | Mode rekomendasi, impor dan uji model JSON, parameter, urutan serta skala fitur, pemetaan label dan tujuan belajar |
| Data & tema | Terang, gelap, otomatis, ekspor/impor kelas, cadangan lengkap dan reset progres |

Nilai dihitung dari jumlah poin dibagi jumlah bobot lalu dikali 100. Nilai negatif dijadikan nol dan hasil dibulatkan sebelum dibandingkan dengan nilai tuntas. Jika nilai parsial diaktifkan, proporsi jawaban jamak adalah jumlah pilihan benar dikurangi pilihan keliru, dibagi banyaknya kunci. Jawaban tanpa kredit dikenai penalti sesuai persentase bobot soal. Nilai tuntas awal 70. Mode aturan awal memberi penguatan di bawah 60, latihan mulai 60 dan lanjutan mulai 80. Ketiga nilai dapat diubah secara terpisah. Ambang ini berasal dari aplikasi lama dan tidak digunakan untuk menebak label model impor.

## Status prediksi

**Artefak asli Tugas 4 belum diberikan.** Saat pertama dibuka, Raisa memakai aturan nilai yang transparan. Untuk demonstrasi teknis, pilih **Pengaturan → Model → Demo sintetis dari Raisa** dan simpan. Pada riwayat kosong, dua evaluasi pertama dengan semua jawaban benar memperlihatkan perubahan dari latihan ke lanjutan karena riwayat sebelumnya ikut diproses model demo.

Mode impor menerima JSON `raisa-1` berupa pohon keputusan atau model linear dengan transformasi numerik yang didukung. Untuk memasang model asli, ikuti [kontrak fitur, konverter dan cara validasi](docs/MODEL.md). Untuk mencoba editor tanpa menulis JSON, tekan **Lihat contoh → Atur parameter** lalu **Terapkan ke editor → Uji prediksi**. Contoh ini tetap bertanda sintetis. Verifikasi algoritma, fitur, praproses, label, metrik dan contoh keluaran asli sebelum penilaian akademik.

## Data dan batas penggunaan

- Satu profil per penyimpanan lokal WebView. Tidak ada akun, pengiriman data ke server atau sinkronisasi otomatis. Ukuran data aplikasi dibatasi 4.000.000 bita dan juga tunduk pada kuota sistem.
- Untuk meneruskan belajar di perangkat lain, **Ekspor cadangan** lalu **Pulihkan data** di perangkat tujuan. Untuk membagikan materi dan soal tanpa riwayat, gunakan **Ekspor kelas** lalu **Impor kelas**. Impor mengganti data perangkat setelah konfirmasi.
- Berkas JSON dapat dibaca langsung, termasuk kunci jawaban dan konfigurasi model. Simpan cadangan secara pribadi. Pengaturan terbuka untuk pengguna perangkat. Gunakan untuk pembelajaran dan latihan, bukan untuk ujian yang memerlukan kerahasiaan kunci.
- Riwayat menyimpan salinan soal dan kebijakan saat dikirim. Menghapus modul tidak mengubah nilai terdahulu. Berkas TinyDB versi lama tetap terpisah dan tidak ditimpa.

## Kode dan pengujian

Rework dari [KecerdasanBuatan-Raisa](https://github.com/ramdanolii14/KecerdasanBuatan-Raisa/tree/2a384ca878cf167773935cfbb2ea55a8b4f67fc8). Tauri 2 dan Rust membungkus antarmuka TypeScript menjadi aplikasi native berbasis WebView. Data domain menggunakan tipe `readonly`, pembaruan melalui salinan dan pembekuan rekursif saat runtime. Python hanya dipakai untuk alat pelatihan, konversi dan verifikasi pengembang.

| Lokasi | Fungsi |
| --- | --- |
| `src/course.ts` | Empat modul, 16 soal dan sumber PostgreSQL |
| `src/quiz.ts`, `src/model.ts`, `src/state.ts` | Validasi, penilaian, inferensi, pemetaan adaptasi dan status |
| `src/views.ts`, `src/studio.ts`, `src/app.ts`, `src/storage.ts` | Alur siswa, editor, interaksi dan penyimpanan |
| `src-tauri/` | Host native Rust dan izin dialog berkas |
| `packaging/arch/` | Resep PKGBUILD dan panduan paket Arch Linux |
| `assets/` | Ilustrasi basis data serta [lisensi ikon Lucide](assets/LICENSE-Lucide.txt) |
| `tools/` dan `tests/` | Kompilasi, konversi model, uji unit, kesetaraan dan alur antarmuka |

Untuk pengembangan gunakan Node.js 24 dan npm. Instal prasyarat platform pada [panduan Tauri](https://v2.tauri.app/start/prerequisites/) untuk membuat paket native.

```sh
npm install
npm run check
npm test
npm run build
npm run tauri -- icon assets/raisa.svg
npm run tauri -- dev
```

Untuk pratinjau antarmuka saja gunakan `python -m http.server 4173 --directory dist --bind 127.0.0.1` setelah build. Untuk Linux gunakan `npm run tauri -- build --bundles deb` dan untuk Windows gunakan `npm run tauri -- build --bundles nsis` pada OS yang bersangkutan. Langkah Android termasuk inisialisasi proyek, pemilihan ABI dan penandatanganan tersedia di [workflow paket](.github/workflows/packages.yml).

```sh
npm install --no-save playwright@1.56.1
npx playwright install --with-deps chromium webkit
node tests/ui.mjs
python -m pip install numpy==2.3.5 scikit-learn==1.8.0
python tests/parity.py
```

Lihat [bukti uji fungsi](docs/PENGUJIAN.md) dan [skenario serta kuesioner minimal 10 responden](docs/USABILITY.md). Uji pengguna nyata belum dilaksanakan. Hasil pengujian teknis tidak menggantikan tanggapan responden.
