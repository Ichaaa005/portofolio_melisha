import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { getPortfolioContent } from "@/actions/portfolio";
import ContentEditor from "./ContentEditor";
import ProjectManager from "./ProjectManager";

type SearchParams = Promise<{
  saved?: string;
  projectSaved?: string;
  projectError?: string;
  error?: string;
}>;

export const metadata = {
  title: "Edit Konten Portfolio | Admin",
};

export default function AdminContentPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin"
            className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            ← Dashboard
          </Link>
          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-zinc-500">
            Admin
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Edit konten portfolio
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Perubahan akan tampil di halaman publik setelah disimpan.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          Lihat portfolio
        </Link>
      </div>

      <Suspense fallback={<p className="text-zinc-500">Memuat...</p>}>
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function AdminContent({ searchParams }: { searchParams: SearchParams }) {
  await io();
  const [{ saved, projectSaved, projectError, error }, content] = await Promise.all([
    searchParams,
    getPortfolioContent(),
  ]);
  const savedLabels: Record<string, string> = {
    profile: "Profil",
    about: "Tentang",
    education: "Pendidikan",
    experience: "Pengalaman",
    certificates: "Sertifikat",
    social: "Sosial",
  };
  const savedLabel = saved ? savedLabels[saved] : undefined;

  return (
    <>
      {error && (
        <p
          role="alert"
          className="mb-6 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          {error}
        </p>
      )}
      {savedLabel && (
        <p
          role="status"
          className="mb-6 text-sm text-green-700 dark:text-green-400"
        >
          Bagian {savedLabel} berhasil disimpan.
        </p>
      )}
      <ContentEditor initial={content} />
      <div className="mt-8">
        <ProjectManager saved={projectSaved} error={projectError} />
      </div>
    </>
  );
}
