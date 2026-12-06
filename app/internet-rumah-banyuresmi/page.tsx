import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("banyuresmi")!;

export const metadata: Metadata = {
  title: "Internet Rumah Banyuresmi Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Banyuresmi, Kabupaten Garut. Wilayah barat kota Garut dengan wisata Situ Bagendit, sawah, kolam ikan, dan usaha rumahan. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-banyuresmi" },
  openGraph: { title: "Internet Rumah Banyuresmi Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Banyuresmi, Kabupaten Garut. Wilayah barat kota Garut dengan wisata Situ Bagendit, sawah, kolam ikan, dan usaha rumahan. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
