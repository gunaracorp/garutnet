import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("garut-kota")!;

export const metadata: Metadata = {
  title: "Internet Rumah Garut Kota Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Garut Kota, Kabupaten Garut. Kota lama Garut dengan pasar, alun-alun, dan tradisi dagang yang sudah berjalan lama. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-garut-kota" },
  openGraph: { title: "Internet Rumah Garut Kota Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Garut Kota, Kabupaten Garut. Kota lama Garut dengan pasar, alun-alun, dan tradisi dagang yang sudah berjalan lama. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
