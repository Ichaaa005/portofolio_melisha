export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  imageUrl?: string | null;
  credentialUrl?: string | null;
  isPlaceholder?: boolean;
};

// BAGIAN INI UNTUK EDIT ISI SERTIFIKAT
export const certificates: Certificate[] = [
  {
    id: "certificate-placeholder",
    title: "Contoh Sertifikat",
    issuer: "Placeholder",
    issueDate: "—",
    imageUrl: null,
    credentialUrl: null,
    isPlaceholder: true,
  },
];
