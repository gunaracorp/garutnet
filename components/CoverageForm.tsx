"use client";

import { useState } from "react";
import { Radar, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";
import { BUILDING_TYPES, PRODUCT_INTERESTS } from "@/lib/site";
import { LOCALITIES } from "@/lib/localities-content";

type Status = "idle" | "sending" | "ok" | "error";

export default function CoverageForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errMsg, setErrMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrMsg("");
    const fd = new FormData(e.currentTarget);
    const payload = Object.fromEntries(fd.entries());
    try {
      const res = await fetch("/api/coverage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Terjadi kesalahan");
      setStatus("ok");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setErrMsg(err instanceof Error ? err.message : "Terjadi kesalahan jaringan");
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="card border-fiber-500/40 p-8 text-center shadow-[0_24px_56px_-24px_rgba(16,185,129,0.4)]">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-fiber-500/10 text-fiber-600">
          <CheckCircle2 size={34} />
        </span>
        <h2 className="mt-5 text-[22px] font-extrabold text-navy-900">Terima kasih!</h2>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-navy-600">
          Permintaan pengecekan Anda telah kami terima. Tim GarutNet akan menghubungi Anda untuk membantu proses
          pemeriksaan ketersediaan layanan.
        </p>
        <button
          className="btn-outline mt-6 rounded-full px-6 py-3 text-[14px] font-bold"
          onClick={() => setStatus("idle")}
        >
          Kirim permintaan lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card p-6 sm:p-8" id="form-coverage">
      <h2 className="text-[20px] font-extrabold text-navy-900">Formulir Permintaan Pengecekan</h2>
      <p className="mt-1.5 text-[13.5px] text-navy-500">
        Isi informasi lokasi secara lengkap agar tim kami dapat membantu proses pengecekan.
      </p>

      {status === "error" && (
        <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13.5px] text-rose-700">
          <AlertTriangle size={17} className="mt-0.5 shrink-0" />
          {errMsg}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="nama">1. Nama lengkap *</label>
          <input className="input" id="nama" name="nama" required placeholder="Nama sesuai identitas" />
        </div>
        <div>
          <label className="label" htmlFor="wa">2. Nomor WhatsApp aktif *</label>
          <input className="input" id="wa" name="wa" required inputMode="tel" placeholder="08xxxxxxxxxx" pattern="[0-9+\-\s]{9,17}" />
        </div>
        <div>
          <label className="label" htmlFor="kabupaten">3. Kabupaten/Kota</label>
          <input className="input" id="kabupaten" name="kabupaten" defaultValue="Kabupaten Garut" />
        </div>
        <div>
          <label className="label" htmlFor="kecamatan">4. Kecamatan *</label>
          <select className="input" id="kecamatan" name="kecamatan" required defaultValue="">
            <option value="" disabled>Pilih kecamatan</option>
            {LOCALITIES.map((l) => (
              <option key={l.slug} value={l.name}>{l.name}</option>
            ))}
            <option value="Lainnya di Kabupaten Garut">Lainnya di Kabupaten Garut</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="desa">5. Desa/Kelurahan *</label>
          <input className="input" id="desa" name="desa" required placeholder="Mis. Sukagalih" />
        </div>
        <div>
          <label className="label" htmlFor="alamat">6. Nama jalan / perumahan *</label>
          <input className="input" id="alamat" name="alamat_jalan" required placeholder="Mis. Jl. Raya Cikadu / Perum Azzahra Blok B" />
        </div>
        <div>
          <label className="label" htmlFor="patokan">7. Nomor rumah / patokan lokasi *</label>
          <input className="input" id="patokan" name="patokan" required placeholder="Mis. No. 21, depan masjid" />
        </div>
        <div>
          <label className="label" htmlFor="bangunan">8. Jenis bangunan *</label>
          <select className="input" id="bangunan" name="jenis_bangunan" required defaultValue="Rumah">
            {BUILDING_TYPES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="produk">9. Produk yang diminati *</label>
          <select className="input" id="produk" name="produk_minat" required defaultValue="Belum tahu, mohon rekomendasikan">
            {PRODUCT_INTERESTS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="paket">Paket yang diminati (opsional)</label>
          <input className="input" id="paket" name="paket_minat" placeholder="Mis. XL HOME Fiber 300 Mbps" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="catatan">10. Catatan tambahan</label>
          <textarea className="input" id="catatan" name="catatan" rows={3} placeholder="Mis. rumah pagar hijau, akses dari belakang pasar" />
        </div>
      </div>

      <label className="mt-5 flex items-start gap-3 rounded-xl border border-navy-100 bg-navy-50 px-4 py-3.5 text-[13px] leading-relaxed text-navy-600">
        <input type="checkbox" name="setuju" value="ya" required className="mt-0.5 size-4 accent-[#0b9e6e]" />
        <span>
          Saya menyetujui penggunaan informasi kontak dan lokasi yang saya berikan untuk keperluan pemeriksaan
          ketersediaan layanan dan tindak lanjut permintaan saya melalui GarutNet.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-6 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-[15px] font-extrabold disabled:opacity-60"
      >
        {status === "sending" ? <Loader2 size={19} className="animate-spin" /> : <Radar size={19} />}
        {status === "sending" ? "MENGIRIM..." : "KIRIM PERMINTAAN CEK COVERAGE"}
      </button>
    </form>
  );
}
