import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("tarogong-kidul")!;

export const metadata: Metadata = {
  title: "Internet Rumah Tarogong Kidul Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Tarogong Kidul, Kabupaten Garut. Pusat pemerintahan dan kawasan kota modern Kabupaten Garut. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-tarogong-kidul" },
  openGraph: { title: "Internet Rumah Tarogong Kidul Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Tarogong Kidul, Kabupaten Garut. Pusat pemerintahan dan kawasan kota modern Kabupaten Garut. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
