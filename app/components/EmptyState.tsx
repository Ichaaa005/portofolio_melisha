import Link from "next/link";

type EmptyStateProps = {
  index: string;
  title: string;
  message: string;
  href?: string;
  cta?: string;
};

export default function EmptyState({
  index,
  title,
  message,
  href,
  cta,
}: EmptyStateProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-dashed border-rose/30 bg-white/60 px-6 py-14 text-center">
      <p
        aria-hidden="true"
        className="font-display text-5xl leading-none text-rose/30"
      >
        {index}
      </p>
      <h3 className="mt-3 text-lg font-semibold text-wine">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">
        {message}
      </p>
      {href && cta && (
        <Link
          href={href}
          className="mt-6 inline-flex h-10 items-center rounded-full bg-wine px-4 text-sm font-medium text-cream transition-colors hover:bg-[#8a4856]"
        >
          {cta}
        </Link>
      )}
    </div>
  );
}