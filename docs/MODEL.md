# Memasang dan memeriksa model

Pilih **Pengaturan → Model** saat tidak ada kuis aktif. Aplikasi mempunyai tiga mode.

| Mode | Keputusan |
| --- | --- |
| Aturan nilai | Bawaan tanpa AI. Ambang awal 60 dan 80 berasal dari `src/services/adaptation.py` pada proyek Raisa lama. |
| Demo sintetis | Pohon keputusan dilatih ulang dari skrip asal. Masukan berurutan adalah nilai kuis, rata-rata sebelumnya, dan jumlah evaluasi sebelumnya. Hasilnya hanya untuk uji alur. |
| Model impor | Inferensi lokal dari JSON yang dipilih. Aplikasi tidak bisa membuktikan bahwa berkas itu benar berasal dari Tugas 4. |

## Langkah pengajar

1. Siapkan metadata pelatihan asli, arti label dan pasangan contoh masukan serta prediksi rujukan. Pilih **Buka model** atau tempel JSON di editor. **Lihat contoh** mengisi editor dengan pohon sintetis.
2. Gunakan **Atur parameter** untuk mengubah sumber fitur, pusat, skala, judul dan jalur setiap label. Untuk pohon kecil, tersedia kolom ambang cabang. Model linear dapat diubah melalui kolom bobot dan bias. Tekan **Terapkan ke editor**. Gunakan **Uji prediksi** untuk membandingkan vektor dan label dengan keluaran Python. Uji juga kasus di batas keputusan. Percobaan ini tidak masuk ke progres.
3. Pilih **Model impor**, atur tujuan setiap jalur, kemudian **Simpan pengaturan model**. Perubahan berlaku untuk evaluasi baru. Jika suatu berkas ditolak, konfigurasi tersimpan sebelumnya tetap utuh.
4. Selesaikan kuis. Bandingkan nilai, label mentah, urutan fitur, dan modul yang dibuka dari rekomendasi. Jika prediksi gagal, nilai tetap tersimpan dan tidak ada pengalihan diam-diam ke mode lain.
5. Untuk melepas model impor, kosongkan editor, pilih **Aturan nilai** dan simpan. Sebelum membagikan paket kelas, pastikan model di dalamnya memang boleh dibagikan.

## Kontrak `raisa-1`

Berkas UTF-8, maksimal 300.000 bita melalui pemilih berkas. Berkas model terdiri dari `format`, `name`, penanda `demo`, `features`, `labels` dan tepat satu di antara `tree` atau `linear`. Berikut contoh sintetis sederhana untuk memeriksa alur editor.

```json
{
  "format": "raisa-1",
  "name": "Contoh uji linear",
  "demo": true,
  "features": [
    {"name": "jumlah_benar", "source": "correct", "center": 2, "scale": 1, "min": 0}
  ],
  "labels": [
    {"value": "A", "title": "Ulangi latihan", "target": "practice"},
    {"value": "B", "title": "Baca lanjutan", "target": "advanced"}
  ],
  "linear": {"weights": [[-1], [1]], "bias": [0, 0]}
}
```

Setiap fitur punya nama unik sesuai pelatihan dan satu sumber. Sumber diambil dari evaluasi yang sedang dinilai atau riwayat sebelumnya pada profil lokal.

| Sumber | Nilai |
| --- | --- |
| `quiz_score` | Nilai akhir 0 sampai 100 setelah pembulatan |
| `correct` | Jumlah soal bernilai penuh |
| `incorrect` | Total dikurangi jumlah benar penuh, termasuk yang hanya benar sebagian |
| `total` | Jumlah soal pada sesi ini |
| `previous_average` | Rata-rata nilai seluruh evaluasi sebelumnya, dibulatkan satu desimal, 0 bila kosong |
| `attempt_count` | Jumlah evaluasi sebelumnya di seluruh modul |

Urutan vektor mengikuti array `features`. Periksa rentang mentah opsional `min` dan `max`, lalu hitung `(nilai - center) / scale`. Nilai bawaan untuk `center` ialah 0 dan `scale` ialah 1. Skala harus positif. Model hanya sesuai bila tahapan ini sama dengan pelatihan. Mengubah bobot, pembulatan, batas jumlah soal, atau arti fitur dapat mengubah distribusi masukan.

- Pohon tunggal memakai simpul `{"index":0,"at":2,"left":{"label":"A"},"right":{"label":"B"}}` dalam properti `tree`. Fitur pertama berindeks 0. Cabang kiri dipilih jika masukan float32 kurang dari atau sama dengan `at`. Kedalaman maksimal 48.
- Model linear menghitung hasil kali titik setiap baris bobot dengan vektor ditambah bias. Indeks skor tertinggi memilih label. Jika seri, label pertama yang menang. Angka ini tidak ditampilkan sebagai probabilitas.
- Setiap `value` harus unik dan cocok dengan keluaran asli. `title` adalah penjelasan untuk siswa. `target` menentukan jalur. Jelaskan arti masing-masing label kepada pengajar sebelum pemetaan.
- `remedial` membuka materi penguatan, `practice` membuka kuis yang tersedia, dan `advanced` membuka materi lanjutan. Tanpa tujuan khusus, penguatan dan latihan memakai modul saat ini. Lanjutan menuju modul berikutnya atau tantangan mengulang contoh di akhir kelas.

## Konversi dari scikit-learn

Dari direktori proyek, jalankan fungsi ini **di akhir skrip pelatihan tepercaya**. Contoh berikut menggunakan variabel dari proses pelatihan pengguna.

```python
from tools.export_model import export_model

export_model(
    estimator=model_terlatih,
    features=urutan_pasangan_nama_dan_sumber,
    mapping=pemetaan_label,
    name=nama_dan_versi_model,
    output="model-pribadi.json"
)
```

`features` adalah daftar pasangan seperti `[("jumlah_benar","correct")]`. `mapping` adalah kamus dengan kunci label asli sebagai string dan nilai pasangan judul serta jalur, misalnya `{"A": ("Ulangi latihan","practice"), "B": ("Baca lanjutan","advanced")}` untuk contoh sintetis tadi. Isi `synthetic=True` bila memakai data sintetis. Ekspor menolak menimpa berkas yang sudah ada.

Fungsi menerima `DecisionTreeClassifier` atau `LogisticRegression` bertarget tunggal, opsional didahului `StandardScaler` dalam pipeline dua langkah. Gunakan input numerik dengan skema yang sesuai. Untuk skema lain, siapkan adaptor dan pengujian baru berdasarkan artefak asli sebelum mengklaim integrasi. Jangan ubah nama ekstensi berkas joblib, pickle, ONNX atau jaringan saraf menjadi JSON. Aplikasi tidak menjalankan kode yang diimpor.

## Reproduksi pengujian

```sh
python -m pip install numpy==2.3.5 scikit-learn==1.8.0
python tools/train_demo.py
npm test
python tests/parity.py
```

Skrip pelatihan menulis ulang `src/demo.ts` dan `tests/reference.json` dengan benih 42. Skrip kesetaraan melatih dua model uji dengan StandardScaler dan membandingkan prediksi langsung di Python dengan hasil TypeScript. Kesetaraan implementasi pada masukan sintetis tidak mengukur akurasi model pada siswa.
