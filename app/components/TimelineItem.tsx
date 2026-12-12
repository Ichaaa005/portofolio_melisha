import type { ReactNode } from "react";
import PlaceholderBadge from "./PlaceholderBadge";

type TimelineItemProps = {
  period: string;
  title: string;
  meta?: string;
  description?: string;
  placeholder?: boolean;
  children?: ReactNode;
};

export default function TimelineItem({
  period,
  title,
  meta,
  description,
  placeholder = false,
  children,
}: TimelineItemProps) {
  return (
    <li className="relative pl-7">
      <span
        aria-hidden="true"
        className="absolute left-0 top-2 h-3 w-3 rounded-full border-2 border-cream bg-rose shadow-[0_0_0_4px_rgba(166,95,112,0.12)]"
      />
      <div className="rounded-2xl border border-black/10 bg-white/60 p-5 transition-colors hover:border-rose/30">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
            {period}
          </span>
          {placeholder && <PlaceholderBadge />}
        </div>
        <h3 className="mt-2 font-display text-2xl leading-8 text-wine">
          {title}
        </h3>
        {meta && <p className="mt-1 text-sm text-muted">{meta}</p>}
        {description && (
          <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
        )}
        {children}
      </div>
    </li>
  );
}