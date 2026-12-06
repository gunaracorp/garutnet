import type { Metadata } from "next";
import { ShieldCheck, Info } from "lucide-react";
import CoverageForm from "@/components/CoverageForm";

export const metadata: Metadata = {
  title: "Cek Coverage XL HOME Garut | Periksa Alamat Pemasangan",
  description:
    "Ajukan pemeriksaan ketersediaan XL HOME Fiber dan Lite berdasarkan alamat rumah atau usaha di Kabupaten Garut.",
  alternates: { canonical: "/coverage" },
};

const STATUS_LIST = [
  { label: "Menunggu Pemeriksaan", desc: "Permintaan masuk dan menunggu diproses tim." },
  { label: "Perlu Informasi Tambahan", desc: "Tim menghubungi Anda untuk melengkapi data lokasi." },
  { label: "Tersedia Menurut Konfirmasi Provider", desc: "Ketersediaan dikonfirmasi melalui kanal resmi." },
  { label: "Belum Tersedia", desc: "Jaringan belum tersedia di alamat tersebut saat ini." },
  { label: "Perlu Pemeriksaan Teknis", desc: "Diperlukan survei langsung oleh pihak penyedia layanan." },
];

const SERVICE_LLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Pengecekan ketersediaan internet rumah XL HOME di Garut",
  provider: { "@type": "Organization", name: "GarutNet" },
  areaServed: { "@type": "AdministrativeArea", name: "Kabupaten Garut, Jawa Barat" },
  serviceType: "Informasi dan pengecekan ketersediaan layanan internet rumah",
};

export default function CoveragePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_LLD) }} />
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
          <div className="chip-green mb-4">Cek Coverage</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Apakah Lokasi Anda Sudah <span className="text-gradient">Terjangkau XL HOME?</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            Sebelum memilih paket, pastikan terlebih dahulu jaringan tersedia di alamat rumah atau tempat usaha Anda.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <CoverageForm />

          <div className="space-y-5">
            <div className="card p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={20} className="text-fiber-600" />
                <h2 className="text-[16px] font-extrabold text-navy-900">Status pemeriksaan yang kami gunakan</h2>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-navy-500">
                GarutNet tidak mengklaim sebuah alamat sudah terjangkau berdasarkan perkiraan. Berikut status yang
                mungkin Anda terima:
              </p>
              <ul className="mt-4 space-y-3">
                {STATUS_LIST.map((s) => (
                  <li key={s.label} className="rounded-xl border border-navy-100 bg-navy-50 px-4 py-3">
                    <div className="text-[13.5px] font-extrabold text-navy-800">{s.label}</div>
                    <div className="mt-0.5 text-[12.5px] leading-relaxed text-navy-500">{s.desc}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-6">
              <div className="flex items-center gap-2.5">
                <Info size={20} className="text-tech-600" />
                <h2 className="text-[16px] font-extrabold text-navy-900">Privasi data Anda</h2>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-navy-600">
                Data Anda hanya digunakan untuk keperluan pemeriksaan ketersediaan dan tindak lanjut permintaan. Kami
                tidak menyimpan NIK, foto identitas, atau data pembayaran pada formulir ini. Dokumen identitas diserahkan
                melalui saluran resmi dan aman sesuai proses pendaftaran penyedia layanan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
