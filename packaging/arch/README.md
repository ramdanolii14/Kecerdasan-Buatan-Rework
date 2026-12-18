# Paket Arch Linux

Workflow prarilis merakit `Raisa-archlinux-x86_64.pkg.tar.zst` dari paket Linux yang checksum-nya sudah diverifikasi, lalu membangun dan memasangnya di image Arch Linux resmi. Paket mencakup biner Raisa, pustaka GStreamer bawaan, ikon, dan entri menu desktop. `pacman` menangani dependensi runtime. Dependensi paket yang dipakai tersedia di repositori resmi Extra Arch Linux.

Untuk membangun ulang, letakkan hasil ekstraksi `dpkg-deb -x Raisa-linux-amd64.deb root` dalam `payload/` dengan isi berikut, lalu jalankan `makepkg --syncdeps --cleanbuild` dari folder `packaging/arch`:

```text
payload/raisa                 # root/usr/bin/raisa
payload/Raisa/                # root/usr/lib/Raisa/
payload/raisa.desktop         # root/usr/share/applications/Raisa.desktop
payload/raisa.png             # root/usr/share/icons/hicolor/512x512/apps/raisa.png
```

Pasang paket dengan `sudo pacman -U Raisa-archlinux-x86_64.pkg.tar.zst`. Rilis ini hanya menyediakan x86_64.
