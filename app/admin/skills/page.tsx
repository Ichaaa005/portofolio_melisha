import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { createSkill, deleteSkill } from "@/actions/skills";
import { getSkills } from "@/actions/skills";
import type { ReactNode } from "react";

type SearchParams = Promise<{
  created?: string;
  updated?: string;
  deleted?: string;
  error?: string;
}>;

const inputClass =
  "h-11 rounded-lg border border-black/[.12] bg-transparent px-3 text-sm outline-none focus:border-black dark:border-white/[.2]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

export const metadata = {
  title: "Kelola Skill | Admin",
};

export default function AdminSkillsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
            Admin
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Kelola Skill
          </h1>
        </div>
        <Link
          href="/skills"
          className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          Lihat halaman publik
        </Link>
      </div>

      <Suspense fallback={<p className="text-zinc-500">Memuat...</p>}>
        <AdminSkillsContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function AdminSkillsContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await io();
  const { created, updated, deleted, error } = await searchParams;
  const skills = await getSkills();

  return (
    <div className="flex flex-col gap-10">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          {error}
        </p>
      )}
      {created === "1" && (
        <p role="status" className="text-sm text-green-700 dark:text-green-400">
          Skill berhasil ditambahkan.
        </p>
      )}
      {updated === "1" && (
        <p role="status" className="text-sm text-green-700 dark:text-green-400">
          Skill berhasil diperbarui.
        </p>
      )}
      {deleted === "1" && (
        <p role="status" className="text-sm text-green-700 dark:text-green-400">
          Skill berhasil dihapus.
        </p>
      )}

      <form
        action={createSkill}
        className="flex flex-col gap-4 rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]"
      >
        <h2 className="text-lg font-semibold">Tambah skill</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama skill">
            <input name="name" required className={inputClass} />
          </Field>
          <Field label="Level (1-5)">
            <input name="level" type="number" min={1} max={5} defaultValue={3} className={inputClass} />
          </Field>
        </div>
        <Field label="Kategori (opsional)">
          <input name="category" className={inputClass} placeholder="Frontend, Backend, Design" />
        </Field>
        <div>
          <button
            type="submit"
            className="h-11 rounded-full bg-ink px-5 text-sm font-medium text-cream hover:bg-blue-deep active:scale-[.98] dark:bg-blue-deep dark:text-cream dark:hover:bg-[#3d4fa8]"
          >
            Tambah skill
          </button>
        </div>
      </form>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Semua skill</h2>
        {skills.length === 0 ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Belum ada skill.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {skills.map((skill) => (
              <li
                key={skill.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/[.08] bg-white p-4 dark:border-white/[.145] dark:bg-[#1a1a1a]"
              >
                <div>
                  <p className="font-medium">{skill.name}</p>
                  <p className="text-sm text-zinc-500">
                    {skill.category ?? "Tanpa kategori"} · level {skill.level} ·{" "}
                    {skill._count.projects} proyek
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/admin/skills/${skill.id}/edit`}
                    className="text-sm text-blue-deep hover:text-ink dark:text-[#ddaeaf] dark:hover:text-white"
                  >
                    Edit
                  </Link>
                  <form action={deleteSkill}>
                    <input type="hidden" name="id" value={skill.id} />
                    <button
                      type="submit"
                      className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      Hapus
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}