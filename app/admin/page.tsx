import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { getAllProjects } from "@/actions/projects";
import { getSkills } from "@/actions/skills";
import { getContacts } from "@/actions/contacts";

export const metadata = {
  title: "Dashboard | Admin",
};

export default function AdminPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
        Admin
      </p>
      <h1 className="mt-1 text-2xl font-semibold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Kelola konten portfolio, proyek, skill, dan pesan kontak dalam satu tempat.
      </p>

      <Suspense
        fallback={
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-28 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-800"
              />
            ))}
          </div>
        }
      >
        <AdminStats />
      </Suspense>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/content"
          className="rounded-xl border border-black/[.08] bg-white p-5 transition hover:border-dust dark:border-white/[.145] dark:bg-[#1a1a1a] dark:hover:border-[#8b97f0]"
        >
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Content
          </p>
          <p className="mt-2 font-semibold">Konten Portfolio</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Edit profil, proyek, Tentang, pendidikan, pengalaman, sertifikat, dan sosial.
          </p>
        </Link>
        <Link
          href="/admin/skills"
          className="rounded-xl border border-black/[.08] bg-white p-5 transition hover:border-dust dark:border-white/[.145] dark:bg-[#1a1a1a] dark:hover:border-[#8b97f0]"
        >
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Skills
          </p>
          <p className="mt-2 font-semibold">Skill</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Kelola daftar skill dan level.
          </p>
        </Link>
        <Link
          href="/admin/contacts"
          className="rounded-xl border border-black/[.08] bg-white p-5 transition hover:border-dust dark:border-white/[.145] dark:bg-[#1a1a1a] dark:hover:border-[#8b97f0]"
        >
          <p className="text-xs uppercase tracking-wider text-zinc-500">
            Inbox
          </p>
          <p className="mt-2 font-semibold">Pesan Kontak</p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Baca dan kelola pesan yang masuk.
          </p>
        </Link>
      </div>
    </main>
  );
}

async function AdminStats() {
  await io();
  const [projects, skills, contacts] = await Promise.all([
    getAllProjects(),
    getSkills(),
    getContacts(),
  ]);

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-black/[.08] bg-white p-5 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <p className="text-xs uppercase tracking-wider text-zinc-500">Proyek</p>
        <p className="mt-2 text-3xl font-semibold">{projects.length}</p>
      </div>
      <div className="rounded-xl border border-black/[.08] bg-white p-5 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <p className="text-xs uppercase tracking-wider text-zinc-500">Skill</p>
        <p className="mt-2 text-3xl font-semibold">{skills.length}</p>
      </div>
      <div className="rounded-xl border border-black/[.08] bg-white p-5 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <p className="text-xs uppercase tracking-wider text-zinc-500">Pesan</p>
        <p className="mt-2 text-3xl font-semibold">{contacts.length}</p>
      </div>
    </div>
  );
}