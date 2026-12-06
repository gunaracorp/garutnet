// ============================================================
// GARUTNET.WEB.ID — Konfigurasi utama brand & bisnis
// GarutNet = kanal informasi & bantuan pendaftaran lokal.
// Produk yang dipasarkan = XL HOME (XL HOME Fiber / Lite / BIZ)
// Penyedia layanan = PT XLSMART Telecom Sejahtera Tbk.
// PENTING: GarutNet BUKAN website korporat resmi XL HOME.
// WA & email di bawah adalah placeholder — ganti melalui
// dashboard admin atau file ini sebelum go-live.
// ============================================================

export const SITE = {
  brand: "GarutNet",
  domain: "garutnet.web.id",
  url: "https://garutnet.web.id",
  tagline: "Garut Makin Nyambung.",
  description:
    "Pusat informasi dan bantuan permintaan pendaftaran internet rumah XL HOME untuk masyarakat Kabupaten Garut.",
  manager: "Mitra Internet Indo Pratama",
  managerNote:
    "Nama badan hukum pengelola ditampilkan sesuai rencana; status pendirian mengikuti verifikasi dokumen resmi.",
  provider: "PT XLSMART Telecom Sejahtera Tbk.",
  region: "Kabupaten Garut, Jawa Barat",
  // Placeholder — WA resmi GarutNet belum ditetapkan pengelola.
  waNumber: "6281234567890",
  waDisplay: "0812-3456-7890",
  email: "halo@garutnet.web.id",
  hours: "", // Kosong = belum ditetapkan. Jangan mengarang jam operasional.
  priceRefDate: "6 Desember 2026",
  copyright: `Copyright © 2026 GarutNet.web.id. All Rights Reserved.`,
} as const;

export const DISCLAIMER =
  "GarutNet.web.id merupakan kanal informasi dan bantuan permintaan pendaftaran lokal. GarutNet bukan website korporat resmi XL HOME. Nama, logo dan merek XL HOME merupakan milik pemegang hak terkait. Ketersediaan jaringan, paket, harga, promo, persyaratan, instalasi, dan layanan pelanggan mengikuti ketentuan PT XLSMART Telecom Sejahtera Tbk.";

export const CRM_STATUSES = [
  "Lead Baru",
  "Sedang Dihubungi",
  "Menunggu Data Lokasi",
  "Pemeriksaan Coverage",
  "Tersedia",
  "Tidak Tersedia",
  "Paket Ditawarkan",
  "Menunggu Pendaftaran",
  "Diajukan ke Provider",
  "Disetujui",
  "Terjadwal Instalasi",
  "Terpasang/Aktif",
  "Tidak Lanjut",
] as const;

export type CrmStatus = (typeof CRM_STATUSES)[number];

export function statusTone(status: string): string {
  if (["Tersedia", "Disetujui", "Terpasang/Aktif"].includes(status)) return "bg-green-100 text-green-700 border-green-200";
  if (["Tidak Tersedia", "Tidak Lanjut"].includes(status)) return "bg-rose-100 text-rose-700 border-rose-200";
  if (["Lead Baru"].includes(status)) return "bg-blue-100 text-blue-700 border-blue-200";
  if (["Terjadwal Instalasi", "Paket Ditawarkan"].includes(status)) return "bg-amber-100 text-amber-700 border-amber-200";
  return "bg-slate-100 text-slate-600 border-slate-200";
}

export const BUILDING_TYPES = ["Rumah", "Kontrakan", "Apartemen", "Toko", "Kantor"] as const;
export const PRODUCT_INTERESTS = ["XL HOME Fiber", "XL HOME Lite", "XL HOME BIZ", "Belum tahu, mohon rekomendasikan"] as const;

const WA_TEMPLATE = (produk?: string, paket?: string) =>
  [
    "Halo GarutNet, saya ingin berlangganan internet XL HOME.",
    "",
    "Nama:",
    "Kecamatan:",
    "Desa/Kelurahan:",
    "Alamat pemasangan:",
    "Jenis bangunan:",
    `Produk yang diminati: ${produk ?? ""}`,
    `Paket yang diminati: ${paket ?? ""}`,
    "",
    "Mohon bantu cek ketersediaan jaringan dan informasi pendaftaran. Terima kasih.",
  ].join("\n");

export function waLink(produk?: string, paket?: string): string {
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(WA_TEMPLATE(produk, paket))}`;
}

export function waPlainLink(text: string): string {
  return `https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(text)}`;
}

export function formatRp(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}

export function formatRpSpace(n: number): string {
  return "Rp " + n.toLocaleString("id-ID");
}
