"""Periksa tab aktif pada screenshot emulator Pixel 6 dengan navigasi tiga tombol."""
from pathlib import Path
import sys

from PIL import Image, ImageStat

root = Path(sys.argv[1])
for screen, active in [("android", 0), ("android-pengaturan", 5), ("android-materi", 1)]:
    with Image.open(root / (screen + ".png")) as image:
        assert image.size == (1080, 2400), "Perbarui ukuran acuan untuk profil emulator baru"
        # Setiap tab harus terlihat di atas batas navigasi sistem (y=2274).
        gray = image.convert("L")
        values = []
        for tab in range(6):
            x = 90 + 180 * tab
            region = gray.crop((x - 68, 2130, x + 68, 2255))
            values.append(round(ImageStat.Stat(region).mean[0]))
        assert values[active] < 125 and all(v > 160 for i, v in enumerate(values) if i != active), (screen, values)
        print(screen, "tab aktif", active, values)
