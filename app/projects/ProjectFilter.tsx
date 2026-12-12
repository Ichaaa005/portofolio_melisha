"use client";

import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import type { Project } from "@/data/projects";

export default function ProjectFilter({
  projects,
}: {
  projects: Project[];
}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return projects;

    return projects.filter((project) =>
      [
        project.title,
        project.summary,
        ...(project.technologies ?? []),
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [projects, query]);

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-rose/30 bg-white/60 p-10 text-center">
        <p className="font-display text-2xl text-wine">Belum ada proyek</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
          Proyek yang diterbitkan akan muncul di sini.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Cari proyek atau teknologi..."
          aria-label="Cari proyek"
          className="h-11 w-full max-w-md rounded-full border border-rose/30 bg-white/70 px-4 text-sm text-wine placeholder:text-muted focus:border-rose focus:outline-none focus:ring-2 focus:ring-rose/20"
        />
        <p className="text-sm text-muted">
          {filtered.length} proyek ditemukan
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-rose/30 bg-white/60 p-10 text-center">
          <p className="font-display text-2xl text-wine">
            Proyek tidak ditemukan
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
            Coba kata kunci lain, atau hapus filter untuk melihat semua proyek.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              detailHref={
                project.isPlaceholder
                  ? undefined
                  : `/projects/${project.slug}`
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
