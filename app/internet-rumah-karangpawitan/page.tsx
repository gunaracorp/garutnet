import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("karangpawitan")!;

export const metadata: Metadata = {
  title: "Internet Rumah Karangpawitan Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Karangpawitan, Kabupaten Garut. Sisi timur kota Garut yang hidup dari permukiman dan perdagangan dekat pusat. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-karangpawitan" },
  openGraph: { title: "Internet Rumah Karangpawitan Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Karangpawitan, Kabupaten Garut. Sisi timur kota Garut yang hidup dari permukiman dan perdagangan dekat pusat. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
