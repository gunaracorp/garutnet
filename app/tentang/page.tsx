import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Target, Eye, HeartHandshake, MapPin, ShieldCheck, Building2 } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tentang GarutNet — Menghubungkan Garut dengan Konektivitas Digital",
  description:
    "GarutNet.web.id hadir untuk mempermudah masyarakat Kabupaten Garut menemukan informasi layanan internet rumah XL HOME: visi, misi, pengelola, dan penyedia layanan.",
  alternates: { canonical: "/tentang" },
};

const MISI = [
  "Membantu masyarakat memperoleh informasi produk internet secara transparan.",
  "Mempermudah calon pelanggan melakukan pengecekan ketersediaan jaringan.",
  "Memberikan rekomendasi paket sesuai kebutuhan rumah dan bisnis.",
  "Membantu proses administrasi pengajuan berlangganan.",
  "Mendukung pertumbuhan ekonomi digital masyarakat Garut.",
  "Mengutamakan pelayanan yang responsif, jujur, dan profesional.",
];

export default function TentangPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">Tentang Kami</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Menghubungkan Garut dengan <span className="text-gradient">Konektivitas Digital.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            GarutNet.web.id hadir untuk mempermudah masyarakat Kabupaten Garut menemukan informasi layanan internet
            rumah dari XL HOME.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[22px] font-extrabold text-navy-900">Cerita di balik GarutNet</h2>
            <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-navy-600">
              <p>
                Kami memahami bahwa mendapatkan internet yang tepat bukan hanya soal kecepatan. Ketersediaan jaringan,
                kebutuhan keluarga, anggaran, dan kemudahan proses pendaftaran juga merupakan hal penting.
              </p>
              <p>
                Karena itu, GarutNet fokus memberikan informasi yang mudah dipahami serta bantuan awal bagi masyarakat
                yang ingin mengajukan layanan: mengenal pilihan produk, memperoleh informasi paket, meminta pemeriksaan
                ketersediaan jaringan, dan mendapatkan bantuan dalam proses pendaftaran.
              </p>
              <p>
                Setiap keluarga memiliki kebutuhan berbeda. Ada yang membutuhkan koneksi fiber untuk bekerja dan
                belajar dari rumah. Ada yang membutuhkan solusi internet tanpa kabel fiber. Ada pula pelaku usaha yang
                memerlukan koneksi untuk mendukung operasional bisnis. Kami percaya konektivitas digital dapat membuka
                lebih banyak kesempatan untuk belajar, bekerja, berwirausaha, dan berkembang.
              </p>
              <p className="font-bold text-navy-900">GarutNet — Garut Makin Nyambung.</p>
            </div>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.4)]">
              <Image
                src="/img/visual-hero-garut.jpg"
                alt="Kawasan permukiman Garut dengan latar pegunungan pada pagi hari"
                width={1920}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Visi & Misi */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-tech-500/10 text-tech-600">
                <Eye size={24} />
              </span>
              <h2 className="mt-4 text-[19px] font-extrabold text-navy-900">Visi</h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-navy-600">
                Menjadi kanal informasi dan pemasaran layanan internet rumah yang terpercaya, mudah dijangkau, dan
                bermanfaat bagi masyarakat Kabupaten Garut.
              </p>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="card h-full p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-fiber-500/10 text-fiber-600">
                <Target size={24} />
              </span>
              <h2 className="mt-4 text-[19px] font-extrabold text-navy-900">Misi</h2>
              <ol className="mt-3 space-y-2">
                {MISI.map((m, i) => (
                  <li key={m.slice(0, 30)} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-navy-600">
                    <span className="mt-0.5 grid size-5.5 shrink-0 place-items-center rounded-md bg-fiber-500/10 text-[11px] font-extrabold text-fiber-700">
                      {i + 1}
                    </span>
                    {m}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* Struktur kelembagaan */}
        <div className="mt-14">
          <h2 className="text-[22px] font-extrabold text-navy-900">Pengelola & Penyedia Layanan</h2>
          <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-navy-600">
            Posisi GarutNet jelas dan transparan: kanal informasi lokal yang membantu proses pendaftaran, dengan produk
            dan layanan resmi dari penyedia berbadan hukum.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-navy-800/10 text-navy-800">
                <Building2 size={22} />
              </span>
              <div className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-navy-400">Pengelola kanal</div>
              <h3 className="mt-1 text-[17px] font-extrabold text-navy-900">{SITE.manager}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600">
                Nama badan hukum ditampilkan sebagai pengelola terencana; status pendirian mengikuti verifikasi dokumen
                resmi.
              </p>
              <p className="mt-2 rounded-xl bg-navy-50 px-4 py-3 text-[12.5px] leading-relaxed text-navy-500">
                GarutNet = brand pemasaran dan layanan informasi lokal. XL HOME = produk internet rumah yang
                dipasarkan (XL HOME Fiber, XL HOME Lite, XL HOME BIZ).
              </p>
            </div>
            <div className="card p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-tech-500/10 text-tech-600">
                <ShieldCheck size={22} />
              </span>
              <div className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-navy-400">Penyedia layanan</div>
              <h3 className="mt-1 text-[17px] font-extrabold text-navy-900">{SITE.provider}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600">
                Penyedia layanan, kontrak berlangganan, instalasi resmi, dan penagihan tetap mengikuti ketentuan
                XLSMART. GarutNet bukan website korporat resmi XL HOME dan tidak menyebut diri sebagai kantor cabang,
                anak perusahaan, atau agen resmi XL tanpa penunjukan tertulis.
              </p>
            </div>
          </div>
        </div>

        {/* Nilai */}
        <div className="mt-14 grid gap-5 sm:grid-cols-3">
          {[
            { icon: HeartHandshake, t: "Transparan", d: "Harga dan ketentuan mengikuti sumber resmi terbaru, dengan tanggal referensi yang jelas." },
            { icon: MapPin, t: "Lokal Garut", d: "Kami tahu konteks Garut — wilayah, karakter permukiman, dan kebutuhan warganya." },
            { icon: ShieldCheck, t: "Bertanggung jawab", d: "Tidak mengklaim coverage tanpa pemeriksaan, tidak menjanjikan kecepatan tanpa ketentuan layanan." },
          ].map((v) => (
            <Reveal key={v.t}>
              <div className="card h-full p-6">
                <v.icon size={22} className="text-fiber-600" />
                <h3 className="mt-3 text-[16px] font-extrabold text-navy-900">{v.t}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/coverage" className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold">
            Mulai Cek Alamat Anda
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
