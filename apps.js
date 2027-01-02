// ====== UBAH ISI WEBSITE DI SINI ======
const SITUS = {
  nama: "Rak Aplikasi",
  // Tulisan besar di bagian atas.
  judul: "Game dan alat gratis untuk HP Android",
  // Kalimat di bawah "Semua aplikasi".
  deskripsi: "Buka detailnya untuk melihat fitur, ukuran file, dan catatan penting.",
  // Deskripsi website. Satu baris dalam tanda kutip = satu paragraf.
  tentang: [
    "Rak Aplikasi adalah tempat mengunduh game dan aplikasi Android buatan pengembang mandiri dari Indonesia. Semuanya gratis dan bisa diunduh tanpa membuat akun.",
    "Setiap aplikasi punya halaman detail berisi fitur, ukuran file, versi Android yang dibutuhkan, dan hal yang perlu kamu tahu sebelum memasangnya. Versi baru akan ditambahkan di sini.",
  ],
  // Link tombol "Dukung pengembang". Hapus baris ini kalau tidak dipakai.
  dukung: "https://trakteer.id/kholistech11",
};

// Satu blok { ... } = satu aplikasi. Salin blok untuk menambah aplikasi baru.
// Enam aplikasi pertama tampil di gambar rak bagian atas.
// "id" dipakai untuk link langsung, misalnya majid722.github.io/#status-saver
// "url" diisi link file dari GitHub Releases. Kalau kosong, tombol tertulis "Segera hadir".
// Kalau aplikasinya ada di Play Store, tambahkan toko: "Play Store" dan isi "url" dengan link Play Store.
// "layar" (screenshot), "fitur", "awas" (peringatan singkat), "catatan", dan "privasi" boleh dihapus kalau tidak ada.
const APLIKASI = [
  {
    id: "tinta-kelingking",
    nama: "Tinta Kelingking",
    singkat: "Hidup sebagai politikus, dari lahir sampai istana.",
    deskripsi: "Kamu lahir di salah satu provinsi Indonesia. Apa yang terjadi sesudahnya tergantung padamu. Semua tokoh, partai, dan kejadian di game ini rekaan.",
    fitur: [
      "Beracara di Mahkamah Konstitusi dan ubah aturan mainnya",
      "Kampanye di peta Indonesia, lalu ikuti malam penghitungan suara",
      "21 akhir cerita, dilanjutkan oleh anak dan cucumu",
      "Tanpa iklan dan bisa dimainkan tanpa internet",
    ],
    kategori: "Game",
    versi: "3.4.0",
    tanggal: "2026-12-29",
    android: "7.0",
    warna: "#4a1fa3",
    ikon: "ikon-tinta-kelingking.png",
    layar: "layar-tinta-kelingking.jpg",
    file: [{ platform: "Android", ukuran: "67 MB", url: "https://github.com/majid722/majid722.github.io/releases/download/tinta-kelingking-3.4.0/tinta-kelingking-3.4.0.apk" }],
  },
  {
    id: "sliding-puzzle",
    nama: "Sliding Puzzle Master",
    singkat: "Puzzle geser angka bergaya kayu, dari 3x3 sampai 10x10.",
    deskripsi: "Geser kotak ke ruang kosong dan susun angkanya berurutan dengan langkah sesedikit mungkin. Makin besar papannya, makin menantang. Bisa dimainkan tanpa internet dan berisi iklan.",
    fitur: [
      "8 ukuran papan, dari yang santai sampai yang menguji kesabaran",
      "Tantangan Harian dengan hadiah koin",
      "Tersimpan otomatis, lengkap dengan Undo dan Hint",
      "5 tema kayu yang bisa dibuka dengan koin",
    ],
    kategori: "Game",
    tanggal: "2026-12-28",
    warna: "#7a4526",
    ikon: "ikon-sliding-puzzle.png",
    layar: "layar-sliding-puzzle.jpg",
    file: [{ platform: "Android", toko: "Play Store", url: "https://play.google.com/store/apps/details?id=com.nurkholiss.puzzlegame" }],
  },
  {
    id: "status-saver",
    nama: "Status Saver",
    singkat: "Simpan foto dan video status WhatsApp ke galeri.",
    deskripsi: "Buka statusnya di WhatsApp, lalu simpan dari sini. Semua proses berjalan di HP kamu.",
    fitur: [
      "Lihat, simpan, dan bagikan foto atau video status",
      "Mendukung WhatsApp dan WhatsApp Business",
      "Hanya membaca folder status yang kamu pilih (Android 11 ke atas)",
    ],
    catatan: "Bukan aplikasi resmi WhatsApp. Minta izin pemiliknya sebelum membagikan ulang status orang lain.",
    kategori: "Alat",
    tanggal: "2027-01-02",
    android: "7.0",
    warna: "#0f7a4a",
    ikon: "ikon-status-saver.png",
    layar: "layar-status-saver.jpg",
    file: [{ platform: "Android", toko: "Play Store", url: "https://play.google.com/store/apps/details?id=com.nurkholismajid.statussaver" }],
  },
  {
    id: "followlens",
    nama: "FollowLens",
    singkat: "Cek siapa yang tidak follow balik di Instagram.",
    deskripsi: "Bandingkan daftar pengikut dan yang kamu ikuti. Hasilnya tersimpan di HP kamu. Perlu login Instagram dan menampilkan iklan.",
    fitur: [
      "Lihat siapa yang tidak follow balik",
      "Ketahui siapa yang berhenti mengikutimu sejak sinkron terakhir",
      "Tidak ada unfollow otomatis",
    ],
    awas: "Akun Instagram kamu berisiko dibatasi.",
    catatan: "Bukan aplikasi resmi Instagram. Cara aplikasi ini mengambil daftar tidak didukung Instagram, jadi akunmu berisiko dibatasi.",
    kategori: "Alat",
    versi: "1.0.0",
    tanggal: "2026-12-29",
    android: "7.0",
    warna: "#26262b",
    ikon: "ikon-followlens.png",
    layar: "layar-followlens.jpg",
    privasi: "privasi-followlens.html",
    file: [{ platform: "Android", ukuran: "54 MB", url: "https://github.com/majid722/majid722.github.io/releases/download/aplikasi-desember-2026/followlens-1.0.0.apk" }],
  },
  {
    id: "toko-kelontong",
    nama: "Toko Kelontong",
    singkat: "Kasir, stok, kasbon, dan rekap laba untuk warung.",
    deskripsi: "Catat jualan, stok, kulakan, dan utang pelanggan di satu aplikasi. Datanya tersimpan di HP kamu dan tetap jalan tanpa internet.",
    fitur: [
      "Kasir dengan scan barcode dan hitung kembalian",
      "Stok, kulakan, harga grosir, dan pengingat kedaluwarsa",
      "Kasbon pelanggan beserta cicilannya",
      "Rekap laba harian, bulanan, dan tahunan",
      "Tanpa iklan",
    ],
    catatan: "Data hanya ada di HP kamu. Simpan cadangan secara rutin, karena data hilang kalau HP rusak atau aplikasi dihapus.",
    kategori: "Alat",
    versi: "2.0.1",
    tanggal: "2027-01-02",
    android: "7.0",
    warna: "#0b6e4f",
    ikon: "ikon-toko-kelontong.png",
    layar: "layar-toko-kelontong.jpg",
    privasi: "privasi-toko-kelontong.html",
    file: [{ platform: "Android", ukuran: "69 MB", url: "https://github.com/majid722/majid722.github.io/releases/download/toko-kelontong-2.0.1/toko-kelontong-2.0.1.apk" }],
  },
];
