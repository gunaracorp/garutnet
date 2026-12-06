import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Radar, MessageCircle, CheckCircle2, Zap, Users, Wallet } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getFiberPackages, getPriceUpdated } from "@/lib/pricing";
import { FIBER_NOTES } from "@/lib/xlhome";
import { formatRp, waLink, SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pasang WiFi Fiber XL HOME Garut | Harga dan Paket Terbaru",
  description:
    "Informasi paket internet rumah XL HOME Fiber di Garut. Pilih kecepatan hingga 1 Gbps, lihat harga promo, dan ajukan pengecekan alamat.",
  alternates: { canonical: "/paket/fiber" },
};

export default function FiberPage() {
  const fiber = getFiberPackages();
  const updated = getPriceUpdated();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "XL HOME Fiber",
    description:
      "Layanan fixed broadband internet rumah berbasis jaringan fiber optik XL HOME, tersedia mulai 250 Mbps hingga 1 Gbps sesuai halaman resmi XL HOME.",
    brand: { "@type": "Brand", name: "XL HOME" },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: Math.min(...fiber.map((f) => f.priceAfterTax)),
      highPrice: Math.max(...fiber.map((f) => f.priceAfterTax)),
      offerCount: fiber.length,
      offers: fiber.map((f) => ({
        "@type": "Offer",
        name: `XL HOME Fiber ${f.speed}`,
        price: f.priceAfterTax,
        priceCurrency: "IDR",
        availability: "https://schema.org/PreOrder",
        url: `${SITE.url}/paket/fiber`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip mb-4">XL HOME Fiber</div>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
              Internet Fiber Optik untuk <span className="text-gradient">Rumah Modern</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-navy-600">
              Koneksi internet rumah melalui jaringan fiber optik untuk mendukung aktivitas digital keluarga. Pilih
              paket sesuai kebutuhan dan jumlah perangkat yang digunakan.
            </p>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-navy-500">
              XL HOME Fiber merupakan layanan fixed broadband yang menggunakan jaringan kabel serat optik menuju rumah
              pelanggan. Pilihan paket tersedia mulai dari 250 Mbps hingga 1 Gbps pada halaman resmi XL HOME.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                CEK ALAMAT SAYA
              </Link>
              <a
                href={waLink("XL HOME Fiber")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold"
              >
                <MessageCircle size={17} />
                Tanya via WhatsApp
              </a>
            </div>
            <p className="mt-3 text-[13px] font-semibold text-navy-500">
              Referensi harga: {updated}. Promo dapat berubah atau tidak tersedia di seluruh wilayah.
            </p>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.45)]">
              <Image
                src="/img/visual-fiber-install.jpg"
                alt="Instalasi internet fiber optik XL HOME"
                width={1200}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Tabel paket */}
      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <h2 className="text-[24px] font-extrabold tracking-tight text-navy-900">Daftar Paket XL HOME Fiber</h2>
        <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-navy-600">
          Harga promo berikut adalah referensi dari halaman resmi XL HOME per {updated}. Harga setelah PPN disebutkan
          untuk transparansi; harga akhir tetap mengikuti kanal pemesanan resmi.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {fiber.map((f, i) => (
            <Reveal key={f.slug} delay={i * 70}>
              <div className="card card-hover flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="chip">{f.speed}</span>
                  <span className="flex items-center gap-1 text-[12.5px] font-bold text-navy-500">
                    <Users size={14} />
                    hingga {f.devices} perangkat
                  </span>
                </div>
                <div className="mt-4">
                  <div className="text-[13px] font-semibold text-navy-500">
                    <span className="line-through">{formatRp(f.priceNormal)}</span>/bln normal
                  </div>
                  <div className="whitespace-nowrap text-[26px] font-extrabold leading-tight text-navy-900">
                    {formatRp(f.pricePromo)}
                    <span className="text-[14px] font-bold text-navy-500">/bln</span>
                  </div>
                  <div className="mt-1 text-[12.5px] font-semibold text-navy-600">
                    Setelah PPN: <strong>{formatRp(f.priceAfterTax)}</strong>
                  </div>
                </div>
                <div className="my-4 border-t border-dashed border-navy-100" />
                <div className="flex items-center gap-1.5 text-[13px] font-bold text-fiber-700">
                  <Wallet size={15} />
                  Biaya instalasi: Gratis sesuai promo yang berlaku
                </div>
                <div className="mt-3 flex-1">
                  <div className="text-[12px] font-extrabold uppercase tracking-wider text-navy-500">Rekomendasi kebutuhan</div>
                  <ul className="mt-2 space-y-1.5">
                    {f.needs.map((n) => (
                      <li key={n} className="flex items-start gap-1.5 text-[13.5px] text-navy-700">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-fiber-600" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/coverage"
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-950 px-4 py-2.5 text-[13.5px] font-extrabold text-white transition hover:bg-navy-800"
                >
                  Ajukan Cek Alamat
                </Link>
              </div>
            </Reveal>
          ))}

          {/* Kartu info Speed Booster */}
          <Reveal delay={fiber.length * 70}>
            <div className="flex h-full flex-col rounded-3xl bg-navy-950 p-6 text-slate-200">
              <span className="grid size-11 place-items-center rounded-xl bg-white/10 text-fiber-400">
                <Zap size={22} />
              </span>
              <h3 className="mt-4 text-[17px] font-extrabold text-white">Tentang Speed Booster</h3>
              <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-slate-300">
                Halaman resmi XL HOME menampilkan informasi Speed Booster pada beberapa pilihan paket. Detail kecepatan
                dasar, booster, dan ketentuan teknis diperiksa melalui sistem penjualan resmi sebelum dipublikasikan
                sebagai jaminan kecepatan.
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-slate-400">
                Kecepatan aktual bergantung pada kondisi jaringan, perangkat, dan pola penggunaan.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Catatan */}
        <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">Catatan produk</div>
          <ul className="mt-3 space-y-2">
            {FIBER_NOTES.map((n) => (
              <li key={n.slice(0, 32)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-amber-800">
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber-500" />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Cek Apakah Alamat Anda Terjangkau Fiber."
        desc="Kirim alamat lengkap Anda. Tim GarutNet membantu pengajuan pemeriksaan ketersediaan jaringan fiber di lokasi Anda."
      />
    </>
  );
}
