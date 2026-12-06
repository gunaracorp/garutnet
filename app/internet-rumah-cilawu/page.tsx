import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("cilawu")!;

export const metadata: Metadata = {
  title: "Internet Rumah Cilawu Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Cilawu, Kabupaten Garut. Kawasan tenggara kota Garut bernuansa pegunungan dengan pertanian dan jalur menuju Wanaraja. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-cilawu" },
  openGraph: { title: "Internet Rumah Cilawu Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Cilawu, Kabupaten Garut. Kawasan tenggara kota Garut bernuansa pegunungan dengan pertanian dan jalur menuju Wanaraja. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
