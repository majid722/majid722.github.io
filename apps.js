// ====== UBAH ISI WEBSITE DI SINI ======
const SITUS = {
  nama: "Rak Aplikasi",
  deskripsi: "Pilih aplikasi, lalu unduh. Gratis dan tanpa daftar.",
};

// Satu blok { ... } = satu aplikasi. Salin blok untuk menambah aplikasi baru.
// "url" diisi link file dari GitHub Releases. Kalau kosong, tombol tertulis "Segera hadir".
const APLIKASI = [
  {
    nama: "Tinta Kelingking",
    deskripsi: "Hidup sebagai politikus, dari lahir sampai istana. Beracara di MK, kampanye di peta Indonesia, dan atur negeri. Tanpa iklan dan bisa dimainkan tanpa internet.",
    kategori: "Game",
    versi: "3.4.0",
    tanggal: "2026-12-29",
    ikon: "ikon-tinta-kelingking.png",
    file: [
      {
        platform: "Android",
        ukuran: "67 MB",
        url: "https://github.com/majid722/majid722.github.io/releases/download/tinta-kelingking-3.4.0/tinta-kelingking-3.4.0.apk",
      },
    ],
  },
  {
    nama: "Status Saver",
    deskripsi: "Lihat, simpan, dan bagikan foto atau video status WhatsApp yang sudah kamu buka. Semua proses berjalan di HP. Bukan aplikasi resmi WhatsApp.",
    kategori: "Alat",
    versi: "1.0.0",
    tanggal: "2026-12-29",
    ikon: "ikon-status-saver.png",
    file: [{ platform: "Android", ukuran: "49 MB", url: "https://github.com/majid722/majid722.github.io/releases/download/aplikasi-desember-2026/status-saver-1.0.0.apk" }],
  },
  {
    nama: "FollowLens",
    deskripsi: "Cek siapa yang tidak follow balik di Instagram. Perlu login Instagram dan menampilkan iklan. Bukan aplikasi resmi Instagram, dan pemakaiannya berisiko membuat akun dibatasi.",
    kategori: "Alat",
    versi: "1.0.0",
    tanggal: "2026-12-29",
    ikon: "ikon-followlens.png",
    privasi: "privasi-followlens.html", // opsional, link kebijakan privasi
    file: [{ platform: "Android", ukuran: "54 MB", url: "https://github.com/majid722/majid722.github.io/releases/download/aplikasi-desember-2026/followlens-1.0.0.apk" }],
  },
];
