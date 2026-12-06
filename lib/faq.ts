// FAQ resmi GarutNet — 14 pertanyaan sesuai blueprint bagian XI
export const FAQS: { q: string; a: string }[] = [
  {
    q: "Apa itu GarutNet?",
    a: "GarutNet merupakan kanal informasi dan bantuan permintaan pendaftaran layanan internet rumah XL HOME bagi masyarakat Garut.",
  },
  {
    q: "Apakah GarutNet merupakan website resmi XL?",
    a: "Bukan website korporat resmi XL HOME. GarutNet merupakan kanal informasi lokal yang membantu calon pelanggan mengenali produk dan meminta bantuan proses pendaftaran. Penyedia layanan internet adalah PT XLSMART Telecom Sejahtera Tbk.",
  },
  {
    q: "Apakah XL HOME sama dengan XL SATU?",
    a: "XL SATU mengalami perubahan nama brand menjadi XL HOME. Menurut informasi resmi XL, perubahan nama ini tidak mengharuskan pelanggan lama melakukan pemasangan ulang atau registrasi ulang.",
  },
  {
    q: "Apakah XL HOME tersedia di semua wilayah Garut?",
    a: "Belum tentu. Ketersediaan fiber dan Lite harus diperiksa berdasarkan alamat serta kondisi jaringan masing-masing lokasi.",
  },
  {
    q: "Apa perbedaan XL HOME Fiber dan XL HOME Lite?",
    a: "XL HOME Fiber menggunakan kabel serat optik menuju rumah pelanggan. XL HOME Lite menggunakan jaringan 4G LTE melalui modem WiFi tanpa instalasi kabel fiber.",
  },
  {
    q: "Apakah XL HOME Lite unlimited?",
    a: "XL HOME Lite merupakan layanan berbasis kuota. Pilih paket starter dan isi ulang berdasarkan kebutuhan penggunaan data.",
  },
  {
    q: "Berapa biaya pemasangan XL HOME Fiber?",
    a: "Halaman paket resmi saat ini menampilkan promo biaya instalasi gratis pada paket tertentu. Syarat, wilayah dan masa berlaku promo harus dikonfirmasi ketika pengajuan.",
  },
  {
    q: "Apakah harga di GarutNet sudah termasuk pajak?",
    a: "Informasi harga XL HOME Fiber pada tabel paket mencantumkan harga setelah PPN. XL HOME Lite memiliki ketentuan harga dan platform fee tersendiri. Harga akhir mengikuti kanal pemesanan dan penawaran resmi.",
  },
  {
    q: "Apakah saya harus mempunyai nomor XL?",
    a: "Ketentuan nomor XL berbeda berdasarkan jenis produk dan fitur tambahan. Untuk fitur Kuota HP Sekeluarga, periksa persyaratan kartu dan aktivasi sesuai paket.",
  },
  {
    q: "Apa syarat pendaftaran?",
    a: "Secara umum diperlukan: dokumen identitas seperti KTP, SIM, paspor, atau KITAS; nomor telepon aktif; alamat email aktif; dan alamat pemasangan yang dapat diverifikasi.",
  },
  {
    q: "Siapa yang akan memasang jaringan?",
    a: "Instalasi layanan dilakukan oleh penyedia layanan atau teknisi/pihak yang ditunjuk secara sah oleh penyedia layanan.",
  },
  {
    q: "Apakah saya boleh membayar kepada sales di lokasi?",
    a: "Pembayaran layanan harus mengikuti kanal resmi dan instruksi pembayaran yang dikeluarkan oleh XLSMART. Jangan mentransfer uang ke rekening pribadi yang tidak tercantum pada instruksi resmi.",
  },
  {
    q: "Bagaimana jika terjadi gangguan?",
    a: "Pelanggan dapat menghubungi pusat bantuan resmi XL HOME atau menggunakan kanal bantuan sesuai nomor pelanggan dan ketentuan layanan.",
  },
  {
    q: "Bagaimana cara menghubungi GarutNet?",
    a: "Klik tombol WhatsApp untuk mendapatkan bantuan pengecekan lokasi, penjelasan paket, dan proses pendaftaran.",
  },
];

export const FAQ_LLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};
