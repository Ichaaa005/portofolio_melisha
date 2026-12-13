import { Suspense } from "react";
import { io } from "next/cache";
import ContactForm from "./ContactForm";
import SectionHeading from "../components/SectionHeading";
import { getPortfolioContent } from "@/actions/portfolio";

export const metadata = {
  title: "Kontak | Melisha Ayu",
  description: "Kirim pesan untuk Melisha Ayu.",
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 text-sm text-muted sm:px-6 sm:py-20">
          Memuat kontak...
        </main>
      }
    >
      <ContactContent />
    </Suspense>
  );
}

async function ContactContent() {
  await io();
  const { personal, socialLinks } = await getPortfolioContent();
  const usableSocialLinks = socialLinks.filter((link) => link.href.trim() !== "");

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        index="06"
        eyebrow="Contact"
        title="Kontak"
        description="Tanya soal kerja sama, proyek, atau hal lain. Kirim pesan di bawah."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="text-sm leading-7 text-muted">
            Saya senang mendengar dari kamu. Isi form atau kirim email
            langsung, dan saya akan membalas dengan ramah.
          </p>

          <dl className="mt-8 space-y-4">
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-muted">
                Email
              </dt>
              <dd className="mt-1 text-sm text-wine">
                {personal.email || "Email belum ditambahkan"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-muted">
                Lokasi
              </dt>
              <dd className="mt-1 text-sm text-wine">
                {personal.location || "Lokasi belum ditambahkan"}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-muted">
                Status
              </dt>
              <dd className="mt-1 text-sm text-wine">
                {personal.availability}
              </dd>
            </div>
          </dl>

          <div className="mt-8 border-t border-rose/20 pt-6">
            <p className="text-[11px] uppercase tracking-wider text-muted">
              Sosial media
            </p>
            {usableSocialLinks.length === 0 ? (
              <p className="mt-2 text-sm text-muted">
                Belum ada tautan sosial media yang ditambahkan.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {usableSocialLinks.map((link) => (
                  <li key={`${link.platform}-${link.label}`}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-wine transition-colors hover:text-[#8a4856]"
                    >
                      {link.label}
                      <span aria-hidden="true" className="ml-1">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ContactForm />
      </div>
    </main>
  );
}
