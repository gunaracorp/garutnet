"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, MessageCircle, Radar } from "lucide-react";
import { LogoBadge } from "./LogoBadge";

const PAKET_SUB = [
  { href: "/paket/fiber", label: "XL HOME Fiber", desc: "Fiber optik hingga 1 Gbps" },
  { href: "/paket/lite", label: "XL HOME Lite", desc: "4G LTE tanpa kabel fiber" },
  { href: "/paket/biz", label: "XL HOME BIZ", desc: "Solusi internet usaha" },
  { href: "/paket#perbandingan", label: "Perbandingan Produk", desc: "Mana yang paling tepat?" },
];

const PANDUAN_SUB = [
  { href: "/cara-berlangganan", label: "Cara Berlangganan", desc: "3 langkah menuju internet rumah" },
  { href: "/coverage", label: "Cek Coverage", desc: "Periksa alamat pemasangan" },
  { href: "/faq", label: "FAQ", desc: "Pertanyaan yang sering ditanyakan" },
];

const MAIN_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/artikel", label: "Artikel" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDrop(null);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-navy-100 bg-white/90 shadow-[0_10px_36px_-20px_rgba(12,26,51,0.35)] backdrop-blur-lg"
          : "border-transparent bg-white/70 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-3 px-5 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="GarutNet beranda">
          <LogoBadge size={40} pulsing />
          <div className="leading-tight">
            <div className="text-[17px] font-extrabold tracking-tight text-navy-900">
              Garut<span className="text-gradient">Net</span>
            </div>
            <div className="hidden text-[10px] font-bold uppercase tracking-[0.18em] text-navy-500 sm:block">
              Garut Makin Nyambung
            </div>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-0.5 lg:flex">
          <Link
            href="/"
            className={`rounded-full px-3.5 py-2 text-[14px] font-semibold transition ${
              isActive("/") ? "bg-navy-50 text-tech-600" : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
            }`}
          >
            Beranda
          </Link>

          {/* Dropdown Paket */}
          <div className="relative" onMouseEnter={() => setDrop("paket")} onMouseLeave={() => setDrop(null)}>
            <button
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-semibold transition ${
                isActive("/paket") ? "bg-navy-50 text-tech-600" : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
              }`}
              onClick={() => setDrop(drop === "paket" ? null : "paket")}
              aria-expanded={drop === "paket"}
            >
              Paket Internet
              <ChevronDown size={15} className={`transition-transform ${drop === "paket" ? "rotate-180" : ""}`} />
            </button>
            {drop === "paket" && (
              <div className="absolute left-0 top-full w-64 pt-2">
                <div className="card overflow-hidden p-1.5 shadow-[0_24px_48px_-20px_rgba(12,26,51,0.35)]">
                  {PAKET_SUB.map((s) => (
                    <Link key={s.href} href={s.href} className="block rounded-xl px-3.5 py-2.5 transition hover:bg-navy-50">
                      <div className="text-[14px] font-bold text-navy-800">{s.label}</div>
                      <div className="text-[12px] text-navy-500">{s.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dropdown Panduan */}
          <div className="relative" onMouseEnter={() => setDrop("panduan")} onMouseLeave={() => setDrop(null)}>
            <button
              className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-semibold transition ${
                isActive("/panduan") ? "bg-navy-50 text-tech-600" : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
              }`}
              onClick={() => setDrop(drop === "panduan" ? null : "panduan")}
              aria-expanded={drop === "panduan"}
            >
              Panduan
              <ChevronDown size={15} className={`transition-transform ${drop === "panduan" ? "rotate-180" : ""}`} />
            </button>
            {drop === "panduan" && (
              <div className="absolute left-0 top-full w-64 pt-2">
                <div className="card overflow-hidden p-1.5 shadow-[0_24px_48px_-20px_rgba(12,26,51,0.35)]">
                  {PANDUAN_SUB.map((s) => (
                    <Link key={s.href} href={s.href} className="block rounded-xl px-3.5 py-2.5 transition hover:bg-navy-50">
                      <div className="text-[14px] font-bold text-navy-800">{s.label}</div>
                      <div className="text-[12px] text-navy-500">{s.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {MAIN_LINKS.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-3.5 py-2 text-[14px] font-semibold transition ${
                isActive(l.href) ? "bg-navy-50 text-tech-600" : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/coverage" className="btn-primary flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[14px] font-bold">
            <Radar size={16} />
            CEK COVERAGE
          </Link>
          <a
            href="https://wa.me/6281234567890?text=Halo%20GarutNet%2C%20saya%20ingin%20konsultasi%20internet%20XL%20HOME."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] font-bold"
            aria-label="Konsultasi WhatsApp"
          >
            <MessageCircle size={16} />
            <span className="hidden xl:inline">KONSULTASI WHATSAPP</span>
            <span className="xl:hidden">WhatsApp</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="rounded-xl p-2 text-navy-800 transition hover:bg-navy-50 lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-navy-100 bg-white lg:hidden">
          <div className="mx-auto max-w-6xl px-5 py-4">
            {[
              { href: "/", label: "Beranda" },
              { href: "/paket", label: "Paket Internet" },
              { href: "/paket/fiber", label: "— XL HOME Fiber" },
              { href: "/paket/lite", label: "— XL HOME Lite" },
              { href: "/paket/biz", label: "— XL HOME BIZ" },
              { href: "/coverage", label: "Cek Coverage" },
              { href: "/rumah", label: "Internet untuk Rumah" },
              { href: "/bisnis", label: "Internet untuk Bisnis" },
              { href: "/cara-berlangganan", label: "Cara Berlangganan" },
              { href: "/artikel", label: "Artikel & Informasi" },
              { href: "/faq", label: "FAQ" },
              { href: "/tentang", label: "Tentang GarutNet" },
              { href: "/kontak", label: "Hubungi Kami" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`block rounded-xl px-4 py-2.5 text-[15px] font-semibold transition ${
                  l.label.startsWith("—") ? "pl-7 text-navy-600" : "text-navy-800"
                } hover:bg-navy-50`}
              >
                {l.label.startsWith("—") ? l.label.slice(2) : l.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2 px-1">
              <Link href="/coverage" className="btn-primary flex-1 rounded-xl px-4 py-3 text-center text-[14px] font-bold">
                CEK COVERAGE
              </Link>
              <a
                href="https://wa.me/6281234567890?text=Halo%20GarutNet%2C%20saya%20ingin%20konsultasi%20internet%20XL%20HOME."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 rounded-xl px-4 py-3 text-center text-[14px] font-bold"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
