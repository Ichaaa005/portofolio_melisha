export type Education = {
  id: string;
  institution: string;
  degree: string;
  studyProgram: string;
  startYear: string;
  graduationYear: string;
  description: string;
  isPlaceholder?: boolean;
};

// BAGIAN INI UNTUK EDIT ISI PENDIDIKAN
export const education: Education[] = [
  {
    id: "education-placeholder",
    institution: "Institusi belum diisi",
    degree: "Belum diisi",
    studyProgram: "Program studi belum diisi",
    startYear: "",
    graduationYear: "",
    description:
      "Tambahkan riwayat pendidikan melalui Admin. Isi institusi, gelar, program studi, dan tahun.",
    isPlaceholder: true,
  },
];
