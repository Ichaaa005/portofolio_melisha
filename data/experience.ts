export type Experience = {
  id: string;
  organization: string;
  position: string;
  responsibilities: string[];
  period: string;
  isPlaceholder?: boolean;
};

// BAGIAN INI UNTUK EDIT ISI PENGALAMAN
export const experience: Experience[] = [
  {
    id: "experience-placeholder",
    organization: "Organisasi belum diisi",
    position: "Jabatan belum diisi",
    responsibilities: [
      "Tambahkan tanggung jawab atau pencapaian kerja melalui Admin.",
    ],
    period: "—",
    isPlaceholder: true,
  },
];
