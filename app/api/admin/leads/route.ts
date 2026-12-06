import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { listLeads, updateLeadStatus, deleteLead } from "@/lib/db";
import { CRM_STATUSES } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Tidak berwenang." }, { status: 401 });
  }
  return NextResponse.json({ ok: true, leads: listLeads() });
}

export async function PATCH(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Tidak berwenang." }, { status: 401 });
  }
  try {
    const { id, status } = (await req.json()) as { id?: number; status?: string };
    if (!id || typeof id !== "number") {
      return NextResponse.json({ ok: false, error: "ID tidak valid." }, { status: 400 });
    }
    if (!status || !(CRM_STATUSES as readonly string[]).includes(status)) {
      return NextResponse.json({ ok: false, error: "Status tidak valid." }, { status: 400 });
    }
    updateLeadStatus(id, status);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ ok: false, error: "Tidak berwenang." }, { status: 401 });
  }
  try {
    const { id } = (await req.json()) as { id?: number };
    if (!id || typeof id !== "number") {
      return NextResponse.json({ ok: false, error: "ID tidak valid." }, { status: 400 });
    }
    deleteLead(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Permintaan tidak valid." }, { status: 400 });
  }
}
