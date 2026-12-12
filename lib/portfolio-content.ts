import type { AboutContent } from "@/data/about";
import type { Certificate } from "@/data/certificates";
import type { Education } from "@/data/education";
import type { Experience } from "@/data/experience";
import type { Personal } from "@/data/personal";
import type { SocialLink } from "@/data/social-links";

export type PortfolioContent = {
  personal: Personal;
  about: AboutContent;
  education: Education[];
  experience: Experience[];
  certificates: Certificate[];
  socialLinks: SocialLink[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isPersonal(value: unknown): value is Personal {
  return (
    isRecord(value) &&
    isString(value.fullName) &&
    isString(value.nickname) &&
    isString(value.title) &&
    isString(value.profileImage) &&
    isString(value.email) &&
    isString(value.location) &&
    isString(value.availability)
  );
}

function isAboutContent(value: unknown): value is AboutContent {
  return (
    isRecord(value) &&
    isString(value.introduction) &&
    isString(value.biography) &&
    isStringArray(value.interests) &&
    isStringArray(value.goals) &&
    Array.isArray(value.values) &&
    value.values.every(
      (item) =>
        isRecord(item) && isString(item.title) && isString(item.description),
    )
  );
}

function isEducation(value: unknown): value is Education {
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

function isExperience(value: unknown): value is Experience {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.organization) &&
    isString(value.position) &&
    isStringArray(value.responsibilities) &&
    isString(value.period)
  );
}

function isCertificate(value: unknown): value is Certificate {
  return (
    isRecord(value) &&
    isString(value.id) &&
    isString(value.title) &&
    isString(value.issuer) &&
    isString(value.issueDate) &&
    (value.imageUrl === undefined ||
      value.imageUrl === null ||
      isString(value.imageUrl)) &&
    (value.credentialUrl === undefined ||
      value.credentialUrl === null ||
      isString(value.credentialUrl))
  );
}

function isSocialLink(value: unknown): value is SocialLink {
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

export function isPortfolioContent(value: unknown): value is PortfolioContent {
  return (
    isRecord(value) &&
    isPersonal(value.personal) &&
    isAboutContent(value.about) &&
    Array.isArray(value.education) &&
    value.education.every(isEducation) &&
    Array.isArray(value.experience) &&
    value.experience.every(isExperience) &&
    Array.isArray(value.certificates) &&
    value.certificates.every(isCertificate) &&
    Array.isArray(value.socialLinks) &&
    value.socialLinks.every(isSocialLink)
  );
}

export function parsePortfolioContent(payload: string): PortfolioContent {
  let parsed: unknown;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new Error("Data portfolio di database tidak valid.");
  }

  if (!isPortfolioContent(parsed)) {
    throw new Error("Struktur data portfolio di database tidak valid.");
  }

  return parsed;
}
