import Link from "next/link";
import { MessageCircle, Mail, Clock, MapPin } from "lucide-react";
import { SITE, DISCLAIMER } from "@/lib/site";
import { LogoBadge } from "./LogoBadge";

export default function Footer({ contact }: { contact?: { email: string; hours: string; waDisplay: string } }) {
  const email = contact?.email || SITE.email;
  const hours = contact?.hours || "";
  const waDisplay = contact?.waDisplay || SITE.waDisplay;

  return (
    <footer className="border-t border-navy-100 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <LogoBadge size={40} />
              <div className="leading-tight">
                <div className="text-[17px] font-extrabold tracking-tight text-white">
                  Garut<span className="text-fiber-400">Net</span>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">{SITE.domain}</div>
              </div>
            </div>
            <p className="mt-3 text-[15px] font-bold text-fiber-400">{SITE.tagline}</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{SITE.description}</p>
            <p className="mt-3 flex items-start gap-1.5 text-[13px] text-slate-400">
              <MapPin size={15} className="mt-0.5 shrink-0 text-tech-400" />
              Wilayah pelayanan informasi: {SITE.region}
            </p>
          </div>

          {/* Produk */}
          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-slate-500">Produk</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li><Link href="/paket/fiber" className="transition hover:text-fiber-400">XL HOME Fiber</Link></li>
              <li><Link href="/paket/lite" className="transition hover:text-fiber-400">XL HOME Lite</Link></li>
              <li><Link href="/paket/biz" className="transition hover:text-fiber-400">XL HOME BIZ</Link></li>
              <li><Link href="/paket#perbandingan" className="transition hover:text-fiber-400">Perbandingan Produk</Link></li>
              <li><Link href="/internet-rumah-garut" className="transition hover:text-fiber-400">Internet Rumah Garut</Link></li>
            </ul>
          </div>

          {/* Informasi */}
          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-slate-500">Informasi</h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li><Link href="/tentang" className="transition hover:text-fiber-400">Tentang Kami</Link></li>
              <li><Link href="/coverage" className="transition hover:text-fiber-400">Cek Coverage</Link></li>
              <li><Link href="/cara-berlangganan" className="transition hover:text-fiber-400">Cara Berlangganan</Link></li>
              <li><Link href="/faq" className="transition hover:text-fiber-400">FAQ</Link></li>
              <li><Link href="/artikel" className="transition hover:text-fiber-400">Artikel</Link></li>
              <li><Link href="/kebijakan-privasi" className="transition hover:text-fiber-400">Kebijakan Privasi</Link></li>
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h3 className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-slate-500">Bantuan</h3>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li className="flex items-center gap-2">
                <MessageCircle size={16} className="shrink-0 text-fiber-400" />
                <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="transition hover:text-fiber-400">
                  WhatsApp: {waDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="shrink-0 text-tech-400" />
                <a href={`mailto:${email}`} className="transition hover:text-fiber-400">Email: {email}</a>
              </li>
              <li className="flex items-center gap-2">
                <Clock size={16} className="shrink-0 text-tech-400" />
                <span>Jam Operasional: {hours || "Akan diinformasikan"}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pengelola & penyedia layanan */}
        <div className="mt-12 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:grid-cols-2">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-500">Pengelola</div>
            <div className="mt-1.5 text-[14.5px] font-bold text-white">{SITE.manager}</div>
            <div className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
              Ditampilkan sebagai pengelola terencana; status badan hukum mengikuti verifikasi dokumen resmi.
            </div>
          </div>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-slate-500">Penyedia Layanan</div>
            <div className="mt-1.5 text-[14.5px] font-bold text-white">{SITE.provider}</div>
            <div className="mt-1 text-[12.5px] leading-relaxed text-slate-400">
              Penyedia layanan, kontrak berlangganan, instalasi resmi, dan penagihan mengikuti ketentuan XLSMART.
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 rounded-2xl border border-white/10 p-5 text-[12.5px] leading-relaxed text-slate-400">
          {DISCLAIMER}
        </p>

        <div className="mt-8 border-t border-white/10 pt-6 text-center text-[13px] text-slate-500">
          {SITE.copyright}
        </div>
      </div>
    </footer>
  );
}
