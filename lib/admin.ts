import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Server Action bisa dipanggil lewat POST langsung, bukan hanya lewat UI, jadi
// setiap operasi tulis/baca data sensitif harus memeriksa izin di dalam action.
//
// Guard sederhana: cookie `admin_token` harus sama dengan env ADMIN_TOKEN.
// Jika ADMIN_TOKEN tidak di-set, SEMUA akses admin ditolak (fail closed).
// Ganti dengan sistem login sungguhan (Auth.js, dsb.) bila halaman admin dibuat.
const sha256 = (v: string) => createHash("sha256").update(v).digest();

export async function isAdmin(): Promise<boolean> {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  const provided = (await cookies()).get("admin_token")?.value;
  if (!provided) return false;
  return timingSafeEqual(sha256(provided), sha256(expected));
}

export async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}
