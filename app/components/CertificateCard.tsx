import Image from "next/image";
import type { Certificate } from "@/data/certificates";
import PlaceholderBadge from "./PlaceholderBadge";
import { Sparkle } from "./Sparkles";

type CertificateCardProps = {
  certificate: Certificate;
  index: number;
};

export default function CertificateCard({
  certificate,
  index,
}: CertificateCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white/70 transition duration-300 hover:-translate-y-1 hover:border-rose/40 hover:shadow-[0_24px_60px_-36px_rgba(113,59,75,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-wine">
        {certificate.imageUrl ? (
          <Image
            src={certificate.imageUrl}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
            loading="lazy"
            decoding="async"
            unoptimized
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-cream">
            <Sparkle className="h-8 w-8 text-accent/80" />
            <span className="mt-3 font-display text-2xl">Certificate</span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-cream/60">
              {certificate.issuer}
            </span>
          </div>
        )}

        {certificate.isPlaceholder && (
          <div className="absolute left-3 top-3">
            <PlaceholderBadge />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-2xl leading-8 text-wine">
            {certificate.title}
          </h3>
          <span className="shrink-0 text-[11px] uppercase tracking-wider text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">
          {certificate.issuer} · {certificate.issueDate}
        </p>

        {certificate.credentialUrl ? (
          <a
            href={certificate.credentialUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-medium text-wine transition-colors hover:text-[#8a4856]"
          >
            Lihat credential
            <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <p className="mt-4 text-xs leading-5 text-muted">
            Tambahkan tautan kredensial melalui Admin.
          </p>
        )}
      </div>
    </article>
  );
}