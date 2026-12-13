This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Mengelola konten portfolio

Jalankan server pengembangan dengan `npm run dev`, lalu buka
`http://localhost:3000/admin`. Pilih **Konten Portfolio** untuk mengubah profil,
Tentang saya, proyek, pendidikan, pengalaman, sertifikat, dan link sosial media.
Skill dikelola dari kartu Skill di dashboard Admin.

Konten Admin disimpan di database SQLite proyek ini.

## Database & deployment

- Konten disimpan di SQLite. Di lokal dipakai `dev.db`; kalau file itu belum
  ada, aplikasi menyalin `prisma/seed.db` otomatis (schema + konten portfolio,
  tanpa data uji).
- `prisma/seed.db` adalah template database untuk deployment. Kalau ada perubahan
  schema, jalankan migrasi lalu perbarui seed (mis. salin ulang `dev.db` yang
  sudah ter-migrate ke `prisma/seed.db` setelah membersihkan data uji).
- Vercel: file di dalam bundle read-only, jadi aplikasi menulis salinan seed ke
  `/tmp/portfolio.db` per instance. Artinya data yang ditulis lewat `/admin`
  atau form kontak tersimpan di instance itu dan bisa hilang saat cold start.
  Untuk penyimpanan yang permanen, pindah ke database managed dan sesuaikan
  adapter Prisma serta schema; kode ini saat ini memakai SQLite lokal.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
