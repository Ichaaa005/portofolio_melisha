import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function Sparkle({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 0c.7 6.7 5.3 11.3 12 12-6.7.7-11.3 5.3-12 12-.7-6.7-5.3-11.3-12-12C6.7 11.3 11.3 6.7 12 0Z" />
    </svg>
  );
}

export function Heart({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 20.35s-7.4-4.55-7.4-9.35A4.35 4.35 0 0 1 12 7.1a4.35 4.35 0 0 1 7.4 3.9c0 4.8-7.4 9.35-7.4 9.35Z" />
    </svg>
  );
}