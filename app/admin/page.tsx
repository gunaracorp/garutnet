import type { Metadata } from "next";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";
import { isAdmin } from "@/lib/auth";
import { listLeads, getPriceOverrides, getSettings, getPriceUpdated } from "@/lib/db";
import { getFiberPackages, getLiteStarters, getLiteRefills, getBizPackages } from "@/lib/pricing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard Admin GarutNet",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authorized = await isAdmin();
  if (!authorized) {
    return <AdminLogin />;
  }

  // node:sqlite bisa mengembalikan objek dengan prototype khusus —
  // serialisasi eksplisit agar aman dikirim ke Client Component.
  const leads: Parameters<typeof AdminDashboard>[0]["initialLeads"] = JSON.parse(
    JSON.stringify(listLeads())
  );
  const settings = getSettings();
  const priceUpdated = getPriceUpdated();

  const fiber = getFiberPackages();
  const liteStarters = getLiteStarters();
  const liteRefills = getLiteRefills();
  const biz = getBizPackages();

  const packages = [
    ...fiber.map((f) => ({
      slug: f.slug,
      kategori: "fiber",
      nama: `Fiber ${f.speed}`,
      labelHarga1: "Harga Promo (bln)",
      labelHarga2: "Harga Normal (bln)",
      harga1: f.pricePromo,
      harga2: f.priceNormal,
    })),
    ...liteStarters.map((s) => ({
      slug: s.slug,
      kategori: "lite_starter",
      nama: `Starter ${s.name}`,
      labelHarga1: "Harga Aktivasi",
      harga1: s.price,
    })),
    ...liteRefills.map((r) => ({
      slug: r.slug,
      kategori: "lite_refill",
      nama: `Isi Ulang ${r.name}`,
      labelHarga1: "Harga Isi Ulang",
      harga1: r.price,
    })),
    ...biz.map((b) => ({
      slug: b.slug,
      kategori: "biz",
      nama: `BIZ ${b.name}`,
      labelHarga1: "Harga Promo (bln)",
      labelHarga2: "Harga Reguler (bln)",
      harga1: b.pricePromo,
      harga2: b.priceRegular,
    })),
  ];

  return (
    <AdminDashboard
      initialLeads={leads}
      packages={packages}
      priceUpdated={priceUpdated}
      settings={settings}
    />
  );
}
