export type Project = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  imageUrl?: string | null;
  technologies: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
  date?: string;
  isPlaceholder?: boolean;
};

/**
 * Static project entries. The public project page also reads Prisma.
 * When the database has published projects, placeholder entries are hidden;
 * when it is empty, these entries are used.
 */
// BAGIAN INI UNTUK EDIT ISI PROJECT
export const projects: Project[] = [
  {
    id: "project-placeholder",
    slug: "contoh-proyek",
    title: "Contoh Proyek",
    summary:
      "Proyek contoh untuk menunjukkan tata letak kartu, teknologi, dan tautan. Ganti dengan proyek kamu.",
    description:
      "Ini adalah entri placeholder. Tambahkan proyek nyata kamu di data/projects.ts dengan judul, ringkasan, deskripsi, teknologi, dan tautan GitHub/live.",
    imageUrl: null,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: null,
    liveUrl: null,
    featured: true,
    date: "2026",
    isPlaceholder: true,
  },
];
