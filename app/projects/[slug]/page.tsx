import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { io } from "next/cache";
import { getProjectBySlug } from "@/actions/projects";

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link
        href="/projects"
        className="text-sm text-blue-deep hover:text-ink dark:text-[#ddaeaf] dark:hover:text-white"
      >
        ← Semua proyek
      </Link>
      <Suspense fallback={<p className="mt-8 text-zinc-500">Memuat proyek...</p>}>
        <ProjectDetail params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await io();
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mt-8">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
        {project.summary}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <span
            key={skill.id}
            className="rounded-full bg-cream px-3 py-1 text-xs text-ink dark:bg-[#5f70da]/15 dark:text-[#ddaeaf]"
          >
            {skill.name}
          </span>
        ))}
      </div>

      <div className="mt-8 whitespace-pre-line leading-7 text-zinc-800 dark:text-zinc-200">
        {project.content}
      </div>

      <p className="mt-10 text-sm text-zinc-500">
        Diterbitkan {new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(project.createdAt)}
      </p>
    </article>
  );
}