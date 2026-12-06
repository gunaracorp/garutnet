import Link from "next/link";
import Image from "next/image";
import { Radar, MapPin, CheckCircle2, ArrowRight, AlertTriangle } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import type { Locality, LocBlock } from "@/lib/localities-content";
import { LOCALITIES } from "@/lib/localities-content";

export function LocBlockRenderer({ block }: { block: LocBlock }) {
  if (block.type === "h") {
    return <h2 className="mt-8 text-[19px] font-extrabold tracking-tight text-navy-900">{block.text}</h2>;
  }
  if (block.type === "li") {
    return (
      <li className="flex items-start gap-2.5 text-[15px] leading-relaxed text-navy-600">
        <span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-fiber-500" />
        {block.text}
      </li>
    );
  }
  return <p className="mt-4 text-[15px] leading-relaxed text-navy-600">{block.text}</p>;
}

export default function LocalPage({ loc }: { loc: Locality }) {
  const others = LOCALITIES.filter((l) => l.slug !== loc.slug).slice(0, 6);

  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-18">
          <div>
            <div className="chip mb-4">
              <MapPin size={13} />
              Kecamatan {loc.name} — Kabupaten Garut
            </div>
            <h1 className="text-[30px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[40px]">
              Internet Rumah di {loc.name} — <span className="text-gradient">Temukan Pilihan XL HOME.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-navy-600">{loc.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                <Radar size={17} />
                CEK ALAMAT DI {loc.name.toUpperCase()}
              </Link>
              <Link href="/paket" className="btn-outline flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold">
                LIHAT PAKET
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-navy-100 shadow-[0_36px_80px_-36px_rgba(12,26,51,0.4)]">
              <Image
                src="/img/visual-hero-garut.jpg"
                alt={`Suasana kawasan ${loc.name}, Kabupaten Garut`}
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
        {/* Highlights */}
        <SectionHeading
          eyebrow={`Karakter kawasan ${loc.name}`}
          title={loc.short}
          desc="Tiga hal khas kecamatan ini — dan bagaimana kaitannya dengan kebutuhan internet rumah di wilayah Anda."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {loc.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 80}>
              <div className="card h-full p-6">
                <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-tech-500/12 to-fiber-500/12 text-[14px] font-extrabold text-tech-600">
                  {i + 1}
                </span>
                <h2 className="mt-3.5 text-[16px] font-extrabold leading-snug text-navy-900">{h.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-navy-600">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Body */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {loc.blocks.map((b, i) => (
              <LocBlockRenderer key={i} block={b} />
            ))}
          </div>
          <div className="space-y-5">
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-600" />
                <div>
                  <div className="text-[13.5px] font-extrabold text-amber-800">Catatan jujur soal jangkauan</div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-amber-800">
                    Ketersediaan XL HOME Fiber dan XL HOME Lite di {loc.name} diperiksa berdasarkan alamat — bukan
                    hanya nama kecamatan. GarutNet tidak pernah mengklaim seluruh {loc.name} sudah terjangkau sebelum
                    ada konfirmasi resmi dari penyedia layanan.
                  </p>
                </div>
              </div>
            </div>
            <div className="card p-6">
              <h3 className="text-[15.5px] font-extrabold text-navy-900">Cara mengajukan pengecekan</h3>
              <ol className="mt-3 space-y-2.5">
                {[
                  "Isi form Cek Coverage: kecamatan, desa/kelurahan, jalan, patokan lokasi.",
                  "Pilih produk yang diminati — Fiber, Lite, BIZ, atau minta rekomendasi.",
                  "Tim GarutNet menghubungi Anda untuk proses pemeriksaan ketersediaan.",
                ].map((s, i) => (
                  <li key={s.slice(0, 30)} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-navy-600">
                    <span className="mt-0.5 grid size-5.5 shrink-0 place-items-center rounded-md bg-tech-500/10 text-[11px] font-extrabold text-tech-700">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <Link href="/coverage" className="btn-primary mt-5 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-extrabold">
                <Radar size={16} />
                Ajukan Sekarang
              </Link>
            </div>
            <div className="card p-6">
              <h3 className="text-[15.5px] font-extrabold text-navy-900">Syarat umum pendaftaran</h3>
              <ul className="mt-3 space-y-2">
                {[
                  "Identitas: KTP, SIM, paspor, atau KITAS",
                  "Nomor telepon aktif",
                  "Alamat email aktif",
                  "Alamat pemasangan terverifikasi",
                ].map((s) => (
                  <li key={s.slice(0, 30)} className="flex items-start gap-2 text-[13.5px] text-navy-600">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-fiber-600" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Kecamatan lain */}
        <div className="mt-14">
          <h2 className="text-[19px] font-extrabold text-navy-900">Wilayah lain di Kabupaten Garut</h2>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/internet-rumah-${o.slug}`}
                className="chip transition hover:border-tech-400 hover:bg-tech-500 hover:text-white"
              >
                <MapPin size={13} />
                {o.name}
              </Link>
            ))}
            <Link href="/internet-rumah-garut" className="chip-green transition hover:bg-fiber-500 hover:text-white">
              Semua wilayah
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Cek Alamat Anda di ${loc.name}.`}
        desc="Kirim alamat lengkap rumah atau tempat usaha. Tim GarutNet membantu proses pemeriksaan ketersediaan jaringan XL HOME."
      />
    </>
  );
}
