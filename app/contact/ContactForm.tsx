"use client";

import { useActionState, useEffect, useRef } from "react";
import { createContact } from "@/actions/contacts";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(createContact, null);
  const formRef = useRef<HTMLFormElement>(null);
  const success = state !== null && "ok" in state && state.ok === true;
  const errorMessage =
    state !== null && "error" in state ? state.error : null;

  useEffect(() => {
    if (success) {
      formRef.current?.reset();
    }
  }, [success]);

  const inputClass =
    "h-11 w-full rounded-xl border border-rose/30 bg-transparent px-3 text-sm text-wine placeholder:text-muted outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20 disabled:opacity-60";

  return (
    <form
      ref={formRef}
      action={formAction}
      className="flex h-fit flex-col gap-4 rounded-2xl border border-rose/20 bg-white/70 p-6 sm:p-8"
    >
      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
        >
          {errorMessage}
        </p>
      )}

      {success && (
        <p
          role="status"
          className="rounded-xl border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-900 dark:bg-green-950 dark:text-green-200"
        >
          Pesan terkirim. Terima kasih!
        </p>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-wine">
          Nama
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          disabled={pending}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-wine">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          disabled={pending}
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-wine">
          Pesan
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          disabled={pending}
          className={`w-full rounded-xl border border-rose/30 bg-transparent px-3 py-3 text-sm text-wine placeholder:text-muted outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/20 disabled:opacity-60`}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center justify-center rounded-full bg-wine px-5 text-sm font-medium text-cream transition-colors hover:bg-[#8a4856] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Mengirim..." : "Kirim pesan"}
      </button>
    </form>
  );
}
