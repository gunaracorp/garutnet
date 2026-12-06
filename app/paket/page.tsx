import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cable, Wifi, Building2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { getFiberPackages, getLiteStarters, getLiteRefills, getBizPackages, getPriceUpdated } from "@/lib/pricing";
import { COMPARISON_TABLE } from "@/lib/xlhome";
import { formatRp } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Paket Internet XL HOME Garut — Fiber, Lite, dan BIZ",
  description:
    "Lihat pilihan paket internet rumah XL HOME untuk Garut: XL HOME Fiber hingga 1 Gbps, XL HOME Lite 4G LTE, dan XL HOME BIZ untuk usaha. Cek alamat sebelum berlangganan.",
  alternates: { canonical: "/paket" },
};

export default function PaketPage() {
  const fiber = getFiberPackages();
  const liteStarters = getLiteStarters();
  const liteRefills = getLiteRefills();
  const biz = getBizPackages();
  const updated = getPriceUpdated();

  const cheapestFiber = [...fiber].sort((a, b) => a.pricePromo - b.pricePromo)[0];
  const cheapestLite = [...liteStarters].sort((a, b) => a.price - b.price)[0];
  const cheapestBiz = [...biz].sort((a, b) => a.pricePromo - b.pricePromo)[0];

  const cards = [
    {
      href: "/paket/fiber",
      icon: Cable,
      name: "XL HOME Fiber",
      desc: "Internet rumah berbasis jaringan fiber optik, mulai 250 Mbps hingga 1 Gbps sesuai halaman resmi XL HOME.",
      price: cheapestFiber ? `${formatRp(cheapestFiber.pricePromo)}/bln` : "",
      note: "promo terendah, setelah PPN berbeda per paket",
      accent: "bg-tech-500/10 text-tech-600",
      items: fiber.map((f) => `${f.speed} — ${formatRp(f.pricePromo)}`),
    },
    {
      href: "/paket/lite",
      icon: Wifi,
      name: "XL HOME Lite",
      desc: "Internet rumah praktis berbasis 4G LTE dengan modem WiFi. Tanpa instalasi kabel fiber, aktifasi plug-and-play.",
      price: cheapestLite ? `${formatRp(cheapestLite.price)}` : "",
      note: "harga starter (aktivasi), belum termasuk platform fee",
      accent: "bg-fiber-500/10 text-fiber-600",
      items: [
        `Starter ${liteStarters.map((s) => s.name).join(" / ")}`,
        `Isi ulang mulai ${formatRp(Math.min(...liteRefills.map((r) => r.price)))}`,
        "Termasuk modem LTE & garansi 1 tahun",
      ],
    },
    {
      href: "/paket/biz",
      icon: Building2,
      name: "XL HOME BIZ",
      desc: "Internet fiber unlimited untuk UMKM, toko, restoran, kantor, dan berbagai jenis usaha dengan fasilitas pendukung bisnis.",
      price: cheapestBiz ? `${formatRp(cheapestBiz.pricePromo)}/bln` : "",
      note: "promo terendah (STARTER)",
      accent: "bg-navy-800/10 text-navy-800",
      items: biz.map((b) => `${b.name} — ${b.speed} — ${formatRp(b.pricePromo)}`),
    },
  ];

  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">Paket Internet</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Pilihan Paket Internet Rumah <span className="text-gradient">XL HOME di Garut</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            Tiga lini produk XL HOME untuk kebutuhan berbeda: XL HOME Fiber untuk koneksi fiber optik, XL HOME Lite
            untuk internet tanpa kabel, dan XL HOME BIZ untuk usaha. Pilih sesuai kebutuhan, lalu periksa ketersediaan
            jaringan di alamat Anda.
          </p>
          <p className="mt-3 text-[13px] font-semibold text-navy-500">
            Referensi harga: {updated} (promo dapat berubah; harga akhir mengikuti kanal resmi XLSMART).
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.href} delay={i * 80}>
              <div className="card card-hover flex h-full flex-col p-6">
                <span className={`grid size-12 place-items-center rounded-2xl ${c.accent}`}>
                  <c.icon size={24} />
                </span>
                <h2 className="mt-4 text-[19px] font-extrabold text-navy-900">{c.name}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600">{c.desc}</p>
                <div className="mt-4 rounded-xl bg-navy-50 px-4 py-3">
                  <div className="whitespace-nowrap text-[20px] font-extrabold text-navy-900">{c.price}</div>
                  <div className="mt-0.5 text-[11.5px] font-semibold text-navy-500">{c.note}</div>
                </div>
                <ul className="mt-4 flex-1 space-y-1.5">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-start gap-1.5 text-[13.5px] text-navy-700">
                      <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-fiber-500" />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.href}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl border border-tech-500/40 bg-tech-500/5 px-4 py-2.5 text-[13.5px] font-extrabold text-tech-600 transition hover:bg-tech-500 hover:text-white"
                >
                  Lihat detail paket
                  <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Perbandingan */}
        <div id="perbandingan" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="Perbandingan produk"
            title="Fiber, Lite, atau BIZ: Mana yang Paling Tepat?"
            desc="Tidak semua rumah membutuhkan teknologi internet yang sama. Kami membantu Anda memahami pilihan produk berdasarkan lokasi, jumlah pengguna, aktivitas internet, dan anggaran."
          />
          <Reveal>
            <div className="card overflow-hidden">
              <table className="w-full text-left text-[14.5px]">
                <thead>
                  <tr className="border-b border-navy-100 bg-navy-50 text-[12.5px] uppercase tracking-wider text-navy-600">
                    <th className="px-5 py-3.5 font-extrabold">Kebutuhan</th>
                    <th className="px-5 py-3.5 font-extrabold">Produk</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_TABLE.map((r) => (
                    <tr key={r.need} className="border-b border-navy-100/60 last:border-0">
                      <td className="px-5 py-3.5 text-navy-700">{r.need}</td>
                      <td className="px-5 py-3.5 font-bold text-tech-600">{r.product}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="mt-4 rounded-2xl border border-navy-100 bg-navy-50 px-5 py-4 text-[13.5px] leading-relaxed text-navy-600">
            Keputusan akhir tetap bergantung pada pemeriksaan ketersediaan jaringan serta persyaratan produk. Harga
            promo dapat berubah sewaktu-waktu dan harus diverifikasi melalui kanal resmi sebelum transaksi.
          </p>
        </div>
      </section>

      <CtaBand
        title="Belum Yakin Pilih yang Mana?"
        desc="Kirim alamat Anda lewat form Cek Coverage atau WhatsApp. Tim GarutNet membantu merekomendasikan produk XL HOME yang paling sesuai."
      />
    </>
  );
}
