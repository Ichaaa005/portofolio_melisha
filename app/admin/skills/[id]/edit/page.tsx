import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { io } from "next/cache";
import { updateSkill } from "@/actions/skills";
import { getSkillById } from "@/actions/skills";
import type { ReactNode } from "react";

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

export default function EditSkillPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-6 py-16">
      <div className="mb-8">
        <Link
          href="/admin/skills"
          className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Kelola skill
        </Link>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">
          Edit skill
        </h1>
      </div>
      <Suspense fallback={<p className="text-zinc-500">Memuat...</p>}>
        <EditSkillContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function EditSkillContent({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await io();
  const { id } = await params;
  const { error } = await searchParams;
  const skill = await getSkillById(id);

  if (!skill) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          {error}
        </p>
      )}

      <form
        action={updateSkill}
        className="flex flex-col gap-4 rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]"
      >
        <input type="hidden" name="id" value={skill.id} />
        <Field label="Nama skill">
          <input name="name" required defaultValue={skill.name} className={inputClass} />
        </Field>
        <Field label="Level (1-5)">
          <input
            name="level"
            type="number"
            min={1}
            max={5}
            required
            defaultValue={skill.level}
            className={inputClass}
          />
        </Field>
        <Field label="Kategori (opsional)">
          <input name="category" defaultValue={skill.category ?? ""} className={inputClass} />
        </Field>
        <div>
          <button
            type="submit"
            className="h-11 rounded-full bg-ink px-5 text-sm font-medium text-cream hover:bg-blue-deep active:scale-[.98] dark:bg-blue-deep dark:text-cream dark:hover:bg-[#3d4fa8]"
          >
            Simpan perubahan
          </button>
        </div>
      </form>
    </div>
  );
}