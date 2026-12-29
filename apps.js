// ====== UBAH ISI WEBSITE DI SINI ======
const SITUS = {
  nama: "Rak Aplikasi",
  deskripsi: "Pilih aplikasi, lalu unduh. Gratis dan tanpa daftar.",
};

// Satu blok { ... } = satu aplikasi. Salin blok untuk menambah aplikasi baru.
// "url" diisi link file dari GitHub Releases. Kalau kosong, tombol tertulis "Segera hadir".
const APLIKASI = [
  {
    nama: "Contoh Catatan",
    deskripsi: "Ini data contoh. Ganti dengan penjelasan singkat aplikasimu.",
    kategori: "Produktivitas",
    versi: "1.0.0",
    tanggal: "2026-12-29",
    ikon: "", // opsional, misalnya "ikon/catatan.png"
    file: [
      { platform: "Android", ukuran: "", url: "" },
      { platform: "Windows", ukuran: "", url: "" },
    ],
  },
  {
    nama: "Contoh Pemutar Musik",
    deskripsi: "Ini data contoh. Satu aplikasi boleh punya satu atau beberapa file.",
    kategori: "Hiburan",
    versi: "1.0.0",
    tanggal: "2026-12-29",
    ikon: "",
    file: [{ platform: "Mac", ukuran: "", url: "" }],
  },
  {
    nama: "Contoh Pengubah Gambar",
    deskripsi: "Ini data contoh. Hapus blok ini kalau sudah tidak diperlukan.",
    kategori: "Alat",
    versi: "1.0.0",
    tanggal: "2026-12-29",
    ikon: "",
    file: [{ platform: "Windows", ukuran: "", url: "" }],
  },
];
