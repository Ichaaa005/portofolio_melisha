import { z } from "zod";

// Field opsional dari form: string kosong dianggap tidak diisi (null).
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .transform((v) => (v === "" ? null : v))
    .nullable();

// Hanya http(s); menolak skema berbahaya seperti javascript:.
const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .refine((v) => v === null || z.url({ protocol: /^https?$/ }).safeParse(v).success, {
    message: "URL harus diawali http:// atau https://",
  });

export const projectSchema = z.object({
  title: z.string().trim().min(1, "Judul wajib diisi").max(120),
  slug: z
    .string()
    .trim()
    .min(1, "Slug wajib diisi")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug hanya huruf kecil, angka, dan tanda hubung"),
  summary: z.string().trim().min(1, "Ringkasan wajib diisi").max(300),
  description: optionalText(5000),
  imageUrl: optionalUrl,
  repoUrl: optionalUrl,
  liveUrl: optionalUrl,
  featured: z.boolean(),
  sortOrder: z.number().int().min(0).max(9999),
  skillIds: z.array(z.number().int().positive()).max(50),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi").max(60),
  category: z.string().trim().min(1, "Kategori wajib diisi").max(60),
  level: z.number().int().min(1).max(5),
  sortOrder: z.number().int().min(0).max(9999),
});

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi").max(100),
  email: z.email("Email tidak valid").max(200),
  subject: optionalText(150),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter").max(3000),
});

export const idSchema = z.number().int().positive();

// Helper membaca FormData. Checkbox HTML hanya terkirim saat dicentang.
export const formString = (fd: FormData, key: string) => String(fd.get(key) ?? "");
export const formNumber = (fd: FormData, key: string, fallback = 0) => {
  const raw = formString(fd, key).trim();
  return raw === "" ? fallback : Number(raw);
};
export const formBool = (fd: FormData, key: string) => fd.get(key) === "on";
export const formNumbers = (fd: FormData, key: string) =>
  fd.getAll(key).map((v) => Number(v));
