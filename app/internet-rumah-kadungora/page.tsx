import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("kadungora")!;

export const metadata: Metadata = {
  title: "Internet Rumah Kadungora Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Kadungora, Kabupaten Garut. Kecamatan timur Garut di dataran persawahan Cimanuk dengan pasar kecamatan yang ramai. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-kadungora" },
  openGraph: { title: "Internet Rumah Kadungora Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Kadungora, Kabupaten Garut. Kecamatan timur Garut di dataran persawahan Cimanuk dengan pasar kecamatan yang ramai. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
