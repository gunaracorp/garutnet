import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Radar, MessageCircle, CheckCircle2, Package, RefreshCcw, Home, Briefcase } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getLiteStarters, getLiteRefills, getPriceUpdated } from "@/lib/pricing";
import { LITE_NOTES } from "@/lib/xlhome";
import { formatRp, waLink, SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "XL HOME Lite Garut | WiFi 4G LTE Tanpa Kabel Fiber",
  description:
    "Cari WiFi rumah tanpa kabel fiber? Kenali XL HOME Lite, modem 4G LTE, paket starter, dan pilihan isi ulang untuk wilayah Garut.",
  alternates: { canonical: "/paket/lite" },
};

const COCOK = [
  "Rumah yang belum terjangkau jaringan fiber",
  "Kontrakan dan tempat tinggal sementara",
  "Penggunaan internet keluarga",
  "Usaha rumahan",
  "Pengguna yang membutuhkan konektivitas lebih praktis",
];

export default function LitePage() {
  const starters = getLiteStarters();
  const refills = getLiteRefills();
  const updated = getPriceUpdated();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "XL HOME Lite",
    description:
      "Internet rumah nirkabel XL HOME Lite berbasis jaringan 4G LTE dengan modem WiFi khusus, tanpa instalasi kabel fiber.",
    brand: { "@type": "Brand", name: "XL HOME" },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "IDR",
      lowPrice: Math.min(...refills.map((r) => r.price)),
      highPrice: Math.max(...starters.map((s) => s.price)),
      offerCount: starters.length + refills.length,
      offers: [
        ...starters.map((s) => ({
          "@type": "Offer",
          name: `XL HOME Lite Starter ${s.name}`,
          price: s.price,
          priceCurrency: "IDR",
          availability: "https://schema.org/PreOrder",
          url: `${SITE.url}/paket/lite`,
        })),
        ...refills.map((r) => ({
          "@type": "Offer",
          name: `XL HOME Lite Isi Ulang ${r.name}`,
          price: r.price,
          priceCurrency: "IDR",
          availability: "https://schema.org/PreOrder",
          url: `${SITE.url}/paket/lite`,
        })),
      ],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip-green mb-4">XL HOME Lite</div>
            <h1 className="text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
              Internet Rumah <span className="text-gradient">Tanpa Kabel Fiber</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-navy-600">
              Internet rumah lebih praktis menggunakan modem WiFi berbasis jaringan 4G LTE dari XL HOME Lite.
            </p>
            <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-navy-500">
              XL HOME Lite adalah solusi internet rumah nirkabel yang menggunakan modem khusus berbasis jaringan 4G
              LTE. Tidak memerlukan pemasangan kabel fiber ke rumah. Pengguna cukup menempatkan modem pada lokasi
              dengan penerimaan jaringan yang mendukung, melakukan aktivasi, dan menggunakan layanan sesuai paket kuota.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                SAYA MAU XL HOME LITE
              </Link>
              <a
                href={waLink("XL HOME Lite")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold"
              >
                <MessageCircle size={17} />
                Tanya via WhatsApp
              </a>
            </div>
            <p className="mt-3 text-[13px] font-semibold text-navy-500">
              Referensi harga: {updated}. Harga starter belum termasuk platform fee.
            </p>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.45)]">
              <Image
                src="/img/visual-lite-modem.jpg"
                alt="Modem XL HOME Lite untuk internet rumah 4G LTE"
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
        {/* Cocok untuk */}
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-[22px] font-extrabold text-navy-900">Cocok untuk siapa?</h2>
            <p className="mt-2 text-[14px] leading-relaxed text-navy-600">
              Selama jaringan 4G dan kondisi sinyal di lokasi Anda mendukung, XL HOME Lite bisa menjadi solusi praktis
              tanpa proses instalasi kabel.
            </p>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {COCOK.map((c) => (
              <li key={c} className="card flex items-center gap-2.5 px-4 py-3 text-[14px] font-semibold text-navy-700">
                <CheckCircle2 size={17} className="shrink-0 text-fiber-600" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Starter */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <span className="grid size-11 place-items-center rounded-xl bg-tech-500/10 text-tech-600">
              <Package size={22} />
            </span>
            <div>
              <h2 className="text-[22px] font-extrabold text-navy-900">Paket Starter XL HOME Lite</h2>
              <p className="text-[13.5px] text-navy-500">
                Aktivasi pertama — termasuk modem LTE, kartu XL sesuai paket, dan garansi modem satu tahun.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {starters.map((s, i) => (
              <Reveal key={s.slug} delay={i * 70}>
                <div className="card card-hover flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="chip">{s.name}</span>
                    <span className="text-[12.5px] font-bold text-navy-500">{s.totalQuota}</span>
                  </div>
                  <div className="mt-4 whitespace-nowrap text-[26px] font-extrabold text-navy-900">
                    {formatRp(s.price)}
                  </div>
                  <div className="mt-1 text-[12.5px] font-semibold text-navy-500">paket aktivasi</div>
                  <div className="my-4 border-t border-dashed border-navy-100" />
                  <ul className="flex-1 space-y-2">
                    <li className="flex items-start gap-2 text-[13.5px] text-navy-700">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-fiber-600" />
                      Kuota utama <strong>{s.main}</strong>
                    </li>
                    <li className="flex items-start gap-2 text-[13.5px] text-navy-700">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-fiber-600" />
                      Bonus kuota lokal <strong>{s.local}</strong>
                    </li>
                    <li className="flex items-start gap-2 text-[13.5px] text-navy-700">
                      <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-fiber-600" />
                      Kuota HP sekeluarga <strong>{s.family}</strong>
                    </li>
                  </ul>
                  <Link
                    href="/coverage"
                    className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy-950 px-4 py-2.5 text-[13.5px] font-extrabold text-white transition hover:bg-navy-800"
                  >
                    Ajukan Paket {s.name}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Isi ulang */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <span className="grid size-11 place-items-center rounded-xl bg-fiber-500/10 text-fiber-600">
              <RefreshCcw size={22} />
            </span>
            <div>
              <h2 className="text-[22px] font-extrabold text-navy-900">Pilihan Paket Isi Ulang XL HOME Lite</h2>
              <p className="text-[13.5px] text-navy-500">Pilih sesuai kebutuhan data bulanan keluarga Anda.</p>
            </div>
          </div>
          <Reveal>
            <div className="card mt-6 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[14px]">
                <thead>
                  <tr className="border-b border-navy-100 bg-navy-50 text-[12px] uppercase tracking-wider text-navy-600">
                    <th className="px-5 py-3.5 font-extrabold">Paket</th>
                    <th className="px-5 py-3.5 font-extrabold">Total Kuota</th>
                    <th className="px-5 py-3.5 font-extrabold">Kuota Utama</th>
                    <th className="px-5 py-3.5 font-extrabold">Bonus Lokal</th>
                    <th className="px-5 py-3.5 font-extrabold">Kuota HP Keluarga</th>
                    <th className="px-5 py-3.5 font-extrabold">Harga</th>
                  </tr>
                </thead>
                <tbody>
                  {refills.map((r) => (
                    <tr key={r.slug} className="border-b border-navy-100/60 last:border-0">
                      <td className="px-5 py-3.5 font-extrabold text-navy-900">{r.name}</td>
                      <td className="px-5 py-3.5 font-semibold text-tech-600">{r.totalQuota}</td>
                      <td className="px-5 py-3.5 text-navy-700">{r.main}</td>
                      <td className="px-5 py-3.5 text-navy-700">{r.local}</td>
                      <td className="px-5 py-3.5 text-navy-700">{r.family}</td>
                      <td className="whitespace-nowrap px-5 py-3.5 font-extrabold text-navy-900">{formatRp(r.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>

        {/* Keterangan */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
            <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-800">Keterangan kuota</div>
            <ul className="mt-3 space-y-2">
              {LITE_NOTES.map((n) => (
                <li key={n.slice(0, 32)} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-amber-800">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-amber-500" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-5">
              <Home size={20} className="text-tech-600" />
              <h3 className="mt-2.5 text-[15px] font-extrabold text-navy-900">Plug-and-play</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-600">
                Tanpa instalasi kabel. Tempatkan modem di titik dengan sinyal terbaik, lalu gunakan sesuai paket kuota.
              </p>
            </div>
            <div className="card p-5">
              <Briefcase size={20} className="text-fiber-600" />
              <h3 className="mt-2.5 text-[15px] font-extrabold text-navy-900">Untuk usaha rumahan</h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-navy-600">
                Jualan online, chat pelanggan, dan kelola toko dengan koneksi rumah yang lebih stabil daripada kuota HP.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Saya Mau XL HOME Lite."
        desc="Kirim alamat Anda untuk bantuan pengecekan kondisi jaringan 4G di lokasi dan pemilihan paket starter yang sesuai."
      />
    </>
  );
}
