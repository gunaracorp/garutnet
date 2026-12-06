import { getDb, getPriceOverrides, getPriceUpdated, getContactConfig, upsertPriceOverride, resetPriceOverride } from "./db";
import { FIBER_PACKAGES, LITE_STARTERS, LITE_REFILLS, BIZ_PACKAGES, type FiberPackage, type LiteStarter, type LiteRefill, type BizPackage } from "./xlhome";

export type { FiberPackage, LiteStarter, LiteRefill, BizPackage };

export type PriceEdit = { slug: string; pricePromo: number | null; priceNormal: number | null };

/**
 * Gabungkan katalog statis dengan penimpaan harga dari dashboard admin.
 * Semua harga yang tampil di halaman produk melewati fungsi ini.
 */
export function getFiberPackages(): FiberPackage[] {
  try {
    const o = getPriceOverrides();
    return FIBER_PACKAGES.map((p) => ({
      ...p,
      pricePromo: o[p.slug]?.pricePromo ?? p.pricePromo,
      priceNormal: o[p.slug]?.priceNormal ?? p.priceNormal,
    }));
  } catch {
    return FIBER_PACKAGES;
  }
}

export function getLiteStarters(): LiteStarter[] {
  try {
    const o = getPriceOverrides();
    return LITE_STARTERS.map((p) => ({ ...p, price: o[p.slug]?.pricePromo ?? p.price }));
  } catch {
    return LITE_STARTERS;
  }
}

export function getLiteRefills(): LiteRefill[] {
  try {
    const o = getPriceOverrides();
    return LITE_REFILLS.map((p) => ({ ...p, price: o[p.slug]?.pricePromo ?? p.price }));
  } catch {
    return LITE_REFILLS;
  }
}

export function getBizPackages(): BizPackage[] {
  try {
    const o = getPriceOverrides();
    return BIZ_PACKAGES.map((p) => ({
      ...p,
      pricePromo: o[p.slug]?.pricePromo ?? p.pricePromo,
      priceRegular: o[p.slug]?.priceNormal ?? p.priceRegular,
    }));
  } catch {
    return BIZ_PACKAGES;
  }
}

export function applyPriceEdits(edits: PriceEdit[]): void {
  const db = getDb();
  for (const e of edits) {
    if (e.pricePromo === null && e.priceNormal === null) {
      resetPriceOverride(e.slug);
    } else {
      upsertPriceOverride(e.slug, e.pricePromo, e.priceNormal);
    }
  }
  db.prepare(
    `INSERT INTO settings (key, value) VALUES ('price_updated', datetime('now','localtime'))
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`
  ).run();
}

export { getPriceUpdated, getContactConfig };
