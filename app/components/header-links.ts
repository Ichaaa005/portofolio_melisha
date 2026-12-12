export type HeaderLink = {
  href: string;
  id: string;
  label: string;
};

export const headerLinks: HeaderLink[] = [
  { href: "/#about", id: "about", label: "Tentang" },
  { href: "/#skills", id: "skills", label: "Skill" },
  { href: "/#projects", id: "projects", label: "Proyek" },
  { href: "/#journey", id: "journey", label: "Pengalaman" },
  { href: "/#certificates", id: "certificates", label: "Sertifikat" },
  { href: "/#contact", id: "contact", label: "Kontak" },
];
