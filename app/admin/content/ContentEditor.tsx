"use client";

import { useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import {
  saveAboutContent,
  saveCertificatesContent,
  saveEducationContent,
  saveExperienceContent,
  saveProfileContent,
  saveSocialLinksContent,
} from "@/actions/portfolio";
import type { SocialLink } from "@/data/social-links";
import type { PortfolioContent } from "@/lib/portfolio-content";

const inputClass =
  "h-11 rounded-lg border border-black/[.12] bg-transparent px-3 text-sm outline-none focus:border-black dark:border-white/[.2]";
const textareaClass =
  "min-h-28 rounded-lg border border-black/[.12] bg-transparent px-3 py-2 text-sm outline-none focus:border-black dark:border-white/[.2]";
const buttonClass =
  "h-10 rounded-full border border-black/[.12] px-4 text-sm font-medium hover:bg-black/[.04] dark:border-white/[.2] dark:hover:bg-white/[.06]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-medium">
      {label}
      {children}
    </label>
  );
}

function updateRow<T extends { id: string }, K extends keyof T>(
  rows: T[],
  setRows: Dispatch<SetStateAction<T[]>>,
  id: string,
  key: K,
  value: T[K],
) {
  setRows(
    rows.map((row) => (row.id === id ? { ...row, [key]: value } : row)),
  );
}

function newId() {
  return crypto.randomUUID();
}

function getSocialPlatform(value: string): SocialLink["platform"] | null {
  switch (value) {
    case "github":
    case "linkedin":
    case "instagram":
    case "website":
    case "email":
      return value;
    default:
      return null;
  }
}

function SaveButton({ section }: { section: string }) {
  return (
    <button
      type="submit"
      className="inline-flex h-11 items-center justify-center rounded-full bg-wine px-6 text-sm font-medium text-cream transition-colors hover:bg-[#8a4856] active:scale-[.98]"
    >
      Simpan {section}
    </button>
  );
}

export default function ContentEditor({
  initial,
}: {
  initial: PortfolioContent;
}) {
  const [values, setValues] = useState(
    initial.about.values.map((value) => ({ ...value })),
  );
  const [education, setEducation] = useState(
    initial.education.filter((item) => !item.isPlaceholder),
  );
  const [experience, setExperience] = useState(
    initial.experience.filter((item) => !item.isPlaceholder),
  );
  const [certificates, setCertificates] = useState(
    initial.certificates.filter((item) => !item.isPlaceholder),
  );
  const [socialLinks, setSocialLinks] = useState(
    initial.socialLinks.filter((item) => item.href.trim()),
  );

  return (
    <div className="flex flex-col gap-8">
      <form action={saveProfileContent} className="flex flex-col gap-4">
      <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Profil</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Informasi ini dipakai di beranda dan halaman kontak.
            </p>
          </div>
          <SaveButton section="Profil" />
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Nama lengkap">
            <input
              name="fullName"
              required
              defaultValue={initial.personal.fullName}
              className={inputClass}
            />
          </Field>
          <Field label="Nama panggilan">
            <input
              name="nickname"
              required
              defaultValue={initial.personal.nickname}
              className={inputClass}
            />
          </Field>
          <Field label="Profesi / title">
            <input
              name="title"
              required
              defaultValue={initial.personal.title}
              className={inputClass}
            />
          </Field>
          <Field label="Status ketersediaan">
            <input
              name="availability"
              defaultValue={initial.personal.availability}
              className={inputClass}
            />
          </Field>
          <Field label="Path foto profil">
            <input
              name="profileImage"
              defaultValue={initial.personal.profileImage}
              className={inputClass}
              placeholder="/images/profile/me.jpg"
            />
          </Field>
          <Field label="Email">
            <input
              name="email"
              type="email"
              defaultValue={initial.personal.email}
              className={inputClass}
            />
          </Field>
          <Field label="Lokasi">
            <input
              name="location"
              defaultValue={initial.personal.location}
              className={inputClass}
            />
          </Field>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Foto disimpan di folder public, lalu isi path-nya di sini, misalnya
          /images/profile/me.jpg.
        </p>
      </section>
      </form>

      <form action={saveAboutContent} className="flex flex-col gap-4">
      <input type="hidden" name="values" value={JSON.stringify(values)} />
      <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h2 className="text-lg font-semibold">Tentang saya</h2>
          <SaveButton section="Tentang" />
        </div>
        <div className="mt-5 flex flex-col gap-4">
          <Field label="Kalimat pengantar di beranda">
            <textarea
              name="introduction"
              required
              defaultValue={initial.about.introduction}
              className={textareaClass}
            />
          </Field>
          <Field label="Biografi">
            <textarea
              name="biography"
              required
              defaultValue={initial.about.biography}
              className={textareaClass}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Minat (satu item per baris)">
              <textarea
                name="interests"
                defaultValue={initial.about.interests
                  .filter((item) => !item.includes("Tambahkan"))
                  .join("\n")}
                className={textareaClass}
              />
            </Field>
            <Field label="Tujuan (satu item per baris)">
              <textarea
                name="goals"
                defaultValue={initial.about.goals.join("\n")}
                className={textareaClass}
              />
            </Field>
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Nilai yang kamu pegang</h3>
              <button
                type="button"
                className={buttonClass}
                onClick={() =>
                  setValues([...values, { title: "", description: "" }])
                }
              >
                Tambah nilai
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {values.map((value, index) => (
                <div
                  key={`${value.title}-${index}`}
                  className="grid gap-3 rounded-lg border border-black/[.08] p-4 sm:grid-cols-[1fr_2fr_auto] dark:border-white/[.12]"
                >
                  <input
                    aria-label="Nama nilai"
                    placeholder="Contoh: Kejelasan"
                    value={value.title}
                    onChange={(event) =>
                      setValues(
                        values.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, title: event.target.value }
                            : item,
                        ),
                      )
                    }
                    className={inputClass}
                  />
                  <input
                    aria-label="Deskripsi nilai"
                    placeholder="Jelaskan nilai tersebut"
                    value={value.description}
                    onChange={(event) =>
                      setValues(
                        values.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, description: event.target.value }
                            : item,
                        ),
                      )
                    }
                    className={inputClass}
                  />
                  <button
                    type="button"
                    className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                    onClick={() =>
                      setValues(values.filter((_, itemIndex) => itemIndex !== index))
                    }
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </form>

      <form action={saveEducationContent} className="flex flex-col gap-4">
      <input type="hidden" name="education" value={JSON.stringify(education)} />
      <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Pendidikan</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Tambahkan satu atau beberapa riwayat pendidikan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass}
              onClick={() =>
                setEducation([
                  ...education,
                  {
                    id: newId(),
                    institution: "",
                    degree: "",
                    studyProgram: "",
                    startYear: "",
                    graduationYear: "",
                    description: "",
                  },
                ])
              }
            >
              Tambah pendidikan
            </button>
            <SaveButton section="Pendidikan" />
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-4">
          {education.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-black/[.08] p-4 dark:border-white/[.12]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Institusi">
                  <input
                    value={item.institution}
                    onChange={(event) =>
                      updateRow(education, setEducation, item.id, "institution", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Gelar">
                  <input
                    value={item.degree}
                    onChange={(event) =>
                      updateRow(education, setEducation, item.id, "degree", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Program studi">
                  <input
                    value={item.studyProgram}
                    onChange={(event) =>
                      updateRow(education, setEducation, item.id, "studyProgram", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Tahun mulai">
                    <input
                      value={item.startYear}
                      onChange={(event) =>
                        updateRow(education, setEducation, item.id, "startYear", event.target.value)
                      }
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Tahun selesai">
                    <input
                      value={item.graduationYear}
                      onChange={(event) =>
                        updateRow(education, setEducation, item.id, "graduationYear", event.target.value)
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Deskripsi">
                    <textarea
                      value={item.description}
                      onChange={(event) =>
                        updateRow(education, setEducation, item.id, "description", event.target.value)
                      }
                      className={textareaClass}
                    />
                  </Field>
                </div>
              </div>
              <button
                type="button"
                className="mt-3 text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                onClick={() =>
                  setEducation(education.filter((entry) => entry.id !== item.id))
                }
              >
                Hapus pendidikan
              </button>
            </div>
          ))}
        </div>
      </section>
      </form>

      <form action={saveExperienceContent} className="flex flex-col gap-4">
      <input type="hidden" name="experience" value={JSON.stringify(experience)} />
      <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Pengalaman</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Tulis tanggung jawab atau pencapaian satu per baris.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass}
              onClick={() =>
                setExperience([
                  ...experience,
                  {
                    id: newId(),
                    organization: "",
                    position: "",
                    responsibilities: [],
                    period: "",
                  },
                ])
              }
            >
              Tambah pengalaman
            </button>
            <SaveButton section="Pengalaman" />
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-4">
          {experience.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-black/[.08] p-4 dark:border-white/[.12]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Organisasi / perusahaan">
                  <input
                    value={item.organization}
                    onChange={(event) =>
                      updateRow(experience, setExperience, item.id, "organization", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Posisi">
                  <input
                    value={item.position}
                    onChange={(event) =>
                      updateRow(experience, setExperience, item.id, "position", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Periode">
                  <input
                    value={item.period}
                    onChange={(event) =>
                      updateRow(experience, setExperience, item.id, "period", event.target.value)
                    }
                    className={inputClass}
                    placeholder="2024 — sekarang"
                  />
                </Field>
                <Field label="Tanggung jawab / pencapaian (satu per baris)">
                  <textarea
                    value={item.responsibilities.join("\n")}
                    onChange={(event) =>
                      updateRow(
                        experience,
                        setExperience,
                        item.id,
                        "responsibilities",
                        event.target.value.split(/\r?\n/).filter((line) => line.trim()),
                      )
                    }
                    className={textareaClass}
                  />
                </Field>
              </div>
              <button
                type="button"
                className="mt-3 text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                onClick={() =>
                  setExperience(experience.filter((entry) => entry.id !== item.id))
                }
              >
                Hapus pengalaman
              </button>
            </div>
          ))}
        </div>
      </section>
      </form>

      <form action={saveCertificatesContent} className="flex flex-col gap-4">
      <input
        type="hidden"
        name="certificates"
        value={JSON.stringify(certificates)}
      />
      <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Sertifikat</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Path gambar lokal bisa dimulai dengan /images/certificates/.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass}
              onClick={() =>
                setCertificates([
                  ...certificates,
                  {
                    id: newId(),
                    title: "",
                    issuer: "",
                    issueDate: "",
                    imageUrl: null,
                    credentialUrl: null,
                  },
                ])
              }
            >
              Tambah sertifikat
            </button>
            <SaveButton section="Sertifikat" />
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-4">
          {certificates.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border border-black/[.08] p-4 dark:border-white/[.12]"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nama sertifikat">
                  <input
                    value={item.title}
                    onChange={(event) =>
                      updateRow(certificates, setCertificates, item.id, "title", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Penerbit">
                  <input
                    value={item.issuer}
                    onChange={(event) =>
                      updateRow(certificates, setCertificates, item.id, "issuer", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Tanggal / tahun terbit">
                  <input
                    value={item.issueDate}
                    onChange={(event) =>
                      updateRow(certificates, setCertificates, item.id, "issueDate", event.target.value)
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Path gambar (opsional)">
                  <input
                    value={item.imageUrl ?? ""}
                    onChange={(event) =>
                      updateRow(
                        certificates,
                        setCertificates,
                        item.id,
                        "imageUrl",
                        event.target.value || null,
                      )
                    }
                    className={inputClass}
                    placeholder="/images/certificates/sertifikat.jpg"
                  />
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Link credential (opsional)">
                    <input
                      value={item.credentialUrl ?? ""}
                      onChange={(event) =>
                        updateRow(
                          certificates,
                          setCertificates,
                          item.id,
                          "credentialUrl",
                          event.target.value || null,
                        )
                      }
                      className={inputClass}
                    />
                  </Field>
                </div>
              </div>
              <button
                type="button"
                className="mt-3 text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                onClick={() =>
                  setCertificates(
                    certificates.filter((entry) => entry.id !== item.id),
                  )
                }
              >
                Hapus sertifikat
              </button>
            </div>
          ))}
        </div>
      </section>
      </form>

      <form action={saveSocialLinksContent} className="flex flex-col gap-4">
      <input type="hidden" name="socialLinks" value={JSON.stringify(socialLinks)} />
      <section className="rounded-xl border border-black/[.08] bg-white p-6 dark:border-white/[.145] dark:bg-[#1a1a1a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Link sosial media</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Bisa masukkan instagram.com/username tanpa https://; protokol akan ditambahkan otomatis.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={buttonClass}
              onClick={() =>
                setSocialLinks([
                  ...socialLinks,
                  { platform: "website", label: "", href: "" },
                ])
              }
            >
              Tambah link
            </button>
            <SaveButton section="Sosial" />
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-3">
          {socialLinks.map((item, index) => (
            <div
              key={`${item.platform}-${index}`}
              className="grid gap-3 rounded-lg border border-black/[.08] p-4 sm:grid-cols-[1fr_1fr_2fr_auto] dark:border-white/[.12]"
            >
              <Field label="Platform">
                <select
                  value={item.platform}
                  onChange={(event) => {
                    const platform = getSocialPlatform(event.target.value);
                    if (platform) {
                      setSocialLinks(
                        socialLinks.map((link, linkIndex) =>
                          linkIndex === index ? { ...link, platform } : link,
                        ),
                      );
                    }
                  }}
                  className={inputClass}
                >
                  <option value="github">GitHub</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="instagram">Instagram</option>
                  <option value="website">Website</option>
                  <option value="email">Email</option>
                </select>
              </Field>
              <Field label="Label">
                <input
                  value={item.label}
                  onChange={(event) =>
                    setSocialLinks(
                      socialLinks.map((link, linkIndex) =>
                        linkIndex === index
                          ? { ...link, label: event.target.value }
                          : link,
                      ),
                    )
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="URL">
                <input
                  value={item.href}
                  onChange={(event) =>
                    setSocialLinks(
                      socialLinks.map((link, linkIndex) =>
                        linkIndex === index
                          ? { ...link, href: event.target.value }
                          : link,
                      ),
                    )
                  }
                  className={inputClass}
                />
              </Field>
              <button
                type="button"
                className="self-end text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                onClick={() =>
                  setSocialLinks(
                    socialLinks.filter((_, linkIndex) => linkIndex !== index),
                  )
                }
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      </section>
      </form>

    </div>
  );
}
