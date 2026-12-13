import { Suspense } from "react";
import { io } from "next/cache";
import { getSkillsList } from "@/data";
import EmptyState from "../components/EmptyState";
import SectionHeading from "../components/SectionHeading";
import SkillGroups from "../components/SkillGroups";

export const metadata = {
  title: "Skill — Portofolio Melisha Ayu",
  description:
    "Daftar skill dan teknologi Melisha Ayu, dikelola dari satu sumber data.",
};

export default function SkillsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-16 sm:px-6 sm:py-20">
      <SectionHeading
        index="02"
        eyebrow="Skills"
        title="Skill & teknologi"
        description="Keterampilan dan kategori teknis yang dipakai dalam pekerjaan dan kolaborasi."
      />
      <div className="mt-10">
        <Suspense
          fallback={<p className="text-sm text-muted">Memuat daftar skill...</p>}
        >
          <SkillList />
        </Suspense>
      </div>
    </main>
  );
}

async function SkillList() {
  await io();
  const skills = await getSkillsList();
  const hasRealSkills = skills.some((skill) => !skill.isPlaceholder);

  return hasRealSkills ? (
    <SkillGroups skills={skills} />
  ) : (
    <EmptyState
      index="01"
      title="Belum ada skill"
      message="Daftar skill akan ditampilkan di sini setelah ditambahkan."
    />
  );
}
