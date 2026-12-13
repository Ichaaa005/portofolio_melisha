import { Suspense } from "react";
import { io } from "next/cache";
import { getProjects } from "@/data";
import EmptyState from "../components/EmptyState";
import SectionHeading from "../components/SectionHeading";
import ProjectFilter from "./ProjectFilter";

export const metadata = {
  title: "Semua Proyek — Portofolio Melisha Ayu",
  description:
    "Daftar proyek portfolio Melisha Ayu, termasuk aplikasi web dan pengalaman pengembangan.",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        index="03"
        eyebrow="Work"
        title="Semua proyek"
        description="Daftar lengkap proyek. Cari berdasarkan nama atau teknologi."
      />
      <div className="mt-10">
        <Suspense
          fallback={
            <p className="text-sm text-muted">Memuat daftar proyek...</p>
          }
        >
          <ProjectList />
        </Suspense>
      </div>
    </main>
  );
}

async function ProjectList() {
  await io();
  const projects = await getProjects();
  const hasRealProjects = projects.some((project) => !project.isPlaceholder);

  return hasRealProjects ? (
    <ProjectFilter projects={projects} />
  ) : (
    <EmptyState
      index="01"
      title="Belum ada proyek"
      message="Proyek akan ditampilkan di sini setelah ditambahkan."
    />
  );
}
