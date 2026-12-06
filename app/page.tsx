import Link from "next/link";
import Image from "next/image";
import {
  Radar,
  ArrowRight,
  Cable,
  Wifi,
  Building2,
  Gauge,
  Smartphone,
  Handshake,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import Reveal from "@/components/Reveal";
import { FAQS } from "@/lib/faq";
import { COMPARISON_TABLE } from "@/lib/xlhome";
import { LOCALITIES } from "@/lib/localities-content";

const PRODUCTS = [
  {
    href: "/paket/fiber",
    icon: Cable,
    name: "XL HOME Fiber",
    title: "Fiber Optik untuk Rumah Modern",
    desc: "Internet rumah menggunakan jaringan fiber optik. Cocok untuk keluarga dengan aktivitas digital intensif, streaming, video conference, pembelajaran online, dan berbagai perangkat yang terhubung secara bersamaan.",
    cta: "LIHAT PAKET FIBER",
    accent: "tech",
    speed: "Hingga 1 Gbps",
  },
  {
    href: "/paket/lite",
    icon: Wifi,
    name: "XL HOME Lite",
    title: "Internet Tanpa Kabel Fiber",
    desc: "Solusi internet rumah berbasis jaringan 4G LTE menggunakan modem WiFi. Tidak membutuhkan instalasi kabel fiber. Cocok untuk wilayah yang belum tersedia jaringan fiber, selama jaringan 4G dan kondisi sinyal mendukung.",
    cta: "LIHAT PAKET LITE",
    accent: "fiber",
    speed: "Modem 4G LTE",
  },
  {
    href: "/paket/biz",
    icon: Building2,
    name: "XL HOME BIZ",
    title: "Internet untuk Bisnis yang Bergerak",
    desc: "Solusi internet untuk mendukung kegiatan operasional UMKM, toko, kantor, restoran, dan berbagai jenis usaha. Fiber unlimited plus fasilitas pendukung bisnis.",
    cta: "LIHAT PAKET BISNIS",
    accent: "navy",
    speed: "Hingga 300 Mbps",
  },
];

const WHY = [
  {
    icon: Cable,
    title: "Pilihan Teknologi Internet",
    desc: "Tersedia pilihan internet rumah melalui fiber optik maupun modem berbasis 4G LTE sesuai produk dan jangkauan jaringan.",
  },
  {
    icon: Gauge,
    title: "Kecepatan Hingga 1 Gbps",
    desc: "Paket XL HOME Fiber pada laman resmi menampilkan pilihan kecepatan hingga 1 Gbps, bergantung paket yang dipilih dan ketersediaan layanan.",
  },
  {
    icon: Handshake,
    title: "Pilihan untuk Kebutuhan Keluarga",
    desc: "Dukung kegiatan belajar, bekerja, komunikasi, dan hiburan keluarga dalam satu koneksi rumah.",
  },
  {
    icon: Building2,
    title: "Solusi bagi Pelaku Usaha",
    desc: "Tersedia XL HOME BIZ untuk mendukung aktivitas bisnis: toko, restoran, kantor, dan UMKM.",
  },
  {
    icon: Smartphone,
    title: "Pengelolaan Melalui myXL",
    desc: "Nikmati kemudahan pengelolaan layanan melalui aplikasi myXL sesuai fitur produk yang digunakan.",
  },
  {
    icon: MapPin,
    title: "Bantuan Pendaftaran Lokal",
    desc: "GarutNet membantu calon pelanggan mengenali produk, melakukan permintaan pengecekan lokasi, dan memahami proses pengajuan.",
  },
];

const STEPS = [
  {
    n: "1",
    title: "CEK LOKASI",
    desc: "Kirim alamat rumah atau tempat usaha. Tim GarutNet membantu mengajukan pemeriksaan ketersediaan jaringan.",
  },
  {
    n: "2",
    title: "PILIH PAKET",
    desc: "Setelah ketersediaan dikonfirmasi, pilih paket XL HOME yang sesuai kebutuhan.",
  },
  {
    n: "3",
    title: "PENGAJUAN & PEMASANGAN",
    desc: "Lengkapi persyaratan melalui saluran yang ditentukan. Setelah disetujui, jadwal instalasi atau aktivasi mengikuti proses resmi penyedia layanan.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero-band relative overflow-hidden">
        <div className="topo-lines pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-24 lg:pt-16">
          <div>
            <div className="chip-green mb-4">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-fiber-500" />
                <span className="relative inline-flex size-2 rounded-full bg-fiber-600" />
              </span>
              Kanal informasi internet rumah XL HOME — Kabupaten Garut
            </div>
            <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-tight text-navy-900 sm:text-[46px] lg:text-[52px]">
              Garut, Saatnya Rumah{" "}
              <span className="text-gradient">Makin Nyambung!</span>
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-navy-600 sm:text-[17px]">
              Nikmati pengalaman internet rumah dari XL HOME untuk bekerja, belajar, streaming, gaming, dan menjalankan
              bisnis. Temukan pilihan XL HOME Fiber, XL HOME Lite, dan XL HOME BIZ sesuai kebutuhan serta ketersediaan
              jaringan di alamatmu.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold">
                <Radar size={18} />
                CEK KETERSEDIAAN INTERNET
              </Link>
              <Link href="/paket" className="btn-outline flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold">
                LIHAT PILIHAN PAKET
                <ArrowRight size={17} />
              </Link>
            </div>
            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-navy-500">
              Cukup kirim alamat rumah atau tempat usahamu. Tim GarutNet akan membantu proses pengecekan ketersediaan
              layanan.
            </p>
          </div>

          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.45)]">
              <Image
                src="/img/visual-hero-garut.jpg"
                alt="Internet rumah untuk keluarga di Garut"
                width={1920}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="card animate-floaty absolute -bottom-5 left-5 hidden items-center gap-3 px-4 py-3 shadow-[0_18px_44px_-18px_rgba(12,26,51,0.4)] sm:flex">
              <span className="grid size-10 place-items-center rounded-xl bg-fiber-500/10 text-fiber-600">
                <Wifi size={20} />
              </span>
              <div className="leading-tight">
                <div className="text-[12px] font-semibold text-navy-500">Pilihan produk XL HOME</div>
                <div className="text-[14.5px] font-extrabold text-navy-900">Fiber · Lite · BIZ</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 3 PRODUK ================= */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Satu kebutuhan, pilihan koneksi yang tepat"
          title="Internet Rumah Tidak Harus Membingungkan."
          desc="Setiap rumah dan usaha memiliki kebutuhan koneksi yang berbeda. Karena itu, XL HOME menghadirkan beberapa pilihan layanan yang dapat disesuaikan dengan teknologi jaringan, aktivitas, dan lokasi pelanggan."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90}>
              <Link href={p.href} className="card card-hover group flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <span
                    className={`grid size-12 place-items-center rounded-2xl ${
                      p.accent === "tech"
                        ? "bg-tech-500/10 text-tech-600"
                        : p.accent === "fiber"
                        ? "bg-fiber-500/10 text-fiber-600"
                        : "bg-navy-800/10 text-navy-800"
                    }`}
                  >
                    <p.icon size={24} />
                  </span>
                  <span className="chip">{p.speed}</span>
                </div>
                <h3 className="mt-5 text-[19px] font-extrabold text-navy-900">{p.name}</h3>
                <p className="mt-0.5 text-[13.5px] font-bold text-navy-500">{p.title}</p>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-navy-600">{p.desc}</p>
                <span className="mt-5 flex items-center gap-1.5 text-[13.5px] font-extrabold tracking-wide text-tech-600 transition group-hover:gap-3">
                  {p.cta}
                  <ArrowRight size={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= MENGAPA ================= */}
      <section className="section-alt border-y border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Mengapa memilih XL HOME?"
            title="Koneksi yang Mendukung Aktivitas Digital Setiap Hari."
            desc="Dari fiber optik hingga modem 4G LTE — pilih teknologi yang sesuai dengan lokasi dan kebutuhan rumah atau usaha Anda."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div className="card h-full p-6">
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-tech-500/12 to-fiber-500/12 text-tech-600">
                    <w.icon size={22} />
                  </span>
                  <h3 className="mt-4 text-[16px] font-extrabold text-navy-900">{w.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy-600">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PERBANDINGAN ================= */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            align="left"
            eyebrow="Perbandingan produk"
            title="Fiber, Lite, atau BIZ: Mana yang Paling Tepat?"
            desc="Tidak semua rumah membutuhkan teknologi internet yang sama. Kami membantu Anda memahami pilihan produk berdasarkan lokasi, jumlah pengguna, aktivitas internet, dan anggaran. Keputusan akhir tetap bergantung pada pemeriksaan ketersediaan jaringan serta persyaratan produk."
          />
          <Reveal>
            <div className="card overflow-hidden">
              <table className="w-full text-left text-[14px]">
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
              <div className="border-t border-navy-100 bg-navy-50/50 px-5 py-3.5 text-center">
                <Link href="/paket#perbandingan" className="inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-tech-600 hover:underline">
                  Lihat semua paket & perbandingan lengkap
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= 3 LANGKAH ================= */}
      <section className="section-alt border-y border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="Cara berlangganan"
            title="Tiga Langkah Menuju Internet Rumah Anda."
            desc="Prosesnya sederhana: mulai dari alamat, pilih paket, lalu pengajuan dan pemasangan mengikuti proses resmi penyedia layanan."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div className="card relative h-full p-6">
                  <span className="absolute -top-4 left-6 grid size-9 place-items-center rounded-xl bg-gradient-to-br from-tech-600 to-fiber-600 text-[16px] font-extrabold text-white shadow-[0_10px_24px_-8px_rgba(29,111,224,0.6)]">
                    {s.n}
                  </span>
                  <h3 className="mt-4 text-[15.5px] font-extrabold tracking-wide text-navy-900">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-navy-100 bg-white px-5 py-4 text-[13.5px] leading-relaxed text-navy-600">
            <strong className="text-navy-800">Catatan:</strong> Instalasi XL HOME Fiber dilakukan oleh pihak yang
            ditunjuk oleh XLSMART. XL HOME Lite menggunakan modem LTE dengan cara penggunaan plug-and-play setelah
            aktivasi.
          </div>
          <div className="mt-6 text-center">
            <Link href="/cara-berlangganan" className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-tech-600 hover:underline">
              Lihat detail cara berlangganan
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= LOKAL GARUT ================= */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Wilayah pelayanan informasi"
          title="Melayani Informasi di Kabupaten Garut."
          desc="GarutNet membantu warga Kabupaten Garut mengenali pilihan internet rumah XL HOME dan mengajukan pemeriksaan ketersediaan jaringan berdasarkan alamat — bukan sekadar nama kecamatan."
        />
        <div className="flex flex-wrap justify-center gap-2.5">
          {LOCALITIES.map((l) => (
            <Link
              key={l.slug}
              href={`/internet-rumah-${l.slug}`}
              className="chip transition hover:border-tech-400 hover:bg-tech-500 hover:text-white"
            >
              <MapPin size={13} />
              {l.name}
            </Link>
          ))}
        </div>
        <div className="mt-7 text-center">
          <Link
            href="/internet-rumah-garut"
            className="btn-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold"
          >
            Jelajahi Internet Rumah di Garut
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-[13.5px] leading-relaxed text-amber-800">
          <strong>Penting:</strong> GarutNet tidak mengklaim seluruh kecamatan sudah terjangkau jaringan XL HOME.
          Ketersediaan fiber maupun Lite diperiksa per alamat melalui proses resmi.
        </div>
      </section>

      {/* ================= FAQ PREVIEW ================= */}
      <section className="section-alt border-y border-navy-100/70">
        <div className="mx-auto max-w-4xl px-5 py-16 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="FAQ"
            title="Pertanyaan yang Sering Ditanyakan."
            desc="Hal-hal paling umum seputar GarutNet, produk XL HOME, dan proses pendaftaran."
          />
          <FaqAccordion items={FAQS.slice(0, 5)} defaultOpen={0} />
          <div className="mt-6 text-center">
            <Link href="/faq" className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-tech-600 hover:underline">
              Lihat semua 14 pertanyaan
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= KENAPA GARUTNET ================= */}
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.4)]">
              <Image
                src="/img/visual-keluarga.jpg"
                alt="Keluarga Indonesia menikmati aktivitas digital di rumah"
                width={1200}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Satu rumah, satu koneksi"
              title="Satu Rumah, Banyak Aktivitas, Satu Koneksi."
              desc="Pagi digunakan untuk bekerja. Siang untuk belajar. Sore untuk menonton hiburan. Malam untuk bermain game dan terhubung dengan keluarga. Internet kini menjadi bagian penting kehidupan rumah tangga."
            />
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {["Video conference", "Online learning", "Streaming", "Browsing", "Game online", "CCTV & smart home"].map((a) => (
                <li key={a} className="flex items-center gap-2 text-[14.5px] font-semibold text-navy-700">
                  <CheckCircle2 size={17} className="shrink-0 text-fiber-600" />
                  {a}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link href="/rumah" className="btn-blue inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold">
                TEMUKAN PAKET INTERNET KELUARGA
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <CtaBand
        title="Kirim Alamat Anda Hari Ini."
        desc="Tim GarutNet siap membantu proses pengecekan ketersediaan jaringan XL HOME di alamat rumah atau tempat usaha Anda."
      />

    </>
  );
}
