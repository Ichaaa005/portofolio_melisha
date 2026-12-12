"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function projectError(message: string): never {
  redirect(`/admin/content?projectError=${encodeURIComponent(message)}#projects`);
}

function required(formData: FormData, key: string, label: string): string {
  const value = text(formData, key);
  if (!value) {
    projectError(`${label} wajib diisi`);
  }
  return value;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function selectedSkillIds(formData: FormData): string[] {
  return formData
    .getAll("skills")
    .map((value) => String(value))
    .filter(Boolean);
}

async function slugTaken(slug: string, ignoreId?: string): Promise<boolean> {
  const existing = await prisma.project.findFirst({
    where: {
      slug,
      ...(ignoreId ? { id: { not: ignoreId } } : {}),
    },
    select: { id: true },
  });
  return existing !== null;
}

export async function createProject(formData: FormData): Promise<void> {
  const title = required(formData, "title", "Judul");
  const rawSlug = text(formData, "slug");
  const slug = slugify(rawSlug || title);

  if (!slug) {
    projectError("Slug tidak valid");
  }
  if (await slugTaken(slug)) {
    projectError("Slug sudah dipakai");
  }

  await prisma.project.create({
    data: {
      title,
      slug,
      summary: required(formData, "summary", "Ringkasan"),
      content: required(formData, "content", "Isi konten"),
      imageUrl: text(formData, "imageUrl") || null,
      published: formData.get("published") === "on",
      skills: {
        connect: selectedSkillIds(formData).map((id) => ({ id })),
      },
    },
  });

  revalidatePath("/projects");
  revalidatePath("/");
  revalidatePath("/admin/content");
  revalidatePath("/admin/projects");
  redirect("/admin/content?projectSaved=created#projects");
}

export async function updateProject(formData: FormData): Promise<void> {
  const id = required(formData, "id", "ID project tidak valid");

  const existing = await prisma.project.findUnique({
    where: { id },
    select: { slug: true, skills: { select: { id: true } } },
  });

  if (!existing) {
    projectError("Project tidak ditemukan");
  }

  const title = required(formData, "title", "Judul");
  const rawSlug = text(formData, "slug");
  const slug = slugify(rawSlug || title);

  if (!slug) {
    projectError("Slug tidak valid");
  }
  if (await slugTaken(slug, id)) {
    projectError("Slug sudah dipakai");
  }

  const selected = selectedSkillIds(formData);
  const current = existing.skills.map((skill) => skill.id);

  await prisma.project.update({
    where: { id },
    data: {
      title,
      slug,
      summary: required(formData, "summary", "Ringkasan"),
      content: required(formData, "content", "Isi konten"),
      imageUrl: text(formData, "imageUrl") || null,
      published: formData.get("published") === "on",
      skills: {
        connect: selected
          .filter((skillId) => !current.includes(skillId))
          .map((skillId) => ({ id: skillId })),
        disconnect: current
          .filter((skillId) => !selected.includes(skillId))
          .map((skillId) => ({ id: skillId })),
      },
    },
  });

  revalidatePath("/projects");
  revalidatePath("/");
  revalidatePath(`/projects/${existing.slug}`);
  revalidatePath(`/projects/${slug}`);
  revalidatePath("/admin/content");
  revalidatePath("/admin/projects");
  redirect("/admin/content?projectSaved=updated#projects");
}

export async function deleteProject(formData: FormData): Promise<void> {
  const id = text(formData, "id");
  if (!id) {
    projectError("ID project tidak valid");
  }

  try {
    await prisma.project.delete({ where: { id } });
  } catch {
    projectError("Project tidak ditemukan");
  }

  revalidatePath("/projects");
  revalidatePath("/");
  revalidatePath("/admin/content");
  revalidatePath("/admin/projects");
  redirect("/admin/content?projectSaved=deleted#projects");
}

export async function getPublishedProjects() {
  return prisma.project.findMany({
    where: { published: true },
    include: { skills: { orderBy: { name: "asc" } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAllProjects() {
  return prisma.project.findMany({
    include: { skills: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProjectById(id: string) {
  return prisma.project.findUnique({
    where: { id },
    include: { skills: { orderBy: { name: "asc" } } },
  });
}

export async function getProjectBySlug(slug: string) {
  return prisma.project.findFirst({
    where: { slug, published: true },
    include: { skills: { orderBy: { name: "asc" } } },
  });
}