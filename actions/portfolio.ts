"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { about } from "@/data/about";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { personal } from "@/data/personal";
import { socialLinks } from "@/data/social-links";
import {
  isPortfolioContent,
  parsePortfolioContent,
  type PortfolioContent,
} from "@/lib/portfolio-content";
import { prisma } from "@/lib/prisma";

const defaultContent: PortfolioContent = {
  personal,
  about,
  education,
  experience,
  certificates,
  socialLinks,
};

function normalizeSocialLinkHref(
  platform: PortfolioContent["socialLinks"][number]["platform"],
  href: string,
): string {
  const value = href.trim();
  if (!value) return value;

  if (platform === "email") {
    return /^mailto:/i.test(value) ? value : `mailto:${value}`;
  }

  if (value.startsWith("//")) return `https:${value}`;
  if (/^https?:\/\//i.test(value)) return value;
  return `https://${value}`;
}

export async function getPortfolioContent(): Promise<PortfolioContent> {
  await connection();

  const saved = await prisma.portfolioContent.findUnique({
    where: { id: "main" },
    select: { payload: true },
  });

  const content = saved ? parsePortfolioContent(saved.payload) : defaultContent;
  return {
    ...content,
    socialLinks: content.socialLinks.map((link) => ({
      ...link,
      href: normalizeSocialLinkHref(link.platform, link.href),
    })),
  };
}

function formText(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function formLines(formData: FormData, key: string): string[] {
  return formText(formData, key)
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function showError(message: string): never {
  redirect(`/admin/content?error=${encodeURIComponent(message)}`);
}

function readList<T>(
  formData: FormData,
  key: string,
  isItem: (value: unknown) => value is T,
): T[] {
  let value: unknown;
  try {
    value = JSON.parse(String(formData.get(key) ?? "[]"));
  } catch {
    showError("Data daftar tidak valid.");
  }

  if (!Array.isArray(value) || !value.every(isItem)) {
    showError("Format salah satu daftar tidak valid.");
  }

  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isEducationItem(value: unknown): value is PortfolioContent["education"][number] {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.institution) &&
    isString(value.degree) &&
    isString(value.studyProgram) &&
    isString(value.startYear) &&
    isString(value.graduationYear) &&
    isString(value.description)
  );
}

function isExperienceItem(value: unknown): value is PortfolioContent["experience"][number] {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.organization) &&
    isString(value.position) &&
    Array.isArray(value.responsibilities) &&
    value.responsibilities.every(isString) &&
    isString(value.period)
  );
}

function isCertificateItem(value: unknown): value is PortfolioContent["certificates"][number] {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.title) &&
    isString(value.issuer) &&
    isString(value.issueDate) &&
    (value.imageUrl === undefined || value.imageUrl === null || isString(value.imageUrl)) &&
    (value.credentialUrl === undefined ||
      value.credentialUrl === null ||
      isString(value.credentialUrl))
  );
}

function isSocialLinkItem(value: unknown): value is PortfolioContent["socialLinks"][number] {
  return (
    isRecord(value) &&
    (value.platform === "github" ||
      value.platform === "linkedin" ||
      value.platform === "instagram" ||
      value.platform === "website" ||
      value.platform === "email") &&
    isString(value.label) &&
    isString(value.href)
  );
}

async function saveSection(
  content: PortfolioContent,
  section: string,
): Promise<void> {
  if (!isPortfolioContent(content)) {
    showError("Data portfolio tidak valid.");
  }

  await prisma.portfolioContent.upsert({
    where: { id: "main" },
    create: { id: "main", payload: JSON.stringify(content) },
    update: { payload: JSON.stringify(content) },
  });

  revalidatePath("/", "layout");
  revalidatePath("/contact");
  revalidatePath("/admin/content");
  redirect(`/admin/content?saved=${section}`);
}

export async function saveProfileContent(formData: FormData): Promise<void> {
  const current = await getPortfolioContent();
  const fullName = formText(formData, "fullName");
  const nickname = formText(formData, "nickname");
  const title = formText(formData, "title");

  if (!fullName || !nickname || !title) {
    showError("Lengkapi nama, nama panggilan, dan profesi.");
  }

  await saveSection(
    {
      ...current,
      personal: {
        fullName,
        nickname,
        title,
        profileImage: formText(formData, "profileImage"),
        email: formText(formData, "email"),
        location: formText(formData, "location"),
        availability: formText(formData, "availability"),
      },
    },
    "profile",
  );
}

export async function saveAboutContent(formData: FormData): Promise<void> {
  const current = await getPortfolioContent();
  const introduction = formText(formData, "introduction");
  const biography = formText(formData, "biography");
  const values = readList(
    formData,
    "values",
    (value): value is PortfolioContent["about"]["values"][number] =>
      isRecord(value) && isString(value.title) && isString(value.description),
  );

  if (!introduction || !biography) {
    showError("Lengkapi kalimat pengantar dan biografi.");
  }
  if (values.some((item) => !item.title.trim() || !item.description.trim())) {
    showError("Lengkapi atau hapus nilai yang belum terisi.");
  }

  await saveSection(
    {
      ...current,
      about: {
        introduction,
        biography,
        interests: formLines(formData, "interests"),
        goals: formLines(formData, "goals"),
        values,
      },
    },
    "about",
  );
}

export async function saveEducationContent(formData: FormData): Promise<void> {
  const current = await getPortfolioContent();
  const educationItems = readList(formData, "education", isEducationItem);

  if (
    educationItems.some(
      (item) =>
        !item.id.trim() ||
        !item.institution.trim() ||
        !item.degree.trim() ||
        !item.studyProgram.trim(),
    )
  ) {
    showError("Lengkapi atau hapus riwayat pendidikan yang belum terisi.");
  }

  await saveSection({ ...current, education: educationItems }, "education");
}

export async function saveExperienceContent(formData: FormData): Promise<void> {
  const current = await getPortfolioContent();
  const experienceItems = readList(formData, "experience", isExperienceItem);

  if (
    experienceItems.some(
      (item) =>
        !item.id.trim() ||
        !item.organization.trim() ||
        !item.position.trim() ||
        !item.period.trim(),
    )
  ) {
    showError("Lengkapi atau hapus pengalaman yang belum terisi.");
  }

  await saveSection({ ...current, experience: experienceItems }, "experience");
}

export async function saveCertificatesContent(formData: FormData): Promise<void> {
  const current = await getPortfolioContent();
  const certificateItems = readList(formData, "certificates", isCertificateItem);

  if (
    certificateItems.some(
      (item) =>
        !item.id.trim() ||
        !item.title.trim() ||
        !item.issuer.trim() ||
        !item.issueDate.trim(),
    )
  ) {
    showError("Lengkapi atau hapus sertifikat yang belum terisi.");
  }

  await saveSection({ ...current, certificates: certificateItems }, "certificates");
}

export async function saveSocialLinksContent(formData: FormData): Promise<void> {
  const current = await getPortfolioContent();
  const links = readList(formData, "socialLinks", isSocialLinkItem).map((link) => ({
    ...link,
    href: normalizeSocialLinkHref(link.platform, link.href),
  }));

  if (links.some((item) => !item.label.trim() || !item.href.trim())) {
    showError("Lengkapi atau hapus link sosial media yang belum terisi.");
  }

  await saveSection({ ...current, socialLinks: links }, "social");
}