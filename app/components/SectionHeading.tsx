import { Sparkle } from "./Sparkles";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "right";
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${align === "right" ? "lg:ml-auto" : ""}`}>
      <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        <Sparkle className="h-3.5 w-3.5 text-rose/70" />
        {index} — {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl leading-tight text-wine sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          {description}
        </p>
      )}
    </div>
  );
}