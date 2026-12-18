import type { Question } from './quiz.ts'
import { freeze } from './quiz.ts'

export type Lesson = Readonly<{
  id:string, title:string, goal:string, body:string, example:string,
  summary:string, source:string, questions:readonly Question[]
}>
export type Course = Readonly<{
  topic:string, level:string, school:string, curriculum:string, description:string, lessons:readonly Lesson[]
}>

function question(id:string, kind:Question['kind'], prompt:string, options:string[], keys:string[], explanation:string):Question {
  return {id,kind,prompt,options,keys,explanation,weight:1,tolerance:0,exact:false}
}

export const course:Course = freeze({
  topic:'Basis Data', level:'', school:'', curriculum:'',
  description:'Pelajari cara menyusun tabel, menghubungkan data, dan menulis kueri SQL melalui contoh perpustakaan sekolah di Gorontalo.',
  lessons:[
    {
      id:'table', title:'Mengenal basis data', goal:'Membedakan tabel, baris, dan kolom pada katalog perpustakaan.',
      body:'Bayangkan perpustakaan sekolah di Gorontalo ingin mencatat koleksi bukunya. Bagaimana cara mencari judul tanpa membuka setiap buku?\n\nBasis data menyimpan kumpulan data secara teratur. Dalam basis data relasional, data dikelompokkan ke dalam tabel. Satu baris mewakili satu catatan. Kolom menjelaskan sifat catatan dan memiliki tipe data tertentu.\n\nPada tabel buku di bawah, setiap baris berisi satu judul beserta kode dan jumlah eksemplar. Kolom stok memakai bilangan bulat agar jumlahnya dapat dijumlahkan. Kode B01 disimpan sebagai teks karena mengandung huruf.',
      example:'kode  | judul           | stok\nB01   | Pesisir Tomini  |  3\nB02   | Cerita Danau    |  1\nB03   | Jejak Hutan     |  0',
      summary:'Tabel mengelompokkan catatan sejenis. Baca mendatar untuk satu catatan dan menurun untuk satu sifat. Judul buku dan data perpustakaan di sini adalah contoh rekaan.',
      source:'PostgreSQL Global Development Group · Concepts\nhttps://www.postgresql.org/docs/current/tutorial-concepts.html',
      questions:[
        question('t1','single','Apa yang diwakili satu baris dalam tabel buku pada contoh?',['Nama semua kolom','Satu catatan buku','Jumlah seluruh anggota','Nama basis data'],['Satu catatan buku'],'Setiap baris menyatukan kode, judul, dan stok untuk satu catatan buku.'),
        question('t2','multi','Pilih semua nama kolom pada tabel buku dalam contoh.',['judul','B01','stok','kode'],['judul','stok','kode'],'B01 adalah nilai dalam kolom kode. Tiga nama kolom terletak di bagian kepala tabel.'),
        question('t3','number','Tabel buku berisi tiga catatan. Jika dua judul baru dicatat sebagai dua baris baru, berapa baris data sekarang?',[],['5'],'Tiga baris awal ditambah dua baris baru. Kepala tabel tidak dihitung.'),
        question('t4','text','Apa nama kolom yang mencatat jumlah eksemplar dalam contoh?',[],['stok'],'Kolom stok berisi jumlah buku dalam bilangan bulat.')
      ]
    },
    {
      id:'keys', title:'Kunci dan relasi tabel', goal:'Memilih kunci utama serta menelusuri hubungan antara buku dan peminjaman.',
      body:'Dua buku bisa memiliki judul yang sama. Agar tidak tertukar, berikan kode berbeda untuk setiap catatan. Primary key atau kunci utama mengidentifikasi satu baris secara unik dan tidak boleh kosong (NULL).\n\nTabel pinjam mencatat transaksi. Kolom kode_buku menjadi foreign key atau kunci asing yang merujuk ke buku.kode. Nilai yang terisi harus punya pasangan di tabel buku. Dengan demikian judul dapat disimpan di satu tempat.\n\nBuku B01 bisa muncul pada banyak transaksi. Hubungan satu buku ke banyak transaksi ini disebut satu ke banyak.',
      example:'buku                         pinjam\nkode   judul                 id    kode_buku\nB01    Pesisir Tomini        11    B01\nB02    Cerita Danau          12    B01\n                             13    B02',
      summary:'Gunakan kode unik sebagai kunci utama dan rujuk kode itu dengan kunci asing. Pengulangan kode_buku dalam tabel pinjam diperbolehkan.',
      source:'PostgreSQL Global Development Group · Constraints\nhttps://www.postgresql.org/docs/current/ddl-constraints.html',
      questions:[
        question('k1','single','Kolom mana paling sesuai sebagai kunci utama buku jika kode selalu unik dan wajib ada?',['judul','stok','kode'],['kode'],'Judul dan stok bisa berulang, kode bersifat unik dan wajib diisi.'),
        question('k2','text','Apa istilah untuk kunci yang merujuk ke kunci tabel lain?',[],['foreign key','kunci asing','kunci tamu'],'Foreign key menjaga hubungan antarcatatan.'),
        question('k3','multi','Pilih semua syarat kunci utama satu kolom.',['Unik','Harus berupa angka','Tidak boleh NULL','Selalu bernama id'],['Unik','Tidak boleh NULL'],'Kunci utama wajib unik dan tidak menerima NULL. Tipe dan namanya bisa berbeda.'),
        question('k4','number','Kolom kode_buku berisi B01, B01, B02. Berapa transaksi yang merujuk B01?',[],['2'],'Dua transaksi berbeda memuat kode B01.')
      ]
    },
    {
      id:'select', title:'Menyaring data dengan SQL', goal:'Membaca SELECT, FROM, WHERE, dan ORDER BY untuk mencari buku yang tersedia.',
      body:'SQL adalah bahasa untuk bekerja dengan basis data relasional. Untuk melihat judul yang tersedia, tentukan dulu kolom yang ingin ditampilkan setelah SELECT dan tabel sumber setelah FROM.\n\nWHERE memilih baris yang memenuhi syarat. Kondisi stok > 0 mengecualikan buku tanpa stok. ORDER BY stok DESC mengurutkan dari stok terbesar ke terkecil. ASC membalik urutannya. Tanpa ORDER BY, urutan hasil tidak dijamin.\n\nMisalkan stok B01, B02, dan B03 berturut-turut 3, 1, dan 0. Kueri berikut menampilkan judul dan stok B01 kemudian B02.',
      example:'SELECT judul, stok\nFROM buku\nWHERE stok > 0\nORDER BY stok DESC;',
      summary:'SELECT memilih kolom, FROM menentukan tabel, WHERE menyaring baris, dan ORDER BY mengurutkan hasil.',
      source:'PostgreSQL Global Development Group · Querying a Table\nhttps://www.postgresql.org/docs/current/tutorial-select.html',
      questions:[
        question('s1','text','Klausa SQL apa yang menyaring baris berdasarkan kondisi?',[],['WHERE'],'WHERE membatasi baris sebelum hasil ditampilkan.'),
        question('s2','single','Kueri mana yang hanya menampilkan judul buku yang masih tersedia?',['SELECT stok FROM buku;','SELECT judul FROM buku WHERE stok > 0;','SELECT judul FROM buku WHERE stok = 0;'],['SELECT judul FROM buku WHERE stok > 0;'],'Kolom keluaran adalah judul dan stok harus positif.'),
        question('s3','number','Stok empat buku adalah 0, 2, 1, dan 4. Berapa baris memenuhi WHERE stok > 1?',[],['2'],'Hanya stok 2 dan 4 lebih besar dari 1.'),
        question('s4','single','Bagaimana menampilkan stok terbesar lebih dahulu?',['ORDER BY stok ASC','ORDER BY stok DESC','WHERE stok = 1'],['ORDER BY stok DESC'],'DESC berarti urutan menurun.')
      ]
    },
    {
      id:'join', title:'Menggabungkan tabel dengan JOIN', goal:'Mencocokkan transaksi dengan judul buku menggunakan INNER JOIN dan LEFT JOIN.',
      body:'Petugas ingin menampilkan judul untuk setiap peminjaman. Judul disimpan di buku dan nomor transaksi di pinjam. INNER JOIN memasangkan baris kedua tabel jika syarat setelah ON terpenuhi.\n\nDi bawah ini b adalah nama pendek tabel buku dan p untuk pinjam. Jika B01 dipinjam dua kali, judulnya muncul dua kali bersama nomor transaksi yang berbeda. Buku tanpa transaksi tidak muncul.\n\nAgar buku yang belum pernah dipinjam ikut terlihat, gunakan buku sebagai tabel kiri dan ganti INNER JOIN dengan LEFT JOIN. Kolom transaksi yang tidak memiliki pasangan berisi NULL.',
      example:'SELECT b.judul, p.id\nFROM buku b\nINNER JOIN pinjam p\n  ON b.kode = p.kode_buku;',
      summary:'INNER JOIN menampilkan pasangan yang cocok. LEFT JOIN juga mempertahankan baris kiri yang tidak mendapat pasangan.',
      source:'PostgreSQL Global Development Group · Joins Between Tables\nhttps://www.postgresql.org/docs/current/tutorial-join.html',
      questions:[
        question('j1','single','Kolom apa yang seharusnya dicocokkan dalam contoh?',['b.stok = p.id','b.kode = p.kode_buku','b.judul = p.id'],['b.kode = p.kode_buku'],'Kode buku menjadi penghubung dua tabel.'),
        question('j2','number','B01 punya dua transaksi dan B02 tidak punya transaksi. Berapa baris hasil INNER JOIN untuk kedua buku ini?',[],['2'],'Hanya dua pasangan B01 yang cocok.'),
        question('j3','text','Jika tabel buku berada di kiri, jenis JOIN apa yang juga menyertakan buku tanpa transaksi?',[],['LEFT JOIN','LEFT OUTER JOIN'],'LEFT JOIN mempertahankan semua baris pada tabel kiri.'),
        question('j4','single','Apa isi p.id untuk buku yang tidak memiliki pasangan setelah LEFT JOIN?',['0','NULL','Kode buku'],['NULL'],'Kolom dari sisi yang tidak memiliki pasangan akan bernilai NULL.')
      ]
    }
  ]
})
