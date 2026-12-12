import {
  createProject,
  deleteProject,
  getAllProjects,
  updateProject,
} from "@/actions/projects";
import { getSkills } from "@/actions/skills";
import type { ReactNode } from "react";

type Project = Awaited<ReturnType<typeof getAllProjects>>[number];
type Skill = Awaited<ReturnType<typeof getSkills>>[number];

const inputClass =
  "h-11 w-full rounded-lg border border-black/[.12] bg-transparent px-3 text-sm outline-none focus:border-wine dark:border-white/[.2]";
const textareaClass =
  "w-full rounded-lg border border-black/[.12] bg-transparent px-3 py-2 text-sm outline-none focus:border-wine dark:border-white/[.2]";
const primaryButtonClass =
  "inline-flex h-11 items-center justify-center rounded-full bg-wine px-5 text-sm font-medium text-cream transition-colors hover:bg-[#8a4856]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function ProjectFields({
  project,
  skills,
}: {
  project?: Project;
  skills: Skill[];
}) {
  return (
    <>
      {project && <input type="hidden" name="id" value={project.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Judul proyek">
          <input
            name="title"
            required
            defaultValue={project?.title}
            className={inputClass}
          />
        </Field>
        <Field label="Slug (opsional)">
          <input
            name="slug"
            defaultValue={project?.slug}
            placeholder="otomatis dari judul"
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Ringkasan">
        <input
          name="summary"
          required
          defaultValue={project?.summary}
          className={inputClass}
        />
      </Field>
      <Field label="Deskripsi lengkap">
        <textarea
          name="content"
          required
          rows={5}
          defaultValue={project?.content}
          className={textareaClass}
        />
      </Field>
      <Field label="URL gambar (opsional)">
        <input
          name="imageUrl"
          defaultValue={project?.imageUrl ?? ""}
          className={inputClass}
        />
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={project?.published ?? true}
          className="accent-wine"
        />
        Tampilkan di portfolio publik
      </label>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Skill terkait</legend>
        {skills.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Belum ada skill untuk dipilih.
          </p>
        ) : (
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {skills.map((skill) => (
              <label
                key={skill.id}
                className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
              >
                <input
                  type="checkbox"
                  name="skills"
                  value={skill.id}
                  defaultChecked={project?.skills.some(
                    (projectSkill) => projectSkill.id === skill.id,
                  )}
                  className="accent-wine"
                />
                {skill.name}
              </label>
            ))}
          </div>
        )}
      </fieldset>
    </>
  );
}

export default async function ProjectManager({
  saved,
  error,
}: {
  saved?: string;
  error?: string;
}) {
  const [projects, skills] = await Promise.all([getAllProjects(), getSkills()]);

  const statusText: Record<string, string> = {
    created: "Proyek berhasil ditambahkan.",
    updated: "Perubahan proyek berhasil disimpan.",
    deleted: "Proyek berhasil dihapus.",
  };

  return (
    <section
      id="projects"
      className="scroll-mt-24 rounded-2xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a] sm:p-8"
    >
      <div className="mb-6">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Portfolio
        </p>
        <h2 className="mt-1 text-xl font-semibold">Proyek</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Tambah atau edit proyek di sini. Proyek yang diterbitkan akan tampil
          di halaman portfolio.
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          {error}
        </p>
      )}
      {saved && statusText[saved] && (
        <p
          role="status"
          className="mb-4 text-sm text-green-700 dark:text-green-400"
        >
          {statusText[saved]}
        </p>
      )}

      <details className="group rounded-xl border border-black/[.08] dark:border-white/[.12]">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-medium marker:hidden">
          Tambah proyek
          <span
            aria-hidden="true"
            className="text-xl text-wine transition-transform group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <form
          action={createProject}
          className="flex flex-col gap-4 border-t border-black/[.08] p-4 dark:border-white/[.12]"
        >
          <ProjectFields skills={skills} />
          <div>
            <button type="submit" className={primaryButtonClass}>
              Tambah proyek
            </button>
          </div>
        </form>
      </details>

      <div className="mt-5 flex flex-col gap-3">
        <h3 className="text-sm font-semibold">Daftar proyek ({projects.length})</h3>
        {projects.length === 0 ? (
          <p className="rounded-xl border border-dashed border-black/[.15] px-4 py-6 text-center text-sm text-zinc-500 dark:border-white/[.2]">
            Belum ada proyek. Gunakan formulir “Tambah proyek” di atas.
          </p>
        ) : (
          projects.map((project) => (
            <details
              key={project.id}
              className="group rounded-xl border border-black/[.08] dark:border-white/[.12]"
            >
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-3 p-4 marker:hidden">
                <span className="font-medium">{project.title}</span>
                <span className="flex items-center gap-3 text-xs text-zinc-500">
                  {project.published ? "Diterbitkan" : "Draft"}
                  <span
                    aria-hidden="true"
                    className="text-base text-wine transition-transform group-open:rotate-180"
                  >
                    ↓
                  </span>
                </span>
              </summary>
              <div className="border-t border-black/[.08] p-4 dark:border-white/[.12]">
                <div className="flex flex-col gap-4">
                  <form action={updateProject} className="flex flex-col gap-4">
                    <ProjectFields project={project} skills={skills} />
                    <button type="submit" className={primaryButtonClass}>
                      Simpan proyek
                    </button>
                  </form>
                  <form action={deleteProject} className="flex justify-end">
                    <input type="hidden" name="id" value={project.id} />
                    <button
                      type="submit"
                      className="h-11 rounded-full px-4 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                    >
                      Hapus proyek
                    </button>
                  </form>
                </div>
              </div>
            </details>
          ))
        )}
      </div>
    </section>
  );
}
