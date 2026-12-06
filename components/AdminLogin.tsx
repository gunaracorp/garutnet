"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LockKeyhole, Loader2, AlertTriangle } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [passcode, setPasscode] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Login gagal.");
      router.refresh();
    } catch (e2) {
      setErr(e2 instanceof Error ? e2.message : "Login gagal.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-14">
      <div className="card p-8">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-navy-950 text-white">
          <LockKeyhole size={26} />
        </span>
        <h1 className="mt-5 text-center text-[22px] font-extrabold text-navy-900">Dashboard GarutNet</h1>
        <p className="mt-2 text-center text-[13.5px] text-navy-500">
          Masukkan passcode admin untuk mengelola leads CRM, harga paket, dan pengaturan.
        </p>

        {err && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13.5px] text-rose-700">
            <AlertTriangle size={17} className="mt-0.5 shrink-0" />
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="passcode">Passcode admin</label>
            <input
              className="input"
              id="passcode"
              type="password"
              autoFocus
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Masukkan passcode"
            />
          </div>
          <button type="submit" disabled={busy} className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-[15px] font-extrabold disabled:opacity-60">
            {busy ? <Loader2 size={18} className="animate-spin" /> : <LockKeyhole size={18} />}
            MASUK DASHBOARD
          </button>
        </form>
        <p className="mt-4 text-center text-[12px] leading-relaxed text-navy-400">
          Passcode diatur lewat environment variable ADMIN_PASSCODE di server (lihat .env.example).
        </p>
      </div>
    </div>
  );
}
