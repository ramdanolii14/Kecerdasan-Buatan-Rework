## Ruang Belajar Adaptif

Prarilis untuk mencoba empat modul Basis Data dan 16 soal dengan contoh perpustakaan sekolah di Gorontalo. Pilih pemasang di bagian **Assets**.

| Perangkat | Pemasang |
| --- | --- |
| Arch Linux x86_64 | `Raisa-archlinux-x86_64.pkg.tar.zst` |
| Windows 10/11 x64 | `Raisa-windows-x64.exe` |
| Debian/Ubuntu x64 | `Raisa-linux-amd64.deb` |
| Android ARM64, ARMv7, x86-64 | `Raisa-android.apk` |

Di Arch Linux, jalankan `sudo pacman -U ./Raisa-archlinux-x86_64.pkg.tar.zst`. Paket x86_64 ini membawa aplikasi, ikon, menu desktop, dan plugin GStreamer; dependensi resmi dipasang oleh pacman. Di Debian atau Ubuntu, jalankan `sudo apt install ./Raisa-linux-amd64.deb`. Di Windows, buka EXE dan ikuti petunjuk. Android menggunakan APK bertanda tangan uji sementara. Cadangkan data sebelum mengganti versi APK karena kunci berikutnya bisa berbeda. Pemasang Windows belum ditandatangani oleh penerbit komersial.

Unduh `SHA256SUMS.txt` dari **Assets** untuk checksum seluruh pemasang.

Materi, tipe jawaban, bank soal, rumus nilai, parameter model, dan tujuan rekomendasi bisa diatur dari **Pengaturan**. Data tersimpan lokal. Gunakan ekspor dan impor untuk memindahkan kelas atau progres.

Mode awal menggunakan aturan nilai. Demo sintetis harus diaktifkan sendiri. Artefak model asli Tugas 4 belum disertakan. Model impor memerlukan JSON `raisa-1` dengan skema yang sesuai.

[Panduan penggunaan](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/blob/v1.0.0/README.md) · [Konversi model](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/blob/v1.0.0/docs/MODEL.md) · [Bukti pengujian](https://github.com/ramdanolii14/Kecerdasan-Buatan-Rework/blob/v1.0.0/docs/PENGUJIAN.md)
