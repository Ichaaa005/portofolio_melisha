import { Prisma } from "@prisma/client";

// Bentuk hasil yang seragam untuk semua Server Action.
export type ActionResult<T = undefined> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export function ok(): ActionResult;
export function ok<T>(data: T): ActionResult<T>;
export function ok<T>(data?: T) {
  return { ok: true as const, data };
}

export function fail(
  error: string,
  fieldErrors?: Record<string, string[]>,
): { ok: false; error: string; fieldErrors?: Record<string, string[]> } {
  return { ok: false, error, fieldErrors };
}

// Ubah error Prisma yang umum menjadi pesan yang aman ditampilkan ke pengguna.
// Error lain sengaja tidak dibocorkan; hanya dicatat di server.
export function fromError(e: unknown, uniqueMessage = "Data sudah ada.") {
  if (e instanceof Prisma.PrismaClientKnownRequestError) {
    if (e.code === "P2002") return fail(uniqueMessage);
    if (e.code === "P2025") return fail("Data tidak ditemukan.");
  }
  console.error(e);
  return fail("Terjadi kesalahan pada server. Coba lagi nanti.");
}
