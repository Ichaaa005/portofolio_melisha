"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { headerLinks } from "./header-links";

export default function HeaderNav() {
  const [pathname, setPathname] = useState("/");
  const [scrollActive, setScrollActive] = useState<string | null>(null);

  useEffect(() => {
    const syncPath = () => setPathname(window.location.pathname);
    syncPath();
    window.addEventListener("popstate", syncPath);
    window.addEventListener("hashchange", syncPath);
    return () => {
      window.removeEventListener("popstate", syncPath);
      window.removeEventListener("hashchange", syncPath);
    };
  }, []);

  const pathActive =
    pathname === "/projects"
      ? "projects"
      : pathname === "/skills"
        ? "skills"
        : pathname === "/contact"
          ? "contact"
          : null;
  const active = pathname === "/" ? scrollActive : pathActive;

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["about", "skills", "projects", "journey", "certificates", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setScrollActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
      {headerLinks.map((link) => {
        const isActive = active === link.id;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "true" : undefined}
            className={`rounded-full px-3 py-2 text-sm transition-colors ${
              isActive
                ? "bg-white/70 text-wine"
                : "text-foreground/70 hover:bg-black/5 hover:text-wine"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
