import { deleteContact, getContacts, markContactRead } from "@/actions/contacts";
import { Suspense } from "react";
import { io } from "next/cache";

type SearchParams = Promise<{
  updated?: string;
  deleted?: string;
  error?: string;
}>;

export const metadata = {
  title: "Pesan Kontak | Admin",
};

export default function AdminContactsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <div className="mb-8">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
          Admin
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          Pesan Kontak
        </h1>
      </div>

      <Suspense fallback={<p className="text-zinc-500">Memuat...</p>}>
        <AdminContactsContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function AdminContactsContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await io();
  const { updated, deleted, error } = await searchParams;
  const contacts = await getContacts();

  return (
    <div className="flex flex-col gap-6">
      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          {error}
        </p>
      )}
      {updated === "1" && (
        <p role="status" className="text-sm text-green-700 dark:text-green-400">
          Status pesan diperbarui.
        </p>
      )}
      {deleted === "1" && (
        <p role="status" className="text-sm text-green-700 dark:text-green-400">
          Pesan berhasil dihapus.
        </p>
      )}

      {contacts.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Belum ada pesan.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {contacts.map((contact) => (
            <li
              key={contact.id}
              className="overflow-hidden rounded-xl border border-black/[.08] bg-white dark:border-white/[.145] dark:bg-[#1a1a1a]"
            >
              <details className="group">
                <summary className="flex cursor-pointer list-none flex-col gap-3 p-5 marker:hidden">
                  <div className="flex w-full flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{contact.name}</p>
                      <p className="text-sm text-zinc-500">{contact.email}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs ${
                          contact.isRead
                            ? "bg-zinc-100 text-zinc-600 dark:bg-white/[.08] dark:text-zinc-400"
                            : "bg-blue-deep text-cream"
                        }`}
                      >
                        {contact.isRead ? "Sudah dibaca" : "Baru"}
                      </span>
                      <span className="text-zinc-500">
                        {new Intl.DateTimeFormat("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }).format(contact.createdAt)}
                      </span>
                    </div>
                  </div>
                  <p className="line-clamp-2 text-left text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                    {contact.message}
                  </p>
                  <span className="text-left text-xs font-medium text-wine group-open:hidden">
                    Klik untuk baca pesan
                  </span>
                  <span className="hidden text-left text-xs font-medium text-wine group-open:inline">
                    Tutup pesan
                  </span>
                </summary>

                <div className="flex flex-col gap-4 border-t border-black/[.08] px-5 py-4 dark:border-white/[.145]">
                  <p className="whitespace-pre-wrap text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                    {contact.message}
                  </p>
                  <div className="flex flex-wrap gap-4 border-t border-black/[.08] pt-3 dark:border-white/[.145]">
                    {!contact.isRead && (
                      <form action={markContactRead}>
                        <input type="hidden" name="id" value={contact.id} />
                        <button
                          type="submit"
                          className="text-sm text-blue-deep hover:text-ink dark:text-[#ddaeaf] dark:hover:text-white"
                        >
                          Tandai sudah dibaca
                        </button>
                      </form>
                    )}
                    <form action={deleteContact}>
                      <input type="hidden" name="id" value={contact.id} />
                      <button
                        type="submit"
                        className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                      >
                        Hapus
                      </button>
                    </form>
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}