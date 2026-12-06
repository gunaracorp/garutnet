import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock3 } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { POSTS, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Artikel & Informasi Internet Rumah — GarutNet",
  description:
    "Kumpulan artikel informatif seputar internet rumah XL HOME di Garut: panduan cek coverage, perbandingan fiber dan Lite, tips router, hingga internet untuk UMKM.",
  alternates: { canonical: "/artikel" },
};

export default function ArtikelPage() {
  const [first, ...rest] = POSTS;

  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">Artikel & Informasi</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Panduan & Informasi <span className="text-gradient">Internet Rumah di Garut</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            Artikel informatif berdasarkan pengalaman lokal Garut: cara mengecek ketersediaan, memilih paket, mengatur
            WiFi di rumah, sampai internet untuk usaha. Tanpa klaim yang tidak bisa dipertanggungjawabkan.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        {/* Artikel unggulan */}
        <Reveal>
          <Link
            href={`/artikel/${first.slug}`}
            className="card card-hover group grid overflow-hidden lg:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="relative min-h-[240px]">
              <Image
                src={first.cover}
                alt={first.coverAlt}
                width={1200}
                height={800}
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-7 lg:p-9">
              <div className="flex items-center gap-2">
                <span className="chip-green">{first.tag}</span>
                <span className="flex items-center gap-1 text-[12.5px] font-semibold text-navy-500">
                  <Clock3 size={13} />
                  {first.readMin} menit baca
                </span>
              </div>
              <h2 className="mt-4 text-[22px] font-extrabold leading-snug text-navy-900 sm:text-[26px]">
                {first.title}
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-navy-600">{first.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-[13px] font-semibold text-navy-500">
                {formatDate(first.date)}
                <span className="flex items-center gap-1 font-extrabold text-tech-600 transition group-hover:gap-2.5">
                  Baca artikel
                  <ArrowRight size={15} />
                </span>
              </div>
            </div>
          </Link>
        </Reveal>

        {/* Grid artikel */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <Link href={`/artikel/${p.slug}`} className="card card-hover group flex h-full flex-col overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={p.cover}
                    alt={p.coverAlt}
                    width={800}
                    height={500}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2">
                    <span className="chip">{p.tag}</span>
                    <span className="flex items-center gap-1 text-[12px] font-semibold text-navy-500">
                      <Clock3 size={12} />
                      {p.readMin} mnt
                    </span>
                  </div>
                  <h3 className="mt-3 text-[16px] font-extrabold leading-snug text-navy-900">{p.title}</h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-navy-600 line-clamp-3">{p.excerpt}</p>
                  <div className="mt-3 flex items-center justify-between text-[12.5px] font-semibold text-navy-500">
                    {formatDate(p.date)}
                    <span className="flex items-center gap-1 font-extrabold text-tech-600">
                      Baca
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
