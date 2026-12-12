export type AboutValue = {
  title: string;
  description: string;
};

export type AboutContent = {
  introduction: string;
  biography: string;
  interests: string[];
  goals: string[];
  values: AboutValue[];
};

// BAGIAN INI UNTUK EDIT ISI DATA ABOUT
export const about: AboutContent = {
  introduction:
    "Saya membangun antarmuka yang rapi, cepat, dan mudah digunakan. Saya suka memecah masalah besar menjadi langkah yang jelas, lalu membangunnya dengan detail dan ritme.",
  biography:
    "Halo, saya Melisha Ayu. Saya web developer yang suka membangun antarmuka yang rapi, cepat, dan mudah digunakan. Saya bekerja antara desain dan pengembangan, dengan kepedulian pada detail, ritme, dan alur yang terasa halus. Setiap proyek dimulai dari pemahaman: siapa yang menggunakan, apa yang mereka butuhkan, dan mana yang bisa dibuat lebih jelas.",
  interests: [
    "Merancang antarmuka yang bersih dan mudah dipahami",
    "Pengembangan web dengan Next.js dan TypeScript",
    "Tipografi editorial dan ritme visual",
    "Detail kecil yang membuat pengalaman terasa halus",
  ],
  goals: [
    "Membangun pengalaman web yang berarti dan mudah digunakan",
    "Terus belajar teknologi baru dengan cara yang praktis",
    "Bekerja sama dengan klien dan tim untuk mencapai tujuan yang jelas",
  ],
  values: [
    {
      title: "Kejelasan",
      description: "Hierarki yang membantu pengguna langsung memahami fokus.",
    },
    {
      title: "Keterasahan",
      description: "Konsistensi kecil yang membuat antarmuka terasa halus.",
    },
    {
      title: "Perhatian",
      description: "Detail yang memengaruhi pengalaman dibangun dengan sengaja.",
    },
  ],
};
