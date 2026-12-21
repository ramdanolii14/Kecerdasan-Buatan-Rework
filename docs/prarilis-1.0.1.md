## Raisa 1.0.1

Pohon keputusan kini menunjukkan urutan prasyarat yang diperiksa dan topik pertama yang perlu dipelajari kembali. Ketiga label hasil asesmen sudah disesuaikan dengan pengujian aplikasi.

Prarilis untuk mencoba asesmen awal dan paket pembelajaran Web Server Fase F/Kelas XI. Jawaban asesmen diikuti pemilihan jalur penguatan konsep, praktik Apache, atau tantangan multi-domain berdasarkan mode rekomendasi. Pilih pemasang di bagian **Assets**.

| Perangkat | Pemasang |
| --- | --- |
| Arch Linux x86_64 | `Raisa-archlinux-x86_64.pkg.tar.zst` |
| Windows 10/11 x64 | `Raisa-windows-x64.exe` |
| Debian/Ubuntu x64 | `Raisa-linux-amd64.deb` |
| Android ARM64, ARMv7, x86-64 | `Raisa-android.apk` |

Di Arch Linux, jalankan `sudo pacman -U ./Raisa-archlinux-x86_64.pkg.tar.zst`. Paket x86_64 ini membawa aplikasi, ikon, menu desktop, dan plugin GStreamer. dependensi resmi dipasang oleh pacman. Di Debian atau Ubuntu, jalankan `sudo apt install ./Raisa-linux-amd64.deb`. Di Windows, buka EXE dan ikuti petunjuk. Android menggunakan APK bertanda tangan uji sementara. Cadangkan data sebelum mengganti versi APK karena kunci berikutnya bisa berbeda. Pemasang Windows belum ditandatangani oleh penerbit komersial.

Unduh `SHA256SUMS.txt` dari **Assets** untuk checksum seluruh pemasang.

Materi, tipe jawaban, bank soal, rumus nilai, parameter model, dan tujuan rekomendasi bisa diatur dari **Pengaturan**. Materi diringkas dari perangkat ajar yang diberikan. ceklis praktik tetap dinilai oleh guru. Data tersimpan lokal. Gunakan ekspor dan impor untuk memindahkan kelas atau progres.

Mode awal menggunakan aturan nilai tanpa AI. Demo sintetis harus diaktifkan sendiri dan bukan prediksi kemampuan nyata. Artefak model asli Tugas 4 belum disertakan. Model impor memerlukan JSON `raisa-1` dengan fitur dan preprocessing yang cocok dengan model pelatihan.

[Panduan penggunaan](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/blob/v1.0.1/README.md) · [Konversi model](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/blob/v1.0.1/docs/MODEL.md) · [Bukti pengujian](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/blob/v1.0.1/docs/PENGUJIAN.md)
