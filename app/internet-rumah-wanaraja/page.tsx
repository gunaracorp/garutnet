import type { Metadata } from "next";
import LocalPage from "@/components/LocalPage";
import { getLocality } from "@/lib/localities";

const loc = getLocality("wanaraja")!;

export const metadata: Metadata = {
  title: "Internet Rumah Wanaraja Garut | Pilihan XL HOME — GarutNet",
  description: "Informasi internet rumah XL HOME untuk warga Kecamatan Wanaraja, Kabupaten Garut. Kota kecil bersejarah di tenggara Garut dengan pasar ramai dan lingkungan warga yang padat aktivitas. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet.",
  alternates: { canonical: "/internet-rumah-wanaraja" },
  openGraph: { title: "Internet Rumah Wanaraja Garut | Pilihan XL HOME — GarutNet", description: "Informasi internet rumah XL HOME untuk warga Kecamatan Wanaraja, Kabupaten Garut. Kota kecil bersejarah di tenggara Garut dengan pasar ramai dan lingkungan warga yang padat aktivitas. Ajukan pengecekan ketersediaan jaringan berdasarkan alamat melalui GarutNet." },
};

export default function Page() {
  return <LocalPage loc={loc} />;
}
