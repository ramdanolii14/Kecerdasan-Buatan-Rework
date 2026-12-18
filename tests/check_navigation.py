"""Uji tab aktif di emulator Pixel 6 dengan navigasi tiga tombol."""
from pathlib import Path
import subprocess
import sys
import time

from PIL import Image, ImageStat

root = Path(sys.argv[1])


def wait_for_tab(screen, active):
    # Tunggu WebView selesai merender sebelum mengetuk tab berikutnya.
    deadline = time.monotonic() + 75
    path = root / (screen + ".png")
    while True:
        path.write_bytes(subprocess.check_output(["adb", "exec-out", "screencap", "-p"]))
        with Image.open(path) as image:
            assert image.size == (1080, 2400), "Perbarui ukuran acuan untuk profil emulator baru"
            gray = image.convert("L")
            values = []
            for tab in range(6):
                x = 90 + 180 * tab
                region = gray.crop((x - 68, 2130, x + 68, 2255))
                values.append(round(ImageStat.Stat(region).mean[0]))
        if values[active] < 125 and all(v > 160 for i, v in enumerate(values) if i != active):
            print(screen, "tab aktif", active, values)
            return
        if time.monotonic() > deadline:
            raise AssertionError((screen, values))
        time.sleep(2)


wait_for_tab("android", 0)
for name, index in [("android-pengaturan", 5), ("android-materi", 1)]:
    subprocess.run(["adb", "shell", "input", "tap", str(90 + 180 * index), "2188"], check=True)
    wait_for_tab(name, index)
