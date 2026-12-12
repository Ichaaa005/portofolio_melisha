"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function required(
  formData: FormData,
  key: string,
  label: string,
  back: string,
): string {
  const value = text(formData, key);
  if (!value) {
    redirect(`${back}?error=${encodeURIComponent(`${label} wajib diisi`)}`);
  }
  return value;
}

export async function createSkill(formData: FormData): Promise<void> {
  const back = "/admin/skills";
  const name = required(formData, "name", "Nama skill", back);
  const level = Math.min(5, Math.max(1, Number(text(formData, "level") || 3) || 3));
  const category = text(formData, "category") || null;

  const existing = await prisma.skill.findFirst({
    where: { name },
    select: { id: true },
  });
  if (existing) {
    redirect(`${back}?error=${encodeURIComponent("Nama skill sudah ada")}`);
  }

  await prisma.skill.create({ data: { name, level, category } });

  revalidatePath("/skills");
  revalidatePath("/admin/skills");
  redirect("/admin/skills?created=1");
}

export async function updateSkill(formData: FormData): Promise<void> {
  const back = "/admin/skills";
  const id = required(formData, "id", "ID skill tidak valid", back);

  const existing = await prisma.skill.findUnique({ where: { id } });
  if (!existing) {
    redirect(`${back}?error=${encodeURIComponent("Skill tidak ditemukan")}`);
  }

  const name = required(formData, "name", "Nama skill", back);
  const level = Math.min(5, Math.max(1, Number(text(formData, "level") || 3) || 3));
  const category = text(formData, "category") || null;

  const duplicate = await prisma.skill.findFirst({
    where: { name, id: { not: id } },
    select: { id: true },
  });
  if (duplicate) {
    redirect(`/admin/skills/${id}/edit?error=${encodeURIComponent("Nama skill sudah ada")}`);
  }

  await prisma.skill.update({
    where: { id },
    data: { name, level, category },
  });

  revalidatePath("/skills");
  revalidatePath("/admin/skills");
  redirect("/admin/skills?updated=1");
}

export async function deleteSkill(formData: FormData): Promise<void> {
  const id = text(formData, "id");
  if (!id) {
    redirect("/admin/skills?error=" + encodeURIComponent("ID skill tidak valid"));
  }

  try {
    await prisma.skill.delete({ where: { id } });
  } catch {
    redirect("/admin/skills?error=" + encodeURIComponent("Skill tidak ditemukan"));
  }

  revalidatePath("/skills");
  revalidatePath("/admin/skills");
  redirect("/admin/skills?deleted=1");
}

export async function getSkills() {
  return prisma.skill.findMany({
    orderBy: [{ category: "asc" }, { name: "asc" }],
    include: { _count: { select: { projects: true } } },
  });
}

export async function getSkillById(id: string) {
  return prisma.skill.findUnique({ where: { id } });
}