import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export const dynamic = "force-dynamic";

const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const nama = clean(body.nama, 120);
    const wa = clean(body.wa, 20).replace(/[^\d+\-]/g, "");
    const kecamatan = clean(body.kecamatan, 80);
    const desa = clean(body.desa, 80);
    const alamatJalan = clean(body.alamat_jalan, 200);
    const patokan = clean(body.patokan, 200);
    const jenisBangunan = clean(body.jenis_bangunan, 30);
    const produkMinat = clean(body.produk_minat, 60);
    const paketMinat = clean(body.paket_minat, 80);
    const catatan = clean(body.catatan, 500);

    if (!nama || nama.length < 2) {
      return NextResponse.json({ ok: false, error: "Nama lengkap wajib diisi." }, { status: 400 });
    }
    if (!wa || wa.replace(/\D/g, "").length < 9) {
      return NextResponse.json({ ok: false, error: "Nomor WhatsApp tidak valid." }, { status: 400 });
    }
    if (!kecamatan || !desa || !alamatJalan || !patokan) {
      return NextResponse.json({ ok: false, error: "Alamat pemasangan wajib dilengkapi." }, { status: 400 });
    }
    if (!produkMinat) {
      return NextResponse.json({ ok: false, error: "Pilih produk yang diminati." }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      `INSERT INTO leads (nama, wa, kecamatan, desa, alamat_jalan, patokan, jenis_bangunan, produk_minat, paket_minat, catatan, sumber)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(nama, wa, kecamatan, desa, alamatJalan, patokan, jenisBangunan, produkMinat, paketMinat, catatan, "Form Cek Coverage");

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[api/coverage]", e);
    return NextResponse.json({ ok: false, error: "Server sedang mengalami gangguan. Coba lagi." }, { status: 500 });
  }
}
