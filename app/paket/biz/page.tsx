import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Radar, MessageCircle, CheckCircle2, Store, Gauge, Building2 } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getBizPackages, getPriceUpdated } from "@/lib/pricing";
import { BIZ_NOTES } from "@/lib/xlhome";
import { formatRp, waLink, SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Internet Bisnis XL HOME BIZ Garut | Paket UMKM dan Kantor",
  description:
    "Cari internet untuk toko, restoran, kantor, dan UMKM di Garut? Kenali XL HOME BIZ serta pilihan paket internet fiber untuk bisnis.",
  alternates: { canonical: "/paket/biz" },
};

const COCOK = [
  "Toko dan minimarket",
  "Restoran dan kafe",
  "Kantor dan coworking space",
  "Usaha perdagangan",
  "UMKM",
  "Usaha dengan kebutuhan transaksi dan pengelolaan digital",
];

export default function BizPage() {
  const biz = getBizPackages();
  const updated = getPriceUpdated();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "XL HOME BIZ",
    description:
      "Solusi konektivitas XL HOME BIZ untuk pelaku usaha: internet fiber unlimited dengan fasilitas pendukung bisnis.",
    brand: { "@type": "Brand", name: "XL HOME" },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: Math.min(...biz.map((b) => b.pricePromo)),
      highPrice: Math.max(...biz.map((b) => b.pricePromo)),
      offerCount: biz.length,
      offers: biz.map((b) => ({
        "@type": "Offer",
        name: `XL HOME BIZ ${b.name}`,
        price: b.pricePromo,
        priceCurrency: "IDR",
        availability: "https://schema.org/PreOrder",
        url: `${SITE.url}/paket/biz`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip mb-4">XL HOME BIZ</div>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
              Internet untuk Bisnis yang <span className="text-gradient">Terus Bergerak</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-navy-600">
              Dukung produktivitas bisnis melalui layanan internet berbasis fiber optik dan fitur tambahan XL HOME BIZ.
            </p>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-navy-500">
              XL HOME BIZ merupakan pilihan konektivitas untuk pelaku usaha yang memerlukan dukungan internet bagi
              operasional bisnis sehari-hari — dari menerima pesanan, memproses pembayaran, aplikasi kasir, pengelolaan
              stok, hingga pemasaran digital.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                KONSULTASIKAN PAKET BISNIS SAYA
              </Link>
              <a
                href={waLink("XL HOME BIZ")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold"
              >
                <MessageCircle size={17} />
                Chat WhatsApp
              </a>
            </div>
            <p className="mt-3 text-[13px] font-semibold text-navy-500">Referensi harga: {updated}.</p>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.45)]">
              <Image
                src="/img/visual-umkm.jpg"
                alt="Internet bisnis untuk UMKM Garut"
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
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-[22px] font-extrabold text-navy-900">Cocok untuk jenis usaha</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-navy-600">
              Pilih paket sesuai kebutuhan operasional dan ketersediaan jaringan di lokasi usaha Anda.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {COCOK.map((c) => (
              <li key={c} className="card flex items-center gap-2.5 px-4 py-3 text-[14px] font-semibold text-navy-700">
                <Store size={17} className="shrink-0 text-tech-600" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {biz.map((b, i) => (
            <Reveal key={b.slug} delay={i * 80}>
              <div className="card card-hover flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="chip">{b.name}</span>
                  <span className="flex items-center gap-1 text-[12.5px] font-bold text-navy-500">
                    <Gauge size={14} />
                    {b.speed}
                  </span>
                </div>
                <div className="mt-4">
                  <div className="text-[13px] font-semibold text-navy-500">
                    <span className="line-through">{formatRp(b.priceRegular)}</span>/bln reguler
                  </div>
                  <div className="whitespace-nowrap text-[28px] font-extrabold text-navy-900">
                    {formatRp(b.pricePromo)}
                    <span className="text-[14px] font-bold text-navy-500">/bln</span>
                  </div>
                </div>
                <div className="my-4 border-t border-dashed border-navy-100" />
                <div className="text-[12px] font-extrabold uppercase tracking-wider text-navy-500">
                  Fasilitas yang dipublikasikan
                </div>
                <ul className="mt-2.5 flex-1 space-y-2">
                  {b.facilities.map((f) => (
                    <li key={f.slice(0, 40)} className="flex items-start gap-2 text-[14px] text-navy-700">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-fiber-600" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/coverage"
                  className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-950 px-4 py-3 text-[14px] font-extrabold text-white transition hover:bg-navy-800"
                >
                  Konsultasi Paket {b.name}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">Keterangan</div>
          <ul className="mt-3 space-y-2">
            {BIZ_NOTES.map((n) => (
              <li key={n.slice(0, 32)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-amber-800">
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber-500" />
                {n}
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-10">
          <div className="flex items-start gap-4 rounded-3xl bg-navy-950 p-7 text-slate-200 sm:items-center">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-fiber-400">
              <Building2 size={24} />
            </span>
            <div>
              <h3 className="text-[17px] font-extrabold text-white">Bisnis Tumbuh, Koneksi Harus Mendukung.</h3>
              <p className="mt-1.5 max-w-2xl text-[13.5px] leading-relaxed text-slate-300">
                Di era perdagangan digital, koneksi internet punya peran penting: dari WhatsApp pemesanan, aplikasi
                kasir, sampai pemasaran media sosial. XL HOME BIZ bisa menjadi pilihan konektivitas bagi pelaku usaha
                yang membutuhkan internet fiber dan fasilitas pendukung bisnis.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBand
        title="Konsultasikan Internet Bisnis Anda."
        desc="Ceritakan jenis usaha dan lokasi Anda. Tim GarutNet membantu menyarankan paket XL HOME BIZ yang sesuai serta mengecek ketersediaan fiber."
      />
    </>
  );
}
