// ============================================================
// KATALOG PRODUK XL HOME — sumber data harga
// Referensi harga: halaman resmi XL HOME per 6 Desember 2026.
// Harga promo dapat berubah atau tidak tersedia di seluruh
// wilayah; harga akhir mengikuti kanal resmi XLSMART.
// Admin dapat menimpa harga promo/normal melalui dashboard
// (tabel price_overrides di database).
// ============================================================

export type FiberPackage = {
  slug: string;
  name: string;
  speed: string;
  priceNormal: number;
  pricePromo: number;
  priceAfterTax: number;
  devices: number;
  needs: string[];
};

export const FIBER_PACKAGES: FiberPackage[] = [
  {
    slug: "fiber-250",
    name: "Paket 250 Mbps",
    speed: "250 Mbps",
    priceNormal: 289000,
    pricePromo: 229000,
    priceAfterTax: 254190,
    devices: 10,
    needs: ["Browsing", "Media sosial", "Streaming", "Video conference HD", "Game online", "CCTV dan smart device"],
  },
  {
    slug: "fiber-300",
    name: "Paket 300 Mbps",
    speed: "300 Mbps",
    priceNormal: 319000,
    pricePromo: 239000,
    priceAfterTax: 265290,
    devices: 12,
    needs: ["Keluarga dengan beberapa pengguna", "Streaming video", "Video conference", "Game online", "Sekolah dan pekerjaan dari rumah", "CCTV dan smart device"],
  },
  {
    slug: "fiber-400",
    name: "Paket 400 Mbps",
    speed: "400 Mbps",
    priceNormal: 399000,
    pricePromo: 299000,
    priceAfterTax: 331890,
    devices: 14,
    needs: ["Penggunaan internet keluarga intensif", "Streaming 4K", "Gaming", "Video conference", "Smart home"],
  },
  {
    slug: "fiber-500",
    name: "Paket 500 Mbps",
    speed: "500 Mbps",
    priceNormal: 569000,
    pricePromo: 399000,
    priceAfterTax: 442890,
    devices: 16,
    needs: ["Keluarga dengan banyak perangkat", "Streaming 4K", "Gaming", "Aktivitas kreator konten", "Smart home dan perangkat digital"],
  },
  {
    slug: "fiber-1000",
    name: "Paket 1 Gbps",
    speed: "1 Gbps",
    priceNormal: 1199000,
    pricePromo: 899000,
    priceAfterTax: 997890,
    devices: 20,
    needs: ["Penggunaan internet intensif", "Banyak perangkat sekaligus", "Video conference dan streaming 4K", "Aktivitas digital keluarga dengan kebutuhan tinggi"],
  },
];

export type LiteStarter = {
  slug: string;
  name: string;
  price: number;
  totalQuota: string;
  main: string;
  local: string;
  family: string;
};

export const LITE_STARTERS: LiteStarter[] = [
  { slug: "lite-value", name: "VALUE", price: 499000, totalQuota: "Hingga 48 GB", main: "25 GB", local: "Hingga 15 GB", family: "8 GB untuk 2 anggota" },
  { slug: "lite-smart", name: "SMART", price: 599000, totalQuota: "Hingga 72 GB", main: "45 GB", local: "Hingga 17 GB", family: "10 GB untuk 2 anggota" },
  { slug: "lite-family", name: "FAMILY", price: 699000, totalQuota: "Hingga 104 GB", main: "70 GB", local: "Hingga 19 GB", family: "15 GB untuk 3 anggota" },
];

export type LiteRefill = {
  slug: string;
  name: string;
  price: number;
  totalQuota: string;
  main: string;
  local: string;
  family: string;
};

export const LITE_REFILLS: LiteRefill[] = [
  { slug: "lite-refill-value", name: "VALUE DEALS", price: 105000, totalQuota: "Hingga 48 GB", main: "25 GB", local: "Hingga 15 GB", family: "8 GB" },
  { slug: "lite-refill-smart", name: "SMART DEALS", price: 135000, totalQuota: "Hingga 72 GB", main: "45 GB", local: "Hingga 17 GB", family: "10 GB" },
  { slug: "lite-refill-family", name: "FAMILY DEALS", price: 175000, totalQuota: "Hingga 104 GB", main: "70 GB", local: "Hingga 21 GB", family: "15 GB" },
  { slug: "lite-refill-superuser", name: "SUPERUSER DEALS", price: 225000, totalQuota: "Hingga 141 GB", main: "95 GB", local: "Hingga 21 GB", family: "25 GB" },
  { slug: "lite-refill-ultimate", name: "ULTIMATE DEALS", price: 285000, totalQuota: "Hingga 198 GB", main: "125 GB", local: "Hingga 23 GB", family: "50 GB" },
];

export type BizPackage = {
  slug: string;
  name: string;
  priceRegular: number;
  pricePromo: number;
  speed: string;
  facilities: string[];
};

export const BIZ_PACKAGES: BizPackage[] = [
  {
    slug: "biz-starter",
    name: "STARTER",
    priceRegular: 469000,
    pricePromo: 419000,
    speed: "Hingga 100 Mbps",
    facilities: [
      "Internet fiber unlimited",
      "Kecepatan hingga 100 Mbps",
      "Tambahan kuota data keluarga 50 GB untuk 5 nomor",
      "Gratis biaya instalasi sesuai penawaran",
      "2 kartu perdana XL BIZ",
      "Gratis telepon dan SMS ke XL & AXIS",
      "Aplikasi Majoo Starter",
    ],
  },
  {
    slug: "biz-prime",
    name: "PRIME",
    priceRegular: 679000,
    pricePromo: 609000,
    speed: "Hingga 300 Mbps",
    facilities: [
      "Internet fiber unlimited",
      "Kecepatan hingga 300 Mbps",
      "Tambahan kuota data keluarga 100 GB untuk 10 nomor",
      "Gratis biaya instalasi sesuai penawaran",
      "2 kartu perdana XL BIZ",
      "Gratis telepon dan SMS ke XL & AXIS",
      "Aplikasi Majoo Starter",
    ],
  },
];

export const FIBER_NOTES = [
  "Semua harga merupakan referensi promo yang terlihat pada halaman XL HOME pada 6 Desember 2026. Promosi dapat berubah atau tidak tersedia di seluruh wilayah.",
  "Halaman resmi juga menampilkan informasi Speed Booster pada beberapa pilihan paket. Detail kecepatan dasar, booster, dan ketentuan teknis diperiksa melalui sistem penjualan resmi sebelum dipublikasikan sebagai jaminan kecepatan.",
  "Kecepatan aktual dan jumlah perangkat bergantung pada kondisi jaringan, perangkat, dan pola penggunaan.",
];

export const LITE_NOTES = [
  "Bonus kuota lokal berbeda menurut area.",
  "Kuota utama memiliki ketentuan akumulasi setelah pembelian paket berikutnya.",
  "Kuota lokal dan kuota HP keluarga mempunyai ketentuan masa aktif tersendiri.",
  "Jumlah kuota aktual mengikuti wilayah aktivasi dan ketentuan XL yang berlaku.",
  "Harga dan paket wajib diperiksa kembali sebelum transaksi. Harga starter belum termasuk platform fee.",
];

export const BIZ_NOTES = [
  "Harga akhir, perpajakan, promo, dan persyaratan usaha mengikuti ketentuan resmi saat pendaftaran.",
];

export const COMPARISON_TABLE: { need: string; product: string }[] = [
  { need: "Internet rumah berbasis kabel fiber", product: "XL HOME Fiber" },
  { need: "Rumah belum terjangkau fiber, tersedia sinyal 4G", product: "XL HOME Lite" },
  { need: "Internet untuk kegiatan usaha", product: "XL HOME BIZ" },
  { need: "Koneksi keluarga dengan kebutuhan sangat tinggi", product: "XL HOME Fiber sesuai coverage dan paket" },
  { need: "Internet praktis tanpa instalasi kabel fiber", product: "XL HOME Lite" },
];
