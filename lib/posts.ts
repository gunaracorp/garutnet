import { POST_SEEDS, type PostSeed, type PostBlock } from "./posts-content";

export type { PostSeed, PostBlock };

// Pemetaan cover artikel — gambar di public/img/
const COVERS: Record<string, string> = {
  "cara-cek-coverage-xl-home-garut": "/img/visual-hero-garut.jpg",
  "perbedaan-fiber-dan-xl-home-lite": "/img/visual-fiber-lite.jpg",
  "berapa-mbps-untuk-satu-keluarga": "/img/visual-keluarga.jpg",
  "tips-internet-rumah-untuk-wfh": "/img/blog-wfh.jpg",
  "internet-untuk-umkm-koneksi-stabil": "/img/visual-umkm.jpg",
  "panduan-memahami-paket-xl-home-fiber": "/img/visual-fiber-install.jpg",
  "cara-menggunakan-isi-ulang-xl-home-lite": "/img/visual-lite-modem.jpg",
  "mengenal-teknologi-fiber-optik": "/img/visual-teknologi.jpg",
  "tips-penempatan-router-wifi": "/img/blog-router.jpg",
  "internet-rumah-toko-kafe-kantor-garut": "/img/blog-toko-kafe.jpg",
};

export type Post = PostSeed & { cover: string; coverAlt: string };

const ALTS: Record<string, string> = {
  "cara-cek-coverage-xl-home-garut": "Pemandangan kawasan Garut dengan pegunungan di pagi hari",
  "perbedaan-fiber-dan-xl-home-lite": "Perbandingan teknologi fiber optik dan modem 4G LTE",
  "berapa-mbps-untuk-satu-keluarga": "Keluarga Indonesia menikmati aktivitas digital di ruang keluarga",
  "tips-internet-rumah-untuk-wfh": "Mengatur ruang kerja dari rumah dengan koneksi internet",
  "internet-untuk-umkm-koneksi-stabil": "Pelaku UMKM Garut menggunakan laptop dan smartphone untuk usaha",
  "panduan-memahami-paket-xl-home-fiber": "Teknisi memasang kabel fiber optik pada rumah",
  "cara-menggunakan-isi-ulang-xl-home-lite": "Modem WiFi 4G LTE di atas meja rumah modern",
  "mengenal-teknologi-fiber-optik": "Ilustrasi teknologi jaringan fiber optik dan WiFi",
  "tips-penempatan-router-wifi": "Penempatan router WiFi di tengah rumah",
  "internet-rumah-toko-kafe-kantor-garut": "Suasana kafe dengan pengguna laptop yang terhubung WiFi",
};

export const POSTS: Post[] = POST_SEEDS.map((p) => ({
  ...p,
  cover: COVERS[p.slug] ?? "/img/visual-teknologi.jpg",
  coverAlt: ALTS[p.slug] ?? "Ilustrasi internet rumah GarutNet",
}));

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}
