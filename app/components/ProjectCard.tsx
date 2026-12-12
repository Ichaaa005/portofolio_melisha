import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index?: number;
  detailHref?: string;
};

export default function ProjectCard({
  project,
  index = 0,
  detailHref,
}: ProjectCardProps) {
  const initial = project.title.trim().charAt(0).toUpperCase() || "P";
  const hasDetail = Boolean(detailHref);
  const hasExternalLinks = Boolean(project.githubUrl || project.liveUrl);

  const thumbnail = (
    <div className="relative aspect-[16/10] overflow-hidden bg-wine">
      {project.imageUrl ? (
        <Image
          src={project.imageUrl}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
          loading="lazy"
          decoding="async"
          unoptimized
        />
      ) : (
        <div className="flex h-full flex-col justify-between p-5 text-cream">
          <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.2em] text-cream/70">
            <span>Proyek</span>
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <span className="font-display text-6xl leading-none">{initial}</span>
        </div>
      )}

    </div>
  );

  const body = (
    <div className="flex flex-1 flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold leading-6 text-wine">
          {project.title}
        </h3>
        {hasDetail || hasExternalLinks ? (
          <span
            aria-hidden="true"
            className="mt-1 text-rose transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        ) : null}
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.slice(0, 4).map((technology) => (
          <span
            key={technology}
            className="rounded-full border border-black/10 bg-cream/70 px-2.5 py-1 text-[11px] font-medium text-wine"
          >
            {technology}
          </span>
        ))}
      </div>
    </div>
  );

  const footer = hasDetail ? (
    <div className="border-t border-black/10 p-5">
      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        Detail proyek
      </p>
    </div>
  ) : project.githubUrl || project.liveUrl ? (
    <div className="mt-auto flex flex-wrap gap-2 border-t border-black/10 p-5">
      {project.githubUrl ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center rounded-full border border-black/10 px-3 text-xs font-medium text-wine transition-colors hover:border-rose/40 hover:bg-rose/10"
        >
          GitHub ↗
        </a>
      ) : null}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center rounded-full bg-wine px-3 text-xs font-medium text-cream transition-colors hover:bg-[#8a4856]"
        >
          Live demo ↗
        </a>
      ) : null}
    </div>
  ) : null;

  const content = (
    <>
      {thumbnail}
      {body}
      {footer}
    </>
  );

  const className =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-1 hover:border-rose/40 hover:shadow-[0_24px_60px_-36px_rgba(113,59,75,0.45)]";

  if (hasDetail) {
    return (
      <Link href={detailHref!} className={className}>
        {content}
      </Link>
    );
  }

  return <article className={className}>{content}</article>;
}