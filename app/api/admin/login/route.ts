import { NextResponse } from "next/server";
import { adminConfigured, adminPasscode, adminToken, ADMIN_COOKIE } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    if (!adminConfigured()) {
      return NextResponse.json(
        { ok: false, error: "ADMIN_PASSCODE belum diatur di environment variable server." },
        { status: 503 },
      );
    }
    const { passcode } = (await req.json()) as { passcode?: string };
    if (!passcode || passcode !== adminPasscode()) {
      return NextResponse.json({ ok: false, error: "Passcode salah." }, { status: 401 });
    }
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE, adminToken(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 12, // 12 jam
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }
}
