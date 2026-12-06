import type { Metadata } from "next";
import Link from "next/link";
import { Radar } from "lucide-react";
import CtaBand from "@/components/CtaBand";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQS, FAQ_LLD } from "@/lib/faq";

export const metadata: Metadata = {
  title: "FAQ GarutNet — Pertanyaan yang Sering Ditanyakan",
  description:
    "Jawaban atas pertanyaan umum seputar GarutNet, produk XL HOME, ketersediaan jaringan, harga, syarat pendaftaran, dan cara menghubungi kami.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LLD) }} />
      <section className="hero-band border-b border-navy-100/70">
        <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8 lg:py-18">
          <div className="chip mb-4">FAQ</div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-tight tracking-tight text-navy-900 sm:text-[42px]">
            Pertanyaan yang <span className="text-gradient">Sering Ditanyakan.</span>
          </h1>
          <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-navy-600">
            14 jawaban singkat seputar GarutNet, produk XL HOME, dan proses pendaftaran. Belum terjawab? Hubungi kami
            lewat WhatsApp.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 lg:px-8">
        <FaqAccordion items={FAQS} defaultOpen={0} />

        <div className="mt-10 flex flex-col items-center gap-3 rounded-3xl border border-navy-100 bg-navy-50 p-8 text-center">
          <p className="text-[15px] font-semibold text-navy-700">Masih ada pertanyaan lain?</p>
          <p className="text-[13.5px] text-navy-500">
            Tim GarutNet siap membantu pengecekan lokasi, penjelasan paket, dan proses pendaftaran.
          </p>
          <Link href="/coverage" className="btn-primary mt-2 flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold">
            <Radar size={17} />
            CEK COVERAGE SEKARANG
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
