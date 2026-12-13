import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import path from "node:path";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Database awal (schema + konten portfolio, tanpa data uji) disimpan di repo
// supaya deployment tidak butuh dev.db yang hanya ada di mesin lokal.
const SEED_FILE = path.join(process.cwd(), "prisma", "seed.db");
// Di platform serverless (mis. Vercel) filesystem hanya bisa ditulis di /tmp,
// jadi aplikasi memakai salinan writable dari seed di sini.
const RUNTIME_FILE = path.join(process.env.TMPDIR ?? "/tmp", "portfolio.db");
const DEFAULT_DB_FILE = path.join(process.cwd(), "dev.db");
const PRISMA_DB_FILE = path.join(process.cwd(), "prisma", "dev.db");

function hasContent(file: string): boolean {
  try {
    return fs.statSync(file).size > 0;
  } catch {
    return false;
  }
}

function ensureSeed(file: string): string {
  fs.mkdirSync(path.dirname(file), { recursive: true });

  // Pakai database yang sudah ada (mis. dev.db lokal). Kalau file belum ada
  // atau masih kosong, isi dari seed.
  if (hasContent(file)) return file;

  if (!fs.existsSync(SEED_FILE)) {
    throw new Error(
      `Database template tidak ditemukan (${SEED_FILE}). Jalankan "prisma migrate deploy" atau perbarui prisma/seed.db.`,
    );
  }

  fs.copyFileSync(SEED_FILE, file);
  return file;
}

function resolveDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;

  // URL non-file dipakai apa adanya; sesuaikan adapter bila memakai
  // database eksternal.
  if (url && !url.startsWith("file:")) return url;

  // Vercel: filesystem bundel read-only, sementara /tmp bisa ditulis.
  // Salin ulang seed setiap cold start sehingga schema/konten selalu mutakhir.
  if (process.env.VERCEL) {
    if (!globalForPrisma.prisma && fs.existsSync(SEED_FILE)) {
      fs.mkdirSync(path.dirname(RUNTIME_FILE), { recursive: true });
      fs.copyFileSync(SEED_FILE, RUNTIME_FILE);
    }
    return `file:${RUNTIME_FILE}`;
  }

  const raw = (url ?? "file:./dev.db").slice("file:".length).split("?")[0];

  // Hanya dua path lokal yang dikenali dan diisi dari seed bila perlu.
  if (raw === "dev.db" || raw === "./dev.db") {
    return `file:${ensureSeed(DEFAULT_DB_FILE)}`;
  }
  if (raw === "prisma/dev.db" || raw === "./prisma/dev.db") {
    return `file:${ensureSeed(PRISMA_DB_FILE)}`;
  }

  return url ?? `file:${DEFAULT_DB_FILE}`;
}

const adapter = new PrismaBetterSqlite3({
  url: resolveDatabaseUrl(),
});

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}