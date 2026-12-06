import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Radar, MapPin, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { LOCALITIES } from "@/lib/localities-content";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Internet Rumah Garut — Temukan Pilihan XL HOME | GarutNet",
  description:
    "GarutNet membantu masyarakat Kabupaten Garut mendapatkan informasi mengenai pilihan internet rumah XL HOME dan mengajukan pemeriksaan ketersediaan jaringan berdasarkan alamat.",
  alternates: { canonical: "/internet-rumah-garut" },
};

export default function InternetRumahGarutPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip mb-4">
              <MapPin size={13} />
              Kabupaten Garut, Jawa Barat
            </div>
            <h1 className="text-[30px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
              Internet Rumah Garut — <span className="text-gradient">Temukan Pilihan XL HOME.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-navy-600">
              GarutNet membantu masyarakat Kabupaten Garut mendapatkan informasi mengenai pilihan internet rumah XL
              HOME dan mengajukan pemeriksaan ketersediaan jaringan berdasarkan alamat — dari kawasan kota Tarogong
              sampai kecamatan di dataran tinggi dan hilir Cimanuk.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                CEK ALAMAT ANDA
              </Link>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold"
              >
                Konsultasi WhatsApp
              </a>
            </div>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.4)]">
              <Image
                src="/img/visual-hero-garut.jpg"
                alt="Pemandangan kawasan Garut dengan latar pegunungan pada pagi hari"
                width={1920}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <h2 className="text-[24px] font-extrabold tracking-tight text-navy-900">
          Halaman per kecamatan di Kabupaten Garut
        </h2>
        <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-navy-600">
          Pilih kecamatan Anda untuk membaca konten lokal: karakter kawasan, siapa saja yang di sana biasanya
          membutuhkan internet rumah, dan cara mengajukan pengecekan alamat. Halaman lokasi terus kami kembangkan
          secara bertahap.
        </p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LOCALITIES.map((l, i) => (
            <Reveal key={l.slug} delay={(i % 3) * 70}>
              <Link href={`/internet-rumah-${l.slug}`} className="card card-hover group flex h-full flex-col p-6">
                <span className="grid size-10 place-items-center rounded-xl bg-tech-500/10 text-tech-600">
                  <MapPin size={19} />
                </span>
                <h3 className="mt-3.5 text-[17px] font-extrabold text-navy-900">{l.name}</h3>
                <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-navy-600">{l.short}</p>
                <span className="mt-4 flex items-center gap-1.5 text-[13px] font-extrabold text-tech-600 transition group-hover:gap-3">
                  Baca halaman {l.name}
                  <ArrowRight size={15} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <div className="flex items-start gap-2.5">
              <AlertTriangle size={19} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <div className="text-[14px] font-extrabold text-amber-800">Tentang klaim jangkauan</div>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-amber-800">
                  JANGAN menganggap semua kecamatan sudah terjangkau jaringan XL HOME. Ketersediaan fiber dan Lite
                  harus diperiksa berdasarkan alamat serta kondisi jaringan masing-masing lokasi.
                </p>
              </div>
            </div>
          </div>
          <div className="card p-6">
            <h3 className="text-[16px] font-extrabold text-navy-900">Yang Anda dapatkan lewat GarutNet</h3>
            <ul className="mt-3 space-y-2">
              {[
                "Informasi produk XL HOME Fiber, Lite, dan BIZ",
                "Bantuan pengecekan ketersediaan per alamat",
                "Rekomendasi paket sesuai kebutuhan dan anggaran",
                "Bantuan proses administrasi pengajuan berlangganan",
              ].map((t) => (
                <li key={t.slice(0, 30)} className="flex items-start gap-2 text-[14px] text-navy-600">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-fiber-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Kabupaten Garut, Satu Kali Cek."
        desc="Kirim alamat lengkap Anda hari ini — kecamatan, desa/kelurahan, jalan, dan patokan lokasi — agar pemeriksaan ketersediaan bisa diproses lebih cepat."
      />
    </>
  );
}
