import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("samarang")!;

export const metadata: Metadata = {
  title: "Internet Rumah Samarang Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Samarang, Kabupaten Garut. Kecamatan timur Garut dengan pertanian, permukiman tepi sungai Cimanuk, dan transit antar kabupaten. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-samarang" },
  openGraph: { title: "Internet Rumah Samarang Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Samarang, Kabupaten Garut. Kecamatan timur Garut dengan pertanian, permukiman tepi sungai Cimanuk, dan transit antar kabupaten. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
