import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Radar, CheckCircle2, ArrowRight, Sun, CloudSun, Moon } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Internet untuk Rumah — Satu Koneksi untuk Seluruh Aktivitas Keluarga",
  description:
    "Internet rumah XL HOME untuk kegiatan keluarga di Garut: video conference, online learning, streaming, game online, CCTV, dan smart home. Cek ketersediaan di alamat Anda.",
  alternates: { canonical: "/rumah" },
};

const ACTIVITIES = [
  "Video conference",
  "Online learning",
  "Streaming",
  "Browsing",
  "Game online",
  "CCTV",
  "Perangkat smart home",
];

const DAY = [
  {
    icon: Sun,
    time: "Pagi",
    text: "Bekerja dan rapat video tanpa perlu ke luar rumah.",
  },
  {
    icon: CloudSun,
    time: "Siang",
    text: "Belajar online anak-anak berjalan lancar di kelas digital.",
  },
  {
    icon: Moon,
    time: "Sore–Malam",
    text: "Menonton hiburan keluarga, bermain game, dan terhubung dengan kerabat.",
  },
];

export default function RumahPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip-green mb-4">Internet untuk Rumah</div>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
              Satu Rumah, Banyak Aktivitas, <span className="text-gradient">Satu Koneksi.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-navy-600">
              Pagi digunakan untuk bekerja. Siang digunakan untuk belajar. Sore untuk menonton hiburan. Malam untuk
              bermain game dan terhubung dengan keluarga. Internet kini menjadi bagian penting kehidupan rumah tangga.
            </p>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-navy-500">
              Dengan memilih paket XL HOME yang sesuai, keluarga dapat menikmati konektivitas untuk berbagai aktivitas
              digital sehari-hari.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                CEK ALAMAT RUMAH SAYA
              </Link>
              <Link href="/paket" className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                LIHAT PAKET
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.45)]">
              <Image
                src="/img/visual-keluarga.jpg"
                alt="Internet rumah mendukung aktivitas keluarga"
                width={1200}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {DAY.map((d, i) => (
            <Reveal key={d.time} delay={i * 80}>
              <div className="card h-full p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-tech-500/12 to-fiber-500/12 text-tech-600">
                  <d.icon size={22} />
                </span>
                <h2 className="mt-4 text-[16px] font-extrabold text-navy-900">{d.time}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-navy-600">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-navy-100 bg-navy-50 p-7 text-center">
          <h2 className="text-[20px] font-extrabold text-navy-900">Aktivitas yang didukung</h2>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            {ACTIVITIES.map((a) => (
              <span key={a} className="chip">
                <CheckCircle2 size={13} />
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Temukan Paket Internet Keluarga."
        desc="Kirim alamat rumah Anda. Tim GarutNet membantu merekomendasikan paket XL HOME yang sesuai dengan jumlah pengguna dan aktivitas keluarga."
      />
      <a href={waLink("XL HOME Fiber")} className="sr-only">Konsultasi WhatsApp</a>
    </>
  );
}
