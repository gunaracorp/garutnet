// ============================================================
// GARUTNET — Konten Artikel SEO (Post Seeds)
// Kanal informasi & bantuan pendaftaran internet rumah XL HOME
// untuk masyarakat Kabupaten Garut, Jawa Barat.
// Penyedia layanan: PT XLSMART Telecom Sejahtera Tbk.
// Pengelola kanal: Mitra Internet Indo Pratama.
// Tagline: Garut Makin Nyambung.
// Referensi harga: 6 Desember 2026 (promo dapat berubah).
// ============================================================

export type PostBlock = { type: "p" | "h" | "li"; text: string };

export type PostSeed = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readMin: number;
  tag: string;
  blocks: PostBlock[];
};

export const POST_SEEDS: PostSeed[] = [
  {
    slug: "cara-cek-coverage-xl-home-garut",
    title: "Cara Cek Coverage XL HOME di Garut Sebelum Berlangganan",
    excerpt:
      "Sebelum memasang, pastikan dulu alamat Anda terjangkau. Ini panduan praktis mengecek ketersediaan XL HOME Fiber dan Lite untuk rumah di Kabupaten Garut.",
    date: "2026-12-06",
    readMin: 5,
    tag: "Panduan",
    blocks: [
      {
        type: "p",
        text: "Cara paling akurat untuk mengecek coverage XL HOME di Garut adalah mengajukan pemeriksaan berdasarkan alamat lengkap rumah Anda, bukan menebak dari nama kecamatan atau bertanya pada tetangga. Jaringan internet bisa tersedia di satu sisi jalan dan belum tersedia di sisi lainnya, sehingga pemeriksaan per alamat menjadi langkah pertama sebelum berlangganan. Melalui GarutNet, Anda cukup mengisi formulir permintaan pemeriksaan, lalu tim kami yang membantu proses selanjutnya. Dengan begitu, keputusan berlangganan berdiri di atas informasi yang benar, bukan sekadar dengar-dengar.",
      },
      { type: "h", text: "Mengapa Pengecekan Alamat Begitu Penting" },
      {
        type: "p",
        text: "Kabupaten Garut memiliki karakter wilayah yang sangat bervariasi, mulai dari kawasan kota Garut dan Tarogong yang padat permukiman hingga kawasan perbukitan dan tepian Sungai Cimanuk yang lebih jarang penduduknya. Di tengah lanskap seperti ini, jalur kabel fiber tidak selalu melewati setiap gang dan setiap desa. Jaringan seluler pun bisa berbeda kekuatan sinyalnya antara satu titik dan titik lain. Karena itu, klaim seperti semua wilayah Garut sudah terjangkau tidak boleh dijadikan pegangan.",
      },
      {
        type: "p",
        text: "Satu-satunya acuan yang sah adalah hasil pemeriksaan ketersediaan pada alamat Anda, kemudian dikonfirmasi mengikuti ketentuan resmi penyedia layanan. Penyedia layanan XL HOME sendiri adalah PT XLSMART Telecom Sejahtera Tbk. GarutNet hadir sebagai kanal informasi lokal yang membantu Anda mempermudah proses pengecekan dan pendaftaran tersebut.",
      },
      { type: "h", text: "Informasi yang Perlu Anda Siapkan" },
      {
        type: "p",
        text: "Sebelum mengajukan pemeriksaan, siapkan dulu data berikut agar prosesnya berjalan cepat. Alamat yang lengkap memudahkan tim menentukan titik lokasi Anda dengan tepat. Detail sederhana seperti nomor rumah atau patokan lokasi sering kali sangat menentukan hasil pemeriksaan.",
      },
      { type: "li", text: "Nama lengkap dan nomor WhatsApp aktif." },
      { type: "li", text: "Kabupaten atau kota tempat tinggal." },
      { type: "li", text: "Kecamatan dan desa atau kelurahan." },
      { type: "li", text: "Nama jalan, nama perumahan, dan nomor rumah." },
      { type: "li", text: "Patokan lokasi bila alamat sulit ditemukan." },
      { type: "li", text: "Jenis bangunan: rumah, kontrakan, toko, atau kantor." },
      {
        type: "li",
        text: "Produk yang diminati: XL HOME Fiber, XL HOME Lite, XL HOME BIZ, atau belum tahu.",
      },
      {
        type: "li",
        text: "Catatan tambahan, misalnya jumlah pengguna atau kebutuhan khusus di rumah.",
      },
      { type: "h", text: "Langkah Menyampaikan Permintaan Pemeriksaan" },
      {
        type: "p",
        text: "Setelah data siap, ada dua cara mudah untuk mengajukan pemeriksaan melalui GarutNet. Pertama, buka halaman Cek Coverage dan isi formulir permintaan pengecekan yang tersedia. Kedua, kirim pesan melalui WhatsApp dengan menyebutkan alamat lengkap serta kebutuhan Anda, misalnya untuk internet keluarga atau tempat usaha.",
      },
      {
        type: "p",
        text: "Tim GarutNet kemudian membantu mengajukan pemeriksaan ketersediaan jaringan pada alamat tersebut. Setelah hasilnya keluar, kami akan menyampaikannya kepada Anda beserta saran langkah berikutnya. Bila fiber belum tersedia, Anda masih dapat menanyakan opsi XL HOME Lite yang berbasis jaringan 4G LTE, tentu setelah ketersediaan sinyal di lokasi ikut diperiksa terlebih dahulu.",
      },
      { type: "h", text: "Memahami Status Hasil Pemeriksaan" },
      {
        type: "p",
        text: "Pada proses pemeriksaan melalui GarutNet, hasil umumnya jatuh ke salah satu status berikut. Memahami arti setiap status membantu Anda menentukan langkah berikutnya dengan tenang. Jangan ragu bertanya kembali bila ada status yang masih terasa belum jelas.",
      },
      { type: "li", text: "Menunggu Pemeriksaan: permintaan Anda sedang diproses." },
      { type: "li", text: "Perlu Informasi Tambahan: alamat perlu dilengkapi lebih rinci." },
      {
        type: "li",
        text: "Tersedia Menurut Konfirmasi Provider: jaringan dikonfirmasi tersedia oleh penyedia layanan.",
      },
      { type: "li", text: "Belum Tersedia: saat ini belum ada layanan pada alamat tersebut." },
      {
        type: "li",
        text: "Perlu Pemeriksaan Teknis: diperlukan survei langsung sebelum status dapat dipastikan.",
      },
      {
        type: "p",
        text: "Hindari pula memercayai sebaran peta jaringan yang diedarkan tanpa sumber jelas, baik di grup pesan maupun media sosial. Kabayan, lebih baik meluangkan sedikit waktu untuk pengecekan yang benar daripada menunggu teknisi datang lalu kecewa karena alamat ternyata belum terjangkau. Semua ketentuan akhir tetap mengikuti keputusan resmi penyedia layanan saat pengajuan dilakukan.",
      },
      {
        type: "p",
        text: "Setelah ketersediaan terkonfirmasi, Anda tinggal memilih paket sesuai kebutuhan keluarga atau usaha. Silakan buka halaman Cek Coverage di GarutNet untuk mengajukan pemeriksaan alamat Anda hari ini. Anda juga dapat chat tim kami melalui WhatsApp untuk dibantu sejak langkah pertama.",
      },
    ],
  },
  {
    slug: "perbedaan-fiber-dan-xl-home-lite",
    title: "Perbedaan Internet Fiber Optik dan XL HOME Lite",
    excerpt:
      "Satu lewat kabel serat optik, satu lewat jaringan 4G LTE. Kenali perbedaan Fiber dan Lite agar pilihan Anda tepat sesuai kondisi rumah di Garut.",
    date: "2026-12-05",
    readMin: 6,
    tag: "Perbandingan",
    blocks: [
      {
        type: "p",
        text: "Perbedaan utama antara internet fiber optik dan XL HOME Lite terletak pada cara sinyal datang ke rumah Anda: fiber menggunakan kabel serat optik yang dipasang langsung ke rumah, sedangkan XL HOME Lite memanfaatkan jaringan 4G LTE nirkabel melalui modem khusus tanpa pemasangan kabel. Karena jalur transmisinya berbeda, keduanya berbeda pula dalam instalasi, model harga, dan karakter pemakaian. Memahami perbedaan ini membantu Anda memilih sesuai kondisi rumah, bukan sekadar mengikuti tren.",
      },
      { type: "h", text: "Cara Kerja Keduanya" },
      {
        type: "p",
        text: "Internet fiber menghantarkan data melalui serat kaca setipis rambut dengan menggunakan pulsa cahaya, sehingga kapasitas yang dapat dilewati sangat besar. Untuk memakainya, kabel fiber dipasang dari titik distribusi terdekat sampai ke rumah, lalu diakhiri dengan perangkat ONT atau router WiFi. Pada XL HOME Fiber, tingkatan kecepatan yang ditawarkan mulai dari 250 Mbps hingga 1 Gbps. Sebagai catatan, brand XL SATU yang dulu dikenal masyarakat kini telah berganti nama menjadi XL HOME, dan pelanggan lama tidak perlu melakukan pemasangan ulang karena perubahan nama ini.",
      },
      {
        type: "p",
        text: "XL HOME Lite bekerja dengan cara yang berbeda. Modem LTE menangkap sinyal 4G dari jaringan seluler di sekitar rumah, lalu menyebarkannya sebagai WiFi untuk seluruh perangkat. Karena tidak ada kabel yang perlu ditarik, layanan ini terasa jauh lebih praktis untuk kondisi tertentu.",
      },
      { type: "h", text: "Instalasi dan Kemudahan Penggunaan" },
      {
        type: "p",
        text: "Untuk fiber, pemasangan dilakukan oleh teknisi yang ditunjuk penyedia layanan, mencakup pengecekan jalur hingga penempatan perangkat di rumah. Halaman resmi XL HOME saat ini menampilkan promo biaya instalasi gratis pada paket tertentu. Syarat dan masa berlaku promo harus dikonfirmasi kembali ketika pengajuan dilakukan.",
      },
      {
        type: "p",
        text: "Untuk Lite, Anda memilih paket starter yang sudah mencakup modem LTE, kartu XL, dan garansi modem satu tahun. Setelah aktivasi, cukup tempatkan modem pada titik dengan penerimaan sinyal terbaik di rumah. Selanjutnya seluruh perangkat keluarga dapat terhubung melalui WiFi modem secara bersamaan.",
      },
      { type: "h", text: "Model Harga dan Biaya" },
      {
        type: "p",
        text: "XL HOME Fiber menggunakan tagihan bulanan tetap sesuai paket yang dipilih. Sebagai gambaran, paket 250 Mbps memiliki harga normal Rp289.000 dengan harga promo Rp229.000 dan harga setelah PPN Rp254.190 per bulan. Kapasitas tersebut ditujukan untuk hingga 10 perangkat sesuai informasi paket resmi.",
      },
      {
        type: "p",
        text: "XL HOME Lite memakai model starter dan isi ulang. Paket starter VALUE ditawarkan Rp499.000 untuk aktivasi hingga 48 GB, lalu pemakaian berikutnya cukup dengan isi ulang VALUE sebesar Rp105.000 per siklus kuota. Pola ini membuat pengeluaran internet lebih mudah diatur sesuai anggaran bulanan rumah tangga.",
      },
      {
        type: "p",
        text: "Perlu digarisbawahi, angka-angka di atas merupakan referensi per 6 Desember 2026. Promo dapat berubah sewaktu-waktu dan tidak selalu sama di setiap wilayah. Harga akhir selalu mengikuti kanal resmi XLSMART pada saat Anda mendaftar.",
      },
      { type: "h", text: "Mana yang Cocok untuk Anda" },
      {
        type: "li",
        text: "Rumah permanen di kawasan yang terjangkau jalur kabel fiber: XL HOME Fiber.",
      },
      {
        type: "li",
        text: "Rumah kontrakan atau tempat tinggal sementara: XL HOME Lite lebih praktis karena tanpa instalasi kabel.",
      },
      {
        type: "li",
        text: "Wilayah yang jalur fiber-nya belum melewati rumah: Lite bisa dipertimbangkan, setelah ketersediaan sinyal dicek terlebih dahulu.",
      },
      {
        type: "li",
        text: "Keluarga dengan banyak perangkat dan pemakaian berat: fiber umumnya lebih nyaman.",
      },
      {
        type: "li",
        text: "Pemakaian ringan hingga menengah tanpa proses pemasangan: Lite lebih sederhana.",
      },
      {
        type: "p",
        text: "Yang perlu diingat, pilihan terbaik selalu dimulai dari kondisi lokasi, bukan dari harga semata. Rumah permanen di pusat kota Garut dan rumah sewa di kawasan yang jalur fiber-nya belum lengkap berada pada situasi yang berbeda. Rekomendasi yang paling tepat pun bisa berbeda untuk setiap alamat.",
      },
      {
        type: "p",
        text: "Masih ragu menentukan pilihan? Buka halaman paket di GarutNet untuk melihat ringkasan Fiber dan Lite, atau ajukan pemeriksaan melalui form Cek Coverage. Dengan mengetahui ketersediaan di alamat Anda lebih dulu, keputusan berlangganan akan terasa jauh lebih tenang.",
      },
    ],
  },
  {
    slug: "berapa-mbps-untuk-satu-keluarga",
    title: "Berapa Mbps Internet yang Dibutuhkan untuk Satu Keluarga?",
    excerpt:
      "Angka kecepatan tidak boleh dipilih asal-asalan. Begini cara menghitung kebutuhan Mbps sesuai jumlah perangkat dan aktivitas digital keluarga Anda.",
    date: "2026-12-06",
    readMin: 5,
    tag: "Tips Keluarga",
    blocks: [
      {
        type: "p",
        text: "Untuk satu keluarga dengan beberapa pengguna aktif, kecepatan 250 hingga 300 Mbps merupakan titik awal yang nyaman, karena cukup untuk streaming, belajar online, video call, dan game online yang berjalan bersamaan. Angka paling tepat tetap ditentukan oleh jumlah perangkat dan jenis aktivitas di rumah Anda, bukan sekadar jumlah anggota keluarga. Prinsipnya sederhana: hitung pemakaian pada jam tersibuk, lalu pilih paket dengan sisa ruang yang cukup.",
      },
      { type: "h", text: "Hitung dari Aktivitas, Bukan Jumlah Orang" },
      {
        type: "p",
        text: "Setiap aktivitas digital menuntut kecepatan yang berbeda. Streaming film kualitas HD umumnya membutuhkan sekitar 5 Mbps per perangkat, sementara kualitas 4K dapat menyerap puluhan Mbps sendirian. Video conference biasanya lebih ringan, namun sangat sensitif terhadap koneksi yang tersendat. Game online tidak selalu membutuhkan bandwidth besar, tetapi membutuhkan koneksi yang konsisten.",
      },
      {
        type: "p",
        text: "Setelah itu, kalikan dengan pemakaian paralel di rumah. Bila sore hari satu anak belajar online, satu orang mengikuti rapat video, TV menonton streaming, dan dua ponsel browsing bersamaan, semuanya berjalan pada satu koneksi yang sama. Kebutuhan total adalah penjumlahan semua aktivitas yang terjadi pada jam paling ramai.",
      },
      { type: "h", text: "Panduan Berdasarkan Pola Kebutuhan" },
      {
        type: "li",
        text: "Pemakaian ringan: browsing, media sosial, dan streaming pada satu-dua perangkat.",
      },
      {
        type: "li",
        text: "Keluarga aktif: beberapa pengguna streaming, belajar online, dan video call setiap hari.",
      },
      {
        type: "li",
        text: "Rumah digital penuh: streaming 4K, game online, CCTV, dan banyak perangkat pintar sekaligus.",
      },
      {
        type: "li",
        text: "Kreator konten dan pemakaian sangat berat: upload video besar dengan pemakaian paralel tinggi.",
      },
      {
        type: "p",
        text: "Pada katalog XL HOME Fiber, tingkatan tersebut terpetakan mulai dari 250 Mbps, 300 Mbps, 400 Mbps, 500 Mbps, hingga 1 Gbps. Setiap tingkatan juga mencantumkan perkiraan jumlah perangkat yang nyaman dilayani, mulai dari 10 hingga 20 perangkat sesuai informasi paket resmi. Dengan peta seperti ini, memilih paket menjadi jauh lebih terarah.",
      },
      { type: "h", text: "Contoh Pola Rumah di Garut" },
      {
        type: "p",
        text: "Ambil contoh keluarga dengan dua orang tua yang bekerja, dua anak sekolah, dan satu TV di ruang tengah. Pagi dan siang digunakan untuk kerja dan belajar, sore untuk kegiatan tambahan anak, lalu malam hari seluruh keluarga berkumpul menonton bersama. Pola seperti ini cukup umum dijumpai pada permukiman di kota Garut dan Tarogong, dan biasanya paling pas dengan paket 300 Mbps. Akhir pekan yang dihabiskan keluarga berkumpul di Situ Bagendit di Banyuresmi pun akan lebih nyaman bila foto dan video liburan dapat diunggah tanpa menunggu lama.",
      },
      {
        type: "p",
        text: "Ada juga keluarga yang jarang menonton TV, hanya menggunakan pesan instan, video call ke sanak keluarga, dan sesekali mencari resep masakan. Untuk pola seperti itu, paket 250 Mbps biasanya sudah terasa lega, apalagi bila jumlah perangkat tidak banyak. Kuncinya adalah mengenali pola rumah Anda sendiri, bukan sekadar mengikuti pilihan tetangga.",
      },
      { type: "h", text: "Tanda Paket Anda Belum Cukup" },
      {
        type: "li",
        text: "Kualitas streaming sering menurun pada jam malam ketika banyak perangkat aktif.",
      },
      {
        type: "li",
        text: "Video call patah-patah saat perangkat lain ikut digunakan di koneksi yang sama.",
      },
      {
        type: "li",
        text: "Unduhan besar berlangsung sangat lama meskipun hanya satu perangkat yang aktif.",
      },
      {
        type: "p",
        text: "Tentang biaya, setiap paket XL HOME Fiber menampilkan harga normal, harga promo, dan harga setelah PPN. Sebagai contoh, paket 300 Mbps memiliki harga normal Rp319.000 dengan promo Rp239.000 dan harga setelah PPN Rp265.290 per bulan. Angka ini merupakan referensi per 6 Desember 2026. Promo dapat berubah, dan harga akhir mengikuti kanal resmi XLSMART.",
      },
      {
        type: "p",
        text: "Ingin memastikan kecepatan yang pas sekaligus memeriksa ketersediaan jaringan di alamat Anda? Kirim alamat lengkap melalui halaman Cek Coverage GarutNet, atau buka halaman paket untuk membandingkan pilihan fiber yang tersedia. Dari sana, Anda dapat menentukan paket yang paling sesuai dengan pola keluarga Anda.",
      },
    ],
  },
  {
    slug: "tips-internet-rumah-untuk-wfh",
    title: "Tips Memilih Internet Rumah untuk WFH",
    excerpt:
      "Rapat video patah-patah bisa mengganggu pekerjaan. Ini tips memilih internet rumah yang layak untuk bekerja dari rumah di Garut.",
    date: "2026-12-04",
    readMin: 6,
    tag: "Tips Kerja",
    blocks: [
      {
        type: "p",
        text: "Untuk bekerja dari rumah atau WFH, pilihlah internet rumah yang menonjolkan kestabilan koneksi, bukan hanya kecepatan tinggi pada iklan. Rapat video, pengiriman dokumen besar, dan aplikasi kerja berbasis cloud membutuhkan jalur yang konsisten sepanjang hari. Hal ini terutama berlaku saat pemakaian anggota keluarga lain berjalan bersamaan pada koneksi yang sama.",
      },
      { type: "h", text: "Kenali Kebutuhan Dasar Pekerja Remote" },
      {
        type: "p",
        text: "Video conference merupakan aktivitas yang paling sensitif terhadap gangguan koneksi. Bila gambar patah-patah atau suara terputus di tengah presentasi penting, kesan yang ditinggalkan tidak begitu baik, apa pun penyebab teknisnya. Karena itu, saat memilih paket untuk WFH perhatikan hal-hal berikut.",
      },
      {
        type: "li",
        text: "Kecepatan unduh yang cukup untuk video call dan membuka aplikasi cloud.",
      },
      {
        type: "li",
        text: "Kecepatan unggah yang layak untuk berbagi dokumen dan layar.",
      },
      {
        type: "li",
        text: "Kapasitas yang aman saat beberapa perangkat keluarga online bersamaan.",
      },
      { type: "h", text: "Perhatikan Upload, Jangan Cuma Unduh" },
      {
        type: "p",
        text: "Banyak orang hanya membandingkan angka kecepatan unduh, padahal pekerjaan remote juga sangat mengandalkan arah unggah. Mengirim berkas presentasi, menyimpan pekerjaan ke penyimpanan cloud, dan membagikan layar semuanya berjalan melalui jalur upload. Internet rumah dengan unggah yang lebih besar akan terasa jauh lebih nyaman untuk pola kerja seperti ini. Nilai tambah ini sering baru terasa setelah beberapa hari bekerja penuh dari rumah.",
      },
      {
        type: "p",
        text: "Pada XL HOME Fiber, koneksi berbasis fiber optik umumnya memberikan arah unggah yang lebih seimbang dibanding koneksi seluler. Kondisi ini lebih cocok untuk kerja hibrida yang rutin melakukan rapat dan pengiriman berkas. Meski begitu, kecepatan aktual tetap dipengaruhi kondisi jaringan serta perangkat yang Anda gunakan.",
      },
      { type: "h", text: "Pertimbangkan Pola Hari Keluarga" },
      {
        type: "p",
        text: "Bekerja dari rumah berarti berbagi koneksi dengan seluruh keluarga. Pagi hari bisa jadi Anda mengikuti rapat sementara anak belajar online, lalu sore hari TV mulai dipakai menonton. Hitung pemakaian pada jam tersibuk, lalu pilih paket dengan sisa ruang yang cukup, misalnya paket 300 Mbps untuk keluarga yang aktif. Bagi pekerja jarak jauh yang memilih tinggal di Garut dan menikmati sore berjalan santai menikmati lanskap Gunung Guntur, konsep kabayan kerja dari kampung semakin masuk akal selama koneksinya memang layak kerja.",
      },
      {
        type: "p",
        text: "Lokasi meja kerja di dalam rumah juga berpengaruh besar. Letakkan area kerja pada titik yang dekat dengan router bila memungkinkan, atau setidaknya tidak terhalang banyak dinding penyekat. Sebelum jam kerja dimulai, kebiasaan ringan seperti menutup aplikasi yang tidak sedang dipakai dapat menyisakan bandwidth untuk rapat Anda.",
      },
      { type: "h", text: "Checklist Sebelum Mengambil Keputusan" },
      { type: "li", text: "Cek ketersediaan jaringan pada alamat rumah terlebih dahulu." },
      {
        type: "li",
        text: "Bandingkan kecepatan dan harga paket sesuai pola kerja Anda.",
      },
      {
        type: "li",
        text: "Pastikan ada ruang bandwidth untuk pemakaian keluarga pada jam sibuk.",
      },
      { type: "li", text: "Siapkan penempatan router yang dekat dengan ruang kerja." },
      {
        type: "p",
        text: "Satu hal lagi yang sering diremehkan: rencana cadangan. Pekerja remote sebaiknya memiliki rencana bila koneksi utama mengalami gangguan, misalnya kuota seluler kecil untuk rapat darurat. Rencana kecil seperti ini menjaga pekerjaan tetap berjalan tanpa drama berkepanjangan.",
      },
      {
        type: "p",
        text: "Tentang biaya, paket 300 Mbps XL HOME Fiber saat ini ditampilkan dengan harga promo Rp239.000 dan harga setelah PPN Rp265.290 per bulan, berdasarkan referensi per 6 Desember 2026. Promo dapat berubah sewaktu-waktu. Harga akhir selalu mengikuti kanal resmi XLSMART saat pendaftaran dilakukan. Bila kebutuhan rumah Anda lebih ringan, paket 250 Mbps juga dapat menjadi pertimbangan yang lebih hemat.",
      },
      {
        type: "p",
        text: "Langkah paling aman sebelum memasang adalah mengecek alamat terlebih dahulu. Gunakan form Cek Coverage di GarutNet atau chat tim kami melalui WhatsApp untuk membantu proses pemeriksaan. Setelah itu, lihat halaman paket untuk menyesuaikan pilihan dengan kebutuhan kerja Anda.",
      },
    ],
  },
  {
    slug: "internet-untuk-umkm-koneksi-stabil",
    title: "Internet untuk UMKM: Mengapa Koneksi Stabil Penting?",
    excerpt:
      "Jualan hari ini berjalan di atas internet. Kenali alasan koneksi stabil menjadi kebutuhan serius bagi UMKM di Garut dan sekitarnya.",
    date: "2026-12-03",
    readMin: 5,
    tag: "UMKM",
    blocks: [
      {
        type: "p",
        text: "Koneksi stabil penting bagi UMKM karena hampir seluruh alur penjualan masa kini berjalan di atas internet: menerima pesanan, menjawab pelanggan, memproses pembayaran digital, hingga memasarkan produk di media sosial. Saat koneksi tersendat, aktivitas tersebut ikut terhambat, dan pelanggan dapat berpindah ke penjual lain yang lebih responsif. Bagi usaha kecil, koneksi yang baik bukan kemewahan, melainkan bagian dari alat kerja sehari-hari.",
      },
      { type: "h", text: "Kegiatan Usaha yang Bergantung pada Internet" },
      {
        type: "p",
        text: "Coba telusuri alur jualan sehari-hari di Garut. Pedagang di pasar Garut menerima pesanan melalui pesan instan, pelaku usaha dodol Garut melayani pemesanan dari luar kota, dan pemilik toko kecil memasarkan produknya di media sosial hampir setiap hari. Semua alur tersebut membutuhkan internet yang tidak mudah terputus di jam sibuk. Ketika internet andal, perhatian Anda bisa penuh untuk melayani pelanggan, bukan berurusan dengan koneksi.",
      },
      {
        type: "li",
        text: "Menerima dan membalas pesanan pelanggan dengan cepat.",
      },
      {
        type: "li",
        text: "Mengunggah foto produk, video pendek, dan konten promosi.",
      },
      {
        type: "li",
        text: "Memproses pembayaran QRIS dan aplikasi kasir digital.",
      },
      {
        type: "li",
        text: "Menjaga stok online dan sinkronisasi data penjualan.",
      },
      {
        type: "li",
        text: "Mengikuti kursus bisnis atau webinar pengembangan usaha.",
      },
      {
        type: "li",
        text: "Menyusun promo dan laporan penjualan sederhana di akhir hari.",
      },
      {
        type: "p",
        text: "Pola-pola di atas berlaku hampir untuk semua jenis usaha, dari warung makan sampai layanan jasa. Yang berubah hanyalah tingkat kepadatannya. Semakin ramai usaha Anda, semakin besar kebutuhan akan koneksi yang stabil pada jam operasional.",
      },
      { type: "h", text: "Tanda Koneksi Anda Belum Stabil" },
      {
        type: "p",
        text: "Koneksi yang kurang stabil biasanya terasa sepele di awal, lalu perlahan mulai mengganggu operasional. Perhatikan tanda-tanda berikut pada usaha Anda. Semakin sering muncul, semakin besar potensi omzet yang tergelincir tanpa disadari.",
      },
      {
        type: "li",
        text: "Pesan pelanggan baru terkirim saat koneksi kembali normal.",
      },
      {
        type: "li",
        text: "Unggahan video produk berhenti di tengah jalan.",
      },
      {
        type: "li",
        text: "Pembayaran digital lambat terkonfirmasi saat pembeli ramai.",
      },
      {
        type: "li",
        text: "Video call dengan pembeli sering terputus di tengah percakapan.",
      },
      { type: "h", text: "Bedakan Kebutuhan Rumah dan Usaha" },
      {
        type: "p",
        text: "Internet untuk usaha dipakai lebih lama dan lebih paralel dibanding internet rumah. Untuk itu, pelaku usaha perlu mempertimbangkan paket yang dirancang untuk bisnis, seperti XL HOME BIZ. Layanan ini menghadirkan internet fiber unlimited dengan kecepatan hingga 100 Mbps pada paket STARTER dan hingga 300 Mbps pada paket PRIME.",
      },
      {
        type: "p",
        text: "Sebagai referensi per 6 Desember 2026, paket STARTER ditampilkan dengan harga promo Rp419.000 dan paket PRIME Rp609.000 per bulan. Keduanya dilengkapi fasilitas pendukung usaha seperti tambahan kuota data, kartu XL BIZ, dan aplikasi Majoo. Promo dapat berubah, dan harga akhir mengikuti kanal resmi XLSMART saat pendaftaran.",
      },
      { type: "h", text: "Mulai dari Pengecekan Lokasi Usaha" },
      {
        type: "p",
        text: "Sama seperti internet rumah, ketersediaan jaringan pada tempat usaha juga harus diperiksa per alamat. Toko di kawasan padat dan usaha rumahan di gang kecil dapat berada pada kondisi jaringan yang berbeda, meski jaraknya tidak jauh. Jadi, jangan menganggap semua lokasi otomatis terjangkau hanya karena letaknya di tengah kota.",
      },
      {
        type: "p",
        text: "Proses pengecekannya pun sederhana. Cukup siapkan alamat lengkap tempat usaha, jenis bangunannya, serta perkiraan jumlah perangkat yang akan dipakai. Dari data tersebut, tim kami dapat membantu menyarankan produk dan tingkatan paket yang paling relevan untuk kebutuhan Anda.",
      },
      {
        type: "p",
        text: "Jika usaha Anda sedang tumbuh dan mulai bergantung pada internet, jangan menunggu koneksi bermasalah terlebih dahulu. Ajukan pengecekan alamat tempat usaha melalui halaman Cek Coverage GarutNet, atau hubungi kami melalui WhatsApp. Tim kami siap membantu mencocokkan pilihan paket dengan kebutuhan usaha Anda.",
      },
    ],
  },
  {
    slug: "panduan-memahami-paket-xl-home-fiber",
    title: "Panduan Memahami Paket XL HOME Fiber",
    excerpt:
      "Lima tingkatan kecepatan, tiga jenis angka harga, dan jumlah perangkat yang berbeda. Panduan membaca paket XL HOME Fiber sebelum memilih.",
    date: "2026-12-05",
    readMin: 7,
    tag: "Produk",
    blocks: [
      {
        type: "p",
        text: "Memahami paket XL HOME Fiber cukup dengan memperhatikan tiga hal utama: tingkat kecepatan, jumlah perangkat yang direkomendasikan, dan biaya bulanan setelah pajak. Setelah tiga hal itu jelas, memilih paket menjadi urusan mencocokkan kebutuhan rumah dengan pilihan yang tersedia. Panduan berikut merangkum bagian-bagian pentingnya secara sederhana.",
      },
      { type: "h", text: "Lima Tingkatan Kecepatan" },
      {
        type: "p",
        text: "Katalog XL HOME Fiber tersusun dalam lima tingkatan kecepatan, mulai dari 250 Mbps untuk rumah dengan pemakaian umum hingga 1 Gbps untuk penggunaan sangat berat. Setiap tingkatan mencantumkan perkiraan jumlah perangkat yang nyaman dilayani, mulai dari 10 hingga 20 perangkat. Ringkasannya seperti berikut.",
      },
      {
        type: "li",
        text: "250 Mbps: browsing, media sosial, streaming, dan video conference HD, hingga 10 perangkat.",
      },
      {
        type: "li",
        text: "300 Mbps: keluarga dengan beberapa pengguna, belajar dan kerja dari rumah, hingga 12 perangkat.",
      },
      {
        type: "li",
        text: "400 Mbps: pemakaian intensif, streaming 4K dan gaming, hingga 14 perangkat.",
      },
      {
        type: "li",
        text: "500 Mbps: banyak perangkat serta aktivitas kreator konten, hingga 16 perangkat.",
      },
      {
        type: "li",
        text: "1 Gbps: penggunaan sangat berat dengan banyak perangkat, hingga 20 perangkat.",
      },
      { type: "h", text: "Membaca Tiga Angka pada Harga" },
      {
        type: "p",
        text: "Setiap paket menampilkan tiga angka: harga normal, harga promo yang ditampilkan, dan harga setelah PPN. Harga setelah PPN merupakan angka yang paling dekat dengan tagihan bulanan Anda. Sebagai contoh, paket 250 Mbps memiliki harga normal Rp289.000 dengan promo Rp229.000 dan harga setelah PPN Rp254.190.",
      },
      {
        type: "li",
        text: "250 Mbps: normal Rp289.000, promo Rp229.000, setelah PPN Rp254.190.",
      },
      {
        type: "li",
        text: "300 Mbps: normal Rp319.000, promo Rp239.000, setelah PPN Rp265.290.",
      },
      {
        type: "li",
        text: "400 Mbps: normal Rp399.000, promo Rp299.000, setelah PPN Rp331.890.",
      },
      {
        type: "li",
        text: "500 Mbps: normal Rp569.000, promo Rp399.000, setelah PPN Rp442.890.",
      },
      {
        type: "li",
        text: "1 Gbps: normal Rp1.199.000, promo Rp899.000, setelah PPN Rp997.890.",
      },
      {
        type: "p",
        text: "Angka-angka di atas merupakan referensi per 6 Desember 2026. Promo dapat berubah sewaktu-waktu dan tidak tersedia di seluruh wilayah. Harga akhir selalu mengikuti kanal resmi XLSMART saat pendaftaran dilakukan.",
      },
      {
        type: "p",
        text: "Perlu dicatat pula, harga promo biasanya berlaku pada periode tertentu dan dapat berbeda antar wilayah pemasangan. Bila masa promo berakhir, tagihan kembali ke harga normal sesuai ketentuan yang berjalan. Selalu konfirmasi angka terbaru sebelum menyelesaikan pengajuan Anda.",
      },
      { type: "h", text: "Instalasi dan Ketentuan Perangkat" },
      {
        type: "p",
        text: "Halaman resmi XL HOME saat ini menampilkan promo biaya instalasi gratis pada paket fiber, sesuai syarat dan masa berlaku promo. Pemasangan tetap dilakukan oleh teknisi yang ditunjuk penyedia layanan, mulai dari penarikan kabel hingga pemasangan perangkat di rumah. Perlu diingat bahwa kecepatan aktual di perangkat Anda dipengaruhi kondisi jaringan, jenis perangkat, dan pola pemakaian. Angka paket sebaiknya dibaca sebagai kapasitas maksimum, bukan jaminan kecepatan pada setiap saat.",
      },
      { type: "h", text: "Cara Menentukan Paket yang Pas" },
      {
        type: "li",
        text: "Hitung jumlah perangkat yang biasa online pada jam tersibuk di rumah.",
      },
      {
        type: "li",
        text: "Identifikasi aktivitas terberat: streaming 4K, gaming, atau upload konten.",
      },
      {
        type: "li",
        text: "Cocokkan dengan rekomendasi jumlah perangkat pada setiap paket.",
      },
      {
        type: "li",
        text: "Pilih paket terendah yang tetap memenuhi kebutuhan jam sibuk, bukan sekadar harga termurah.",
      },
      {
        type: "p",
        text: "Bila hasil perhitungan Anda berada di antara dua tingkatan, pilihlah tingkatan yang lebih tinggi. Sisa kapasitas memberi ruang saat keluarga bertambah atau pemakaian meningkat. Prinsip ini membuat paket tetap nyaman dipakai dalam jangka waktu lebih lama.",
      },
      {
        type: "p",
        text: "Sebagai gambaran, rumah dua lantai di kawasan Tarogong dengan beberapa pengguna sekaligus biasanya lebih nyaman pada paket 300 Mbps atau 400 Mbps. Memaksakan paket terendah lalu mengeluh saat malam hari libur justru sering berujung penyesalan. Sesuaikan pilihan dengan pola jam tersibuk di rumah Anda.",
      },
      {
        type: "p",
        text: "Langkah terakhir sebelum memutuskan adalah memastikan alamat Anda terjangkau layanan fiber. Ajukan pemeriksaan melalui halaman Cek Coverage di GarutNet, atau buka halaman paket untuk melihat ringkasan pilihan XL HOME Fiber. Setelah ketersediaan jelas, sisanya tinggal memilih tingkatan yang paling pas.",
      },
    ],
  },
  {
    slug: "cara-menggunakan-isi-ulang-xl-home-lite",
    title: "Cara Menggunakan dan Mengisi Ulang XL HOME Lite",
    excerpt:
      "Modem LTE, paket starter, dan isi ulang berbasis kuota. Panduan memakai XL HOME Lite dari hari pertama hingga perpanjangan berikutnya.",
    date: "2026-12-02",
    readMin: 6,
    tag: "Panduan",
    blocks: [
      {
        type: "p",
        text: "XL HOME Lite dipakai dalam tiga langkah sederhana: aktivasi paket starter, penempatan modem LTE pada titik dengan penerimaan sinyal terbaik, lalu penggunaan WiFi untuk seluruh perangkat di rumah. Untuk pemakaian berikutnya, cukup lakukan isi ulang sesuai kebutuhan kuota. Tidak ada proses instalasi kabel yang perlu Anda tunggu.",
      },
      { type: "h", text: "Kenali Karakter XL HOME Lite" },
      {
        type: "p",
        text: "XL HOME Lite merupakan internet rumah nirkabel berbasis jaringan 4G LTE. Karena tidak ada kabel fiber yang ditarik ke rumah, prosesnya lebih cepat dan lebih fleksibel. Layanan ini sesuai untuk rumah yang belum terjangkau fiber, rumah kontrakan, dan tempat tinggal sementara.",
      },
      {
        type: "p",
        text: "Perlu diingat, Lite berbasis kuota sehingga pemakaiannya perlu diarahkan sesuai kebutuhan. Bonus kuota lokal juga dapat berbeda menurut area. Jumlah kuota aktual selalu mengikuti wilayah aktivasi dan ketentuan resmi XL yang berlaku.",
      },
      { type: "h", text: "Paket Starter di Awal Berlangganan" },
      {
        type: "p",
        text: "Paket starter sudah mencakup modem LTE, kartu XL sesuai paket, dan garansi modem satu tahun. Ada tiga pilihan starter yang dapat disesuaikan dengan kebutuhan rumah Anda. Rinciannya sebagai berikut.",
      },
      {
        type: "li",
        text: "VALUE Rp499.000: kuota aktivasi hingga 48 GB, terdiri dari kuota utama 25 GB, bonus lokal hingga 15 GB, dan kuota HP sekeluarga 8 GB.",
      },
      {
        type: "li",
        text: "SMART Rp599.000: hingga 72 GB dengan kuota utama 45 GB, bonus lokal hingga 17 GB, dan kuota HP sekeluarga 10 GB.",
      },
      {
        type: "li",
        text: "FAMILY Rp699.000: hingga 104 GB dengan kuota utama 70 GB, bonus lokal hingga 19 GB, dan kuota HP sekeluarga 15 GB.",
      },
      {
        type: "p",
        text: "Angka di atas merupakan referensi per 6 Desember 2026. Harga starter belum termasuk platform fee, dan promo dapat berubah sewaktu-waktu. Harga akhir selalu mengikuti kanal resmi XLSMART saat transaksi dilakukan.",
      },
      { type: "h", text: "Pilihan Isi Ulang Berikutnya" },
      { type: "li", text: "VALUE Rp105.000: total kuota hingga 48 GB." },
      { type: "li", text: "SMART Rp135.000: total kuota hingga 72 GB." },
      { type: "li", text: "FAMILY Rp175.000: total kuota hingga 104 GB." },
      { type: "li", text: "SUPERUSER Rp225.000: total kuota hingga 141 GB." },
      { type: "li", text: "ULTIMATE Rp285.000: total kuota hingga 198 GB." },
      {
        type: "p",
        text: "Pilih isi ulang berdasarkan pola pemakaian dua periode pertama Anda. Bila kuota sering habis sebelum periode berakhir, naikkan satu tingkatan. Bila kuota selalu bersisa banyak, turunkan saja agar pengeluaran lebih hemat.",
      },
      {
        type: "p",
        text: "Tentang aktivasi, prosesnya mengikuti petunjuk resmi pada paket starter yang Anda beli, termasuk pemasangan kartu ke dalam modem dan pengisian data sesuai ketentuan. Ikuti langkah resmi dari penyedia layanan, dan simpan bukti pembelian Anda dengan baik. Bila terjadi kendala saat aktivasi, hubungi kanal bantuan resmi untuk mendapatkan panduan yang tepat.",
      },
      { type: "h", text: "Tips Memakai Modem agar Kuota Efisien" },
      {
        type: "li",
        text: "Letakkan modem pada titik dengan sinyal 4G terbaik, biasanya dekat jendela.",
      },
      {
        type: "li",
        text: "Atur kualitas video streaming pada TV agar pemakaian kuota lebih terkendali.",
      },
      {
        type: "li",
        text: "Batasi pembaruan otomatis aplikasi pada perangkat yang jarang dipakai.",
      },
      {
        type: "li",
        text: "Pantau sisa kuota secara berkala agar tidak kehabisan di tengah periode.",
      },
      {
        type: "p",
        text: "Dengan pemakaian yang benar, Lite terasa tenang karena modem bersifat plug-and-play setelah aktivasi, tanpa menunggu jadwal instalasi kabel. Opsi ini juga layak dipertimbangkan untuk rumah sewa di kawasan seperti Wanaraja atau Banyuresmi yang jalur fiber-nya belum tentu melewati setiap gang. Meski demikian, ketersediaan sinyal dan layanan tetap harus dicek per alamat sebelum Anda memutuskan. Cek lebih dulu, baru pilih, agar tidak ada langkah yang terasa sia-sia.",
      },
      {
        type: "p",
        text: "Ingin tahu apakah lokasi Anda lebih cocok menggunakan Lite atau Fiber? Kirim alamat lengkap melalui halaman Cek Coverage GarutNet, atau chat tim kami melalui WhatsApp. Kami akan membantu memilih paket starter yang paling sesuai dengan kebutuhan rumah Anda.",
      },
    ],
  },
  {
    slug: "mengenal-teknologi-fiber-optik",
    title: "Mengenal Teknologi Fiber Optik untuk Internet Rumah",
    excerpt:
      "Cahaya di dalam serat kaca setipis rambut menjadi tulang punggung internet rumah cepat. Kenali cara kerja fiber optik secara sederhana.",
    date: "2026-12-01",
    readMin: 6,
    tag: "Teknologi",
    blocks: [
      {
        type: "p",
        text: "Fiber optik adalah teknologi penghantaran data menggunakan pulsa cahaya di dalam serat kaca atau plastik setipis rambut, dan inilah teknologi yang dipakai XL HOME Fiber untuk membawa internet berkecepatan tinggi sampai ke rumah pelanggan. Karena kapasitas jalurnya besar dan tidak mudah terganggu interferensi listrik, fiber menjadi standar internet rumah modern. Memahami cara kerjanya membantu Anda menilai pilihan internet rumah dengan lebih bijak.",
      },
      { type: "h", text: "Cara Kerja Fiber Optik secara Sederhana" },
      {
        type: "p",
        text: "Data yang semula berupa sinyal listrik diubah menjadi denyut cahaya, lalu dikirim menembus inti serat optik yang dilindungi lapisan pelindung. Cahaya mampu membawa kapasitas data jauh lebih besar dibanding kabel tembaga biasa. Di rumah, kabel fiber diakhiri dengan perangkat ONT atau router yang mengubah kembali denyut cahaya menjadi koneksi WiFi untuk seluruh perangkat. Seluruh proses ini berlangsung sangat cepat, sehingga koneksi terasa responsif saat dipakai.",
      },
      {
        type: "p",
        text: "Prinsip inilah yang membuat layanan fiber mampu menawarkan tingkatan kecepatan besar, mulai dari 250 Mbps hingga 1 Gbps pada XL HOME Fiber. Koneksi fiber juga cenderung konsisten sepanjang hari. Konsistensi ini baru benar-benar terasa saat banyak perangkat dipakai bersamaan di rumah.",
      },
      {
        type: "p",
        text: "Perlu dipahami pula, jaringan fiber di rumah tetap memerlukan perawatan sederhana. Kabel dapat tertekuk berlebihan, konektor dapat terkena kelembapan, dan perangkat di rumah sesekali perlu disetel ulang. Hal-hal seperti itu wajar dan menjadi bagian dari pemeliharaan jaringan rumah sehari-hari.",
      },
      { type: "h", text: "Perbedaannya dengan Kabel Tembaga dan 4G LTE" },
      {
        type: "li",
        text: "Kabel tembaga: kapasitas lebih kecil dan sinyal mudah melemah sepanjang jalur.",
      },
      {
        type: "li",
        text: "Jaringan 4G LTE: praktis tanpa kabel, namun kualitasnya dipengaruhi posisi dan kepadatan pengguna seluler.",
      },
      {
        type: "li",
        text: "Fiber optik: kapasitas besar, lebih tahan interferensi, dan kestabilan yang lebih baik untuk pemakaian berat.",
      },
      {
        type: "p",
        text: "Setiap teknologi memiliki tempatnya masing-masing. Fiber unggul untuk rumah dengan pemakaian berat, sedangkan 4G LTE unggul pada kelonggaran pemasangan. Yang terpenting adalah mencocokkan teknologi dengan kondisi lokasi dan kebutuhan rumah Anda.",
      },
      { type: "h", text: "Mengapa Fiber Tidak Selalu Langsung Bisa Dipasang" },
      {
        type: "p",
        text: "Meskipun unggul, fiber tetap membutuhkan jalur kabel fisik menuju rumah. Jalur tersebut harus tersedia di sekitar lokasi Anda, lalu dipasang oleh teknisi yang ditunjuk penyedia layanan. Pada wilayah dengan lanskap seperti Garut yang bervariasi antara lembah, permukiman padat, dan kawasan perbukitan, ketersediaan jalur dapat berbeda dari satu alamat ke alamat lain.",
      },
      {
        type: "p",
        text: "Karena itulah pemeriksaan alamat selalu menjadi langkah pertama sebelum berlangganan fiber. Bila jalur fiber belum melewati alamat Anda, Anda masih dapat menanyakan opsi lain yang lebih sesuai. Semua ketentuan akhir tetap mengikuti keputusan resmi penyedia layanan, PT XLSMART Telecom Sejahtera Tbk.",
      },
      { type: "h", text: "Teknologi yang Membawa Perubahan" },
      {
        type: "p",
        text: "Perubahan teknologi selalu membawa cara baru menikmati kehidupan sehari-hari. Tempat bersejarah seperti Candi Cangkuang di Leles telah melewati banyak periode perubahan zaman, dan perubahan yang berlangsung hari ini adalah cara masyarakat mengakses informasi. Internet fiber mempercepat hal-hal yang dulu terasa berat, seperti kelas daring, rapat jarak jauh, layanan kesehatan digital, dan hiburan keluarga. Manfaatnya terasa nyata saat beberapa perangkat dipakai bersamaan tanpa saling berebut koneksi.",
      },
      {
        type: "p",
        text: "Bagi pelaku usaha, fiber menjadi fondasi sistem kasir, CCTV, dan pemasaran digital yang berjalan stabil. Koneksi yang kokoh membuat alur usaha lebih tenang, terutama pada jam sibuk. Dengan fondasi yang baik, langkah digitalisasi usaha kecil pun menjadi lebih realistis.",
      },
      {
        type: "p",
        text: "Tertarik menikmati internet berbasis fiber optik di rumah? Cek terlebih dahulu ketersediaannya pada alamat Anda melalui halaman Cek Coverage GarutNet. Setelah itu, buka halaman paket untuk memilih kecepatan yang sesuai dengan kebutuhan keluarga Anda.",
      },
    ],
  },
  {
    slug: "tips-penempatan-router-wifi",
    title: "Tips Menempatkan Router WiFi agar Sinyal Lebih Optimal",
    excerpt:
      "Router yang salah posisi bisa membuat kecepatan tinggi terbuang percuma. Ikuti prinsip sederhana penempatan router WiFi di rumah.",
    date: "2026-12-06",
    readMin: 5,
    tag: "Tips WiFi",
    blocks: [
      {
        type: "p",
        text: "Penempatan router yang paling optimal adalah di posisi tinggi, terbuka, dan dekat dengan pusat aktivitas rumah, misalnya pada rak kecil di ruang tengah. Sebaliknya, posisi di lantai, di dalam kabinet, atau di pojok paling jauh biasanya membuat sinyal melemah. Dengan sedikit penataan, kualitas WiFi di seluruh ruangan dapat membaik tanpa biaya tambahan.",
      },
      { type: "h", text: "Memahami Cara Sinyal Menyebar" },
      {
        type: "p",
        text: "Sinyal WiFi menyebar seperti gelombang dari pusat router, dan setiap penghalang memengaruhi kekuatannya. Dinding tebal, pintu kamar mandi, lemari besar, dan cermin dapat melemahkan sinyal secara cukup jelas. Rumah tipe standar di kawasan Tarogong yang ruang tengahnya berada di tengah bangunan biasanya lebih mudah mengatur penyebaran sinyal dibanding rumah memanjang dengan banyak dinding penyekat. Mengenali bentuk rumah Anda sendiri adalah langkah awal yang tepat.",
      },
      {
        type: "p",
        text: "Ada satu kebiasaan yang cukup sering ditemui: router diletakkan di dekat titik masuk kabel hanya karena jalurnya pendek. Padahal, dengan pengaturan ulang posisi, kualitas sinyal di seluruh ruangan bisa membaik. Langkah kecil ini sering kali lebih berpengaruh dibanding mengganti paket.",
      },
      { type: "h", text: "Posisi Terbaik untuk Router" },
      {
        type: "li",
        text: "Tempatkan router setinggi meja hingga sekitar 1,5 meter, bukan di lantai.",
      },
      {
        type: "li",
        text: "Pilih posisi tengah rumah, dekat ruangan yang paling sering dipakai.",
      },
      {
        type: "li",
        text: "Biarkan sisi router terbuka, tidak berdempetan dengan benda padat.",
      },
      { type: "li", text: "Arahkan antena ke atas untuk pemakaian satu lantai." },
      {
        type: "li",
        text: "Jauhkan router dari perangkat elektronik besar dan peralatan dapur.",
      },
      {
        type: "li",
        text: "Pilih titik yang mudah dijangkau saat perlu memulai ulang router.",
      },
      {
        type: "p",
        text: "Posisi di atas bukan aturan baku, melainkan titik awal yang sehat. Setiap rumah memiliki denah dan material bangunan yang berbeda. Uji hasilnya langsung dengan berjalan keliling rumah sambil memantau kekuatan sinyal pada ponsel Anda.",
      },
      { type: "h", text: "Kebiasaan yang Perlu Dihindari" },
      {
        type: "li",
        text: "Menaruh router di dalam lemari atau laci yang tertutup.",
      },
      {
        type: "li",
        text: "Menempatkan router bersebelahan dengan cermin besar atau akuarium.",
      },
      {
        type: "li",
        text: "Meletakkan router di samping microwave saat sedang dipakai memasak.",
      },
      {
        type: "li",
        text: "Menaruh router di ujung rumah saat aktivitas keluarga terpusat di tengah.",
      },
      {
        type: "li",
        text: "Menaruh router di dekat mesin pencuci atau peralatan dengan motor besar.",
      },
      {
        type: "p",
        text: "Kebiasaan-kebiasaan di atas sering muncul karena alasan estetika, misalnya router dianggap mengganggu tampilan ruangan. Sebagai kompromi, gunakan rak terbuka atau letakkan router di atas lemari rendah yang tidak tertutup. Yang terpenting adalah jalur penyebaran sinyal tetap leluasa.",
      },
      { type: "h", text: "Tanda Posisi Router Perlu Dipindah" },
      {
        type: "p",
        text: "Tanda paling mudah dikenali adalah perbedaan kualitas antar ruangan: di dekat router terasa cepat, sementara kamar lain lemot. Lakukan tes kecepatan sederhana di beberapa titik rumah, lalu bandingkan hasilnya. Selisih yang besar antar ruangan menandakan ada penghalang yang sebaiknya dihindari. Kalau hasilnya seragam di mana-mana namun tetap lambat, masalahnya mungkin berada di luar penempatan router.",
      },
      {
        type: "p",
        text: "Untuk rumah dua lantai atau bangunan memanjang dengan veranda yang menghadap Gunung Guntur, sinyal kadang sulit menjangkau sudut terjauh. Solusinya dapat berupa pengaturan ulang posisi router atau penambahan perangkat penguat sesuai kondisi bangunan. Sesuaikan pilihan dengan denah rumah dan kebutuhan pemakaian Anda.",
      },
      {
        type: "p",
        text: "Jam pengukuran juga berpengaruh pada hasil. Lakukan pembandingan pada jam yang sama antar hari, karena kepadatan pemakaian di sekitar Anda dapat berubah sepanjang waktu. Data yang diambil pada kondisi serupa jauh lebih adil untuk dibandingkan.",
      },
      {
        type: "p",
        text: "Butuh saran penempatan yang sesuai denah rumah Anda, atau belum punya internet rumah sama sekali? Hubungi tim GarutNet melalui WhatsApp untuk konsultasi ringan, atau cek ketersediaan jaringan pada alamat Anda melalui halaman Cek Coverage. Sinyal yang baik dimulai dari langkah yang benar sejak awal.",
      },
    ],
  },
  {
    slug: "internet-rumah-toko-kafe-kantor-garut",
    title: "Internet Rumah untuk Toko, Kafe, dan Kantor di Garut",
    excerpt:
      "Toko, kafe, dan kantor punya kebutuhan internet yang berbeda dari rumah. Ini panduan memilih koneksi untuk tempat usaha di Garut.",
    date: "2026-12-03",
    readMin: 7,
    tag: "UMKM",
    blocks: [
      {
        type: "p",
        text: "Untuk toko, kafe, dan kantor di Garut, internet rumah biasa sering tidak cukup, karena kebutuhan tempat usaha berbeda dari rumah: jumlah perangkat lebih banyak, jam penggunaan lebih panjang, dan ada WiFi pelanggan yang ikut menyedot kapasitas. Untuk kondisi seperti ini, pilihan yang lebih tepat adalah paket yang memang dirancang untuk bisnis, seperti XL HOME BIZ. Dengan kapasitas yang sesuai, operasional harian dapat berjalan lebih tenang.",
      },
      { type: "h", text: "Kebutuhan Internet Menurut Jenis Usaha" },
      {
        type: "p",
        text: "Setiap jenis usaha memakai internet dengan pola yang berbeda. Kafe di sekitar kota Garut menyediakan WiFi untuk pelanggan sambil menjalankan sistem pemesanan. Pemilik toko kerajinan kulit Sukaregang mengunggah katalog dan melayani pemesanan dari luar daerah. Sementara kantor kecil di kawasan Wanaraja mengandalkan email, video conference, dan aplikasi perkantoran berbasis cloud.",
      },
      {
        type: "li",
        text: "Toko: kasir digital, pembayaran QRIS, sinkronisasi stok, dan CCTV.",
      },
      {
        type: "li",
        text: "Kafe dan restoran: WiFi pelanggan, sistem pemesanan, dan promosi media sosial.",
      },
      {
        type: "li",
        text: "Kantor kecil: video conference, penyimpanan cloud, dan aplikasi kolaborasi.",
      },
      {
        type: "li",
        text: "Usaha rumahan: marketplace, live jualan, dan pengelolaan pesanan harian.",
      },
      { type: "h", text: "Kapan Perlu Naik ke Paket Bisnis" },
      {
        type: "p",
        text: "Tanda paling jelas muncul saat jam sibuk: WiFi pelanggan terasa lemot, transaksi digital lambat, dan staf kesulitan membuka aplikasi. Bila pola seperti itu berulang, berarti kapasitas koneksi sudah terlampaui oleh kebutuhan. Paket bisnis hadir untuk menutup celah tersebut.",
      },
      {
        type: "p",
        text: "XL HOME BIZ tersedia dalam dua paket utama, yaitu STARTER dengan kecepatan hingga 100 Mbps dan PRIME hingga 300 Mbps, keduanya berbasis internet fiber unlimited. Keduanya ditujukan bagi pelaku usaha yang membutuhkan koneksi berkelanjutan sepanjang jam buka. Pilih tingkatan sesuai jumlah perangkat dan kepadatan penggunaan di tempat Anda.",
      },
      {
        type: "p",
        text: "Sebelum memutuskan, lakukan penghitungan sederhana: daftar semua perangkat yang online pada jam tersibuk, mulai dari kasir, ponsel staf, CCTV, hingga ponsel pelanggan. Angka yang jujur di atas kertas jauh lebih berguna daripada perkiraan yang melonjak saat sedang ramai. Dari daftar itu, keputusan paket menjadi lebih objektif dan mudah dipertanggungjawabkan.",
      },
      { type: "h", text: "Fasilitas XL HOME BIZ yang Perlu Diketahui" },
      { type: "li", text: "Internet fiber unlimited untuk operasional sepanjang jam usaha." },
      {
        type: "li",
        text: "Tambahan kuota data keluarga: 50 GB untuk 5 nomor pada STARTER dan 100 GB untuk 10 nomor pada PRIME.",
      },
      { type: "li", text: "Dua kartu perdana XL BIZ untuk kebutuhan komunikasi usaha." },
      { type: "li", text: "Gratis telepon dan SMS ke XL dan AXIS." },
      { type: "li", text: "Aplikasi Majoo Starter untuk pengelolaan penjualan." },
      { type: "li", text: "Gratis biaya instalasi sesuai penawaran yang berlaku." },
      {
        type: "p",
        text: "Sebagai referensi per 6 Desember 2026, paket STARTER ditampilkan dengan harga reguler Rp469.000 dan promo Rp419.000 per bulan, sedangkan PRIME Rp679.000 dengan promo Rp609.000 per bulan. Promo dapat berubah sewaktu-waktu dan persyaratan usaha berlaku. Harga akhir selalu mengikuti kanal resmi XLSMART saat pendaftaran.",
      },
      { type: "h", text: "Tips Mengelola WiFi di Tempat Usaha" },
      {
        type: "li",
        text: "Pisahkan WiFi pelanggan dan WiFi operasional bila perangkat mendukung.",
      },
      {
        type: "li",
        text: "Letakkan router di area tengah, bukan di gudang atau pojok belakang.",
      },
      {
        type: "li",
        text: "Amankan jaringan dengan password yang diganti secara berkala.",
      },
      {
        type: "li",
        text: "Cek ketersediaan fiber pada alamat usaha sebelum menetapkan pilihan.",
      },
      {
        type: "p",
        text: "Satu hal yang perlu diingat: meskipun berbasis layanan internet rumah, penggunaan untuk usaha menuntut penilaian kebutuhan yang lebih serius. Hitung jumlah perangkat, intensitas jam buka, serta kebutuhan WiFi tamu sebelum memilih tingkatan paket. Penilaian yang jujur di awal akan menyelamatkan Anda dari keluhan pelanggan di kemudian hari.",
      },
      {
        type: "p",
        text: "Siap menghubungkan tempat usaha Anda dengan koneksi yang lebih andal? Ajukan pengecekan alamat melalui halaman Cek Coverage GarutNet, atau konsultasikan pilihan paket bisnis melalui WhatsApp tim kami. Garut makin nyambung, usaha pun makin lancar.",
      },
    ],
  },
];
