import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { setSetting, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

const ALLOWED = new Set(["wa_number", "wa_display", "email", "hours"]);

export async function PATCH(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Tidak berwenang." }, { status: 401 });
  }
  try {
    const body = (await req.json()) as Record<string, string>;
    for (const [k, v] of Object.entries(body)) {
      if (!ALLOWED.has(k)) continue;
      setSetting(k, String(v).trim().slice(0, 120));
    }
    return NextResponse.json({ ok: true, settings: getSettings() });
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }
}
