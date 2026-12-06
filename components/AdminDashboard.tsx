"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Users,
  Wallet,
  Settings,
  MessageCircle,
  Trash2,
  Save,
  Loader2,
  Search,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { CRM_STATUSES, statusTone, formatRp } from "@/lib/site";
import type { Lead } from "@/lib/db";

type AdminPkg = {
  slug: string;
  kategori: string;
  nama: string;
  labelHarga1: string;
  labelHarga2?: string;
  harga1: number;
  harga2?: number;
};

type SettingsMap = Record<string, string>;

export default function AdminDashboard({
  initialLeads,
  packages,
  priceUpdated,
  settings,
}: {
  initialLeads: Lead[];
  packages: AdminPkg[];
  priceUpdated: string;
  settings: SettingsMap;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"leads" | "harga" | "pengaturan">("leads");
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [filter, setFilter] = useState<string>("semua");
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // Harga
  const [priceDraft, setPriceDraft] = useState<Record<string, { h1: string; h2: string }>>(() =>
    Object.fromEntries(
      packages.map((p) => [
        p.slug,
        { h1: String(p.harga1), h2: p.harga2 !== undefined ? String(p.harga2) : "" },
      ])
    )
  );
  const [savingPrice, setSavingPrice] = useState(false);
  const [updatedDate, setUpdatedDate] = useState(priceUpdated);

  // Pengaturan
  const [setDraft, setSetDraft] = useState<SettingsMap>({
    wa_number: settings.wa_number ?? "",
    wa_display: settings.wa_display ?? "",
    email: settings.email ?? "",
    hours: settings.hours ?? "",
  });
  const [savingSet, setSavingSet] = useState(false);

  const filtered = useMemo(() => {
    let rows = leads;
    if (filter !== "semua") rows = rows.filter((l) => l.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (l) =>
          l.nama.toLowerCase().includes(q) ||
          l.wa.includes(q) ||
          (l.kecamatan ?? "").toLowerCase().includes(q) ||
          (l.desa ?? "").toLowerCase().includes(q)
      );
    }
    return rows;
  }, [leads, filter, search]);

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    for (const l of leads) m[l.status] = (m[l.status] ?? 0) + 1;
    return m;
  }, [leads]);

  async function updateStatus(id: number, status: string) {
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error();
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      setNotice({ kind: "ok", text: `Status lead #${id} diperbarui menjadi "${status}".` });
    } catch {
      setNotice({ kind: "err", text: "Gagal memperbarui status." });
    } finally {
      setBusyId(null);
    }
  }

  async function removeLead(id: number) {
    if (!confirm(`Hapus lead #${id}? Tindakan ini permanen.`)) return;
    setBusyId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error();
      setLeads((prev) => prev.filter((l) => l.id !== id));
      setNotice({ kind: "ok", text: `Lead #${id} dihapus.` });
    } catch {
      setNotice({ kind: "err", text: "Gagal menghapus lead." });
    } finally {
      setBusyId(null);
    }
  }

  async function savePrices() {
    setSavingPrice(true);
    setNotice(null);
    try {
      const edits = packages.map((p) => ({
        slug: p.slug,
        pricePromo: priceDraft[p.slug]?.h1 === "" ? null : Number(priceDraft[p.slug]?.h1),
        priceNormal: p.harga2 === undefined ? undefined : priceDraft[p.slug]?.h2 === "" ? null : Number(priceDraft[p.slug]?.h2),
      }));
      const res = await fetch("/api/admin/packages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ edits }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Gagal menyimpan.");
      const now = new Date();
      const tgl = now.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
      setUpdatedDate(tgl);
      setNotice({ kind: "ok", text: `Harga tersimpan. Tanggal pembaruan harga sekarang: ${tgl}. Halaman paket langsung menampilkan harga baru.` });
    } catch (e) {
      setNotice({ kind: "err", text: e instanceof Error ? e.message : "Gagal menyimpan harga." });
    } finally {
      setSavingPrice(false);
    }
  }

  async function saveSettings() {
    setSavingSet(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(setDraft),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Gagal menyimpan.");
      setNotice({ kind: "ok", text: "Pengaturan kontak tersimpan. Kolom kosong = tampilkan nilai bawaan." });
    } catch (e) {
      setNotice({ kind: "err", text: e instanceof Error ? e.message : "Gagal menyimpan pengaturan." });
    } finally {
      setSavingSet(false);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  const CAT_LABEL: Record<string, string> = {
    fiber: "XL HOME Fiber (per bulan)",
    lite_starter: "XL HOME Lite — Starter (aktivasi)",
    lite_refill: "XL HOME Lite — Isi Ulang",
    biz: "XL HOME BIZ (per bulan)",
  };

  const groups = useMemo(() => {
    const g: Record<string, AdminPkg[]> = {};
    for (const p of packages) {
      (g[p.kategori] ??= []).push(p);
    }
    return g;
  }, [packages]);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-tight text-navy-900">Dashboard CRM GarutNet</h1>
          <p className="mt-1 text-[13.5px] text-navy-500">
            Leads, harga paket, dan pengaturan kanal. Tanggal pembaruan harga saat ini: <strong>{updatedDate}</strong>.
          </p>
        </div>
        <button onClick={logout} className="btn-outline flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-bold">
          <LogOut size={16} />
          Keluar
        </button>
      </div>

      {notice && (
        <div
          className={`mt-5 flex items-start gap-2 rounded-xl border px-4 py-3 text-[13.5px] ${
            notice.kind === "ok" ? "border-fiber-500/40 bg-fiber-500/10 text-fiber-700" : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {notice.kind === "ok" ? <CheckCircle2 size={17} className="mt-0.5 shrink-0" /> : <AlertTriangle size={17} className="mt-0.5 shrink-0" />}
          {notice.text}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: "leads", label: "Leads CRM", icon: Users, count: leads.length },
          { id: "harga", label: "Harga Paket", icon: Wallet, count: packages.length },
          { id: "pengaturan", label: "Pengaturan", icon: Settings, count: null },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as typeof tab)}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold transition ${
              tab === t.id ? "bg-navy-950 text-white" : "border border-navy-100 bg-white text-navy-600 hover:bg-navy-50"
            }`}
          >
            <t.icon size={16} />
            {t.label}
            {t.count !== null && (
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${tab === t.id ? "bg-white/20" : "bg-navy-50 text-navy-600"}`}>
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ================= LEADS ================= */}
      {tab === "leads" && (
        <div className="mt-6">
          {/* Pipeline status chips */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter("semua")}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition ${
                filter === "semua" ? "bg-navy-950 text-white" : "border border-navy-100 bg-white text-navy-600 hover:bg-navy-50"
              }`}
            >
              Semua ({leads.length})
            </button>
            {CRM_STATUSES.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition ${
                  filter === s ? "bg-navy-950 text-white" : "border border-navy-100 bg-white text-navy-600 hover:bg-navy-50"
                }`}
              >
                {s} {counts[s] ? `(${counts[s]})` : ""}
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-navy-100 bg-white px-4 py-2.5">
            <Search size={17} className="shrink-0 text-navy-400" />
            <input
              className="w-full bg-transparent text-[14px] outline-none placeholder:text-navy-300"
              placeholder="Cari nama, nomor WA, kecamatan, desa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-navy-200 p-12 text-center">
              <Users size={36} className="mx-auto text-navy-300" />
              <p className="mt-3 text-[15px] font-bold text-navy-700">Belum ada lead yang cocok.</p>
              <p className="mt-1 text-[13px] text-navy-500">
                Lead baru masuk otomatis saat ada yang mengisi Form Cek Coverage di /coverage.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {filtered.map((l) => (
                <div key={l.id} className="card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15.5px] font-extrabold text-navy-900">#{l.id} · {l.nama}</span>
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11.5px] font-extrabold ${statusTone(l.status)}`}>
                          {l.status}
                        </span>
                        <span className="chip text-[11px]">{l.sumber}</span>
                      </div>
                      <div className="mt-2 grid gap-x-6 gap-y-1 text-[13.5px] text-navy-600 sm:grid-cols-2">
                        <div>
                          <strong>WA:</strong> {l.wa}
                        </div>
                        <div>
                          <strong>Bangunan:</strong> {l.jenis_bangunan ?? "-"}
                        </div>
                        <div>
                          <strong>Lokasi:</strong> {l.kecamatan ?? "-"}, {l.desa ?? "-"}
                        </div>
                        <div>
                          <strong>Jalan:</strong> {l.alamat_jalan ?? "-"}
                        </div>
                        <div>
                          <strong>Patokan:</strong> {l.patokan ?? "-"}
                        </div>
                        <div>
                          <strong>Produk:</strong> {l.produk_minat ?? "-"}
                          {l.paket_minat ? <> · <strong>Paket:</strong> {l.paket_minat}</> : null}
                        </div>
                        {l.catatan && (
                          <div className="sm:col-span-2">
                            <strong>Catatan:</strong> {l.catatan}
                          </div>
                        )}
                      </div>
                      <div className="mt-2 text-[12px] font-semibold text-navy-400">
                        Masuk: {l.created_at} {l.updated_at ? `· Diperbarui: ${l.updated_at}` : ""}
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col gap-2">
                      <a
                        href={`https://wa.me/${l.wa.replace(/[^\d]/g, "").replace(/^0/, "62")}?text=${encodeURIComponent(
                          `Halo ${l.nama}, saya dari GarutNet menindaklanjuti permintaan cek coverage XL HOME Anda di ${l.kecamatan ?? ""}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 text-[13px] font-extrabold text-white transition hover:brightness-105"
                      >
                        <MessageCircle size={15} />
                        Hubungi
                      </a>
                      <button
                        onClick={() => removeLead(l.id)}
                        disabled={busyId === l.id}
                        className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-extrabold text-rose-600 transition hover:bg-rose-100 disabled:opacity-50"
                      >
                        <Trash2 size={15} />
                        Hapus
                      </button>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-navy-100 pt-3">
                    <label className="text-[12px] font-extrabold uppercase tracking-wider text-navy-400">
                      Status CRM (13 tahap)
                    </label>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {CRM_STATUSES.map((s) => {
                        const active = l.status === s;
                        return (
                          <button
                            key={s}
                            onClick={() => updateStatus(l.id, s)}
                            disabled={active || busyId === l.id}
                            className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition ${
                              active
                                ? "bg-fiber-600 text-white"
                                : "border border-navy-100 bg-white text-navy-600 hover:border-tech-400 hover:text-tech-600"
                            } disabled:cursor-default`}
                          >
                            {s}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= HARGA ================= */}
      {tab === "harga" && (
        <div className="mt-6">
          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-extrabold text-navy-900">Editor Harga Produk XL HOME</h2>
                <p className="mt-1 text-[13px] text-navy-500">
                  Perubahan langsung tampil di halaman paket. Tanggal pembaruan harga di-set otomatis saat menyimpan.
                </p>
              </div>
              <button
                onClick={savePrices}
                disabled={savingPrice}
                className="btn-primary flex items-center gap-2 rounded-xl px-5 py-3 text-[14px] font-extrabold disabled:opacity-60"
              >
                {savingPrice ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}
                Simpan Semua Harga
              </button>
            </div>

            {Object.entries(groups).map(([kat, rows]) => (
              <div key={kat} className="mt-6">
                <div className="text-[12.5px] font-extrabold uppercase tracking-wider text-navy-500">{CAT_LABEL[kat] ?? kat}</div>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-[14px]">
                    <thead>
                      <tr className="border-b border-navy-100 text-[11.5px] uppercase tracking-wider text-navy-500">
                        <th className="py-2.5 pr-4 font-extrabold">Paket</th>
                        <th className="py-2.5 pr-4 font-extrabold">{rows[0]?.labelHarga1}</th>
                        {rows[0]?.labelHarga2 && <th className="py-2.5 pr-4 font-extrabold">{rows[0].labelHarga2}</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((p) => (
                        <tr key={p.slug} className="border-b border-navy-100/60 last:border-0">
                          <td className="py-3 pr-4">
                            <div className="font-extrabold text-navy-900">{p.nama}</div>
                            <div className="text-[11.5px] font-semibold text-navy-400">{p.slug}</div>
                          </td>
                          <td className="py-3 pr-4">
                            <input
                              className="input w-40 !py-2"
                              inputMode="numeric"
                              value={priceDraft[p.slug]?.h1 ?? ""}
                              onChange={(e) =>
                                setPriceDraft((d) => ({ ...d, [p.slug]: { ...d[p.slug], h1: e.target.value.replace(/[^\d]/g, "") } }))
                              }
                            />
                            <div className="mt-1 text-[11.5px] font-semibold text-navy-400">{formatRp(Number(priceDraft[p.slug]?.h1 || 0))}</div>
                          </td>
                          {p.harga2 !== undefined && (
                            <td className="py-3 pr-4">
                              <input
                                className="input w-40 !py-2"
                                inputMode="numeric"
                                value={priceDraft[p.slug]?.h2 ?? ""}
                                onChange={(e) =>
                                  setPriceDraft((d) => ({ ...d, [p.slug]: { ...d[p.slug], h2: e.target.value.replace(/[^\d]/g, "") } }))
                                }
                              />
                              <div className="mt-1 text-[11.5px] font-semibold text-navy-400">{formatRp(Number(priceDraft[p.slug]?.h2 || 0))}</div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            <p className="mt-6 rounded-xl border border-navy-100 bg-navy-50 px-4 py-3 text-[12.5px] leading-relaxed text-navy-500">
              Harga normal di kolom kedua digunakan untuk coret harga promo. Harga Fiber yang tampil di halaman publik
              adalah promo + harga setelah PPN yang dihitung dari promo (promo × 1,11). Untuk mengubah harga setelah
              PPN, ubah harga promo lalu verifikasi ke kanal resmi.
            </p>
          </div>
        </div>
      )}

      {/* ================= PENGATURAN ================= */}
      {tab === "pengaturan" && (
        <div className="mt-6">
          <div className="card max-w-2xl p-6">
            <h2 className="text-[17px] font-extrabold text-navy-900">Pengaturan Kontak & Pelayanan</h2>
            <p className="mt-1 text-[13px] text-navy-500">
              Nomor WA resmi GarutNet, email, dan jam pelayanan. Kolom yang dibiarkan kosong akan menampilkan nilai
              bawaan (WA placeholder 0812-3456-7890 — WAJIB diganti sebelum go-live).
            </p>
            <div className="mt-5 space-y-4">
              <div>
                <label className="label">Nomor WA (format internasional tanpa +)</label>
                <input
                  className="input"
                  value={setDraft.wa_number}
                  onChange={(e) => setSetDraft((d) => ({ ...d, wa_number: e.target.value.replace(/[^\d]/g, "") }))}
                  placeholder="628xxxxxxxxxx"
                />
              </div>
              <div>
                <label className="label">Nomor WA (tampilan)</label>
                <input
                  className="input"
                  value={setDraft.wa_display}
                  onChange={(e) => setSetDraft((d) => ({ ...d, wa_display: e.target.value }))}
                  placeholder="08xx-xxxx-xxxx"
                />
              </div>
              <div>
                <label className="label">Email resmi</label>
                <input
                  className="input"
                  value={setDraft.email}
                  onChange={(e) => setSetDraft((d) => ({ ...d, email: e.target.value }))}
                  placeholder="halo@garutnet.web.id"
                />
              </div>
              <div>
                <label className="label">Jam pelayanan (kosongkan jika belum ditetapkan)</label>
                <input
                  className="input"
                  value={setDraft.hours}
                  onChange={(e) => setSetDraft((d) => ({ ...d, hours: e.target.value }))}
                  placeholder="Mis. Senin–Sabtu, 08.00–20.00 WIB"
                />
              </div>
              <button
                onClick={saveSettings}
                disabled={savingSet}
                className="btn-primary flex items-center gap-2 rounded-xl px-5 py-3 text-[14px] font-extrabold disabled:opacity-60"
              >
                {savingSet ? <Loader2 size={17} className="animate-spin" /> : <Save size={17} />}
                Simpan Pengaturan
              </button>
            </div>
          </div>

          <div className="mt-5 max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-5 text-[13px] leading-relaxed text-amber-800">
            <strong>Prinsip keamanan data:</strong> dashboard ini TIDAK menyimpan NIK, foto KTP, password akun, atau
            data pembayaran sensitif. Dokumen identitas calon pelanggan diserahkan melalui saluran resmi penyedia
            layanan.
          </div>
        </div>
      )}
    </div>
  );
}
