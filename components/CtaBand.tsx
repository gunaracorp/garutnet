import Link from "next/link";
import { Radar, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export default function CtaBand({
  title = "Siap Memeriksa Alamat Anda?",
  desc = "Kirim alamat rumah atau tempat usaha Anda. Tim GarutNet membantu proses pengecekan ketersediaan jaringan dan pilihan paket.",
}: {
  title?: string;
  desc?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-navy-950 px-7 py-12 text-center sm:px-12">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(40rem 20rem at 85% -10%, rgba(16,185,129,0.22), transparent 60%), radial-gradient(36rem 18rem at 5% 110%, rgba(29,111,224,0.25), transparent 60%)",
          }}
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-[24px] font-extrabold leading-tight text-white sm:text-[30px]">{title}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-300">{desc}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/coverage"
              className="btn-primary flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold"
            >
              <Radar size={18} />
              CEK KETERSEDIAAN INTERNET
            </Link>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-[15px] font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              <MessageCircle size={18} />
              Konsultasi WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
