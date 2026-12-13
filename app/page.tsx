import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { getProjects, getSkillsList, type Project, type Skill } from "@/data";
import { getPortfolioContent } from "@/actions/portfolio";
import type { AboutContent } from "@/data/about";
import type { Certificate } from "@/data/certificates";
import type { Education } from "@/data/education";
import type { Experience } from "@/data/experience";
import type { Personal } from "@/data/personal";
import type { SocialLink } from "@/data/social-links";
import CertificateCard from "./components/CertificateCard";
import EmptyState from "./components/EmptyState";
import ProfilePhoto from "./components/ProfilePhoto";
import ProjectCard from "./components/ProjectCard";
import Reveal from "./components/Reveal";
import SectionHeading from "./components/SectionHeading";
import SkillGroups from "./components/SkillGroups";
import TimelineItem from "./components/TimelineItem";
import { Heart, Sparkle } from "./components/Sparkles";

export async function generateMetadata() {
  const { personal } = await getPortfolioContent();
  return {
    title: `${personal.fullName} — Portfolio`,
    description:
      "Portofolio proyek, skill, pendidikan, pengalaman, sertifikat, dan kontak.",
  };
}

function periodLabel(startYear: string, endYear: string): string {
  if (!startYear && !endYear) return "—";
  return `${startYear || "—"} — ${endYear || "—"}`;
}

export default function Home() {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomeContent />
    </Suspense>
  );
}

function HomeFallback() {
  return (
    <main id="main" className="flex-1">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <p className="text-sm leading-7 text-muted">Memuat portofolio...</p>
      </div>
    </main>
  );
}

async function HomeContent() {
  await io();
  const [skills, projects, content] = await Promise.all([
    getSkillsList(),
    getProjects(),
    getPortfolioContent(),
  ]);

  return (
    <main id="main" className="flex-1">
      <Hero personal={content.personal} about={content.about} />
      <About about={content.about} education={content.education} />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} />
      <Journey education={content.education} experience={content.experience} />
      <Certificates certificates={content.certificates} />
      <ContactCta
        personal={content.personal}
        socialLinks={content.socialLinks}
      />
    </main>
  );
}

function Hero({
  personal,
  about,
}: {
  personal: Personal;
  about: AboutContent;
}) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="hero-fade">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
              <span className="h-px w-10 bg-rose" aria-hidden="true" />
              <span>{personal.availability}</span>
              <Sparkle className="h-3.5 w-3.5 text-rose/70" />
            </div>

            <h1 className="mt-6 font-display text-[2.75rem] leading-[0.95] text-wine sm:text-6xl lg:text-7xl">
              Halo, saya
              <span className="mt-2 block text-rose">{personal.fullName}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-foreground/80 sm:text-lg">
              {about.introduction}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#projects"
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-wine px-5 text-sm font-medium text-cream transition-colors hover:bg-[#8a4856] sm:w-auto"
              >
                Lihat Proyek
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-rose/30 px-5 text-sm font-medium text-wine transition-colors hover:bg-rose/10 sm:w-auto"
              >
                Kirim Pesan
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-black/10 pt-6">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted">
                  Title
                </dt>
                <dd className="mt-1 font-display text-xl text-wine">
                  {personal.title}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted">
                  Status
                </dt>
                <dd className="mt-1 font-display text-xl text-wine">
                  {personal.availability}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted">
                  Fokus
                </dt>
                <dd className="mt-1 font-display text-xl text-wine">
                  Web / Interface
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-fade hero-fade-delay-1 flex flex-col items-center">
            <ProfilePhoto
              src={personal.profileImage}
              name={personal.fullName}
              title={personal.title}
            />
            <div className="mt-6 flex items-center gap-2 text-xs text-muted">
              <Heart className="h-3.5 w-3.5 text-rose/60" />
              Scroll to explore
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About({
  about,
  education,
}: {
  about: AboutContent;
  education: Education[];
}) {
  const educationItem = education[0];

  return (
    <section id="about" className="border-y border-black/10 bg-white/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.35fr_1fr] lg:gap-16">
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Tentang saya"
            description="Perjalanan, minat, dan nilai yang mendasari cara saya membangun pengalaman web."
          />

          <Reveal>
            <p className="text-lg leading-8 text-foreground/90">
              {about.biography}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-2xl text-wine">Minat</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {about.interests.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Sparkle className="mt-1 h-3 w-3 shrink-0 text-rose/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-2xl text-wine">Tujuan</h3>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  {about.goals.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Heart className="mt-1 h-3 w-3 shrink-0 text-rose/50" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {about.values.map((value) => (
                <div
                  key={value.title}
                  className="border-t border-rose/30 pt-4"
                >
                  <p className="text-[11px] uppercase tracking-wider text-muted">
                    {value.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>

            {educationItem && !educationItem.isPlaceholder && (
              <div className="mt-8 rounded-2xl border border-rose/20 bg-cream/70 p-5">
                <p className="text-[11px] uppercase tracking-wider text-muted">
                  Pendidikan
                </p>
                <p className="mt-2 font-display text-2xl text-wine">
                  {educationItem.institution}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {educationItem.degree} · {educationItem.studyProgram}
                </p>
                <Link
                  href="#journey"
                  className="mt-3 inline-flex text-sm font-medium text-wine transition-colors hover:text-[#8a4856]"
                >
                  Lihat riwayat →
                </Link>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SkillsSection({ skills }: { skills: Skill[] }) {
  const hasRealSkills = skills.some((skill) => !skill.isPlaceholder);

  return (
    <section id="skills" className="border-y border-black/10 bg-cream/50">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Skill & teknologi"
          description="Keterampilan yang dipakai dalam pekerjaan, kolaborasi, dan pengembangan terus."
        />
        <div className="mt-10">
          {!hasRealSkills ? (
            <EmptyState
              index="01"
              title="Belum ada skill"
              message="Daftar skill akan segera ditambahkan."
            />
          ) : (
            <SkillGroups skills={skills} />
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ projects }: { projects: Project[] }) {
  const hasRealProjects = projects.some((project) => !project.isPlaceholder);

  return (
    <section id="projects" className="border-y border-black/10 bg-white/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            index="03"
            eyebrow="Work"
            title="Proyek terpilih"
            description="Potongan kerja dengan pendekatan yang jelas dari arahan sampai penyelesaian."
          />
          <Link
            href="/projects"
            className="text-sm font-medium text-wine transition-colors hover:text-[#8a4856]"
          >
            Semua proyek →
          </Link>
        </div>
        <div className="mt-10">
          {!hasRealProjects ? (
            <EmptyState
              index="01"
              title="Belum ada proyek"
              message="Proyek akan ditampilkan di sini setelah ditambahkan."
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 3).map((project, index) => (
                <Reveal
                  key={project.id}
                  className="h-full"
                  delay={index * 70}
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    detailHref={
                      project.isPlaceholder
                        ? undefined
                        : `/projects/${project.slug}`
                    }
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Journey({
  education,
  experience,
}: {
  education: Education[];
  experience: Experience[];
}) {
  const visibleEducation = education.filter((item) => !item.isPlaceholder);
  const visibleExperience = experience.filter((item) => !item.isPlaceholder);

  return (
    <section id="journey" className="border-y border-black/10 bg-cream/50">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <SectionHeading
          index="04"
          eyebrow="Journey"
          title="Pendidikan & Pengalaman"
          description="Riwayat pendidikan dan pengalaman, disajikan sebagai alur yang mudah ditelusuri."
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-2xl text-wine">Pendidikan</h3>
              <Sparkle className="h-4 w-4 text-rose/60" />
            </div>
            {visibleEducation.length > 0 ? (
              <ol className="relative mt-6 space-y-6 pl-7">
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-1.5 top-2 w-px bg-rose/20"
                />
                {visibleEducation.map((item) => (
                  <TimelineItem
                    key={item.id}
                    period={periodLabel(item.startYear, item.graduationYear)}
                    title={item.institution}
                    meta={`${item.degree} · ${item.studyProgram}`}
                    description={item.description}
                  />
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted">
                Riwayat pendidikan akan ditampilkan di sini.
              </p>
            )}
          </Reveal>

          <Reveal>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-2xl text-wine">
                Pengalaman
              </h3>
              <Heart className="h-4 w-4 text-rose/50" />
            </div>
            {visibleExperience.length > 0 ? (
              <ol className="relative mt-6 space-y-6 pl-7">
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 left-1.5 top-2 w-px bg-rose/20"
                />
                {visibleExperience.map((item) => (
                  <TimelineItem
                    key={item.id}
                    period={item.period}
                    title={item.organization}
                    meta={item.position}
                  >
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-6 text-muted">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  </TimelineItem>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-sm leading-6 text-muted">
                Pengalaman akan ditampilkan di sini.
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Certificates({ certificates }: { certificates: Certificate[] }) {
  const hasRealCertificates = certificates.some(
    (certificate) => !certificate.isPlaceholder,
  );

  return (
    <section
      id="certificates"
      className="border-y border-black/10 bg-white/40"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            index="05"
            eyebrow="Certificates"
            title="Sertifikat"
            description="Bukti pelatihan, sertifikasi, dan pembelajaran yang mendukung pekerjaan."
          />
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {!hasRealCertificates ? (
            <div className="sm:col-span-2 lg:col-span-3">
              <EmptyState
                index="01"
                title="Belum ada sertifikat"
                message="Sertifikat akan ditampilkan di sini setelah ditambahkan."
              />
            </div>
          ) : (
            certificates.map((certificate, index) => (
              <Reveal
                key={certificate.id}
                className="h-full"
                delay={index * 60}
              >
                <CertificateCard
                  certificate={certificate}
                  index={index}
                />
              </Reveal>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function ContactCta({
  personal,
  socialLinks,
}: {
  personal: Personal;
  socialLinks: SocialLink[];
}) {
  const activeSocialLinks = socialLinks.filter((link) => link.href.trim());

  return (
    <section id="contact" className="bg-cream">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-6 sm:py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-rose/20 bg-wine p-8 text-cream sm:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-accent/20"
            />
            <div className="relative grid gap-8 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-cream/90">
                  <Sparkle className="h-3.5 w-3.5 text-accent/80" />
                  06 — Contact
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                  Mari berdiskusi
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-cream/80">
                  Punya proyek, pertanyaan, atau sekadar ingin berbicara?{" "}
                  {personal.availability}. Kirim pesan dan saya akan membalas.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex h-11 w-full shrink-0 items-center justify-center rounded-full bg-[#8a4856] px-5 text-sm font-medium text-cream transition-colors hover:bg-accent hover:text-wine sm:w-auto"
              >
                Kirim pesan →
              </Link>
            </div>
            {activeSocialLinks.length > 0 && (
              <div className="relative mt-8 flex flex-col gap-3 border-t border-cream/20 pt-5 sm:flex-row sm:items-center sm:gap-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-cream/65">
                  Media sosial
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  {activeSocialLinks.map((link, index) => (
                    <li key={`${link.platform}-${index}`}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cream/90 transition-colors hover:text-accent"
                      >
                        {link.label}
                        <span aria-hidden="true" className="ml-1 text-accent/70">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
