import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

let _db: DatabaseSync | null = null;

export function getDb(): DatabaseSync {
  if (_db) return _db;
  const dir = path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  _db = new DatabaseSync(path.join(dir, "garutnet.db"));
  _db.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nama TEXT NOT NULL,
      wa TEXT NOT NULL,
      kecamatan TEXT,
      desa TEXT,
      alamat_jalan TEXT,
      patokan TEXT,
      jenis_bangunan TEXT,
      produk_minat TEXT,
      paket_minat TEXT,
      catatan TEXT,
      sumber TEXT NOT NULL DEFAULT 'Form Cek Coverage',
      status TEXT NOT NULL DEFAULT 'Lead Baru',
      created_at TEXT NOT NULL DEFAULT (datetime('now','localtime')),
      updated_at TEXT
    );
    CREATE TABLE IF NOT EXISTS price_overrides (
      slug TEXT PRIMARY KEY,
      price_promo INTEGER,
      price_normal INTEGER,
      updated_at TEXT
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);
  return _db;
}

export type Lead = {
  id: number;
  nama: string;
  wa: string;
  kecamatan: string | null;
  desa: string | null;
  alamat_jalan: string | null;
  patokan: string | null;
  jenis_bangunan: string | null;
  produk_minat: string | null;
  paket_minat: string | null;
  catatan: string | null;
  sumber: string;
  status: string;
  created_at: string;
  updated_at: string | null;
};

export function listLeads(): Lead[] {
  const db = getDb();
  return db.prepare("SELECT * FROM leads ORDER BY id DESC").all() as unknown as Lead[];
}

export function updateLeadStatus(id: number, status: string): void {
  const db = getDb();
  db.prepare("UPDATE leads SET status = ?, updated_at = datetime('now','localtime') WHERE id = ?").run(status, id);
}

export function deleteLead(id: number): void {
  const db = getDb();
  db.prepare("DELETE FROM leads WHERE id = ?").run(id);
}

export function getPriceOverrides(): Record<string, { pricePromo: number | null; priceNormal: number | null; updatedAt: string | null }> {
  const db = getDb();
  const rows = db.prepare("SELECT slug, price_promo, price_normal, updated_at FROM price_overrides").all() as unknown as {
    slug: string;
    price_promo: number | null;
    price_normal: number | null;
    updated_at: string | null;
  }[];
  const map: Record<string, { pricePromo: number | null; priceNormal: number | null; updatedAt: string | null }> = {};
  for (const r of rows) {
    map[r.slug] = { pricePromo: r.price_promo, priceNormal: r.price_normal, updatedAt: r.updated_at };
  }
  return map;
}

export function upsertPriceOverride(slug: string, pricePromo: number | null, priceNormal: number | null): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO price_overrides (slug, price_promo, price_normal, updated_at)
     VALUES (?, ?, ?, datetime('now','localtime'))
     ON CONFLICT(slug) DO UPDATE SET price_promo = excluded.price_promo, price_normal = excluded.price_normal, updated_at = excluded.updated_at`
  ).run(slug, pricePromo, priceNormal);
}

export function resetPriceOverride(slug: string): void {
  const db = getDb();
  db.prepare("DELETE FROM price_overrides WHERE slug = ?").run(slug);
}

export function getSettings(): Record<string, string> {
  const db = getDb();
  const rows = db.prepare("SELECT key, value FROM settings").all() as unknown as { key: string; value: string }[];
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

export function setSetting(key: string, value: string): void {
  const db = getDb();
  db.prepare(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`
  ).run(key, value);
}

// ---- DB-backed content config (fallback ke default bila kosong) ----

export function getContactConfig(): { waNumber: string; waDisplay: string; email: string; hours: string } {
  const s = getSettings();
  return {
    waNumber: s.wa_number || "6281234567890",
    waDisplay: s.wa_display || "0812-3456-7890",
    email: s.email || "halo@garutnet.web.id",
    hours: s.hours || "",
  };
}

export function getPriceUpdated(): string {
  const s = getSettings();
  const raw = s.price_updated;
  if (!raw) return "6 Desember 2026";
  // Format dari database: "YYYY-MM-DD HH:MM:SS" → "6 Desember 2026"
  const m = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) {
    const bulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    return `${parseInt(m[3], 10)} ${bulan[parseInt(m[2], 10) - 1]} ${m[1]}`;
  }
  return raw;
}
