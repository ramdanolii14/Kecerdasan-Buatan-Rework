# Raisa — Ruang Belajar Adaptif

Raisa adalah aplikasi belajar lintas perangkat untuk **Web Server**. Murid menjawab asesmen, aplikasi menghitung hasilnya, lalu mode rekomendasi memilih materi atau paket tugas yang sesuai. Pengajar dapat mengubah materi, bank soal, rumus nilai, sumber prediksi, dan tujuan setiap rekomendasi.

Aplikasi dibuat dengan TypeScript dan Tauri 2/Rust untuk Linux, Windows, dan Android. Logika domain memakai tipe `readonly`, pembaruan data berbasis salinan, serta pembekuan objek saat runtime. Data disimpan di perangkat; tidak diperlukan akun atau koneksi internet untuk kegiatan belajar setelah aplikasi terpasang.

> **Status model:** artefak model AI Tugas 4 belum tersedia. Bawaan aplikasi adalah aturan nilai yang transparan. Demo sintetis disediakan untuk mencoba alur. Impor model asli tersedia ketika berkas model beserta skema fitur dan preprocessing-nya sudah dimiliki.

## Unduh dan pasang

Semua paket adalah prarilis. Buka [halaman rilis v1.0.0](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/tag/v1.0.0) untuk berkas terbaru dan `SHA256SUMS.txt`.

| Perangkat | Pemasang | Cara memasang |
| --- | --- | --- |
| Arch Linux x86_64 | [Raisa-archlinux-x86_64.pkg.tar.zst](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-archlinux-x86_64.pkg.tar.zst) | Jalankan `sudo pacman -U ./Raisa-archlinux-x86_64.pkg.tar.zst`. Pacman memasang dependensi resmi. |
| Debian/Ubuntu x64 | [Raisa-linux-amd64.deb](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-linux-amd64.deb) | Jalankan `sudo apt install ./Raisa-linux-amd64.deb`, lalu buka Raisa. Memerlukan GTK 3 dan WebKitGTK 4.1. |
| Windows 10/11 x64 | [Raisa-windows-x64.exe](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-windows-x64.exe) | Buka EXE dan ikuti petunjuk. Pemasang belum memiliki sertifikat penerbit komersial. |
| Android ARM64, ARMv7, x86-64 | [Raisa-android.apk](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/Raisa-android.apk) | Buka APK dari pengelola berkas dan gunakan Android System WebView yang mutakhir. |

Unduh [SHA256SUMS.txt](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/releases/download/v1.0.0/SHA256SUMS.txt) untuk memeriksa integritas pemasang. APK saat ini ditandatangani dengan kunci uji sementara; kunci dapat berbeda pada build berikutnya. Ekspor cadangan sebelum mengganti APK. Untuk distribusi produksi, pengembang perlu memakai kunci rilis tetap yang disimpan di luar repositori.

## Alur belajar murid

1. Dari Beranda, pilih **Mulai asesmen awal**. Jawab empat pertanyaan tentang pemasangan Apache2, penyuntingan konfigurasi, akses web dari klien, dan paket web server.
2. Kirim jawaban. **Hasil Belajar** menampilkan nilai, sumber rekomendasi yang aktif, alasan/fitur prediksi, dan paket pembelajaran yang dipilih.
3. Buka petunjuk atau materi pilihan. Paket yang disiapkan mencakup penguatan konsep web server, praktik satu web server Apache, serta tantangan multi-domain dan subdomain.
4. Baca materi, tandai sebagai sudah dibaca bila diinginkan, lalu mulai evaluasi modul. Jawaban tersimpan otomatis selama sesi; murid dapat berpindah antarsoal, menjeda, atau melanjutkan.
5. Tinjau nilai, perhitungan, jawaban, kunci, pembahasan, dan riwayat pada **Progres**. Modul ditandai tuntas setelah mencapai batas nilai tuntas.

Navigasi utama terdiri dari **Beranda**, **Materi Pembelajaran**, **Evaluasi**, **Hasil Belajar**, **Progres**, dan **Pengaturan**.

### Materi yang tersedia

Materi diadaptasi dari perangkat ajar *Membangun Web Server*, Fase F/Kelas XI/Semester III, 24 JP. Identitas sekolah tujuan dibiarkan kosong agar dapat diisi pengajar.

| Modul | Isi dan tujuan |
| --- | --- |
| Asesmen awal Web Server | Empat pertanyaan prasyarat untuk menentukan langkah belajar berikutnya. |
| Penguatan konsep web server | Pengertian, fungsi, alur permintaan klien, Apache2, alamat dan port, serta DocumentRoot. |
| Tugas praktik: satu web server Apache | Rangkaian praktik Debian: menyiapkan server-klien, memasang Apache2, membuat halaman, mengatur VirtualHost/DocumentRoot, dan menguji dari klien. |
| Tantangan: multi-domain dan subdomain | IP alias/secondary IP, direktori halaman terpisah, VirtualHost, beberapa DocumentRoot, dan uji situs dari klien tanpa DNS server. |

Bank bawaan berisi 17 soal: 4 asesmen awal dan 13 soal evaluasi/pengayaan. Ceklis praktik dari perangkat ajar adalah penilaian observasi guru; Raisa tidak mengklaim mengukur konfigurasi server nyata secara otomatis. Praktik sebaiknya dilakukan pada mesin virtual/jaringan latihan yang disiapkan pengajar.

## Rekomendasi belajar dan model

Di **Pengaturan → Model**, pengajar memilih salah satu dari tiga sumber rekomendasi:

| Mode | Cara kerja | Kapan digunakan |
| --- | --- | --- |
| Aturan nilai tanpa AI | Membandingkan nilai dengan batas yang ditetapkan, kecuali asesmen awal yang mengikuti kriteria prasyarat perangkat ajar. | Mode awal yang dapat dijelaskan dan dipakai tanpa model. |
| Demo sintetis dari Raisa | Menjalankan pohon keputusan contoh dari data sintetis. | Memeriksa alur model, fitur, label, dan paket tugas. Bukan prediksi kemampuan murid. |
| Model impor | Membaca model JSON lokal berformat `raisa-1`. | Aktifkan setelah model asli dan pipeline praprosesnya tersedia. Tidak ada fallback diam-diam ke demo bila model gagal. |

### Pohon keputusan topik (Decision Tree)

Pada mode aturan, asesmen awal memakai pohon keputusan berbasis aturan di `src/topic-tree.ts`. Pohon memeriksa jawaban berdasarkan ID soal sehingga pengacakan urutan tidak mengubah hasil. Halaman hasil menunjukkan jalur yang dilalui dan topik pertama yang perlu ditinjau.

| Kondisi pertama yang terpenuhi | Fokus belajar | Modul bawaan |
| --- | --- | --- |
| d1 belum benar penuh | Instalasi paket Debian | Penguatan konsep |
| d2 belum benar penuh | Penyuntingan konfigurasi | Penguatan konsep |
| d3 belum benar penuh | Pengujian dari klien | Penguatan konsep |
| d4 belum benar penuh | Layanan Apache | Praktik Apache |
| Semua benar penuh | VirtualHost dan subdomain | Tantangan multi-domain |

Pengajar dapat mengganti modul tujuan tiap jalur. Pertahankan makna soal d1 sampai d4 saat menyunting asesmen. Jika salah satu ID tidak tersedia, aplikasi memakai batas nilai seperti pada evaluasi lain. Mode demo dan model impor tetap menggunakan prediksi masing-masing.

Untuk asesmen modul lainnya, masukan model mencakup nilai kuis, jumlah benar, total soal, jumlah tidak benar penuh, jumlah evaluasi sebelumnya, dan rata-rata nilai sebelumnya dalam kelas yang sama. Mode aturan memakai dua batas rekomendasi: di bawah batas pertama untuk penguatan, antara batas untuk latihan, dan mulai batas kedua untuk lanjutan. Nilai bawaan batas rekomendasi adalah 60 dan 80.

Model impor mendukung pohon keputusan atau model linear. Pengajar dapat membuka JSON, mengedit parameter model, mencoba contoh, dan menguji prediksi dengan angka yang dimasukkan sendiri. Pengujian model dari editor tidak masuk ke riwayat murid. Nama dan urutan fitur, sumber fitur, skala/pusat, label, koefisien atau batas pohon, preprocessing, serta tujuan tiap label harus cocok dengan model hasil pelatihan. Format dan petunjuk konversi dijelaskan dalam [docs/MODEL.md](docs/MODEL.md).

## Fitur pengajar dan kustomisasi

Buka **Pengaturan**. Perubahan konten tidak diterapkan pada kuis yang sedang berlangsung; selesaikan atau batalkan sesi terlebih dahulu.

### Materi dan kelas

Pada tab **Materi**, pengajar dapat mengubah topik, deskripsi beranda, tingkat/kelas, identitas sekolah, kurikulum, dan urutan modul. Setiap modul dapat ditambah, diedit, diurutkan ulang, atau dihapus, dengan isian:

- judul dan tujuan belajar;
- isi materi;
- contoh atau kode;
- ringkasan;
- sumber bacaan.

### Bank soal

Pada tab **Bank soal**, soal dapat ditambah, diedit, disalin, dihapus, atau diurutkan. Tersedia empat jenis jawaban:

- **Pilihan tunggal** — satu kunci benar.
- **Pilih beberapa** — satu atau beberapa kunci benar.
- **Isian singkat** — menerima satu atau beberapa variasi kunci; kapitalisasi dapat dibedakan atau diabaikan.
- **Jawaban angka** — kunci numerik dengan toleransi selisih.

Untuk tiap soal, pengajar mengatur teks pertanyaan, opsi, kunci, bobot, toleransi jika berupa angka, serta pembahasan. Maksimal 200 soal per modul. Pengacakan dapat mengambil urutan soal dan opsi yang berbeda tanpa mengubah bank maupun kunci tersimpan.

### Perhitungan nilai dan evaluasi

Tab **Penilaian** memiliki pengaturan:

- bobot masing-masing soal atau bobot setara;
- nilai parsial pilihan jamak;
- penalti untuk jawaban tanpa kredit;
- jumlah angka desimal dan nilai minimum tuntas;
- batas mulai latihan dan batas mulai materi lanjutan;
- jumlah maksimum soal per sesi (0 berarti semua soal);
- pengacakan soal dan pilihan;
- tampilkan atau sembunyikan kunci dan pembahasan setelah evaluasi.

Rumus nilai adalah:

```text
nilai = maks(0, jumlah poin ÷ jumlah bobot × 100)
```

Nilai dibulatkan sesuai pengaturan, kemudian dibandingkan dengan batas tuntas. Jawaban benar mendapat bobot penuh. Jika nilai parsial aktif untuk soal pilihan jamak, kredit dihitung sebagai `(pilihan benar − pilihan keliru) ÷ jumlah kunci`, dengan nilai minimum nol. Jawaban tanpa kredit mendapat pengurangan sebesar persentase penalti dari bobot soal. Jika metode bobot setara dipilih, bobot setiap soal dianggap sama.

### Data kelas, progres, dan tema

Pada tab **Data & tema**, pengajar dapat memilih tema terang, gelap, atau mengikuti sistem; mengekspor cadangan lengkap; memulihkan cadangan; mengekspor/impor paket kelas; atau menghapus progres.

- **Cadangan lengkap** mencakup kelas, pengaturan, sesi/riwayat dan progres. Pemulihan mengganti data lokal di perangkat tujuan.
- **Paket kelas** mencakup materi, soal, kunci, kebijakan penilaian, dan model pilihan, tetapi tidak membawa riwayat murid. Cocok untuk membagikan konfigurasi kelas.
- **Reset progres** menghapus riwayat dan sesi evaluasi, sementara materi dan pengaturan tetap ada.

## Data, privasi, dan batasan

- Data tersimpan pada penyimpanan lokal aplikasi/WebView. Tidak ada akun, server aplikasi, atau sinkronisasi otomatis.
- Untuk berpindah perangkat, ekspor cadangan lalu pulihkan di perangkat tujuan. Untuk membagikan isi kelas saja, gunakan ekspor/impor kelas.
- JSON ekspor dapat dibaca langsung dan mencakup kunci jawaban serta konfigurasi model. Simpan berkas dengan aman. Pengaturan terbuka untuk pengguna perangkat, sehingga aplikasi ini tidak ditujukan untuk ujian yang memerlukan kerahasiaan kunci.
- Riwayat menyimpan salinan soal dan kebijakan pada saat evaluasi dikirim. Menghapus modul tidak mengubah nilai terdahulu.
- Saat data bawaan Basis Data versi lama dimigrasikan, kelas diganti dengan materi Web Server. Tema, kebijakan, model, dan riwayat dipertahankan; nilai kelas lama tidak digunakan sebagai riwayat fitur pada kelas baru.
- Nilai kuis hanya mengukur jawaban kuis. Penilaian kompetensi praktik server tetap memerlukan pemeriksaan/observasi guru.
- Aplikasi lintas platform memakai WebView sistem masing-masing. Build Android saat ini memakai kunci uji sementara; installer Windows belum ditandatangani penerbit komersial.

## Pengembangan dan pengujian

Repo ini adalah rework dari [KecerdasanBuatan-Raisa](https://github.com/ramdanolii14/KecerdasanBuatan-Raisa/tree/2a384ca878cf167773935cfbb2ea55a8b4f67fc8). Tauri 2 menyediakan pembungkus aplikasi native; TypeScript mengatur alur belajar dan model, sedangkan host native ditulis dengan Rust.

| Lokasi | Peran |
| --- | --- |
| `src/course.ts` | Materi, tujuan, sumber, asesmen awal, bank soal dan pembahasan bawaan. |
| `src/quiz.ts` | Tipe soal, validasi jawaban, pengacakan, kebijakan dan perhitungan nilai. |
| `src/model.ts`, `src/model-editor.ts`, `src/demo.ts` | Fitur, validasi/inferensi model, editor, dan contoh sintetis. |
| `src/state.ts`, `src/storage.ts` | Status belajar, rekomendasi, penyimpanan lokal, migrasi, dan validasi cadangan. |
| `src/views.ts`, `src/studio.ts`, `src/app.ts` | Layar murid, pengaturan pengajar, navigasi, dan interaksi. |
| `src-tauri/` | Host native Tauri/Rust dan izin dialog berkas. |
| `packaging/arch/` | PKGBUILD dan panduan paket Arch Linux. |
| `assets/` | Ikon, ilustrasi server, serta lisensi aset. |
| `tools/`, `tests/` | Build, konverter model, uji domain, paritas model dan alur UI. |

Gunakan Node.js 24 dan npm. Untuk menjalankan aplikasi dalam mode pengembangan, pasang dulu prasyarat OS sesuai [panduan Tauri](https://v2.tauri.app/start/prerequisites/):

```sh
npm install
npm run check
npm test
npm run build
npm run tauri -- icon assets/raisa.svg
npm run tauri -- dev
```

Untuk membangun installer, gunakan OS target sesuai workflow. Debian/Ubuntu: `npm run tauri -- build --bundles deb`; Windows: `npm run tauri -- build --bundles nsis`. Proses Android diotomatisasi oleh [workflow paket native](.github/workflows/packages.yml). Paket Arch dibangun dan dipasang uji di [workflow prarilis](.github/workflows/prerelease.yml).

Uji UI dan kesetaraan demo yang memerlukan dependensi tambahan:

```sh
npm install --no-save playwright@1.56.1
npx playwright install --with-deps chromium webkit
node tests/ui.mjs
python -m pip install numpy==2.3.5 scikit-learn==1.8.0
python tests/parity.py
```

Lihat [bukti uji teknis](docs/PENGUJIAN.md), [kontrak model](docs/MODEL.md), dan [skenario uji kegunaan](docs/USABILITY.md). Uji pengguna nyata belum dilaksanakan; hasil teknis tidak menggantikan evaluasi murid/guru.
