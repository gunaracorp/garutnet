import type { Metadata } from "next";
import { MessageCircle, Mail, MapPin, Globe, Clock } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hubungi GarutNet — Bantuan Pemilihan Paket & Cek Ketersediaan",
  description:
    "Butuh bantuan memilih paket internet XL HOME di Garut? Hubungi GarutNet melalui WhatsApp untuk pengecekan ketersediaan layanan di rumah atau tempat usaha Anda.",
  alternates: { canonical: "/kontak" },
};

export default function KontakPage() {
  return (
    <>
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">Hubungi Kami</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Hubungi <span className="text-gradient">GarutNet</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            Butuh bantuan memilih paket internet? Ingin memeriksa ketersediaan layanan di rumah atau tempat usaha?
            Silakan hubungi kami.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* WhatsApp utama */}
          <Reveal>
            <div className="flex h-full flex-col rounded-3xl bg-[#25D366] p-8 text-white shadow-[0_28px_60px_-24px_rgba(37,211,102,0.65)]">
              <MessageCircle size={34} />
              <h2 className="mt-4 text-[22px] font-extrabold">CHAT VIA WHATSAPP</h2>
              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-white/90">
                Cara tercepat menghubungi kami. Kirim alamat Anda beserta pertanyaan — tim GarutNet membantu pengecekan
                lokasi, penjelasan paket, dan proses pendaftaran.
              </p>
              <div className="mt-6 rounded-2xl bg-white/15 px-5 py-4 text-[14px] font-bold">
                WhatsApp: {SITE.waDisplay}
              </div>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-[15px] font-extrabold text-[#128C7E] transition hover:bg-white/90"
              >
                <MessageCircle size={19} />
                MULAI CHAT SEKARANG
              </a>
            </div>
          </Reveal>

          {/* Kontak lain */}
          <div className="space-y-5">
            <Reveal delay={80}>
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-tech-500/10 text-tech-600">
                    <Globe size={21} />
                  </span>
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-navy-400">Website</div>
                    <div className="text-[15.5px] font-extrabold text-navy-900">{SITE.domain}</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-tech-500/10 text-tech-600">
                    <Mail size={21} />
                  </span>
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-navy-400">Email</div>
                    <a href={`mailto:${SITE.email}`} className="text-[15.5px] font-extrabold text-navy-900 hover:text-tech-600">
                      {SITE.email}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-fiber-500/10 text-fiber-600">
                    <MapPin size={21} />
                  </span>
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-navy-400">
                      Wilayah pelayanan informasi
                    </div>
                    <div className="text-[15.5px] font-extrabold text-navy-900">{SITE.region}</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={260}>
              <div className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-xl bg-fiber-500/10 text-fiber-600">
                    <Clock size={21} />
                  </span>
                  <div>
                    <div className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-navy-400">Jam pelayanan</div>
                    <div className="text-[15.5px] font-extrabold text-navy-900">
                      {SITE.hours || "Akan diinformasikan setelah ditetapkan pengelola"}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <p className="mt-8 rounded-2xl border border-navy-100 bg-navy-50 px-5 py-4 text-[13px] leading-relaxed text-navy-500">
          Catatan: GarutNet melayani informasi dan bantuan permintaan pendaftaran untuk wilayah Kabupaten Garut. Untuk
          gangguan layanan pelanggan aktif, gunakan pusat bantuan resmi XL HOME sesuai nomor pelanggan Anda.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
