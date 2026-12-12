"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, Sparkle } from "./Sparkles";

type ProfilePhotoProps = {
  src: string;
  name: string;
  title: string;
};

export default function ProfilePhoto({ src, name, title }: ProfilePhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const initials =
    name
      .split(" ")
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "MA";

  return (
    <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-xs">
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-full border border-accent/80"
      />
      <div
        aria-hidden="true"
        className="absolute -inset-2 rounded-full border border-rose/20"
      />

      <div className="relative rounded-full bg-white/70 p-2 shadow-[0_30px_80px_-40px_rgba(113,59,75,0.55)]">
        <div className="relative aspect-square overflow-hidden rounded-full bg-cream">
          {!src || failedSrc === src ? (
            <div
              role="img"
              aria-label={`Inisial ${name}`}
              className="flex h-full w-full flex-col items-center justify-center text-center"
            >
              <Heart className="h-7 w-7 text-rose/70" />
              <span className="mt-3 font-display text-4xl text-wine">
                {initials}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">
                Foto profil
              </span>
            </div>
          ) : (
            <Image
              src={src}
              alt={`Foto ${name}`}
              fill
              sizes="(max-width: 640px) 70vw, 320px"
              className="object-cover"
              unoptimized
              priority
              onError={() => setFailedSrc(src)}
            />
          )}
        </div>
      </div>

      <Sparkle className="float-slow pointer-events-none absolute -left-2 top-10 h-4 w-4 text-rose/70 [animation-delay:-1s]" />
      <Heart className="heart-soft pointer-events-none absolute -right-1 top-1/3 h-4 w-4 text-rose/50 [animation-delay:-2s]" />
      <Sparkle className="sparkle pointer-events-none absolute -bottom-1 left-1/4 h-3 w-3 text-wine/30 [animation-delay:-3s]" />

      <div className="absolute -bottom-4 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full border border-rose/20 bg-cream/90 px-3 py-1 text-center text-[11px] font-medium text-wine shadow-sm backdrop-blur">
        {title}
      </div>
    </div>
  );
}