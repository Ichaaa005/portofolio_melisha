import Link from "next/link";
import { io } from "next/cache";
import { getPortfolioContent } from "@/actions/portfolio";
import { Heart, Sparkle } from "./Sparkles";

const links = [
  { href: "/#about", label: "Tentang" },
  { href: "/#skills", label: "Skill" },
  { href: "/#projects", label: "Proyek" },
  { href: "/#journey", label: "Pengalaman" },
  { href: "/#certificates", label: "Sertifikat" },
  { href: "/#contact", label: "Kontak" },
];

export default async function SiteFooter() {
  await io();
  const { personal, socialLinks } = await getPortfolioContent();
  const activeSocials = socialLinks.filter((link) => link.href.trim());

  return (
    <footer className="border-t border-black/10 bg-cream">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div className="max-w-xs">
            <p className="font-display text-2xl text-wine">
              {personal.fullName}
              <Heart className="ml-2 inline h-4 w-4 text-rose/60" />
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Portofolio tentang pekerjaan, skill, dan kolaborasi.
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <Sparkle className="h-3.5 w-3.5 text-rose/60" />
              {personal.availability}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <nav
              aria-label="Navigasi footer"
              className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/70"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-wine"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/admin" className="transition-colors hover:text-wine">
                Admin
              </Link>
            </nav>
            {activeSocials.length > 0 && (
              <nav
                aria-label="Media sosial"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-black/10 pt-4 text-sm"
              >
                <span className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Media sosial
                </span>
                {activeSocials.map((link, index) => (
                  <a
                    key={`${link.platform}-${index}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground/70 transition-colors hover:text-wine"
                  >
                    {link.label}
                    <span aria-hidden="true" className="ml-1 text-rose">
                      ↗
                    </span>
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-black/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {personal.fullName}</p>
          <a href="#top" className="transition-colors hover:text-wine">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}