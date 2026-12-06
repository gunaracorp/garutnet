import type { Metadata } from "next";
import Link from "next/link";
import { Radar, MapPin, PackageCheck, CalendarCheck, Info } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Cara Berlangganan XL HOME via GarutNet — 3 Langkah Mudah",
  description:
    "Tiga langkah menuju internet rumah Anda: cek lokasi, pilih paket, dan pengajuan pemasangan. GarutNet membantu proses pengecekan dan pendaftaran XL HOME di Garut.",
  alternates: { canonical: "/cara-berlangganan" },
};

const STEPS = [
  {
    icon: MapPin,
    title: "LANGKAH 1 — CEK LOKASI",
    desc: "Kirim alamat rumah atau tempat usaha. Tim GarutNet membantu mengajukan pemeriksaan ketersediaan jaringan.",
    detail: "Isi form Cek Coverage atau kirim pesan WhatsApp berisi nama, kecamatan, desa/kelurahan, alamat pemasangan, jenis bangunan, dan produk yang diminati.",
  },
  {
    icon: PackageCheck,
    title: "LANGKAH 2 — PILIH PAKET",
    desc: "Setelah ketersediaan dikonfirmasi, pilih paket XL HOME yang sesuai kebutuhan.",
    detail: "Tim kami membantu membandingkan pilihan XL HOME Fiber, Lite, dan BIZ berdasarkan jumlah pengguna, aktivitas digital, dan anggaran Anda.",
  },
  {
    icon: CalendarCheck,
    title: "LANGKAH 3 — PENGAJUAN DAN PEMASANGAN",
    desc: "Lengkapi persyaratan pendaftaran melalui saluran yang ditentukan. Setelah permohonan disetujui, jadwal instalasi atau aktivasi mengikuti proses resmi penyedia layanan.",
    detail: "Siapkan dokumen identitas (KTP, SIM, paspor, atau KITAS), nomor telepon aktif, alamat email aktif, dan alamat pemasangan yang dapat diverifikasi.",
  },
];

export default function CaraBerlanggananPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">Cara Berlangganan</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Tiga Langkah Menuju <span className="text-gradient">Internet Rumah Anda.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            Proses berlangganan XL HOME melalui bantuan GarutNet sederhana dan transparan. Setiap langkah dijelaskan
            dengan jelas, tanpa janji yang tidak dapat dipertanggungjawabkan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 lg:px-8">
        <div className="space-y-6">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="card flex flex-col gap-4 p-7 sm:flex-row sm:items-start">
                <div className="flex items-center gap-3 sm:flex-col sm:gap-2">
                  <span className="grid size-13 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-tech-600 to-fiber-600 p-3.5 text-white shadow-[0_12px_28px_-10px_rgba(29,111,224,0.55)]">
                    <s.icon size={24} />
                  </span>
                  <span className="text-[12px] font-extrabold tracking-[0.18em] text-navy-400 sm:hidden">
                    {i + 1}/3
                  </span>
                </div>
                <div className="flex-1">
                  <h2 className="text-[17px] font-extrabold tracking-wide text-navy-900">{s.title}</h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-navy-600">{s.desc}</p>
                  <p className="mt-3 rounded-xl border border-navy-100 bg-navy-50 px-4 py-3 text-[13.5px] leading-relaxed text-navy-600">
                    {s.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-6 py-5">
            <Info size={20} className="mt-0.5 shrink-0 text-amber-600" />
            <div>
              <div className="text-[14px] font-extrabold text-amber-800">Catatan penting</div>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-amber-800">
                Instalasi XL HOME Fiber dilakukan oleh pihak yang ditunjuk oleh XLSMART. XL HOME Lite menggunakan modem
                LTE dengan cara penggunaan plug-and-play setelah aktivasi. Kami tidak menjanjikan instalasi 24 jam atau
                pemasangan besok tanpa konfirmasi resmi — jadwal mengikuti proses resmi penyedia layanan.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold">
            <Radar size={18} />
            MULAI LANGKAH 1: CEK LOKASI
          </Link>
          <Link href="/faq" className="btn-outline rounded-full px-6 py-3.5 text-[15px] font-bold">
            Baca FAQ dulu
          </Link>
        </div>

        {/* Ringkasan syarat */}
        <Reveal className="mt-12">
          <h2 className="text-[20px] font-extrabold text-navy-900">Syarat pendaftaran secara umum</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              "Dokumen identitas seperti KTP, SIM, paspor, atau KITAS",
              "Nomor telepon aktif",
              "Alamat email aktif",
              "Alamat pemasangan yang dapat diverifikasi",
            ].map((t) => (
              <div key={t.slice(0, 30)} className="card px-5 py-4 text-[14px] font-semibold text-navy-700">
                {t}
              </div>
            ))}
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-navy-500">
            Persyaratan detail dapat berbeda sesuai jenis produk dan ketentuan resmi XLSMART saat pendaftaran.
          </p>
        </Reveal>
      </section>

      <CtaBand
        title="Mulai dari Alamat Anda."
        desc="Semakin lengkap informasi lokasi yang Anda kirim, semakin cepat proses pemeriksaan ketersediaan layanan diselesaikan."
      />
    </>
  );
}
