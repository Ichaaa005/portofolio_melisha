"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ok, fail, type ActionResult } from "@/lib/action-result";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactState = ActionResult | null;

export async function createContact(
  _prevState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = text(formData, "name");
  const email = text(formData, "email");
  const message = text(formData, "message");

  if (!name) return fail("Nama wajib diisi", { name: ["Nama wajib diisi"] });
  if (!email) return fail("Email wajib diisi", { email: ["Email wajib diisi"] });
  if (!message) return fail("Pesan wajib diisi", { message: ["Pesan wajib diisi"] });

  if (!EMAIL_PATTERN.test(email)) {
    return fail("Format email tidak valid", {
      email: ["Format email tidak valid"],
    });
  }

  await prisma.contact.create({ data: { name, email, message } });

  revalidatePath("/admin/contacts");
  return ok();
}

export async function getContacts() {
  return prisma.contact.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function markContactRead(formData: FormData): Promise<void> {
  const id = text(formData, "id");
  if (!id) {
    redirect("/admin/contacts?error=" + encodeURIComponent("ID pesan tidak valid"));
  }

  try {
    await prisma.contact.update({ where: { id }, data: { isRead: true } });
  } catch {
    redirect("/admin/contacts?error=" + encodeURIComponent("Pesan tidak ditemukan"));
  }

  revalidatePath("/admin/contacts");
  redirect("/admin/contacts?updated=1");
}

export async function deleteContact(formData: FormData): Promise<void> {
  const id = text(formData, "id");
  if (!id) {
    redirect("/admin/contacts?error=" + encodeURIComponent("ID pesan tidak valid"));
  }

  try {
    await prisma.contact.delete({ where: { id } });
  } catch {
    redirect("/admin/contacts?error=" + encodeURIComponent("Pesan tidak ditemukan"));
  }

  revalidatePath("/admin/contacts");
  redirect("/admin/contacts?deleted=1");
}