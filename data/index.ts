// Central data exports and server-only data access.
// Import this module from server components/pages, not from client components.

import { getPublishedProjects } from "@/actions/projects";
import { getSkills } from "@/actions/skills";
import { projects as staticProjects, type Project } from "./projects";
import { skills as staticSkills, type Skill } from "./skills";

export { personal } from "./personal";
export type { Personal } from "./personal";
export { about } from "./about";
export type { AboutContent, AboutValue } from "./about";
export { education } from "./education";
export type { Education } from "./education";
export { experience } from "./experience";
export type { Experience } from "./experience";
export { certificates } from "./certificates";
export type { Certificate } from "./certificates";
export { socialLinks } from "./social-links";
export type { SocialLink, SocialPlatform } from "./social-links";
export { projects as staticProjects, type Project } from "./projects";
export { skills as staticSkills, type Skill } from "./skills";

type DbProject = Awaited<ReturnType<typeof getPublishedProjects>>[number];
type DbSkill = Awaited<ReturnType<typeof getSkills>>[number];

function toProject(project: DbProject): Project {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    description: project.content,
    imageUrl: project.imageUrl,
    technologies: project.skills.map((skill) => skill.name),
    githubUrl: null,
    liveUrl: null,
    featured: false,
    date: new Date(project.createdAt).toISOString().slice(0, 10),
    isPlaceholder: false,
  };
}

function toSkill(skill: DbSkill): Skill {
  return {
    id: skill.id,
    name: skill.name,
    level: skill.level,
    category: skill.category ?? "Lainnya",
    projectCount: skill._count.projects,
    isPlaceholder: false,
  };
}

export async function getProjects(): Promise<Project[]> {
  const dbProjects = await getPublishedProjects();
  const normalizedDb = dbProjects.map(toProject);
  const hasDatabaseProjects = normalizedDb.length > 0;
  const staticVisible = staticProjects.filter(
    (project) => !project.isPlaceholder || !hasDatabaseProjects,
  );

  const bySlug = new Map<string, Project>();
  for (const project of [...staticVisible, ...normalizedDb]) {
    bySlug.set(project.slug, project);
  }

  return Array.from(bySlug.values()).sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    const aDate = a.date ?? "";
    const bDate = b.date ?? "";
    if (aDate !== bDate) return bDate.localeCompare(aDate);
    return a.title.localeCompare(b.title, "id");
  });
}

export async function getSkillsList(): Promise<Skill[]> {
  const dbSkills = await getSkills();
  const normalizedDb = dbSkills.map(toSkill);
  const hasDatabaseSkills = normalizedDb.length > 0;
  const staticVisible = staticSkills.filter(
    (skill) => !skill.isPlaceholder || !hasDatabaseSkills,
  );

  const byName = new Map<string, Skill>();
  for (const skill of [...staticVisible, ...normalizedDb]) {
    const key = skill.name.toLocaleLowerCase("id");
    if (!byName.has(key)) byName.set(key, skill);
  }

  return Array.from(byName.values()).sort((a, b) => {
    const category = a.category.localeCompare(b.category, "id");
    return category !== 0 ? category : a.name.localeCompare(b.name, "id");
  });
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}
