import { cookies } from "next/headers";
import { createHash } from "node:crypto";

const ADMIN_COOKIE = "gn_admin";

// Passcode admin TIDAK punya default yang bisa ditebak.
// Wajib diatur lewat environment variable ADMIN_PASSCODE
// (lihat .env.example). Tanpa env ini, login admin selalu gagal.
export function adminPasscode(): string {
  return process.env.ADMIN_PASSCODE || "";
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSCODE);
}

export function adminToken(): string {
  return createHash("sha256").update(`garutnet::${adminPasscode()}`).digest("hex");
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === adminToken();
}

export { ADMIN_COOKIE };
