import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("leles")!;

export const metadata: Metadata = {
  title: "Internet Rumah Leles Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Leles, Kabupaten Garut. Kecamatan di utara Garut yang menyimpan Candi Cangkuang, Kampung Pande, dan jalur utama ke Bandung. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-leles" },
  openGraph: { title: "Internet Rumah Leles Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Leles, Kabupaten Garut. Kecamatan di utara Garut yang menyimpan Candi Cangkuang, Kampung Pande, dan jalur utama ke Bandung. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
