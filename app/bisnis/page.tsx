import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Radar, ArrowRight, CheckCircle2, ShoppingBag, CreditCard, BarChart3, Megaphone } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Internet untuk UMKM dan Bisnis di Garut — XL HOME BIZ",
  description:
    "Bisnis tumbuh, koneksi harus mendukung. XL HOME BIZ untuk toko, restoran, kantor, dan UMKM di Garut: pesanan WhatsApp, pembayaran digital, aplikasi kasir, dan pemasaran online.",
  alternates: { canonical: "/bisnis" },
};

const ROLES = [
  {
    icon: ShoppingBag,
    title: "Menerima pesanan",
    text: "Katalog digital, pesanan WhatsApp, dan marketplace berjalan tanpa hambatan.",
  },
  {
    icon: CreditCard,
    title: "Memproses pembayaran",
    text: "QRIS dan pembayaran digital butuh koneksi yang stabil di jam ramai.",
  },
  {
    icon: BarChart3,
    title: "Aplikasi kasir & stok",
    text: "Aplikasi kasir cloud dan pengelolaan stok sinkron secara real-time.",
  },
  {
    icon: Megaphone,
    title: "Pemasaran online",
    text: "Upload foto produk, konten promosi, dan live jualan berjalan mulus.",
  },
];

export default function BisnisPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip mb-4">Internet untuk UMKM dan Bisnis</div>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
              Bisnis Tumbuh, Koneksi <span className="text-gradient">Harus Mendukung.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-navy-600">
              Di era perdagangan digital, koneksi internet memiliki peran penting dalam menjalankan usaha. Mulai dari
              menerima pesanan melalui WhatsApp, memproses pembayaran, menggunakan aplikasi kasir, mengelola stok,
              hingga melakukan pemasaran melalui media sosial.
            </p>
            <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-navy-500">
              XL HOME BIZ dapat menjadi salah satu pilihan konektivitas bagi pelaku usaha yang membutuhkan internet
              fiber dan fasilitas pendukung bisnis. Pilih paket sesuai kebutuhan operasional dan ketersediaan jaringan
              di lokasi usaha.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                KONSULTASI INTERNET BISNIS
              </Link>
              <Link href="/paket/biz" className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                LIHAT PAKET BIZ
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.45)]">
              <Image
                src="/img/visual-umkm.jpg"
                alt="Pemilik UMKM Garut menggunakan laptop, kasir digital dan smartphone untuk menjalankan usaha"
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
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} delay={i * 70}>
              <div className="card h-full p-6">
                <span className="grid size-11 place-items-center rounded-xl bg-tech-500/10 text-tech-600">
                  <r.icon size={22} />
                </span>
                <h2 className="mt-4 text-[15.5px] font-extrabold text-navy-900">{r.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12">
          <div className="rounded-3xl border border-fiber-500/30 bg-fiber-500/5 p-7">
            <h2 className="text-[19px] font-extrabold text-navy-900">Mengapa koneksi stabil penting untuk UMKM?</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {[
                "Pesan yang tertunda berarti omzet yang tertunda.",
                "Aplikasi kasir cloud butuh jaringan yang tidak putus di jam sibuk.",
                "Kamera CCTV dan monitoring toko bekerja 24 jam.",
                "Reputasi usaha turun bila respons pelanggan selalu telat.",
              ].map((t) => (
                <li key={t.slice(0, 30)} className="flex items-start gap-2 text-[14px] font-semibold text-navy-700">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-fiber-600" />
                  {t}
                </li>
              ))}
            </ul>
            <Link
              href="/paket/biz"
              className="btn-blue mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold"
            >
              Lihat Paket XL HOME BIZ
              <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>

      <CtaBand
        title="Siap Menghubungkan Usaha Anda?"
        desc="Kirim alamat tempat usaha Anda. Tim GarutNet membantu mengecek ketersediaan fiber dan menyarankan paket XL HOME BIZ yang sesuai."
      />
    </>
  );
}
