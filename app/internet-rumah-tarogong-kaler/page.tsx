import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("tarogong-kaler")!;

export const metadata: Metadata = {
  title: "Internet Rumah Tarogong Kaler Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Tarogong Kaler, Kabupaten Garut. Sisi utara kota dengan permukiman padat, perdagangan, dan akses jalan provinsi yang ramai. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-tarogong-kaler" },
  openGraph: { title: "Internet Rumah Tarogong Kaler Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Tarogong Kaler, Kabupaten Garut. Sisi utara kota dengan permukiman padat, perdagangan, dan akses jalan provinsi yang ramai. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
