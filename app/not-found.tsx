import Link from "next/link";
import { Compass, Radar } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <span className="grid size-16 place-items-center rounded-3xl bg-navy-50 text-tech-600">
        <Compass size={30} />
      </span>
      <h1 className="mt-6 text-[30px] font-extrabold tracking-tight text-navy-900">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-navy-600">
        Alamat halaman yang Anda tuju tidak tersedia atau sudah dipindah. Coba mulai dari beranda, atau langsung cek
        ketersediaan internet di alamat Anda.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-outline rounded-full px-6 py-3 text-[14px] font-bold">
          Ke Beranda
        </Link>
        <Link href="/coverage" className="btn-primary flex items-center gap-2 rounded-full px-6 py-3 text-[14px] font-bold">
          <Radar size={17} />
          Cek Coverage
        </Link>
      </div>
    </div>
  );
}
