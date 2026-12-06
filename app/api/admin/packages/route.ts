import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { applyPriceEdits, type PriceEdit } from "@/lib/pricing";
import { FIBER_PACKAGES, LITE_STARTERS, LITE_REFILLS, BIZ_PACKAGES } from "@/lib/xlhome";

export const dynamic = "force-dynamic";

const VALID_SLUGS = new Set([
  ...FIBER_PACKAGES.map((p) => p.slug),
  ...LITE_STARTERS.map((p) => p.slug),
  ...LITE_REFILLS.map((p) => p.slug),
  ...BIZ_PACKAGES.map((p) => p.slug),
]);

export async function PATCH(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Tidak berwenang." }, { status: 401 });
  }
  try {
    const { edits } = (await req.json()) as { edits?: PriceEdit[] };
    if (!Array.isArray(edits) || edits.length === 0) {
      return NextResponse.json({ ok: false, error: "Tidak ada perubahan harga." }, { status: 400 });
    }
    for (const e of edits) {
      if (!VALID_SLUGS.has(e.slug)) {
        return NextResponse.json({ ok: false, error: `Slug tidak dikenal: ${e.slug}` }, { status: 400 });
      }
      const promo = e.pricePromo === null || e.pricePromo === undefined ? null : Math.max(0, Math.round(Number(e.pricePromo)));
      const normal = e.priceNormal === null || e.priceNormal === undefined ? null : Math.max(0, Math.round(Number(e.priceNormal)));
      if (promo !== null && Number.isNaN(promo)) {
        return NextResponse.json({ ok: false, error: `Harga promo tidak valid: ${e.slug}` }, { status: 400 });
      }
      if (normal !== null && Number.isNaN(normal)) {
        return NextResponse.json({ ok: false, error: `Harga normal tidak valid: ${e.slug}` }, { status: 400 });
      }
      applyPriceEdits([{ slug: e.slug, pricePromo: promo, priceNormal: normal }]);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }
}
