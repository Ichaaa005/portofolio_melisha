type PlaceholderBadgeProps = {
  label?: string;
  className?: string;
};

export default function PlaceholderBadge({
  label = "Placeholder",
  className = "",
}: PlaceholderBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-rose/25 bg-rose/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-wine ${className}`}
    >
      {label}
    </span>
  );
}