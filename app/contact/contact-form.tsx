"use client";

import { useActionState } from "react";
import { createContact } from "@/actions/contacts";
import type { ActionResult } from "@/lib/action-result";

const inputClass =
  "w-full rounded-lg border border-black/[.08] bg-transparent px-4 py-2 dark:border-white/[.145]";

export function ContactForm() {
  const [state, formAction, pending] = useActionState<ActionResult | null, FormData>(
    createContact,
    null,
  );

  if (state?.ok) {
    return (
      <p className="text-zinc-600 dark:text-zinc-400">
        Terima kasih! Pesanmu sudah terkirim.
      </p>
    );
  }

  const errors = state && !state.ok ? state.fieldErrors : undefined;

  return (
    <form action={formAction} className="flex flex-col gap-4">
      {/* Honeypot anti-bot: disembunyikan dari pengguna dan screen reader. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <label className="flex flex-col gap-1">
        Nama
        <input name="name" required maxLength={100} className={inputClass} />
        {errors?.name && <span className="text-sm text-red-600">{errors.name[0]}</span>}
      </label>

      <label className="flex flex-col gap-1">
        Email
        <input name="email" type="email" required maxLength={200} className={inputClass} />
        {errors?.email && <span className="text-sm text-red-600">{errors.email[0]}</span>}
      </label>

      <label className="flex flex-col gap-1">
        Subjek (opsional)
        <input name="subject" maxLength={150} className={inputClass} />
      </label>

      <label className="flex flex-col gap-1">
        Pesan
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          className={inputClass}
        />
        {errors?.message && (
          <span className="text-sm text-red-600">{errors.message[0]}</span>
        )}
      </label>

      {state && !state.ok && !errors && (
        <p className="text-sm text-red-600">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded-full bg-foreground px-5 font-medium text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:hover:bg-[#ccc] sm:w-[158px]"
      >
        {pending ? "Mengirim…" : "Kirim"}
      </button>
    </form>
  );
}
