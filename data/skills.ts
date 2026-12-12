export type Skill = {
  id: string;
  name: string;
  level: number;
  category: string;
  projectCount?: number;
  isPlaceholder?: boolean;
};

/**
 * Static skill entries. Categories can include:
 * "Bahasa Pemrograman", "Framework", "Tools", "Skill Profesional".
 *
 * The public skills page also reads Prisma. When the database has records,
 * placeholder entries are hidden; when it is empty, these entries are used.
 */
// BAGIAN INI UNTUK EDIT ISI SKILL
export const skills: Skill[] = [
  {
    id: "skill-placeholder",
    name: "Contoh Skill",
    level: 1,
    category: "Placeholder",
    isPlaceholder: true,
  },
];

// Contoh struktur tambahan:
// {
//   id: "skill-ts",
//   name: "TypeScript",
//   level: 4,
//   category: "Bahasa Pemrograman",
// },
